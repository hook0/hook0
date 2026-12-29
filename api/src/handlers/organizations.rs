use actix_web::web::ReqData;
use biscuit_auth::Biscuit;
use chrono::Utc;
use paperclip::actix::web::{Data, Json, Path};
use paperclip::actix::{Apiv2Schema, NoContent, api_v2_operation};
use serde::{Deserialize, Serialize};
use sqlx::{query, query_as, query_scalar};
use std::str::FromStr;
use tracing::error;
use uuid::Uuid;
use validator::Validate;

use crate::hook0_client::{
    EventOrganizationCreated, EventOrganizationInvited, EventOrganizationRemoved,
    EventOrganizationRevoked, EventOrganizationUpdated, Hook0ClientEvent,
};
use crate::iam::{
    Action, AuthorizeServiceToken, AuthorizedToken, AuthorizedUserToken, Role,
    authorize_for_organization, authorize_only_user, lock_member_sessions,
    revoke_user_session_tokens,
};
use crate::onboarding::{
    OnboardingStepStatus, OrganizationOnboardingSteps, get_organization_onboarding_steps,
};
use crate::openapi::{OaBiscuit, OaBiscuitUserAccess};
use crate::problems::Hook0Problem;
use crate::quotas::{Quota, QuotaValue};

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct Organization {
    pub organization_id: Uuid,
    pub role: String,
    pub name: String,
    pub plan: Option<OrganizationInfoPlan>,
}

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct OrganizationInfo {
    pub organization_id: Uuid,
    pub name: String,
    pub plan: Option<OrganizationInfoPlan>,
    pub users: Vec<OrganizationUser>,
    pub quotas: OrganizationQuotas,
    pub consumption: OrganizationConsumption,
    pub onboarding_steps: OrganizationOnboardingSteps,
}

#[derive(Debug, Serialize, Deserialize, Apiv2Schema)]
pub struct OrganizationConsumption {
    members: Option<i64>,
    applications: Option<i64>,
    events_per_day: Option<i64>,
}

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct OrganizationInfoPlan {
    pub name: String,
    pub label: String,
}

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct OrganizationQuotas {
    pub members_per_organization_limit: QuotaValue,
    pub applications_per_organization_limit: QuotaValue,
    pub events_per_day_limit: QuotaValue,
    pub days_of_events_retention_limit: QuotaValue,
}

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct OrganizationUser {
    pub user_id: Uuid,
    pub email: String,
    pub first_name: String,
    pub last_name: String,
    pub role: Role,
}

#[api_v2_operation(
    summary = "List organizations",
    description = "Retrieves all organizations the current API token has access to, with the associated roles and plan information. Use this to discover which organizations you can manage.",
    operation_id = "organizations.list",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management", "mcp")
)]
pub async fn list(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
) -> Result<Json<Vec<Organization>>, Hook0Problem> {
    let token = authorize_for_organization(
        &biscuit,
        None,
        Action::OrganizationList,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    let (token_organizations, is_master) = match token {
        AuthorizedToken::User(AuthorizedUserToken { organizations, .. }) => (organizations, false),
        AuthorizedToken::Service(AuthorizeServiceToken { organization_id }) => {
            (vec![(organization_id, Role::Editor)], false)
        }
        AuthorizedToken::Master => (vec![], true),
    };

    struct OrganizationMetadata {
        organization_id: Uuid,
        name: String,
        plan_name: Option<String>,
        plan_label: Option<String>,
    }
    let metadatas = query_as!(
        OrganizationMetadata,
        r#"
            SELECT o.organization__id AS organization_id, o.name, p.name AS "plan_name?", p.label AS "plan_label?"
            FROM iam.organization AS o
            LEFT JOIN pricing.price AS pr ON pr.price__id = o.price__id
            LEFT JOIN pricing.plan AS p ON p.plan__id = pr.plan__id
            WHERE organization__id = ANY($1) OR $2
        "#,
        &token_organizations.iter().map(|(i, _)| *i).collect::<Vec<_>>(),
        is_master,
    )
    .fetch_all(&state.db)
    .await
    .map_err(Hook0Problem::from)?;

    let organizations = metadatas
        .into_iter()
        .map(|metadata| {
            let role = if is_master {
                "master".to_owned()
            } else {
                token_organizations
                    .iter()
                    .find(|(i, _)| i == &metadata.organization_id)
                    .map(|(_, r)| r.to_string())
                    .unwrap_or_else(|| "???".to_owned())
            };

            let plan = match (metadata.plan_name, metadata.plan_label) {
                (Some(name), Some(label)) => Some(OrganizationInfoPlan { name, label }),
                _ => None,
            };

            Organization {
                organization_id: metadata.organization_id,
                role,
                name: metadata.name,
                plan,
            }
        })
        .collect::<Vec<_>>();

    Ok(Json(organizations))
}

#[derive(Debug, Serialize, Deserialize, Apiv2Schema, Validate)]
pub struct OrganizationPost {
    #[validate(non_control_character, length(min = 2, max = 50))]
    name: String,
}

#[api_v2_operation(
    summary = "Create an organization",
    description = "Create a new organization. An organization contains applications, members and optionaly a plan. Note that you will need to regenerate an authentication token to be able to see/use the newly created organization.",
    operation_id = "organizations.create",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management")
)]
pub async fn create(
    state: Data<crate::State>,
    _: OaBiscuitUserAccess,
    biscuit: ReqData<Biscuit>,
    body: Json<OrganizationPost>,
) -> Result<Json<OrganizationInfo>, Hook0Problem> {
    let token = authorize_only_user(
        &biscuit,
        None,
        Action::OrganizationCreate,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    if let Err(e) = body.validate() {
        return Err(Hook0Problem::Validation(e));
    }

    let mut tx = state.db.begin().await?;

    // Must be the first statement of this transaction: it locks the user row and counts
    // the free organizations they belong to under that lock, so the insert below has to
    // run in the same transaction for the count to stay true. See `Quotas::enforce_*`.
    state
        .quotas
        .enforce_free_organizations_per_user(&mut tx, &token.user_id)
        .await?;

    let organization_id = Uuid::new_v4();
    query!(
        "
            INSERT INTO iam.organization (organization__id, name, created_by)
            VALUES ($1, $2, $3)
        ",
        &organization_id,
        &body.name,
        &token.user_id,
    )
    .execute(&mut *tx)
    .await?;

    query!(
        "
            INSERT INTO iam.user__organization (user__id, organization__id, role)
            VALUES ($1, $2, $3)
        ",
        &token.user_id,
        &organization_id,
        Role::Editor.as_ref(),
    )
    .execute(&mut *tx)
    .await?;

    tx.commit().await?;

    if let Some(hook0_client) = state.hook0_client.as_ref() {
        let hook0_client_event: Hook0ClientEvent = EventOrganizationCreated {
            organization_id,
            name: body.name.to_owned(),
            created_at: Utc::now(),
            created_by: token.user_id,
        }
        .into();
        if let Err(e) = hook0_client
            .send_event(&hook0_client_event.mk_hook0_event())
            .await
        {
            error!("Hook0ClientError: {e}");
        };
    }

    let quotas = OrganizationQuotas {
        members_per_organization_limit: state
            .quotas
            .get_limit_for_organization(&state.db, Quota::MembersPerOrganization, &organization_id)
            .await?,
        applications_per_organization_limit: state
            .quotas
            .get_limit_for_organization(
                &state.db,
                Quota::ApplicationsPerOrganization,
                &organization_id,
            )
            .await?,
        events_per_day_limit: state
            .quotas
            .get_limit_for_organization(&state.db, Quota::EventsPerDay, &organization_id)
            .await?,
        days_of_events_retention_limit: state
            .quotas
            .get_limit_for_organization(&state.db, Quota::DaysOfEventsRetention, &organization_id)
            .await?,
    };

    Ok(Json(OrganizationInfo {
        organization_id,
        name: body.name.to_owned(),
        plan: None,
        users: vec![OrganizationUser {
            user_id: token.user_id,
            email: token.email,
            first_name: token.first_name,
            last_name: token.last_name,
            role: Role::Editor,
        }],
        quotas,
        consumption: OrganizationConsumption {
            members: Some(1),
            applications: Some(0),
            events_per_day: Some(0),
        },
        onboarding_steps: OrganizationOnboardingSteps {
            application: OnboardingStepStatus::ToDo,
            event_type: OnboardingStepStatus::ToDo,
            subscription: OnboardingStepStatus::ToDo,
            event: OnboardingStepStatus::ToDo,
        },
    }))
}

#[api_v2_operation(
    summary = "Get organization's info by its ID",
    description = "Retrieves details about a specific organization, including members, quotas, consumption statistics, and onboarding progress. Use this to check organization health and usage limits.",
    operation_id = "organizations.get",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management", "mcp")
)]
pub async fn get(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    organization_id: Path<Uuid>,
) -> Result<Json<OrganizationInfo>, Hook0Problem> {
    let organization_id = organization_id.into_inner();

    authorize_for_organization(
        &biscuit,
        Some(organization_id),
        Action::OrganizationGet,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    struct OrganizationMetadata {
        name: String,
        plan_name: Option<String>,
        plan_label: Option<String>,
    }
    let metadata = query_as!(
        OrganizationMetadata,
        r#"
            SELECT o.name, p.name AS "plan_name?", p.label AS "plan_label?"
            FROM iam.organization AS o
            LEFT JOIN pricing.price AS pr ON pr.price__id = o.price__id
            LEFT JOIN pricing.plan AS p ON p.plan__id = pr.plan__id
            WHERE organization__id = $1
        "#,
        &organization_id
    )
    .fetch_optional(&state.db)
    .await
    .map_err(Hook0Problem::from)?;

    if let Some(OrganizationMetadata {
        name,
        plan_name,
        plan_label,
    }) = metadata
    {
        let plan = match (plan_name, plan_label) {
            (Some(name), Some(label)) => Some(OrganizationInfoPlan { name, label }),
            _ => None,
        };

        #[derive(Debug, Clone)]
        struct UserWithRole {
            pub user_id: Uuid,
            pub email: String,
            pub first_name: String,
            pub last_name: String,
            pub role: String,
        }
        let users = query_as!(
            UserWithRole,
            r#"
                SELECT u.user__id AS user_id, u.email, u.first_name, u.last_name, uo.role
                FROM iam.user AS u
                INNER JOIN iam.user__organization AS uo ON uo.user__id = u.user__id
                WHERE uo.organization__id = $1
            "#,
            &organization_id
        )
        .fetch_all(&state.db)
        .await
        .map_err(Hook0Problem::from)?;

        let org_users = users
            .into_iter()
            .flat_map(|u| {
                if let Ok(role) = Role::from_str(&u.role) {
                    vec![OrganizationUser {
                        user_id: u.user_id,
                        email: u.email,
                        first_name: u.first_name,
                        last_name: u.last_name,
                        role,
                    }]
                } else {
                    vec![]
                }
            })
            .collect::<Vec<_>>();

        let quotas = OrganizationQuotas {
            members_per_organization_limit: state
                .quotas
                .get_limit_for_organization(
                    &state.db,
                    Quota::MembersPerOrganization,
                    &organization_id,
                )
                .await?,
            applications_per_organization_limit: state
                .quotas
                .get_limit_for_organization(
                    &state.db,
                    Quota::ApplicationsPerOrganization,
                    &organization_id,
                )
                .await?,
            events_per_day_limit: state
                .quotas
                .get_limit_for_organization(&state.db, Quota::EventsPerDay, &organization_id)
                .await?,
            days_of_events_retention_limit: state
                .quotas
                .get_limit_for_organization(
                    &state.db,
                    Quota::DaysOfEventsRetention,
                    &organization_id,
                )
                .await?,
        };

        let consumption = query_as!(
            OrganizationConsumption,
            r#"
                WITH members AS (
                    SELECT COUNT(user__id) AS total
                    FROM iam.user__organization
                    WHERE organization__id = $1
                ), applications AS (
                    SELECT COUNT(application__id) AS total
                    FROM event.application
                    WHERE organization__id = $1
                        AND deleted_at IS NULL
                ), events_per_day AS (
                    SELECT SUM(e.amount) AS total
                    FROM event.events_per_day AS e
                    INNER JOIN event.application AS a ON a.application__id = e.application__id
                    WHERE a.organization__id = $1
                        AND e.date = CURRENT_DATE
                )
                SELECT
                    COALESCE(members.total, 0) AS members,
                    COALESCE(applications.total, 0) AS applications,
                    COALESCE(events_per_day.total, 0) AS events_per_day
                FROM
                    members, applications, events_per_day
            "#,
            &organization_id
        )
        .fetch_one(&state.db)
        .await
        .map_err(Hook0Problem::from)?;

        let onboarding_steps =
            get_organization_onboarding_steps(&state.db, &organization_id).await?;

        Ok(Json(OrganizationInfo {
            organization_id,
            name,
            plan,
            users: org_users,
            quotas,
            consumption,
            onboarding_steps,
        }))
    } else {
        Err(Hook0Problem::NotFound)
    }
}

#[api_v2_operation(
    summary = "Edit an organization",
    description = "Note that you will need to regenerate a JWT to be able to see the updated name of the organization.",
    operation_id = "organizations.edit",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management")
)]
pub async fn edit(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    organization_id: Path<Uuid>,
    body: Json<OrganizationPost>,
) -> Result<Json<OrganizationInfo>, Hook0Problem> {
    authorize_for_organization(
        &biscuit,
        Some(organization_id.as_ref().to_owned()),
        Action::OrganizationEdit,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    if let Err(e) = body.validate() {
        return Err(Hook0Problem::Validation(e));
    }

    query!(
        "
            UPDATE iam.organization
            SET name = $2
            WHERE organization__id = $1
        ",
        organization_id.as_ref(),
        &body.name,
    )
    .execute(&state.db)
    .await?;

    if let Some(hook0_client) = state.hook0_client.as_ref() {
        let hook0_client_event: Hook0ClientEvent = EventOrganizationUpdated {
            organization_id: organization_id.as_ref().to_owned(),
            name: body.name.to_owned(),
        }
        .into();
        if let Err(e) = hook0_client
            .send_event(&hook0_client_event.mk_hook0_event())
            .await
        {
            error!("Hook0ClientError: {e}");
        };
    }

    let org = get(state, OaBiscuit, biscuit, organization_id).await?;
    Ok(org)
}

#[derive(Debug, Serialize, Deserialize, Apiv2Schema, Validate)]
pub struct UserInvitation {
    #[validate(non_control_character, email, length(max = 100))]
    email: String,
    role: String,
}

#[api_v2_operation(
    summary = "Invite a user to an organization",
    description = "Give permission to a user to access an organization you have write access to. The user must already have a Hook0 account otherwise this will fail.",
    operation_id = "organizations.invite",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management")
)]
pub async fn invite(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    organization_id: Path<Uuid>,
    body: Json<UserInvitation>,
) -> Result<Json<UserInvitation>, Hook0Problem> {
    let organization_id = organization_id.into_inner();

    authorize_for_organization(
        &biscuit,
        Some(organization_id),
        Action::OrganizationInvite,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    if let Err(e) = body.validate() {
        return Err(Hook0Problem::Validation(e));
    }

    match Role::from_str(&body.role) {
        Ok(role) => {
            let mut tx = state.db.begin().await.map_err(Hook0Problem::from)?;

            state
                .quotas
                .enforce_members_per_organization(&mut tx, &organization_id)
                .await?;

            let user_id = query_scalar!(
                r#"
                    SELECT user__id
                    FROM iam.user
                    WHERE lower(email) = lower($1 COLLATE "C")
                "#,
                &body.email,
            )
            .fetch_optional(&mut *tx)
            .await?;

            match user_id {
                Some(uid) => {
                    query!(
                        "
                            INSERT INTO iam.user__organization (user__id, organization__id, role)
                            VALUES ($1, $2, $3)
                        ",
                        &uid,
                        &organization_id,
                        role.as_ref(),
                    )
                    .execute(&mut *tx)
                    .await?;

                    tx.commit().await.map_err(Hook0Problem::from)?;

                    if let Some(hook0_client) = state.hook0_client.as_ref() {
                        let hook0_client_event: Hook0ClientEvent = EventOrganizationInvited {
                            organization_id,
                            user_id: uid,
                            email: body.email.to_owned(),
                            role: role.to_string(),
                        }
                        .into();
                        if let Err(e) = hook0_client
                            .send_event(&hook0_client_event.mk_hook0_event())
                            .await
                        {
                            error!("Hook0ClientError: {e}");
                        };
                    }

                    Ok(body)
                }
                None => Err(Hook0Problem::InvitedUserDoesNotExist),
            }
        }
        Err(_) => Err(Hook0Problem::InvalidRole),
    }
}

#[derive(Debug, Serialize, Deserialize, Apiv2Schema)]
pub struct Revoke {
    user_id: Uuid,
}

#[api_v2_operation(
    summary = "Revoke a user's access to an organization",
    description = "Remove permission of a user to access an organization you have write access to.",
    operation_id = "organizations.revoke",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management")
)]
pub async fn revoke(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    organization_id: Path<Uuid>,
    body: Json<Revoke>,
) -> Result<Json<Revoke>, Hook0Problem> {
    let organization_id = organization_id.into_inner();

    authorize_for_organization(
        &biscuit,
        Some(organization_id),
        Action::OrganizationRevoke,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    // Removing the membership and revoking the member's in-flight tokens must
    // commit together: otherwise a removed member keeps acting on the
    // organization until their frozen-role token expires on its own.
    let mut tx = state.db.begin().await?;

    // The target's session lock comes before their membership row, in the order a
    // user deletion takes them (see `lock_user_sessions`). It is only taken for a
    // member of this organization: a non-member is refused below without the
    // DELETE even running.
    let deleted = if lock_member_sessions(&mut tx, &body.user_id, &organization_id).await? {
        query!(
            "
                DELETE FROM iam.user__organization
                WHERE user__id = $1
                    AND organization__id = $2
            ",
            &body.user_id,
            &organization_id,
        )
        .execute(&mut *tx)
        .await?
        .rows_affected()
    } else {
        0
    };

    // The revocation below spans every organization of the target, so it only runs
    // for an actual member of this one. Reading the DELETE's own count, rather than
    // the membership seen while locking, leaves no window for the membership to
    // change in between. The refused branch drops the transaction, which rolls it
    // back.
    if deleted > 0 {
        revoke_user_session_tokens(&mut tx, &body.user_id).await?;

        tx.commit().await?;

        if let Some(hook0_client) = state.hook0_client.as_ref() {
            let hook0_client_event: Hook0ClientEvent = EventOrganizationRevoked {
                organization_id,
                user_id: body.user_id,
            }
            .into();
            if let Err(e) = hook0_client
                .send_event(&hook0_client_event.mk_hook0_event())
                .await
            {
                error!("Hook0ClientError: {e}");
            };
        }

        Ok(body)
    } else {
        Err(Hook0Problem::NotFound)
    }
}

#[derive(Debug, Serialize, Deserialize, Apiv2Schema, Validate)]
pub struct OrganizationEditRole {
    user_id: Uuid,
    role: String,
}

#[api_v2_operation(
    summary = "Edit a user's role in an organization",
    description = "Change the role of a user that has already access to an organization you have write access to.",
    operation_id = "organizations.edit_role",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management")
)]
pub async fn edit_role(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    organization_id: Path<Uuid>,
    body: Json<OrganizationEditRole>,
) -> Result<Json<OrganizationEditRole>, Hook0Problem> {
    let organization_id = organization_id.into_inner();

    let token = authorize_for_organization(
        &biscuit,
        Some(organization_id),
        Action::OrganizationEditRole,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    if let AuthorizedToken::User(user_token) = token
        && user_token.user_id == body.user_id
    {
        return Err(Hook0Problem::Forbidden);
    }

    // The role mutation and the revocation of the target's in-flight tokens must
    // land together: a committed demotion whose token revocation was lost would
    // reopen the stale-privilege window this closes (see
    // `revoke_user_session_tokens`).
    let mut tx = state.db.begin().await?;

    // The target's session lock comes before their membership row, in the order a
    // user deletion takes them (see `lock_user_sessions`). It is only taken for a
    // member of this organization: a non-member is refused below without the
    // UPDATE even running.
    let updated = if lock_member_sessions(&mut tx, &body.user_id, &organization_id).await? {
        query!(
            "
                UPDATE iam.user__organization
                SET role = $1
                WHERE user__id = $2
                    AND organization__id = $3
            ",
            &body.role,
            &body.user_id,
            &organization_id,
        )
        .execute(&mut *tx)
        .await?
        .rows_affected()
    } else {
        0
    };

    // The revocation below spans every organization of the target, so it is only
    // legitimate for an actual member of this one: without this check, an editor of
    // any organization could log out an arbitrary user by naming their id. The
    // refused branch drops the transaction, which rolls it back.
    if updated > 0 {
        // A user access token carries the role frozen at emission, so the new role is
        // not honored until the old token dies. Force its immediate re-derivation.
        revoke_user_session_tokens(&mut tx, &body.user_id).await?;

        tx.commit().await?;

        Ok(body)
    } else {
        Err(Hook0Problem::NotFound)
    }
}

#[api_v2_operation(
    summary = "Delete an organization",
    description = "Remove an organization you have write access to. Organization must not contain any application otherwise this will fail. A free organization whose applications, deleted ones included, received events today can only be deleted from the next day on.",
    operation_id = "organizations.delete",
    consumes = "application/json",
    produces = "application/json",
    tags("Organizations Management")
)]
pub async fn delete(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    organization_id: Path<Uuid>,
) -> Result<NoContent, Hook0Problem> {
    let organization_id = organization_id.into_inner();

    authorize_for_organization(
        &biscuit,
        Some(organization_id),
        Action::OrganizationDelete,
        state.max_authorization_time,
        state.debug_authorizer,
    )?;

    // Deleting an organization cascades to its events and frees a free-organization slot for its
    // owner. A free organization whose applications (soft-deleted ones included) received events today
    // would therefore hand its daily allowance back by being deleted and recreated, so when quotas are
    // enforced it can only be deleted from the next day on.
    let organization_is_deletable = query_scalar!(
        r#"
            SELECT
                NOT EXISTS (
                    SELECT 1
                    FROM event.application
                    WHERE organization__id = $1 AND deleted_at IS NULL
                )
                AND NOT (
                    $2::boolean
                    AND EXISTS (
                        SELECT 1
                        FROM event.application AS a
                        INNER JOIN iam.organization AS o ON o.organization__id = a.organization__id
                        INNER JOIN event.event AS e ON e.application__id = a.application__id
                        WHERE a.organization__id = $1
                            AND o.price__id IS NULL
                            AND e.received_at >= current_date
                    )
                ) AS "deletable!"
        "#,
        &organization_id,
        state.enable_quota_enforcement,
    )
    .fetch_one(&state.db)
    .await?;

    if organization_is_deletable {
        query!(
            "
                DELETE FROM iam.organization
                WHERE organization__id = $1
            ",
            &organization_id,
        )
        .execute(&state.db)
        .await?;

        if let Some(hook0_client) = state.hook0_client.as_ref() {
            let hook0_client_event: Hook0ClientEvent =
                EventOrganizationRemoved { organization_id }.into();
            if let Err(e) = hook0_client
                .send_event(&hook0_client_event.mk_hook0_event())
                .await
            {
                error!("Hook0ClientError: {e}");
            };
        }

        Ok(NoContent)
    } else {
        Err(Hook0Problem::OrganizationIsNotEmpty)
    }
}

#[cfg(test)]
mod quota_race_tests {
    use crate::google_ads::test_support::{
        issue_user_token, seed_membership, seed_org, seed_user, test_state,
    };
    use crate::quotas::{QuotaLimits, QuotaValue, Quotas};
    use actix_web::{App, test, web};
    use futures_util::future::join_all;
    use sqlx::PgPool;
    use sqlx::postgres::PgPoolOptions;
    use uuid::Uuid;

    const CONCURRENT_CALLERS: usize = 8;
    /// The organization already holds the member who created it, so this leaves
    /// room for exactly one of the invitations below.
    const MEMBERS_ALLOWED: QuotaValue = 2;

    /// The members limit, held against invitations arriving together.
    #[sqlx::test]
    async fn concurrent_invitations_cannot_take_an_organization_past_its_member_limit(
        pool: PgPool,
    ) {
        let options = (*pool.connect_options()).clone();
        let pool = PgPoolOptions::new()
            .max_connections(CONCURRENT_CALLERS as u32 + 2)
            .connect_with(options)
            .await
            .expect("open a wider pool on the test database");

        let private_key = biscuit_auth::PrivateKey::new();

        let user = seed_user(&pool).await;
        let org = seed_org(&pool, user).await;
        seed_membership(&pool, user, org, "editor").await;
        let user_token = issue_user_token(&pool, &private_key, user, org, "editor").await;

        // The endpoint only admits people who already hold an account, so the
        // candidates exist before anyone is invited.
        let mut candidates = Vec::with_capacity(CONCURRENT_CALLERS);
        for _ in 0..CONCURRENT_CALLERS {
            let candidate = seed_user(&pool).await;
            candidates.push(format!("e2e-{candidate}@example.com"));
        }

        let mut state = test_state(pool.clone(), private_key.clone(), None).await;
        state.quotas = Quotas::new(
            true,
            QuotaLimits {
                global_free_organizations_per_user_limit: QuotaValue::MAX,
                global_members_per_organization_limit: MEMBERS_ALLOWED,
                global_applications_per_organization_limit: QuotaValue::MAX,
                global_events_per_day_limit: QuotaValue::MAX,
                global_days_of_events_retention_limit: QuotaValue::MAX,
                global_subscriptions_per_application_limit: QuotaValue::MAX,
                global_event_types_per_application_limit: QuotaValue::MAX,
            },
        );

        let biscuit_auth = crate::middleware_biscuit::BiscuitAuth {
            db: pool.clone(),
            biscuit_private_key: private_key.clone(),
            master_api_key: None,
            enable_application_secret_compatibility: true,
        };

        let app = test::init_service(
            App::new().app_data(web::Data::new(state)).service(
                web::scope("/api/v1").service(
                    web::scope("/organizations")
                        .wrap(biscuit_auth)
                        .route("/{organization_id}/invite", web::post().to(super::invite)),
                ),
            ),
        )
        .await;

        let app_ref = &app;
        let calls = candidates.iter().map(|email| {
            let request = test::TestRequest::post()
                .uri(&format!("/api/v1/organizations/{org}/invite"))
                .insert_header(("Authorization", format!("Bearer {user_token}")))
                .set_json(serde_json::json!({"email": email, "role": "viewer"}))
                .to_request();
            test::call_service(app_ref, request)
        });

        let accepted = join_all(calls)
            .await
            .iter()
            .filter(|response| response.status().is_success())
            .count();

        let stored: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM iam.user__organization WHERE organization__id = $1",
        )
        .bind(org)
        .fetch_one(&pool)
        .await
        .expect("count the members the organization ended up with");

        assert_eq!(
            stored,
            i64::from(MEMBERS_ALLOWED),
            "the organization is left holding more members than its plan allows"
        );
        assert_eq!(
            accepted,
            MEMBERS_ALLOWED as usize - 1,
            "more callers were told their invitation went through than the plan allows"
        );
    }

    /// The free-organizations-per-user limit already spends one slot on an organization
    /// the user belongs to, so this leaves room for exactly one of the concurrent
    /// creations below.
    const ORGS_ALLOWED: QuotaValue = 2;

    /// The free-organizations-per-user limit, held against creations arriving together.
    #[sqlx::test]
    async fn concurrent_creations_cannot_take_a_user_past_their_organization_limit(pool: PgPool) {
        let options = (*pool.connect_options()).clone();
        let pool = PgPoolOptions::new()
            .max_connections(CONCURRENT_CALLERS as u32 + 2)
            .connect_with(options)
            .await
            .expect("open a wider pool on the test database");

        let private_key = biscuit_auth::PrivateKey::new();

        let user = seed_user(&pool).await;
        // One organization already exists to the user's name, so a single further
        // creation is all the limit still permits.
        let org = seed_org(&pool, user).await;
        seed_membership(&pool, user, org, "editor").await;
        let user_token = issue_user_token(&pool, &private_key, user, org, "editor").await;

        let mut state = test_state(pool.clone(), private_key.clone(), None).await;
        state.quotas = Quotas::new(
            true,
            QuotaLimits {
                global_free_organizations_per_user_limit: ORGS_ALLOWED,
                global_members_per_organization_limit: QuotaValue::MAX,
                global_applications_per_organization_limit: QuotaValue::MAX,
                global_events_per_day_limit: QuotaValue::MAX,
                global_days_of_events_retention_limit: QuotaValue::MAX,
                global_subscriptions_per_application_limit: QuotaValue::MAX,
                global_event_types_per_application_limit: QuotaValue::MAX,
            },
        );

        let biscuit_auth = crate::middleware_biscuit::BiscuitAuth {
            db: pool.clone(),
            biscuit_private_key: private_key.clone(),
            master_api_key: None,
            enable_application_secret_compatibility: true,
        };

        let app = test::init_service(
            App::new().app_data(web::Data::new(state)).service(
                web::scope("/api/v1").service(
                    web::scope("/organizations")
                        .wrap(biscuit_auth)
                        .route("", web::post().to(super::create)),
                ),
            ),
        )
        .await;

        let app_ref = &app;
        let calls = (0..CONCURRENT_CALLERS).map(|i| {
            let request = test::TestRequest::post()
                .uri("/api/v1/organizations")
                .insert_header(("Authorization", format!("Bearer {user_token}")))
                .set_json(serde_json::json!({"name": format!("race-{i}")}))
                .to_request();
            test::call_service(app_ref, request)
        });

        let accepted = join_all(calls)
            .await
            .iter()
            .filter(|response| response.status().is_success())
            .count();

        let stored: i64 =
            sqlx::query_scalar("SELECT COUNT(*) FROM iam.organization WHERE created_by = $1")
                .bind(user)
                .fetch_one(&pool)
                .await
                .expect("count the organizations the user ended up creating");

        assert_eq!(
            stored,
            i64::from(ORGS_ALLOWED),
            "the user is left having created more organizations than the limit allows"
        );
        assert_eq!(
            accepted,
            ORGS_ALLOWED as usize - 1,
            "more callers were told their organization was created than the limit allows"
        );
    }

    /// Give an organization a paid plan so it stops counting as a free organization.
    async fn attach_plan(pool: &PgPool, org: Uuid) {
        let price_id = sqlx::query_scalar::<_, Uuid>(
            r#"
                WITH new_plan AS (
                    INSERT INTO pricing.plan (name, label)
                    VALUES ($1, 'Paid')
                    RETURNING plan__id
                )
                INSERT INTO pricing.price (plan__id, amount, time_basis)
                SELECT plan__id, 10, 'month' FROM new_plan
                RETURNING price__id
            "#,
        )
        .bind(format!("plan-{org}"))
        .fetch_one(pool)
        .await
        .expect("seed plan and price");

        sqlx::query("UPDATE iam.organization SET price__id = $1 WHERE organization__id = $2")
            .bind(price_id)
            .bind(org)
            .execute(pool)
            .await
            .expect("attach plan to org");
    }

    /// The cap counts the *free* organizations a user belongs to — not the ones they
    /// created, and not the ones carrying a plan. So two free memberships already
    /// exhaust a cap of two even when only one bears the user's `created_by` mark, and
    /// putting a plan on one of them frees a slot again.
    #[sqlx::test]
    async fn organization_cap_counts_only_free_memberships(pool: PgPool) {
        let quotas = Quotas::new(
            true,
            QuotaLimits {
                global_free_organizations_per_user_limit: 2,
                global_members_per_organization_limit: QuotaValue::MAX,
                global_applications_per_organization_limit: QuotaValue::MAX,
                global_events_per_day_limit: QuotaValue::MAX,
                global_days_of_events_retention_limit: QuotaValue::MAX,
                global_subscriptions_per_application_limit: QuotaValue::MAX,
                global_event_types_per_application_limit: QuotaValue::MAX,
            },
        );

        let user = seed_user(&pool).await;

        // One organization the user created, and one they were merely added to (created
        // by someone else): both free, both count.
        let own = seed_org(&pool, user).await;
        seed_membership(&pool, user, own, "editor").await;
        let joined = seed_org(&pool, seed_user(&pool).await).await;
        seed_membership(&pool, user, joined, "editor").await;

        let mut tx = pool.begin().await.expect("open transaction");
        let at_limit = quotas
            .enforce_free_organizations_per_user(&mut tx, &user)
            .await;
        tx.rollback().await.ok();
        assert!(
            matches!(
                at_limit,
                Err(crate::problems::Hook0Problem::TooManyOrganizationsPerUser(
                    _
                ))
            ),
            "two free memberships must already exhaust a cap of two"
        );

        // Attach a plan to the joined organization: it drops out of the free count, so
        // the user is back under the cap.
        attach_plan(&pool, joined).await;

        let mut tx = pool.begin().await.expect("open transaction");
        let under_limit = quotas
            .enforce_free_organizations_per_user(&mut tx, &user)
            .await;
        tx.rollback().await.ok();
        assert!(
            under_limit.is_ok(),
            "a plan-bearing organization must not count against the free-organization cap"
        );
    }
}

#[cfg(test)]
mod role_revocation_tests {
    use crate::google_ads::test_support::{
        issue_user_token, seed_membership, seed_org, seed_user, some_backend_waits_on_a_lock,
        test_state, unshared_pool,
    };
    use actix_web::body::MessageBody;
    use actix_web::dev::{ServiceFactory, ServiceRequest, ServiceResponse};
    use actix_web::{App, test, web};
    use sqlx::PgPool;

    /// The organization membership endpoints behind the real Biscuit middleware,
    /// routed as `app.rs` routes them.
    ///
    /// Nothing is borrowed from the arguments past this call (`use<>`), so the
    /// application is `'static`, as `test::init_service` requires.
    pub(super) async fn test_app(
        pool: &PgPool,
        private_key: &biscuit_auth::PrivateKey,
    ) -> App<
        impl ServiceFactory<
            ServiceRequest,
            Config = (),
            Response = ServiceResponse<impl MessageBody + use<>>,
            Error = actix_web::Error,
            InitError = (),
        > + use<>,
    > {
        let state = test_state(pool.clone(), private_key.clone(), None).await;
        let biscuit_auth = crate::middleware_biscuit::BiscuitAuth {
            db: pool.clone(),
            biscuit_private_key: private_key.clone(),
            master_api_key: None,
            enable_application_secret_compatibility: true,
        };

        App::new().app_data(web::Data::new(state)).service(
            web::scope("/api/v1").service(
                web::scope("/organizations").wrap(biscuit_auth).service(
                    web::resource("/{organization_id}/invite")
                        .route(web::post().to(super::invite))
                        .route(web::delete().to(super::revoke))
                        .route(web::put().to(super::edit_role)),
                ),
            ),
        )
    }

    /// Demoting a member must not leave their pre-demotion token usable on
    /// Editor-only endpoints (HOO-1741: a Biscuit freezes the role at emission,
    /// so authorization would keep honoring `Editor` until the token expires on
    /// its own). Replaying that token against `invite` — the persistent-backdoor
    /// vector — must be refused once the role changes.
    #[sqlx::test]
    async fn demotion_revokes_the_members_in_flight_token(pool: PgPool) {
        let private_key = biscuit_auth::PrivateKey::new();

        // An admin who performs the demotion, and the victim who gets demoted.
        // `edit_role` forbids acting on oneself, hence two distinct Editors.
        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let admin_token = issue_user_token(&pool, &private_key, admin, org, "editor").await;

        let victim = seed_user(&pool).await;
        seed_membership(&pool, victim, org, "editor").await;
        let victim_token = issue_user_token(&pool, &private_key, victim, org, "editor").await;

        // Distinct invitees for the before/after probes: reusing one would let a
        // duplicate-membership error masquerade as the post-fix refusal.
        let invitee_before = seed_user(&pool).await;
        let invitee_after = seed_user(&pool).await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;

        let invite = |token: &str, invitee: uuid::Uuid| {
            test::TestRequest::post()
                .uri(&format!("/api/v1/organizations/{org}/invite"))
                .insert_header(("Authorization", format!("Bearer {token}")))
                .set_json(serde_json::json!({
                    "email": format!("e2e-{invitee}@example.com"),
                    "role": "viewer",
                }))
                .to_request()
        };

        // Positive control: the victim's token really is an accepted Editor token
        // before the demotion, so a later refusal can only come from the demotion.
        let before = test::call_service(&app, invite(&victim_token, invitee_before)).await;
        assert!(
            before.status().is_success(),
            "victim's Editor token should be accepted before demotion, got {}",
            before.status()
        );

        // The admin demotes the victim to Viewer.
        let demote = test::TestRequest::put()
            .uri(&format!("/api/v1/organizations/{org}/invite"))
            .insert_header(("Authorization", format!("Bearer {admin_token}")))
            .set_json(serde_json::json!({"user_id": victim, "role": "viewer"}))
            .to_request();
        let demote_res = test::call_service(&app, demote).await;
        assert!(
            demote_res.status().is_success(),
            "the demotion itself should succeed, got {}",
            demote_res.status()
        );

        // Replaying the pre-demotion token on an Editor-only action must now be
        // refused. Before the fix it stayed accepted (the window this closes).
        let after = test::call_service(&app, invite(&victim_token, invitee_after)).await;
        assert_eq!(
            after.status(),
            actix_web::http::StatusCode::FORBIDDEN,
            "the pre-demotion token must be rejected after the role change"
        );
    }

    /// `edit_role` revokes every session of the target, across all their
    /// organizations. Naming a user who is not a member of the caller's
    /// organization must therefore be refused and leave that user's sessions alone,
    /// or any editor could log out anyone whose id they know.
    #[sqlx::test]
    async fn edit_role_on_a_non_member_is_refused_and_revokes_nothing(pool: PgPool) {
        let private_key = biscuit_auth::PrivateKey::new();

        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let admin_token = issue_user_token(&pool, &private_key, admin, org, "editor").await;

        // The outsider belongs to another organization only.
        let outsider = seed_user(&pool).await;
        let other_org = seed_org(&pool, outsider).await;
        seed_membership(&pool, outsider, other_org, "editor").await;
        let outsider_token =
            issue_user_token(&pool, &private_key, outsider, other_org, "editor").await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;

        let edit = test::TestRequest::put()
            .uri(&format!("/api/v1/organizations/{org}/invite"))
            .insert_header(("Authorization", format!("Bearer {admin_token}")))
            .set_json(serde_json::json!({"user_id": outsider, "role": "viewer"}))
            .to_request();
        let edit_res = test::call_service(&app, edit).await;
        assert_eq!(
            edit_res.status(),
            actix_web::http::StatusCode::NOT_FOUND,
            "editing the role of a non-member must be refused"
        );

        // The outsider's token is still accepted on their own organization.
        let invitee = seed_user(&pool).await;
        let invite = test::TestRequest::post()
            .uri(&format!("/api/v1/organizations/{other_org}/invite"))
            .insert_header(("Authorization", format!("Bearer {outsider_token}")))
            .set_json(serde_json::json!({
                "email": format!("e2e-{invitee}@example.com"),
                "role": "viewer",
            }))
            .to_request();
        let invite_res = test::call_service(&app, invite).await;
        assert!(
            invite_res.status().is_success(),
            "the outsider's session must survive a refused edit_role, got {}",
            invite_res.status()
        );
    }

    /// `revoke` revokes every session of the target, across all their
    /// organizations. Naming a user who is not a member of the caller's
    /// organization must therefore be refused and leave that user's sessions alone.
    #[sqlx::test]
    async fn revoke_on_a_non_member_is_refused_and_revokes_nothing(pool: PgPool) {
        let private_key = biscuit_auth::PrivateKey::new();

        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let admin_token = issue_user_token(&pool, &private_key, admin, org, "editor").await;

        // The outsider belongs to another organization only.
        let outsider = seed_user(&pool).await;
        let other_org = seed_org(&pool, outsider).await;
        seed_membership(&pool, outsider, other_org, "editor").await;
        let outsider_token =
            issue_user_token(&pool, &private_key, outsider, other_org, "editor").await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;

        let revoke = test::TestRequest::delete()
            .uri(&format!("/api/v1/organizations/{org}/invite"))
            .insert_header(("Authorization", format!("Bearer {admin_token}")))
            .set_json(serde_json::json!({"user_id": outsider}))
            .to_request();
        let revoke_res = test::call_service(&app, revoke).await;
        assert_eq!(
            revoke_res.status(),
            actix_web::http::StatusCode::NOT_FOUND,
            "revoking a non-member must be refused"
        );

        // The outsider's token is still accepted on their own organization.
        let invitee = seed_user(&pool).await;
        let invite = test::TestRequest::post()
            .uri(&format!("/api/v1/organizations/{other_org}/invite"))
            .insert_header(("Authorization", format!("Bearer {outsider_token}")))
            .set_json(serde_json::json!({
                "email": format!("e2e-{invitee}@example.com"),
                "role": "viewer",
            }))
            .to_request();
        let invite_res = test::call_service(&app, invite).await;
        assert!(
            invite_res.status().is_success(),
            "the outsider's session must survive a refused revoke, got {}",
            invite_res.status()
        );
    }

    /// Revoking a member must remove their membership and their in-flight token
    /// with it: a Biscuit freezes the role at emission, so the removed member would
    /// otherwise keep acting on the organization until the token expires.
    #[sqlx::test]
    async fn revoke_removes_the_member_and_their_in_flight_token(pool: PgPool) {
        let private_key = biscuit_auth::PrivateKey::new();

        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let admin_token = issue_user_token(&pool, &private_key, admin, org, "editor").await;

        let victim = seed_user(&pool).await;
        seed_membership(&pool, victim, org, "editor").await;
        let victim_token = issue_user_token(&pool, &private_key, victim, org, "editor").await;

        // Distinct invitees for the before/after probes: reusing one would let a
        // duplicate-membership error masquerade as the post-revocation refusal.
        let invitee_before = seed_user(&pool).await;
        let invitee_after = seed_user(&pool).await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;

        let invite = |token: &str, invitee: uuid::Uuid| {
            test::TestRequest::post()
                .uri(&format!("/api/v1/organizations/{org}/invite"))
                .insert_header(("Authorization", format!("Bearer {token}")))
                .set_json(serde_json::json!({
                    "email": format!("e2e-{invitee}@example.com"),
                    "role": "viewer",
                }))
                .to_request()
        };

        // Positive control: the victim's token really is accepted before the
        // revocation, so a later refusal can only come from the revocation.
        let before = test::call_service(&app, invite(&victim_token, invitee_before)).await;
        assert!(
            before.status().is_success(),
            "victim's Editor token should be accepted before revocation, got {}",
            before.status()
        );

        let revoke = test::TestRequest::delete()
            .uri(&format!("/api/v1/organizations/{org}/invite"))
            .insert_header(("Authorization", format!("Bearer {admin_token}")))
            .set_json(serde_json::json!({"user_id": victim}))
            .to_request();
        let revoke_res = test::call_service(&app, revoke).await;
        assert!(
            revoke_res.status().is_success(),
            "the revocation itself should succeed, got {}",
            revoke_res.status()
        );

        let still_member: bool = sqlx::query_scalar(
            "SELECT EXISTS (SELECT 1 FROM iam.user__organization WHERE user__id = $1 AND organization__id = $2)",
        )
        .bind(victim)
        .bind(org)
        .fetch_one(&pool)
        .await
        .expect("read membership");
        assert!(!still_member, "the membership must be gone");

        let after = test::call_service(&app, invite(&victim_token, invitee_after)).await;
        assert_eq!(
            after.status(),
            actix_web::http::StatusCode::FORBIDDEN,
            "the revoked member's token must be rejected"
        );
    }

    /// Fire `$request` while a deletion of `$victim` holds their user row, finish
    /// that deletion once the request waits on it, and return the request's
    /// status.
    ///
    /// A user deletion locks the user row first, then their memberships through
    /// `ON DELETE CASCADE`. A handler that locked the membership first and then
    /// waited on the user row would close a cycle with it, and Postgres would
    /// abort one side with `40P01`. A macro rather than a function because the
    /// type of an initialized actix test service is not nameable here.
    macro_rules! race_a_user_deletion {
        ($app:expr, $pool:expr, $victim:expr, $request:expr) => {{
            let mut deletion = $pool.begin().await.expect("begin user deletion");
            // What `DELETE FROM iam.user` locks before the cascade reaches the
            // memberships.
            sqlx::query(r#"SELECT 1 FROM iam."user" WHERE user__id = $1 FOR UPDATE"#)
                .bind($victim)
                .execute(&mut *deletion)
                .await
                .expect("lock the user row");

            let finish_deletion = async {
                let queued = some_backend_waits_on_a_lock(&$pool).await;
                let deleted = sqlx::query(r#"DELETE FROM iam."user" WHERE user__id = $1"#)
                    .bind($victim)
                    .execute(&mut *deletion)
                    .await
                    .map(|done| done.rows_affected());
                // Ends the transaction either way: Postgres answers the COMMIT of
                // an aborted transaction with a rollback.
                deletion.commit().await.expect("end the user deletion");
                (queued, deleted)
            };
            let (response, (queued, deleted)) =
                tokio::join!(test::call_service(&$app, $request), finish_deletion);

            assert!(
                queued,
                "the request must queue behind the user deletion in progress"
            );
            assert_eq!(
                deleted.expect("the user deletion must not deadlock against the request"),
                1,
                "the user deletion must go through"
            );
            response.status()
        }};
    }

    /// `edit_role` locks the target's user row before their membership, in the
    /// order a user deletion takes them, so the two queue one behind the other
    /// instead of deadlocking.
    #[sqlx::test]
    async fn edit_role_racing_a_user_deletion_queues_behind_it(pool: PgPool) {
        let pool = unshared_pool(&pool).await;
        let private_key = biscuit_auth::PrivateKey::new();

        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let admin_token = issue_user_token(&pool, &private_key, admin, org, "editor").await;

        let victim = seed_user(&pool).await;
        seed_membership(&pool, victim, org, "editor").await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;

        let edit = test::TestRequest::put()
            .uri(&format!("/api/v1/organizations/{org}/invite"))
            .insert_header(("Authorization", format!("Bearer {admin_token}")))
            .set_json(serde_json::json!({"user_id": victim, "role": "viewer"}))
            .to_request();
        let status = race_a_user_deletion!(app, pool, victim, edit);

        assert_eq!(
            status,
            actix_web::http::StatusCode::NOT_FOUND,
            "once the user is gone, there is no membership left to edit"
        );
    }

    /// `revoke` locks the target's user row before their membership, in the order
    /// a user deletion takes them, so the two queue one behind the other instead
    /// of deadlocking.
    #[sqlx::test]
    async fn revoke_racing_a_user_deletion_queues_behind_it(pool: PgPool) {
        let pool = unshared_pool(&pool).await;
        let private_key = biscuit_auth::PrivateKey::new();

        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let admin_token = issue_user_token(&pool, &private_key, admin, org, "editor").await;

        let victim = seed_user(&pool).await;
        seed_membership(&pool, victim, org, "editor").await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;

        let revoke = test::TestRequest::delete()
            .uri(&format!("/api/v1/organizations/{org}/invite"))
            .insert_header(("Authorization", format!("Bearer {admin_token}")))
            .set_json(serde_json::json!({"user_id": victim}))
            .to_request();
        let status = race_a_user_deletion!(app, pool, victim, revoke);

        assert_eq!(
            status,
            actix_web::http::StatusCode::NOT_FOUND,
            "once the user is gone, there is no membership left to revoke"
        );
    }
}

#[cfg(test)]
mod invitation_matching_tests {
    use super::role_revocation_tests::test_app;
    use crate::google_ads::test_support::{
        ADDRESSES_ON_DISTINCT_DOMAINS, issue_user_token, seed_membership, seed_org, seed_user,
        seed_user_with_email,
    };
    use actix_web::{http::StatusCode, test};
    use sqlx::PgPool;
    use uuid::Uuid;

    /// Invite `$email` as a viewer and return the response status and the `id`
    /// of the problem it carries (empty when the response is not a problem).
    macro_rules! invite {
        ($app:expr, $token:expr, $organization:expr, $email:expr) => {{
            let request = test::TestRequest::post()
                .uri(&format!("/api/v1/organizations/{}/invite", $organization))
                .insert_header(("Authorization", format!("Bearer {}", $token)))
                .set_json(serde_json::json!({"email": $email, "role": "viewer"}))
                .to_request();
            let response = test::call_service(&$app, request).await;
            let status = response.status();
            let body: serde_json::Value = test::read_body_json(response).await;
            (
                status,
                body["id"].as_str().unwrap_or_default().to_owned(),
            )
        }};
    }

    async fn is_member(pool: &PgPool, user_id: Uuid, organization_id: Uuid) -> bool {
        sqlx::query_scalar(
            r#"
                SELECT EXISTS (
                    SELECT 1
                    FROM iam.user__organization
                    WHERE user__id = $1 AND organization__id = $2
                )
            "#,
        )
        .bind(user_id)
        .bind(organization_id)
        .fetch_one(pool)
        .await
        .expect("read the membership")
    }

    #[sqlx::test]
    async fn an_invitation_ignores_the_case_of_ascii_letters(pool: PgPool) {
        let private_key = biscuit_auth::PrivateKey::new();
        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let token = issue_user_token(&pool, &private_key, admin, org, "editor").await;
        let invitee = seed_user_with_email(&pool, "Jane.Doe@Example.com").await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;
        let (status, problem) = invite!(app, token, org, "jane.doe@EXAMPLE.com");

        assert_eq!(status, StatusCode::OK, "the invitation failed: {problem}");
        assert!(is_member(&pool, invitee, org).await);
    }

    /// An invitation goes to the address that was typed, or to nobody.
    #[sqlx::test]
    async fn an_invitation_does_not_match_an_address_on_another_domain(pool: PgPool) {
        let private_key = biscuit_auth::PrivateKey::new();
        let admin = seed_user(&pool).await;
        let org = seed_org(&pool, admin).await;
        seed_membership(&pool, admin, org, "editor").await;
        let token = issue_user_token(&pool, &private_key, admin, org, "editor").await;

        let app = test::init_service(test_app(&pool, &private_key).await).await;
        for (registered, invited) in ADDRESSES_ON_DISTINCT_DOMAINS {
            let user = seed_user_with_email(&pool, registered).await;

            let (status, problem) = invite!(app, token, org, invited);

            assert_eq!(
                (status, problem.as_str()),
                (StatusCode::NOT_FOUND, "InvitedUserDoesNotExist"),
                "nobody registered {invited}"
            );
            assert!(
                !is_member(&pool, user, org).await,
                "{registered} was not invited"
            );
        }
    }
}

#[cfg(test)]
mod same_day_deletion_tests {
    use crate::google_ads::test_support::{
        issue_user_token, seed_event, seed_membership, seed_org, seed_user, test_state,
    };
    use crate::quotas::{QuotaLimits, QuotaValue, Quotas};
    use actix_web::http::StatusCode;
    use actix_web::{App, test, web};
    use sqlx::PgPool;

    /// Deleting a free organization takes its events with it (the foreign keys cascade) and frees a
    /// free-organization slot for its owner. If that were allowed on a day its applications received
    /// events, deleting and recreating the organization would hand out a fresh daily allowance as
    /// often as one likes. So it is refused until the next day, deleted applications included, and
    /// allowed again once their events are from a previous day.
    ///
    /// Driven through the real endpoint and middleware against a real Postgres.
    #[sqlx::test]
    async fn a_free_organization_whose_applications_received_events_today_cannot_be_deleted(
        pool: PgPool,
    ) {
        let private_key = biscuit_auth::PrivateKey::new();

        let user = seed_user(&pool).await;
        let org = seed_org(&pool, user).await;
        seed_membership(&pool, user, org, "editor").await;
        let user_token = issue_user_token(&pool, &private_key, user, org, "editor").await;

        // The organization's only application received an event today, then was deleted: nothing
        // live is left in the organization.
        let (application_id, event_id) = seed_event(&pool, org).await;
        sqlx::query(
            "UPDATE event.application SET deleted_at = statement_timestamp() WHERE application__id = $1",
        )
        .bind(application_id)
        .execute(&pool)
        .await
        .expect("soft-delete the application");

        let mut state = test_state(pool.clone(), private_key.clone(), None).await;
        state.quotas = Quotas::new(
            true,
            QuotaLimits {
                global_free_organizations_per_user_limit: QuotaValue::MAX,
                global_applications_per_organization_limit: QuotaValue::MAX,
                global_members_per_organization_limit: QuotaValue::MAX,
                global_events_per_day_limit: QuotaValue::MAX,
                global_days_of_events_retention_limit: QuotaValue::MAX,
                global_subscriptions_per_application_limit: QuotaValue::MAX,
                global_event_types_per_application_limit: QuotaValue::MAX,
            },
        );
        state.enable_quota_enforcement = true;

        let biscuit_auth = crate::middleware_biscuit::BiscuitAuth {
            db: pool.clone(),
            biscuit_private_key: private_key.clone(),
            master_api_key: None,
            enable_application_secret_compatibility: true,
        };

        let app = test::init_service(
            App::new().app_data(web::Data::new(state)).service(
                web::scope("/api/v1").service(
                    web::scope("/organizations")
                        .wrap(biscuit_auth)
                        .route("/{organization_id}", web::delete().to(super::delete)),
                ),
            ),
        )
        .await;

        let delete_organization = || {
            test::TestRequest::delete()
                .uri(&format!("/api/v1/organizations/{org}"))
                .insert_header(("Authorization", format!("Bearer {user_token}")))
                .to_request()
        };
        let organization_exists = || async {
            sqlx::query_scalar::<_, bool>(
                "SELECT EXISTS (SELECT 1 FROM iam.organization WHERE organization__id = $1)",
            )
            .bind(org)
            .fetch_one(&pool)
            .await
            .expect("look the organization up")
        };

        let refused = test::call_service(&app, delete_organization()).await;
        assert_eq!(
            refused.status(),
            StatusCode::CONFLICT,
            "a free organization whose applications received events today must not be deletable"
        );
        let problem: serde_json::Value = test::read_body_json(refused).await;
        assert_eq!(
            problem["id"], "OrganizationIsNotEmpty",
            "the refusal is reported as the organization not being empty"
        );
        assert!(
            organization_exists().await,
            "the organization must still exist after a refused deletion"
        );

        // From the next day on, the event no longer belongs to today's allowance.
        sqlx::query(
            "UPDATE event.event SET received_at = statement_timestamp() - interval '1 day' WHERE event__id = $1",
        )
        .bind(event_id)
        .execute(&pool)
        .await
        .expect("move the event to yesterday");

        let accepted = test::call_service(&app, delete_organization()).await;
        assert_eq!(
            accepted.status(),
            StatusCode::NO_CONTENT,
            "once its events are from a previous day, the organization must be deletable"
        );
        assert!(
            !organization_exists().await,
            "the organization must be gone after an accepted deletion"
        );
    }
}
