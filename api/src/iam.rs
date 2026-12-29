use biscuit_auth::builder::{Fact, MapKey, Term};
use biscuit_auth::builder_ext::AuthorizerExt;
use biscuit_auth::macros::{authorizer, authorizer_merge, biscuit, fact, rule};
use biscuit_auth::{AuthorizerLimits, Biscuit, PrivateKey};
use chrono::{DateTime, Utc};
use paperclip::v2::schema::TypedData;
use serde::Serialize;
use sqlx::{PgPool, Postgres, Transaction, query, query_scalar};

use crate::problems::Hook0Problem;
use std::collections::{BTreeMap, BTreeSet, HashMap};
use std::str::FromStr;
use std::time::{Duration, Instant, SystemTime};
use strum::{AsRefStr, EnumIter, EnumString, VariantNames};
use tracing::{error, trace, warn};
use uuid::Uuid;

use crate::opentelemetry::report_authorizer_duration;

#[cfg(feature = "migrate-users-from-keycloak")]
const GROUP_SEP: &str = "/";
#[cfg(feature = "migrate-users-from-keycloak")]
const ORGA_GROUP_PREFIX: &str = "orga_";
#[cfg(feature = "migrate-users-from-keycloak")]
const ROLE_GROUP_PREFIX: &str = "role_";

#[cfg(feature = "migrate-users-from-keycloak")]
static KC_GROUP_PATH_RE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| {
    regex::Regex::new(&format!(
        "^{}{}([0-9a-f-]+)(?:{}([0-9a-zA-Z_]+))?$",
        regex::escape(GROUP_SEP),
        regex::escape(ORGA_GROUP_PREFIX),
        regex::escape(GROUP_SEP)
    ))
    .unwrap()
});

/// Look up the organization owning an application, surfacing DB errors to the
/// caller. A transient DB failure (e.g. pool exhaustion under load) must NOT be
/// confused with "application not found": `Ok(None)` means the application is
/// genuinely absent, `Err(_)` means the lookup itself failed.
pub async fn get_owner_organization_or_db_error(
    db: &PgPool,
    application_id: &Uuid,
) -> Result<Option<Uuid>, sqlx::Error> {
    query_scalar!(
        "SELECT organization__id AS id FROM event.application WHERE application__id = $1 AND deleted_at IS NULL",
        application_id
    )
    .fetch_optional(db)
    .await
}

/// Convenience wrapper that collapses any DB error to `None`. Kept for callers
/// that only need a best-effort lookup; the authorization path uses
/// [`get_owner_organization_or_db_error`] instead so a DB hiccup never silently
/// becomes a 403.
pub async fn get_owner_organization(db: &PgPool, application_id: &Uuid) -> Option<Uuid> {
    get_owner_organization_or_db_error(db, application_id)
        .await
        .unwrap_or(None)
}

/// Take the lock that orders every change to a user's set of session tokens
/// (`user_access` + `refresh`).
///
/// Every transaction that mints session tokens for a user or revokes them calls
/// this first, then re-checks under the lock whatever it checked before taking
/// it. Two such transactions for the same user therefore run one after the
/// other, and the second one sees what the first committed:
/// - a revocation that waited for a mint also expires the tokens that mint wrote;
/// - a mint that waited for a revocation re-checks the credential it was about
///   to honor, and refuses if the revocation spent or replaced it; whatever it
///   does mint carries the roles the revocation left.
///
/// The lock is `FOR NO KEY UPDATE` on the user's row:
/// - it conflicts with itself and with a plain `UPDATE` of that row, so a
///   password write is ordered against mints as soon as it touches the row;
/// - it does not conflict with the `FOR KEY SHARE` lock that foreign key checks
///   take, so inserts referencing the user (its tokens included) are not blocked;
/// - it is the lock a mint's own `UPDATE … SET last_login` takes later anyway,
///   so a mint never has to upgrade it, which could deadlock two mints of the
///   same user.
///
/// Rules for callers:
/// - Run it as its own statement, before reading or writing tokens. Under READ
///   COMMITTED every statement takes a fresh snapshot, so the statements after
///   this one see everything committed while it waited. Folding the lock into
///   the statement that writes the tokens (a CTE, for instance) would keep the
///   snapshot taken before the wait, and miss what was committed during it.
/// - Lock the user row before any membership or token row of that user.
///   Deleting a user locks its row first, then its memberships and tokens
///   through `ON DELETE CASCADE` (see `unverified_users_cleanup`): a transaction
///   that locked one of those first and then waited for the user row would close
///   a cycle with it. Callers acting on a membership take this lock through
///   [`lock_member_sessions`], before touching the membership.
/// - Never hold it across password hashing: verify first, then compare the
///   stored hash under the lock.
///
/// The wait is bounded by [`crate::quotas::LOCK_TIMEOUT`]. Past it the statement
/// fails with `55P03`, which answers a retryable `503`. That holds only while
/// `DB_STATEMENT_TIMEOUT` is unset or longer than `LOCK_TIMEOUT`, which `main`
/// warns about at startup: otherwise the statement timeout fires first and
/// cancels the wait with `57014`, which answers a `500`.
///
/// A user that does not exist has no row to lock and no tokens to protect: the
/// call then simply locks nothing.
pub async fn lock_user_sessions(
    tx: &mut Transaction<'_, Postgres>,
    user_id: &Uuid,
) -> Result<(), sqlx::Error> {
    crate::quotas::Quotas::set_lock_timeout(tx).await?;

    query_scalar!(
        r#"
            SELECT user__id
            FROM iam."user"
            WHERE user__id = $1
            FOR NO KEY UPDATE
        "#,
        user_id,
    )
    .fetch_optional(&mut **tx)
    .await?;

    Ok(())
}

/// Take [`lock_user_sessions`] for a user acting on one of their memberships,
/// before that membership is touched. Returns whether the user is a member of
/// `organization_id`: the lock is taken only then.
///
/// Gating on membership keeps naming an arbitrary user id from locking that
/// account: the caller is authorized on `organization_id`, not on the user, so
/// it may only make the sessions of that organization's members wait.
///
/// Only the user row is locked; the membership is read, not locked, and may still
/// change before the caller writes it. The caller's own `UPDATE` or `DELETE` of
/// the membership, and the row count it reports, stays the authoritative
/// membership check.
pub async fn lock_member_sessions(
    tx: &mut Transaction<'_, Postgres>,
    user_id: &Uuid,
    organization_id: &Uuid,
) -> Result<bool, sqlx::Error> {
    crate::quotas::Quotas::set_lock_timeout(tx).await?;

    let locked = query_scalar!(
        r#"
            SELECT user__id
            FROM iam."user"
            WHERE user__id = $1
                AND EXISTS (
                    SELECT 1
                    FROM iam.user__organization
                    WHERE user__id = $1
                        AND organization__id = $2
                )
            FOR NO KEY UPDATE
        "#,
        user_id,
        organization_id,
    )
    .fetch_optional(&mut **tx)
    .await?;

    Ok(locked.is_some())
}

/// Expire every in-flight *session* token (`user_access` + `refresh`) held by a
/// user, so the next request re-derives their authorization from the database
/// instead of a stale, already-signed token.
///
/// Used whenever all of a user's sessions must end: their password is changed
/// or reset, or one of their memberships is removed or changes role.
///
/// Service tokens (`service_access`) are deliberately left untouched: they are
/// organization-scoped API credentials, independent of any member's role, and a
/// role change on a person must not silently break another org's automation.
///
/// # Why this exists
/// A user access token freezes the member's `organization_role` as a signed
/// Biscuit fact at emission time (see [`create_user_access_token`]).
/// Authorization then reads that frozen fact and never re-reads the live
/// `iam.user__organization` row. So without this call, demoting a member
/// (Editor→Viewer) or removing them entirely stays ineffective until their token
/// expires on its own — up to `USER_ACCESS_TOKEN_EXPIRATION` — during which the
/// old privilege remains usable. Expiring the rows here makes the Biscuit
/// middleware reject the stale token on its very next request (it requires a
/// non-expired `iam.token` row for the presented `revocation_id`); a subsequent
/// refresh or login re-mints a token carrying the current roles.
///
/// Trade-off: the access token spans all of the user's organizations, so this
/// forces a re-login across every org they belong to, not just the one whose
/// role changed. That is the accepted cost of closing the window using the
/// existing revocation path (zero per-request overhead) rather than a live
/// database check on every privileged call.
///
/// Caller note: run this in the same transaction as the role mutation so the two
/// commit together — a committed demotion whose token revocation was rolled back
/// would leave the very window this closes.
///
/// Takes [`lock_user_sessions`] first, so tokens a concurrent mint is writing
/// are expired too rather than left behind.
pub async fn revoke_user_session_tokens(
    tx: &mut Transaction<'_, Postgres>,
    user_id: &Uuid,
) -> Result<(), sqlx::Error> {
    lock_user_sessions(tx, user_id).await?;

    query!(
        "
            UPDATE iam.token
            SET expired_at = statement_timestamp()
            WHERE user__id = $1
                AND type IN ('user_access', 'refresh')
                AND (expired_at IS NULL OR expired_at > statement_timestamp())
        ",
        user_id,
    )
    .execute(&mut **tx)
    .await?;
    Ok(())
}

/// Expire the session tokens of one session of a user: what logging out does.
/// The user's other sessions are left alone.
///
/// Takes [`lock_user_sessions`] first, so tokens a concurrent refresh of that
/// session is writing are expired too rather than left behind.
pub async fn revoke_session_tokens(
    tx: &mut Transaction<'_, Postgres>,
    user_id: &Uuid,
    session_id: &Uuid,
) -> Result<(), sqlx::Error> {
    lock_user_sessions(tx, user_id).await?;

    query!(
        "
            UPDATE iam.token
            SET expired_at = statement_timestamp()
            WHERE user__id = $1
                AND session_id = $2
                AND type IN ('user_access', 'refresh')
                AND expired_at > statement_timestamp()
        ",
        user_id,
        session_id,
    )
    .execute(&mut **tx)
    .await?;
    Ok(())
}

#[derive(
    Debug,
    Clone,
    Copy,
    PartialEq,
    Eq,
    PartialOrd,
    Ord,
    Default,
    strum::Display,
    EnumString,
    EnumIter,
    VariantNames,
    AsRefStr,
)]
#[strum(serialize_all = "snake_case")]
pub enum Role {
    #[default]
    Viewer,
    Editor,
}

impl TypedData for Role {
    fn data_type() -> paperclip::v2::models::DataType {
        paperclip::v2::models::DataType::String
    }

    fn format() -> Option<paperclip::v2::models::DataTypeFormat> {
        None
    }
}

impl Serialize for Role {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: serde::Serializer,
    {
        serializer.serialize_str(self.to_string().as_str())
    }
}

impl Role {
    #[cfg(feature = "migrate-users-from-keycloak")]
    pub fn from_string_with_prefix(str: &str) -> Option<Self> {
        str.strip_prefix(ROLE_GROUP_PREFIX)
            .and_then(|s| Self::from_str(s).ok())
    }
}

#[cfg(feature = "migrate-users-from-keycloak")]
pub fn kc_group_paths_to_roles(groups: &[String]) -> std::collections::HashMap<Uuid, Role> {
    let mut organizations = std::collections::HashMap::new();

    for str in groups {
        let matches = KC_GROUP_PATH_RE.captures(str);
        if let Some(m) = matches {
            let org_id_str = m.get(1).unwrap().as_str();
            let role = m
                .get(2)
                .map(|regex_match| regex_match.as_str())
                .and_then(Role::from_string_with_prefix)
                .unwrap_or_default();
            if let Ok(org_id) = Uuid::from_str(org_id_str) {
                organizations.insert(org_id, role);
            }
        }
    }

    organizations
}

#[derive(Debug, Clone)]
pub struct RootToken {
    #[allow(dead_code)]
    pub biscuit: Biscuit,
    pub serialized_biscuit: String,
    pub revocation_id: Vec<u8>,
    pub expired_at: Option<DateTime<Utc>>,
}

const USER_ACCESS_TOKEN_VERSION: i64 = 1;
const USER_ACCESS_TOKEN_EXPIRATION: Duration = Duration::from_secs(60 * 5);

#[allow(clippy::too_many_arguments)]
pub fn create_user_access_token(
    private_key: &PrivateKey,
    token_id: Uuid,
    session_id: Uuid,
    user_id: Uuid,
    email: &str,
    first_name: &str,
    last_name: &str,
    roles: Vec<(Uuid, String)>,
) -> Result<RootToken, biscuit_auth::error::Token> {
    let created_at = SystemTime::now();
    let expired_at = created_at + USER_ACCESS_TOKEN_EXPIRATION;

    let biscuit = {
        let mut biscuit = biscuit!(
            r#"
                type("user_access");
                version({USER_ACCESS_TOKEN_VERSION});
                session_id({session_id});
                token_id({token_id});
                created_at({created_at});
                user_id({user_id});
                email({email});
                first_name({first_name});
                last_name({last_name});

                check if time($t), $t < {expired_at};
            "#,
        );
        for (organization_id, role) in roles {
            biscuit = biscuit.fact(fact!("organization_role({organization_id}, {role})"))?;
        }
        biscuit.build(private_key)?
    };
    let serialized_biscuit = biscuit.to_base64()?;
    let revocation_id = biscuit
        .revocation_identifiers()
        .first()
        .map(|rid| rid.to_owned())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(RootToken {
        biscuit,
        serialized_biscuit,
        revocation_id,
        expired_at: Some(DateTime::from(expired_at)),
    })
}

const REFRESH_TOKEN_VERSION: i64 = 1;
const REFRESH_TOKEN_EXPIRATION: Duration = Duration::from_secs(60 * 30);

pub fn create_refresh_token(
    private_key: &PrivateKey,
    token_id: Uuid,
    session_id: Uuid,
    user_id: Uuid,
) -> Result<RootToken, biscuit_auth::error::Token> {
    let created_at = SystemTime::now();
    let expired_at = created_at + REFRESH_TOKEN_EXPIRATION;

    let biscuit = biscuit!(
        r#"
            type("refresh");
            version({REFRESH_TOKEN_VERSION});
            token_id({token_id});
            session_id({session_id});
            user_id({user_id});
            created_at({created_at});

            check if time($t), $t < {expired_at};
        "#,
    )
    .build(private_key)?;
    let serialized_biscuit = biscuit.to_base64()?;
    let revocation_id = biscuit
        .revocation_identifiers()
        .first()
        .map(|rid| rid.to_owned())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(RootToken {
        biscuit,
        serialized_biscuit,
        revocation_id,
        expired_at: Some(DateTime::from(expired_at)),
    })
}

const SERVICE_ACCESS_TOKEN_VERSION: i64 = 1;

pub fn create_service_access_token(
    private_key: &PrivateKey,
    token_id: Uuid,
    organization_id: Uuid,
) -> Result<RootToken, biscuit_auth::error::Token> {
    let created_at = SystemTime::now();

    let biscuit = biscuit!(
        r#"
            type("service_access");
            version({SERVICE_ACCESS_TOKEN_VERSION});
            token_id({token_id});
            created_at({created_at});
            organization_id({organization_id});
        "#,
    )
    .build(private_key)?;
    let serialized_biscuit = biscuit.to_base64()?;
    let revocation_id = biscuit
        .revocation_identifiers()
        .first()
        .map(|rid| rid.to_owned())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(RootToken {
        biscuit,
        serialized_biscuit,
        revocation_id,
        expired_at: None,
    })
}

/// How long the per-request Biscuit derived from an application secret stays
/// valid, counted from the moment the middleware builds it.
///
/// This Biscuit never leaves the server: it lives in the request extensions and
/// dies with the request, so its expiration is only a backstop, not what keeps
/// a revoked secret out (the secret is looked up again on every request). The
/// window must cover everything between the middleware and the handler's
/// authorization: reading the request body, then the database lookup of the
/// application's owner organization that `authorize_for_application` runs
/// before the authorizer evaluates `time()`. One second was not enough: on a
/// contended database that lookup alone exceeds it and a valid secret got a 403.
#[cfg(feature = "application-secret-compatibility")]
pub const APPLICATION_SECRET_BISCUIT_LIFETIME: Duration = Duration::from_secs(60);

/// Builds the Biscuit that stands in for an application secret during one
/// request: a service access token of the secret's organization, restricted to
/// the secret's application and expiring `APPLICATION_SECRET_BISCUIT_LIFETIME`
/// after `issued_at`.
#[cfg(feature = "application-secret-compatibility")]
pub fn create_application_secret_access_token(
    private_key: &PrivateKey,
    organization_id: Uuid,
    application_id: Uuid,
    issued_at: SystemTime,
) -> Result<Biscuit, biscuit_auth::error::Token> {
    use biscuit_auth::builder::BlockBuilder;
    use biscuit_auth::builder_ext::BuilderExt;

    let root_token = create_service_access_token(private_key, Uuid::nil(), organization_id)?;
    root_token.biscuit.append(
        BlockBuilder::new()
            .check(biscuit_auth::macros::check!(
                "check if application_id({application_id})"
            ))?
            .check_expiration_date(issued_at + APPLICATION_SECRET_BISCUIT_LIFETIME),
    )
}

const EMAIL_VERIFICATION_TOKEN_VERSION: i64 = 1;
// 24 hours: an email read a few hours late must still lead to a usable account.
// Single use is not enforced by this expiration but by the handler, which only
// flips `email_verified_at` while it is still NULL, so a longer-lived token
// stays one-shot.
const EMAIL_VERIFICATION_TOKEN_EXPIRATION: Duration = Duration::from_secs(60 * 60 * 24);

pub fn create_email_verification_token(
    private_key: &PrivateKey,
    user_id: Uuid,
) -> Result<RootToken, biscuit_auth::error::Token> {
    let created_at = SystemTime::now();

    let expired_at = created_at + EMAIL_VERIFICATION_TOKEN_EXPIRATION;

    let biscuit = biscuit!(
        r#"
            type("email_verification");
            version({EMAIL_VERIFICATION_TOKEN_VERSION});
            user_id({user_id});
            created_at({created_at});
            expired_at({expired_at});
        "#,
    )
    .build(private_key)?;
    let serialized_biscuit = biscuit.to_base64()?;
    let revocation_id = biscuit
        .revocation_identifiers()
        .first()
        .map(|rid| rid.to_owned())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(RootToken {
        biscuit,
        serialized_biscuit,
        revocation_id,
        expired_at: Some(DateTime::from(expired_at)),
    })
}

const REACTIVATION_UNSUBSCRIBE_TOKEN_VERSION: i64 = 1;
/// Long-lived on purpose: this token only ever turns reminders OFF, and it has
/// to keep working whenever the recipient gets round to reading the email. A
/// short window would be the one failure mode that matters here — an opt-out
/// link that no longer opts out.
const REACTIVATION_UNSUBSCRIBE_TOKEN_EXPIRATION: Duration = Duration::from_secs(60 * 60 * 24 * 365);

/// Mint the token carried by the unsubscribe link in reactivation emails. It
/// grants exactly one thing: stopping this user's onboarding reminders. It is
/// not a session and cannot authorize anything else.
pub fn create_reactivation_unsubscribe_token(
    private_key: &PrivateKey,
    user_id: Uuid,
) -> Result<RootToken, biscuit_auth::error::Token> {
    let created_at = SystemTime::now();
    let expired_at = created_at + REACTIVATION_UNSUBSCRIBE_TOKEN_EXPIRATION;

    let biscuit = biscuit!(
        r#"
            type("reactivation_unsubscribe");
            version({REACTIVATION_UNSUBSCRIBE_TOKEN_VERSION});
            user_id({user_id});
            created_at({created_at});
            expired_at({expired_at});
        "#,
    )
    .build(private_key)?;
    let serialized_biscuit = biscuit.to_base64()?;
    let revocation_id = biscuit
        .revocation_identifiers()
        .first()
        .map(|rid| rid.to_owned())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(RootToken {
        biscuit,
        serialized_biscuit,
        revocation_id,
        expired_at: Some(DateTime::from(expired_at)),
    })
}

/// Version 1 carried nothing but the user it was minted for, so a link could be
/// replayed for as long as it was valid and issuing a new one retired nothing.
/// Version 2 carries the account's `password_reset_nonce`, which every password
/// write rotates. The old version is deliberately not accepted alongside it:
/// keeping it would leave the links already in circulation replayable, which is
/// the whole of what the nonce is there to stop.
const RESET_PASSWORD_TOKEN_VERSION: i64 = 2;

/// How long a reset link stays usable. Read by the mail templates so what the
/// message announces cannot drift away from what the server enforces.
pub const RESET_PASSWORD_TOKEN_EXPIRATION: Duration = Duration::from_secs(60 * 30);

pub fn create_reset_password_token(
    private_key: &PrivateKey,
    user_id: Uuid,
    nonce: Uuid,
) -> Result<RootToken, biscuit_auth::error::Token> {
    let created_at = SystemTime::now();
    let expired_at = created_at + RESET_PASSWORD_TOKEN_EXPIRATION;

    let biscuit = biscuit!(
        r#"
            type("password_reset");
            version({RESET_PASSWORD_TOKEN_VERSION});
            user_id({user_id});
            nonce({nonce});
            created_at({created_at});
            expired_at({expired_at});
        "#,
    )
    .build(private_key)?;
    let serialized_biscuit = biscuit.to_base64()?;
    let revocation_id = biscuit
        .revocation_identifiers()
        .first()
        .map(|rid| rid.to_owned())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(RootToken {
        biscuit,
        serialized_biscuit,
        revocation_id,
        expired_at: Some(DateTime::from(expired_at)),
    })
}

pub fn create_master_access_token(
    private_key: &PrivateKey,
) -> Result<Biscuit, biscuit_auth::error::Token> {
    let created_at = SystemTime::now();

    let biscuit = biscuit!(
        r#"
            type("master_access");
            created_at({created_at});
        "#,
    )
    .build(private_key)?;

    Ok(biscuit)
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(strum::EnumDiscriminants))]
#[cfg_attr(test, strum_discriminants(name(ActionKind), derive(EnumIter)))]
pub enum Action<'a> {
    #[cfg(test)]
    TestSimple,
    #[cfg(test)]
    TestWithApplication {
        application_id: &'a Uuid,
    },
    #[cfg(test)]
    TestNoOrganization,
    //
    AuthLogout,
    AuthChangePassword,
    //
    OrganizationList,
    OrganizationCreate,
    OrganizationGet,
    OrganizationEdit,
    OrganizationInvite,
    OrganizationRevoke,
    OrganizationEditRole,
    OrganizationDelete,
    //
    ServiceTokenList,
    ServiceTokenCreate,
    ServiceTokenGet,
    ServiceTokenEdit {
        service_token_id: &'a Uuid,
    },
    ServiceTokenDelete {
        service_token_id: &'a Uuid,
    },
    //
    ApplicationList,
    ApplicationCreate,
    ApplicationGet {
        application_id: &'a Uuid,
    },
    ApplicationEdit {
        application_id: &'a Uuid,
    },
    ApplicationDelete {
        application_id: &'a Uuid,
    },
    //
    #[cfg(feature = "application-secret-compatibility")]
    ApplicationSecretList {
        application_id: &'a Uuid,
    },
    #[cfg(feature = "application-secret-compatibility")]
    ApplicationSecretCreate {
        application_id: &'a Uuid,
    },
    #[cfg(feature = "application-secret-compatibility")]
    ApplicationSecretEdit {
        application_id: &'a Uuid,
    },
    #[cfg(feature = "application-secret-compatibility")]
    ApplicationSecretDelete {
        application_id: &'a Uuid,
    },
    //
    EventTypeList {
        application_id: &'a Uuid,
    },
    EventTypeCreate {
        application_id: &'a Uuid,
    },
    EventTypeGet {
        application_id: &'a Uuid,
    },
    EventTypeDelete {
        application_id: &'a Uuid,
    },
    //
    SubscriptionList {
        application_id: &'a Uuid,
    },
    SubscriptionCreate {
        application_id: &'a Uuid,
        labels: &'a HashMap<String, String>,
    },
    SubscriptionGet {
        application_id: &'a Uuid,
        subscription_id: &'a Uuid,
    },
    SubscriptionEdit {
        application_id: &'a Uuid,
        subscription_id: &'a Uuid,
    },
    SubscriptionDelete {
        application_id: &'a Uuid,
        subscription_id: &'a Uuid,
    },
    //
    EventList {
        application_id: &'a Uuid,
    },
    EventGet {
        application_id: &'a Uuid,
    },
    EventIngest {
        application_id: &'a Uuid,
    },
    EventReplay {
        application_id: &'a Uuid,
    },
    //
    RequestAttemptList {
        application_id: &'a Uuid,
        event_type_names: &'a [String],
    },
    RequestAttemptGet {
        application_id: &'a Uuid,
    },
    //
    ResponseGet {
        application_id: &'a Uuid,
    },
    //
    EventsPerDayApplication {
        application_id: &'a Uuid,
    },
    EventsPerDayOrganization,
}

impl Action<'_> {
    fn action_name(&self) -> &'static str {
        match self {
            #[cfg(test)]
            Self::TestSimple => "test:simple",
            #[cfg(test)]
            Self::TestWithApplication { .. } => "test:with_application",
            #[cfg(test)]
            Self::TestNoOrganization => "test:no_organization",
            //
            Self::AuthLogout => "auth:logout",
            Self::AuthChangePassword => "auth:change_password",
            //
            Self::OrganizationList => "organization:list",
            Self::OrganizationCreate => "organization:create",
            Self::OrganizationGet => "organization:get",
            Self::OrganizationEdit => "organization:edit",
            Self::OrganizationInvite => "organization:invite",
            Self::OrganizationRevoke => "organization:revoke",
            Self::OrganizationEditRole => "organization:edit_role",
            Self::OrganizationDelete => "organization:delete",
            //
            Self::ServiceTokenList => "service_token:list",
            Self::ServiceTokenCreate => "service_token:create",
            Self::ServiceTokenGet => "service_token:get",
            Self::ServiceTokenEdit { .. } => "service_token:edit",
            Self::ServiceTokenDelete { .. } => "service_token:delete",
            //
            Self::ApplicationList { .. } => "application:list",
            Self::ApplicationCreate { .. } => "application:create",
            Self::ApplicationGet { .. } => "application:get",
            Self::ApplicationEdit { .. } => "application:edit",
            Self::ApplicationDelete { .. } => "application:delete",
            //
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretList { .. } => "application_secret:list",
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretCreate { .. } => "application_secret:create",
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretEdit { .. } => "application_secret:edit",
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretDelete { .. } => "application_secret:delete",
            //
            Self::EventTypeList { .. } => "event_type:list",
            Self::EventTypeCreate { .. } => "event_type:create",
            Self::EventTypeGet { .. } => "event_type:get",
            Self::EventTypeDelete { .. } => "event_type:delete",
            //
            Self::SubscriptionList { .. } => "subscription:list",
            Self::SubscriptionCreate { .. } => "subscription:create",
            Self::SubscriptionGet { .. } => "subscription:get",
            Self::SubscriptionEdit { .. } => "subscription:edit",
            Self::SubscriptionDelete { .. } => "subscription:delete",
            //
            Self::EventList { .. } => "event:list",
            Self::EventGet { .. } => "event:get",
            Self::EventIngest { .. } => "event:ingest",
            Self::EventReplay { .. } => "event:replay",
            //
            Self::RequestAttemptList { .. } => "request_attempt:list",
            Self::RequestAttemptGet { .. } => "request_attempt:get",
            //
            Self::ResponseGet { .. } => "response:get",
            //
            Self::EventsPerDayApplication { .. } => "events_per_day:application",
            Self::EventsPerDayOrganization => "events_per_day:organization",
        }
    }

    fn allowed_roles(&self) -> Vec<Role> {
        let mut roles = vec![Role::Editor];

        let mut per_action_roles = match self {
            #[cfg(test)]
            Self::TestSimple => vec![Role::Viewer],
            #[cfg(test)]
            Self::TestWithApplication { .. } => vec![],
            #[cfg(test)]
            Self::TestNoOrganization => vec![],
            //
            Self::AuthLogout => vec![],
            Self::AuthChangePassword => vec![],
            //
            Self::OrganizationList => vec![],
            Self::OrganizationCreate => vec![],
            Self::OrganizationGet => vec![Role::Viewer],
            Self::OrganizationEdit => vec![],
            Self::OrganizationInvite => vec![],
            Self::OrganizationRevoke => vec![],
            Self::OrganizationEditRole => vec![],
            Self::OrganizationDelete => vec![],
            //
            Self::ServiceTokenList => vec![],
            Self::ServiceTokenCreate => vec![],
            Self::ServiceTokenGet => vec![],
            Self::ServiceTokenEdit { .. } => vec![],
            Self::ServiceTokenDelete { .. } => vec![],
            //
            Self::ApplicationList { .. } => vec![Role::Viewer],
            Self::ApplicationCreate { .. } => vec![],
            Self::ApplicationGet { .. } => vec![Role::Viewer],
            Self::ApplicationEdit { .. } => vec![],
            Self::ApplicationDelete { .. } => vec![],
            //
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretList { .. } => vec![],
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretCreate { .. } => vec![],
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretEdit { .. } => vec![],
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretDelete { .. } => vec![],
            //
            Self::EventTypeList { .. } => vec![Role::Viewer],
            Self::EventTypeCreate { .. } => vec![],
            Self::EventTypeGet { .. } => vec![Role::Viewer],
            Self::EventTypeDelete { .. } => vec![],
            //
            Self::SubscriptionList { .. } => vec![Role::Viewer],
            Self::SubscriptionCreate { .. } => vec![],
            Self::SubscriptionGet { .. } => vec![Role::Viewer],
            Self::SubscriptionEdit { .. } => vec![],
            Self::SubscriptionDelete { .. } => vec![],
            //
            Self::EventList { .. } => vec![Role::Viewer],
            Self::EventGet { .. } => vec![Role::Viewer],
            Self::EventIngest { .. } => vec![],
            Self::EventReplay { .. } => vec![],
            //
            Self::RequestAttemptList { .. } => vec![Role::Viewer],
            Self::RequestAttemptGet { .. } => vec![Role::Viewer],
            //
            Self::ResponseGet { .. } => vec![Role::Viewer],
            //
            Self::EventsPerDayApplication { .. } => vec![Role::Viewer],
            Self::EventsPerDayOrganization => vec![Role::Viewer],
        };

        roles.append(&mut per_action_roles);
        roles
    }

    pub fn can_work_without_organization(&self) -> bool {
        match self {
            #[cfg(test)]
            Self::TestNoOrganization => true,
            //
            Self::AuthLogout => true,
            Self::AuthChangePassword => true,
            //
            Self::OrganizationList => true,
            Self::OrganizationCreate => true,
            //
            _ => false,
        }
    }

    pub fn application_id(&self) -> Option<Uuid> {
        match self {
            #[cfg(test)]
            Self::TestSimple => None,
            #[cfg(test)]
            Self::TestWithApplication { application_id, .. } => Some(**application_id),
            #[cfg(test)]
            Self::TestNoOrganization => None,
            //
            Self::AuthLogout => None,
            Self::AuthChangePassword => None,
            //
            Self::OrganizationList => None,
            Self::OrganizationCreate => None,
            Self::OrganizationGet => None,
            Self::OrganizationEdit => None,
            Self::OrganizationInvite => None,
            Self::OrganizationRevoke => None,
            Self::OrganizationEditRole => None,
            Self::OrganizationDelete => None,
            //
            Self::ServiceTokenList => None,
            Self::ServiceTokenCreate => None,
            Self::ServiceTokenGet => None,
            Self::ServiceTokenEdit { .. } => None,
            Self::ServiceTokenDelete { .. } => None,
            //
            Self::ApplicationList => None,
            Self::ApplicationCreate => None,
            Self::ApplicationGet { application_id, .. } => Some(**application_id),
            Self::ApplicationEdit { application_id, .. } => Some(**application_id),
            Self::ApplicationDelete { application_id, .. } => Some(**application_id),
            //
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretList { application_id, .. } => Some(**application_id),
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretCreate { application_id, .. } => Some(**application_id),
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretEdit { application_id, .. } => Some(**application_id),
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretDelete { application_id, .. } => Some(**application_id),
            //
            Self::EventTypeList { application_id, .. } => Some(**application_id),
            Self::EventTypeCreate { application_id, .. } => Some(**application_id),
            Self::EventTypeGet { application_id, .. } => Some(**application_id),
            Self::EventTypeDelete { application_id, .. } => Some(**application_id),
            //
            Self::SubscriptionList { application_id, .. } => Some(**application_id),
            Self::SubscriptionCreate { application_id, .. } => Some(**application_id),
            Self::SubscriptionGet { application_id, .. } => Some(**application_id),
            Self::SubscriptionEdit { application_id, .. } => Some(**application_id),
            Self::SubscriptionDelete { application_id, .. } => Some(**application_id),
            //
            Self::EventList { application_id, .. } => Some(**application_id),
            Self::EventGet { application_id, .. } => Some(**application_id),
            Self::EventIngest { application_id, .. } => Some(**application_id),
            Self::EventReplay { application_id, .. } => Some(**application_id),
            //
            Self::RequestAttemptList { application_id, .. } => Some(**application_id),
            Self::RequestAttemptGet { application_id, .. } => Some(**application_id),
            //
            Self::ResponseGet { application_id, .. } => Some(**application_id),
            //
            Self::EventsPerDayApplication { application_id, .. } => Some(**application_id),
            Self::EventsPerDayOrganization => None,
        }
    }

    pub fn generate_facts(self) -> Vec<Fact> {
        let mut facts = match self {
            #[cfg(test)]
            Self::TestSimple => vec![],
            #[cfg(test)]
            Self::TestWithApplication { .. } => vec![],
            #[cfg(test)]
            Self::TestNoOrganization => vec![],
            //
            Self::AuthLogout => vec![],
            Self::AuthChangePassword => vec![],
            //
            Self::OrganizationList => vec![],
            Self::OrganizationCreate => vec![],
            Self::OrganizationGet => vec![],
            Self::OrganizationEdit => vec![],
            Self::OrganizationInvite => vec![],
            Self::OrganizationRevoke => vec![],
            Self::OrganizationEditRole => vec![],
            Self::OrganizationDelete => vec![],
            //
            Self::ServiceTokenList => vec![],
            Self::ServiceTokenCreate => vec![],
            Self::ServiceTokenGet => vec![],
            Self::ServiceTokenEdit { service_token_id } => vec![fact!(
                "service_token_id({service_token_id})",
                service_token_id = *service_token_id
            )],
            Self::ServiceTokenDelete { service_token_id } => vec![fact!(
                "service_token_id({service_token_id})",
                service_token_id = *service_token_id
            )],
            //
            Self::ApplicationList => vec![],
            Self::ApplicationCreate => vec![],
            Self::ApplicationGet { .. } => vec![],
            Self::ApplicationEdit { .. } => vec![],
            Self::ApplicationDelete { .. } => vec![],
            //
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretList { .. } => vec![],
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretCreate { .. } => vec![],
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretEdit { .. } => vec![],
            #[cfg(feature = "application-secret-compatibility")]
            Self::ApplicationSecretDelete { .. } => vec![],
            //
            Self::EventTypeList { .. } => vec![],
            Self::EventTypeCreate { .. } => vec![],
            Self::EventTypeGet { .. } => vec![],
            Self::EventTypeDelete { .. } => vec![],
            //
            Self::SubscriptionList { .. } => vec![],
            Self::SubscriptionCreate { labels, .. } => vec![Fact::new(
                "labels".to_owned(),
                vec![Term::Map(BTreeMap::from_iter(labels.iter().map(
                    |(k, v)| (MapKey::Str(k.to_owned()), Term::Str(v.to_owned())),
                )))],
            )],
            Self::SubscriptionGet {
                subscription_id, ..
            } => vec![fact!(
                "subscription_id({subscription_id})",
                subscription_id = *subscription_id
            )],
            Self::SubscriptionEdit {
                subscription_id, ..
            } => vec![fact!(
                "subscription_id({subscription_id})",
                subscription_id = *subscription_id
            )],
            Self::SubscriptionDelete {
                subscription_id, ..
            } => vec![fact!(
                "subscription_id({subscription_id})",
                subscription_id = *subscription_id
            )],
            //
            Self::EventList { .. } => vec![],
            Self::EventGet { .. } => vec![],
            Self::EventIngest { .. } => vec![],
            Self::EventReplay { .. } => vec![],
            //
            Self::RequestAttemptList {
                event_type_names, ..
            } => vec![Self::mk_string_set_fact(
                "event_type_names",
                event_type_names,
            )],
            Self::RequestAttemptGet { .. } => vec![],
            //
            Self::ResponseGet { .. } => vec![],
            //
            Self::EventsPerDayApplication { .. } => vec![],
            Self::EventsPerDayOrganization => vec![],
        };

        facts.push(fact!("action({action})", action = self.action_name()));
        if let Some(application_id) = self.application_id() {
            facts.push(fact!(
                "application_id({application_id})",
                application_id = application_id
            ));
        }

        for role in self.allowed_roles() {
            facts.push(fact!("allowed_role({role})", role = role.as_ref()));
        }

        facts
    }

    fn mk_string_set_fact(name: &str, set: &[String]) -> Fact {
        Fact::new(
            name.to_owned(),
            vec![Term::Set(BTreeSet::from_iter(
                set.iter().map(|v| Term::Str(v.to_owned())),
            ))],
        )
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum AuthorizedToken {
    User(AuthorizedUserToken),
    Service(AuthorizeServiceToken),
    Master,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuthorizedUserToken {
    pub session_id: Uuid,
    pub user_id: Uuid,
    pub organizations: Vec<(Uuid, Role)>,
    pub email: String,
    pub first_name: String,
    pub last_name: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuthorizeServiceToken {
    pub organization_id: Uuid,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuthorizedEmailVerificationToken {
    pub user_id: Uuid,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuthorizedReactivationUnsubscribeToken {
    pub user_id: Uuid,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuthorizedResetPasswordToken {
    pub user_id: Uuid,
    /// The account's `password_reset_nonce` as it stood when the link was
    /// issued. The write that sets the password matches on it, which is what
    /// makes the link usable once and only until another one is issued.
    pub nonce: Uuid,
}

fn authorize(
    biscuit: &Biscuit,
    organization_id: Option<Uuid>,
    action: Action,
    max_authorization_time: Duration,
    debug_authorizer: bool,
) -> Result<AuthorizedToken, biscuit_auth::error::Token> {
    let action_name = action.action_name();

    let mut authorizer = authorizer!(
        r#"
            valid_types(["master_access", "service_access", "user_access"]);
            valid_type($t) <- type($t), valid_types($vt), $vt.contains($t);
            check if valid_type($t);

            supported_version("service_access", 1);
            supported_version("user_access", 1);
            valid_version($t, $v) <- type($t), version($v), supported_version($t, $v);
            valid_version("master_access", 0) <- type("master_access");
            check if valid_version($t, $v);

            expired($t) <- expired_at($exp), time($t), $exp < $t;
            deny if expired($t);
        "#
    );

    if let Some(organization_id) = organization_id {
        authorizer = authorizer_merge!(
            authorizer,
            r#"
                organization_id($id) <- type("user_access"), organization_role($id, $r), $id == {organization_id};
                organization_id({organization_id}) <- type("master_access");

                role($r) <- type("user_access"), organization_id($id), organization_role($id, $r);
                valid_role($r) <- role($r), allowed_role($r);
                valid_role("service") <- type("service_access");
                valid_role("master") <- type("master_access");
                check if valid_role($r);

                check if organization_id({organization_id});
            "#
        );
    } else {
        // If no organization ID was provided, we double-check that the action we used allows this
        // This is not supposed to happen, that is why we display a big error and fail if it does
        if !action.can_work_without_organization() {
            error!(
                "Action '{action_name}' cannot be used without providing an organization ID. This is probably a bug.",
            );
            return Err(biscuit_auth::error::Token::InternalError);
        }
    }

    authorizer = authorizer.time();
    for fact in action.generate_facts() {
        authorizer = authorizer.fact(fact)?;
    }
    authorizer = authorizer.allow_all();

    authorizer = authorizer.set_limits(AuthorizerLimits {
        max_time: max_authorization_time,
        ..Default::default()
    });
    let mut authorizer = authorizer.build(biscuit)?;
    let start = Instant::now();
    let result = authorizer.authorize();
    let elapsed = start.elapsed();
    if debug_authorizer {
        trace!("Authorizer state:\n{}", authorizer.print_world());
    }

    let outcome = match &result {
        Ok(_) => "ok",
        Err(biscuit_auth::error::Token::RunLimit(biscuit_auth::error::RunLimit::Timeout)) => {
            "timeout"
        }
        Err(biscuit_auth::error::Token::FailedLogic(_)) => "denied",
        Err(_) => "error",
    };
    report_authorizer_duration(outcome, elapsed);

    result?;

    let raw_type: Vec<(String,)> = authorizer.query(rule!("data($id) <- type($id)"))?;
    let token_type = raw_type
        .first()
        .map(|(str,)| str)
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    match token_type.as_str() {
        "user_access" => {
            let raw_session_id: Vec<(Vec<u8>,)> =
                authorizer.query(rule!("data($id) <- session_id($id)"))?;
            let session_id = raw_session_id
                .first()
                .and_then(|(str,)| Uuid::from_slice(str).ok())
                .ok_or(biscuit_auth::error::Token::InternalError)?;
            let raw_user_id: Vec<(Vec<u8>,)> =
                authorizer.query(rule!("data($id) <- user_id($id)"))?;
            let user_id = raw_user_id
                .first()
                .and_then(|(str,)| Uuid::from_slice(str).ok())
                .ok_or(biscuit_auth::error::Token::InternalError)?;
            let raw_organizations: Vec<(Vec<u8>, String)> =
                authorizer.query(rule!("data($id, $role) <- organization_role($id, $role)"))?;
            let organizations = raw_organizations.into_iter().flat_map(|(id, role)| {
                let organization_id = Uuid::from_slice(id.as_slice()).ok();
                let organization_role = Role::from_str(&role).ok();

                match (organization_id, organization_role) {
                    (Some(i), Some(r)) => vec![(i, r)],
                    (i, r) => {
                        if i.is_none() {
                            warn!("Could not parse organization ID from Biscuit as UUID: '{id:x?}'");
                        }
                        if r.is_none() {
                            warn!("Could not parse role from Biscuit as Role: '{role}'");
                        }
                        vec![]
                    }
                }
            }).collect::<Vec<_>>();
            let raw_email: Vec<(String,)> = authorizer.query(rule!("data($str) <- email($str)"))?;
            let email = raw_email
                .first()
                .ok_or(biscuit_auth::error::Token::InternalError)?
                .0
                .to_owned();
            let raw_first_name: Vec<(String,)> =
                authorizer.query(rule!("data($str) <- first_name($str)"))?;
            let first_name = raw_first_name
                .first()
                .ok_or(biscuit_auth::error::Token::InternalError)?
                .0
                .to_owned();
            let raw_last_name: Vec<(String,)> =
                authorizer.query(rule!("data($str) <- last_name($str)"))?;
            let last_name = raw_last_name
                .first()
                .ok_or(biscuit_auth::error::Token::InternalError)?
                .0
                .to_owned();

            Ok(AuthorizedToken::User(AuthorizedUserToken {
                session_id,
                user_id,
                organizations,
                email,
                first_name,
                last_name,
            }))
        }
        "service_access" => {
            let raw_organization_id: Vec<(Vec<u8>,)> =
                authorizer.query(rule!("data($id) <- organization_id($id)"))?;
            let organization_id = raw_organization_id
                .first()
                .and_then(|(str,)| Uuid::from_slice(str).ok())
                .ok_or(biscuit_auth::error::Token::InternalError)?;

            Ok(AuthorizedToken::Service(AuthorizeServiceToken {
                organization_id,
            }))
        }
        "master_access" => Ok(AuthorizedToken::Master),
        _ => {
            error!("Invalid token type: {token_type}");
            Err(biscuit_auth::error::Token::InternalError)
        }
    }
}

pub fn authorize_only_user(
    biscuit: &Biscuit,
    organization_id: Option<Uuid>,
    action: Action,
    max_authorization_time: Duration,
    debug_authorizer: bool,
) -> Result<AuthorizedUserToken, Hook0Problem> {
    match authorize_for_organization(
        biscuit,
        organization_id,
        action,
        max_authorization_time,
        debug_authorizer,
    )? {
        AuthorizedToken::User(aut) => Ok(aut),
        _ => {
            trace!("Authorization was denied because a user_access token was required");
            Err(Hook0Problem::Forbidden)
        }
    }
}

pub fn authorize_email_verification(
    biscuit: &Biscuit,
) -> Result<AuthorizedEmailVerificationToken, biscuit_auth::error::Token> {
    let mut authorizer = authorizer!(
        r#"
            supported_version("email_verification", 1);
            valid_version($t, $v) <- type($t), version($v), supported_version($t, $v);
            check if valid_version($t, $v);

            expired($t) <- expired_at($exp), time($t), $exp < $t;
            deny if expired($t);
        "#
    );
    authorizer = authorizer.time();
    authorizer = authorizer.allow_all();

    authorizer = authorizer.set_limits(AuthorizerLimits {
        max_time: Duration::from_secs(1800),
        ..Default::default()
    });
    let mut authorizer = authorizer.build(biscuit)?;
    let result = authorizer.authorize();
    trace!("Authorizer state:\n{}", authorizer.print_world());
    result?;

    let raw_user_id: Vec<(Vec<u8>,)> = authorizer.query(rule!("data($id) <- user_id($id)"))?;
    let user_id = raw_user_id
        .first()
        .and_then(|(str,)| Uuid::from_slice(str).ok())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(AuthorizedEmailVerificationToken { user_id })
}

pub fn authorize_reactivation_unsubscribe(
    biscuit: &Biscuit,
) -> Result<AuthorizedReactivationUnsubscribeToken, biscuit_auth::error::Token> {
    let mut authorizer = authorizer!(
        r#"
            supported_version("reactivation_unsubscribe", 1);
            valid_version($t, $v) <- type($t), version($v), supported_version($t, $v);
            check if valid_version($t, $v);

            expired($t) <- expired_at($exp), time($t), $exp < $t;
            deny if expired($t);
        "#
    );
    authorizer = authorizer.time();
    authorizer = authorizer.allow_all();

    authorizer = authorizer.set_limits(AuthorizerLimits {
        max_time: Duration::from_secs(1800),
        ..Default::default()
    });
    let mut authorizer = authorizer.build(biscuit)?;
    let result = authorizer.authorize();
    trace!("Authorizer state:\n{}", authorizer.print_world());
    result?;

    let raw_user_id: Vec<(Vec<u8>,)> = authorizer.query(rule!("data($id) <- user_id($id)"))?;
    let user_id = raw_user_id
        .first()
        .and_then(|(str,)| Uuid::from_slice(str).ok())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(AuthorizedReactivationUnsubscribeToken { user_id })
}

pub fn authorize_reset_password(
    biscuit: &Biscuit,
) -> Result<AuthorizedResetPasswordToken, biscuit_auth::error::Token> {
    let mut authorizer = authorizer!(
        r#"
            supported_version("password_reset", 2);
            valid_version($t, $v) <- type($t), version($v), supported_version($t, $v);
            check if valid_version($t, $v);

            expired($t) <- expired_at($exp), time($t), $exp < $t;
            deny if expired($t);
        "#
    );
    authorizer = authorizer.time();
    authorizer = authorizer.allow_all();

    authorizer = authorizer.set_limits(AuthorizerLimits {
        max_time: Duration::from_secs(1800),
        ..Default::default()
    });
    let mut authorizer = authorizer.build(biscuit)?;
    let result = authorizer.authorize();
    trace!("Authorizer state:\n{}", authorizer.print_world());
    result?;

    let raw_user_id: Vec<(Vec<u8>,)> = authorizer.query(rule!("data($id) <- user_id($id)"))?;
    let user_id = raw_user_id
        .first()
        .and_then(|(str,)| Uuid::from_slice(str).ok())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    let raw_nonce: Vec<(Vec<u8>,)> = authorizer.query(rule!("data($n) <- nonce($n)"))?;
    let nonce = raw_nonce
        .first()
        .and_then(|(str,)| Uuid::from_slice(str).ok())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(AuthorizedResetPasswordToken { user_id, nonce })
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuthorizedRefreshToken {
    pub token_id: Uuid,
    pub session_id: Uuid,
    pub user_id: Uuid,
}

/// Authorize a refresh token.
///
/// Running out of the datalog wall-clock budget says nothing about whether the
/// token is valid, so it surfaces as a retryable 503 rather than telling a user
/// with a perfectly good session that their refresh failed — the rule
/// [`is_transient_authorization_error`] already states for every other path.
pub fn authorize_refresh_token(
    biscuit: &Biscuit,
    max_authorization_time: Duration,
) -> Result<AuthorizedRefreshToken, Hook0Problem> {
    authorize_refresh_token_datalog(biscuit, max_authorization_time).map_err(|e| {
        if is_transient_authorization_error(&e) {
            warn!("Refresh token authorization timed out under load");
            Hook0Problem::ServiceUnavailable
        } else {
            trace!("Refresh token authorization denied: {e:?}");
            Hook0Problem::AuthFailedRefresh
        }
    })
}

fn authorize_refresh_token_datalog(
    biscuit: &Biscuit,
    max_authorization_time: Duration,
) -> Result<AuthorizedRefreshToken, biscuit_auth::error::Token> {
    let mut authorizer = authorizer!(
        r#"
            supported_version("refresh", 1);
            valid_version($t, $v) <- type($t), version($v), supported_version($t, $v);
            check if valid_version($t, $v);

            expired($t) <- expired_at($exp), time($t), $exp < $t;
            deny if expired($t);
        "#
    );
    authorizer = authorizer.time();
    authorizer = authorizer.allow_all();

    // Same budget as every other authorization path. It used to be a hardcoded
    // 5 ms — half of what the tests allowed and a sixth of production's default —
    // so a saturated instance failed to authorize perfectly valid refresh tokens.
    authorizer = authorizer.set_limits(AuthorizerLimits {
        max_time: max_authorization_time,
        ..Default::default()
    });
    let mut authorizer = authorizer.build(biscuit)?;
    let result = authorizer.authorize();
    trace!("Authorizer state:\n{}", authorizer.print_world());
    result?;

    let raw_token_id: Vec<(Vec<u8>,)> = authorizer.query(rule!("data($id) <- token_id($id)"))?;
    let token_id = raw_token_id
        .first()
        .and_then(|(str,)| Uuid::from_slice(str).ok())
        .ok_or(biscuit_auth::error::Token::InternalError)?;
    let raw_session_id: Vec<(Vec<u8>,)> =
        authorizer.query(rule!("data($id) <- session_id($id)"))?;
    let session_id = raw_session_id
        .first()
        .and_then(|(str,)| Uuid::from_slice(str).ok())
        .ok_or(biscuit_auth::error::Token::InternalError)?;
    let raw_user_id: Vec<(Vec<u8>,)> = authorizer.query(rule!("data($id) <- user_id($id)"))?;
    let user_id = raw_user_id
        .first()
        .and_then(|(str,)| Uuid::from_slice(str).ok())
        .ok_or(biscuit_auth::error::Token::InternalError)?;

    Ok(AuthorizedRefreshToken {
        token_id,
        session_id,
        user_id,
    })
}

/// A Biscuit authorization can fail for two fundamentally different reasons:
///
///   - the datalog evaluation exhausted its wall-clock budget
///     (`RunLimit::Timeout`). This happens transiently when the instance is
///     saturated (CPU/runtime starvation) and says nothing about the caller's
///     actual rights;
///   - the token genuinely lacks the requested right (any other error).
///
/// The first MUST surface as a retryable 5xx, never as a misleading permanent
/// 403. When unsure we treat the failure as a denial (safe default: deny).
fn is_transient_authorization_error(e: &biscuit_auth::error::Token) -> bool {
    matches!(
        e,
        biscuit_auth::error::Token::RunLimit(biscuit_auth::error::RunLimit::Timeout)
    )
}

/// Map a Biscuit authorization error to the right [`Hook0Problem`].
fn authorization_error_to_problem(
    e: &biscuit_auth::error::Token,
    action: Action<'_>,
    organization_id: Option<Uuid>,
) -> Hook0Problem {
    if is_transient_authorization_error(e) {
        warn!(
            action = action.action_name(),
            organization_id = ?organization_id,
            application_id = ?action.application_id(),
            error = ?e,
            "Authorization timed out under load"
        );
        Hook0Problem::ServiceUnavailable
    } else {
        trace!(
            action = action.action_name(),
            organization_id = ?organization_id,
            application_id = ?action.application_id(),
            "Authorization denied: {e:?}"
        );
        Hook0Problem::Forbidden
    }
}

/// Authorize an organization-scoped action, or a token-only action when
/// `organization_id` is `None` (e.g. listing one's organizations, logging out).
pub fn authorize_for_organization(
    biscuit: &Biscuit,
    organization_id: Option<Uuid>,
    action: Action<'_>,
    max_authorization_time: Duration,
    debug_authorizer: bool,
) -> Result<AuthorizedToken, Hook0Problem> {
    authorize(
        biscuit,
        organization_id,
        action,
        max_authorization_time,
        debug_authorizer,
    )
    .map_err(|e| authorization_error_to_problem(&e, action, organization_id))
}

/// Authorize an application-scoped action.
///
/// Failure mapping (the whole point of this function — see issue context):
///
/// ```text
///   cause                                        -> Hook0Problem        -> HTTP
///   action not application-scoped (bug)             Forbidden              403
///   DB error while resolving owner organization     <from sqlx::Error>     503 (PoolTimedOut) / 500
///   application genuinely absent (Ok(None))         Forbidden              403
///   authorizer timed out (RunLimit::Timeout)        ServiceUnavailable     503 + Retry-After
///   token lacks the right (any other biscuit error) Forbidden              403
/// ```
pub async fn authorize_for_application(
    db: &PgPool,
    biscuit: &Biscuit,
    action: Action<'_>,
    max_authorization_time: Duration,
    debug_authorizer: bool,
) -> Result<AuthorizedToken, Hook0Problem> {
    let application_id = action.application_id().ok_or_else(|| {
        error!(
            action = action.action_name(),
            "Action is not application-scoped"
        );
        Hook0Problem::Forbidden
    })?;

    // A DB error here (e.g. connection pool exhaustion under load) is transient
    // and must not be silently turned into a 403: propagate it so it surfaces
    // as a retryable 5xx (PoolTimedOut -> 503).
    let organization_id = get_owner_organization_or_db_error(db, &application_id)
        .await
        .map_err(Hook0Problem::from)?
        .ok_or_else(|| {
            trace!("Could not find owner organization of application {application_id}");
            Hook0Problem::Forbidden
        })?;

    authorize_for_organization(
        biscuit,
        Some(organization_id),
        action,
        max_authorization_time,
        debug_authorizer,
    )
}

#[cfg(test)]
mod tests {
    use biscuit_auth::builder::BlockBuilder;
    use biscuit_auth::builder_ext::BuilderExt;
    use biscuit_auth::macros::block;
    use proptest::prelude::*;
    use std::time::{Duration, SystemTime};
    use strum::IntoEnumIterator;

    use super::*;

    /// Budget handed to the Biscuit authorizer in these tests.
    ///
    /// It exists to stop a runaway Datalog evaluation from hanging the suite,
    /// not to measure how fast authorization runs — no test here asserts
    /// anything about the timeout, they all assert which policies allow or deny.
    /// So it is deliberately far larger than production's 30 ms default
    /// (`--max-authorization-time`): a budget tighter than production turns
    /// every contended CI runner into a red suite, which is exactly what
    /// happened when the Kubernetes runner ran out of CPU and
    /// `user_access_token_authorization_roles` came back `RunLimit(Timeout)`.
    /// A real runaway still trips this in a second instead of hanging forever.
    const MAX_DURATION_TIME: Duration = Duration::from_secs(5);

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn service_access_token_authorization_root_token() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        assert_eq!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true,
            )),
            Ok(AuthorizedToken::Service(AuthorizeServiceToken {
                organization_id
            }))
        );
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn service_access_token_authorization_expiration() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        let not_yet_expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() + Duration::from_secs(1)),
            )
            .unwrap();
        let expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() - Duration::from_secs(1)),
            )
            .unwrap();

        assert!(
            dbg!(authorize(
                &not_yet_expired_biscuit,
                Some(organization_id),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );
        assert!(
            dbg!(authorize(
                &expired_biscuit,
                Some(organization_id),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn service_access_token_authorization_wrong_organization() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        let other_organization_id = Uuid::new_v4();
        assert!(
            dbg!(authorize(
                &biscuit,
                Some(other_organization_id),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
    }

    /// A saturated authorizer (here forced via a 0 ms budget) must be reported
    /// as a transient failure so it surfaces as a retryable 503 — never as a
    /// misleading permanent 403.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn authorizer_timeout_is_classified_as_transient() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        // A 0 ms budget forces the datalog evaluation to run out of wall-clock
        // time, reproducing what happens to the authorizer under saturation.
        let err = authorize(
            &biscuit,
            Some(organization_id),
            Action::TestSimple,
            Duration::ZERO,
            true,
        )
        .expect_err("a 0ms authorizer budget must time out");

        assert!(
            is_transient_authorization_error(&err),
            "an authorizer timeout must be classified as transient (retryable 503), got: {err:?}"
        );
    }

    /// A real authorization denial (valid token, wrong organization) must NOT
    /// be classified as transient: it stays a permanent 403.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn genuine_denial_is_not_classified_as_transient() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let other_organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        let err = authorize(
            &biscuit,
            Some(other_organization_id),
            Action::TestSimple,
            MAX_DURATION_TIME,
            true,
        )
        .expect_err("authorizing against the wrong organization must be denied");

        assert!(
            !is_transient_authorization_error(&err),
            "a genuine denial must NOT be classified as transient (stays 403), got: {err:?}"
        );
    }

    /// `authorize_for_organization` must turn an authorizer timeout into a retryable
    /// `ServiceUnavailable` (503), not a misleading `Forbidden` (403).
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn authorize_for_organization_timeout_maps_to_service_unavailable() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        let problem = authorize_for_organization(
            &biscuit,
            Some(organization_id),
            Action::TestSimple,
            Duration::ZERO,
            true,
        )
        .expect_err("a 0ms authorizer budget must time out");

        assert!(
            matches!(problem, Hook0Problem::ServiceUnavailable),
            "an authorizer timeout must map to ServiceUnavailable (503), got: {problem:?}"
        );
    }

    /// A genuine denial (valid token, wrong organization) must stay a `Forbidden` (403).
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn authorize_for_organization_denial_maps_to_forbidden() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let other_organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        let problem = authorize_for_organization(
            &biscuit,
            Some(other_organization_id),
            Action::TestSimple,
            MAX_DURATION_TIME,
            true,
        )
        .expect_err("authorizing against the wrong organization must be denied");

        assert!(
            matches!(problem, Hook0Problem::Forbidden),
            "a genuine denial must map to Forbidden (403), got: {problem:?}"
        );
    }

    /// `authorize_only_user` succeeds at authorization for a service token's own org, but
    /// the token is not a user token: that is a genuine denial and must surface as
    /// `Forbidden` (403), not as a transient error.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn authorize_only_user_rejects_service_token_with_forbidden() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        let problem = authorize_only_user(
            &biscuit,
            Some(organization_id),
            Action::TestSimple,
            MAX_DURATION_TIME,
            true,
        )
        .expect_err("a service token must not satisfy a user-only authorization");

        assert!(
            matches!(problem, Hook0Problem::Forbidden),
            "a non-user token must be denied with Forbidden (403), got: {problem:?}"
        );
    }

    /// A valid application secret must still authorize when the handler runs
    /// its authorizer a few seconds after the middleware built the Biscuit
    /// (slow body, contended database), and must stop once the lifetime is over.
    #[cfg(feature = "application-secret-compatibility")]
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn application_secret_access_token_survives_slow_request() {
        let private_key = PrivateKey::new();
        let organization_id = Uuid::new_v4();
        let application_id = Uuid::new_v4();
        let other_application_id = Uuid::new_v4();
        let action = Action::TestWithApplication {
            application_id: &application_id,
        };

        let built_seconds_ago = create_application_secret_access_token(
            &private_key,
            organization_id,
            application_id,
            SystemTime::now() - Duration::from_secs(5),
        )
        .unwrap();
        assert!(
            dbg!(authorize(
                &built_seconds_ago,
                Some(organization_id),
                action,
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );

        let outlived = create_application_secret_access_token(
            &private_key,
            organization_id,
            application_id,
            SystemTime::now() - APPLICATION_SECRET_BISCUIT_LIFETIME - Duration::from_secs(1),
        )
        .unwrap();
        assert!(
            dbg!(authorize(
                &outlived,
                Some(organization_id),
                Action::TestWithApplication {
                    application_id: &application_id
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );

        let fresh = create_application_secret_access_token(
            &private_key,
            organization_id,
            application_id,
            SystemTime::now(),
        )
        .unwrap();
        assert!(
            dbg!(authorize(
                &fresh,
                Some(organization_id),
                Action::TestWithApplication {
                    application_id: &other_application_id
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn service_access_token_authorization_application() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let application_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        let application_restricted_biscuit = biscuit
            .append(block!("check if application_id({application_id})"))
            .unwrap();
        let other_application_id = Uuid::new_v4();
        let wrong_application_restricted_biscuit = biscuit
            .append(block!("check if application_id({other_application_id})"))
            .unwrap();

        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id),
                Action::TestWithApplication {
                    application_id: &application_id
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );
        assert!(
            dbg!(authorize(
                &application_restricted_biscuit,
                Some(organization_id),
                Action::TestWithApplication {
                    application_id: &application_id
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );
        assert!(
            dbg!(authorize(
                &wrong_application_restricted_biscuit,
                Some(organization_id),
                Action::TestWithApplication {
                    application_id: &application_id
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
        // Using an application-restricted Biscuit on an organization-only endpoint
        assert!(
            dbg!(authorize(
                &application_restricted_biscuit,
                Some(organization_id),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
    }

    /// Whether the check of the dashboard is meant to refuse an action.
    #[derive(Debug, Clone, Copy, PartialEq, Eq)]
    enum Sensitivity {
        Sensitive,
        Ordinary,
    }

    /// Classifies every action, along with a sample of it to authorize. There must be no wildcard
    /// arm: it is what makes a new action fail to compile until someone classifies it here.
    fn classified_action<'a>(
        kind: ActionKind,
        id: &'a Uuid,
        labels: &'a HashMap<String, String>,
    ) -> (Sensitivity, Action<'a>) {
        use Sensitivity::{Ordinary, Sensitive};

        match kind {
            ActionKind::TestSimple => (Ordinary, Action::TestSimple),
            ActionKind::TestWithApplication => {
                (Ordinary, Action::TestWithApplication { application_id: id })
            }
            ActionKind::TestNoOrganization => (Ordinary, Action::TestNoOrganization),
            //
            ActionKind::AuthLogout => (Ordinary, Action::AuthLogout),
            ActionKind::AuthChangePassword => (Ordinary, Action::AuthChangePassword),
            //
            ActionKind::OrganizationList => (Ordinary, Action::OrganizationList),
            ActionKind::OrganizationCreate => (Ordinary, Action::OrganizationCreate),
            ActionKind::OrganizationGet => (Ordinary, Action::OrganizationGet),
            ActionKind::OrganizationEdit => (Ordinary, Action::OrganizationEdit),
            ActionKind::OrganizationInvite => (Sensitive, Action::OrganizationInvite),
            ActionKind::OrganizationRevoke => (Sensitive, Action::OrganizationRevoke),
            ActionKind::OrganizationEditRole => (Sensitive, Action::OrganizationEditRole),
            ActionKind::OrganizationDelete => (Sensitive, Action::OrganizationDelete),
            //
            ActionKind::ServiceTokenList => (Sensitive, Action::ServiceTokenList),
            ActionKind::ServiceTokenCreate => (Sensitive, Action::ServiceTokenCreate),
            ActionKind::ServiceTokenGet => (Sensitive, Action::ServiceTokenGet),
            ActionKind::ServiceTokenEdit => (
                Sensitive,
                Action::ServiceTokenEdit {
                    service_token_id: id,
                },
            ),
            ActionKind::ServiceTokenDelete => (
                Sensitive,
                Action::ServiceTokenDelete {
                    service_token_id: id,
                },
            ),
            //
            ActionKind::ApplicationList => (Ordinary, Action::ApplicationList),
            ActionKind::ApplicationCreate => (Ordinary, Action::ApplicationCreate),
            ActionKind::ApplicationGet => (Ordinary, Action::ApplicationGet { application_id: id }),
            ActionKind::ApplicationEdit => {
                (Ordinary, Action::ApplicationEdit { application_id: id })
            }
            ActionKind::ApplicationDelete => {
                (Sensitive, Action::ApplicationDelete { application_id: id })
            }
            //
            #[cfg(feature = "application-secret-compatibility")]
            ActionKind::ApplicationSecretList => (
                Sensitive,
                Action::ApplicationSecretList { application_id: id },
            ),
            #[cfg(feature = "application-secret-compatibility")]
            ActionKind::ApplicationSecretCreate => (
                Sensitive,
                Action::ApplicationSecretCreate { application_id: id },
            ),
            #[cfg(feature = "application-secret-compatibility")]
            ActionKind::ApplicationSecretEdit => (
                Sensitive,
                Action::ApplicationSecretEdit { application_id: id },
            ),
            #[cfg(feature = "application-secret-compatibility")]
            ActionKind::ApplicationSecretDelete => (
                Sensitive,
                Action::ApplicationSecretDelete { application_id: id },
            ),
            //
            ActionKind::EventTypeList => (Ordinary, Action::EventTypeList { application_id: id }),
            ActionKind::EventTypeCreate => {
                (Ordinary, Action::EventTypeCreate { application_id: id })
            }
            ActionKind::EventTypeGet => (Ordinary, Action::EventTypeGet { application_id: id }),
            ActionKind::EventTypeDelete => {
                (Ordinary, Action::EventTypeDelete { application_id: id })
            }
            //
            ActionKind::SubscriptionList => {
                (Ordinary, Action::SubscriptionList { application_id: id })
            }
            ActionKind::SubscriptionCreate => (
                Ordinary,
                Action::SubscriptionCreate {
                    application_id: id,
                    labels,
                },
            ),
            ActionKind::SubscriptionGet => (
                Ordinary,
                Action::SubscriptionGet {
                    application_id: id,
                    subscription_id: id,
                },
            ),
            ActionKind::SubscriptionEdit => (
                Ordinary,
                Action::SubscriptionEdit {
                    application_id: id,
                    subscription_id: id,
                },
            ),
            ActionKind::SubscriptionDelete => (
                Ordinary,
                Action::SubscriptionDelete {
                    application_id: id,
                    subscription_id: id,
                },
            ),
            //
            ActionKind::EventList => (Ordinary, Action::EventList { application_id: id }),
            ActionKind::EventGet => (Ordinary, Action::EventGet { application_id: id }),
            ActionKind::EventIngest => (Ordinary, Action::EventIngest { application_id: id }),
            ActionKind::EventReplay => (Ordinary, Action::EventReplay { application_id: id }),
            //
            ActionKind::RequestAttemptList => (
                Ordinary,
                Action::RequestAttemptList {
                    application_id: id,
                    event_type_names: &[],
                },
            ),
            ActionKind::RequestAttemptGet => {
                (Ordinary, Action::RequestAttemptGet { application_id: id })
            }
            //
            ActionKind::ResponseGet => (Ordinary, Action::ResponseGet { application_id: id }),
            //
            ActionKind::EventsPerDayApplication => (
                Ordinary,
                Action::EventsPerDayApplication { application_id: id },
            ),
            ActionKind::EventsPerDayOrganization => (Ordinary, Action::EventsPerDayOrganization),
        }
    }

    /// The dashboard appends this check to the service tokens it hands out by default. It names
    /// actions as text, so an action renamed here would silently escape it.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn the_check_of_the_dashboard_refuses_sensitive_actions_only() {
        let shared: serde_json::Value = serde_json::from_str(include_str!(
            "../../frontend/src/utils/sensitive-actions.json"
        ))
        .expect("the file shared with the dashboard is valid JSON");
        let check = shared["check"]
            .as_str()
            .expect("the file shared with the dashboard has a check");

        let private_key = PrivateKey::new();
        let organization_id = Uuid::new_v4();
        let id = Uuid::new_v4();
        let labels = HashMap::new();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, Uuid::new_v4(), organization_id).unwrap();
        let protected_biscuit = biscuit
            .append(BlockBuilder::new().code(check).unwrap())
            .unwrap();

        let run = |biscuit: &Biscuit, action: Action| {
            authorize(
                biscuit,
                Some(organization_id),
                action,
                MAX_DURATION_TIME,
                true,
            )
        };
        for kind in ActionKind::iter() {
            let (sensitivity, action) = classified_action(kind, &id, &labels);
            let name = action.action_name();
            assert_eq!(
                ActionKind::from(action),
                kind,
                "{kind:?} is classified with a sample of another action"
            );
            assert!(
                run(&biscuit, action).is_ok(),
                "{name} is refused to an unrestricted token"
            );

            let outcome = run(&protected_biscuit, action);
            match sensitivity {
                Sensitivity::Sensitive => assert!(
                    matches!(outcome, Err(biscuit_auth::error::Token::FailedLogic(_))),
                    "{name} is not refused by the check"
                ),
                Sensitivity::Ordinary => {
                    assert!(outcome.is_ok(), "{name} is refused by the check")
                }
            }
        }
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn service_access_token_authorization_no_organization_id() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_service_access_token(&private_key, token_id, organization_id).unwrap();

        assert!(
            dbg!(authorize(
                &biscuit,
                None,
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
        assert!(
            dbg!(authorize(
                &biscuit,
                None,
                Action::TestNoOrganization,
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn user_access_token_authorization_editor() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let user_id = Uuid::new_v4();
        let session_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let roles = vec![(organization_id, "editor".to_owned())];
        let RootToken { biscuit, .. } = create_user_access_token(
            &private_key,
            token_id,
            session_id,
            user_id,
            "email",
            "first_name",
            "last_name",
            roles,
        )
        .unwrap();

        assert_eq!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            )),
            Ok(AuthorizedToken::User(AuthorizedUserToken {
                session_id,
                user_id,
                organizations: vec![(organization_id, Role::Editor)],
                email: "email".to_owned(),
                first_name: "first_name".to_owned(),
                last_name: "last_name".to_owned(),
            }))
        );
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn user_access_token_authorization_roles() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let user_id = Uuid::new_v4();
        let session_id = Uuid::new_v4();
        let organization_id1 = Uuid::new_v4();
        let organization_id2 = Uuid::new_v4();
        let organization_id3 = Uuid::new_v4();
        let roles = vec![
            (organization_id1, "editor".to_owned()),
            (organization_id2, "viewer".to_owned()),
        ];
        let RootToken { biscuit, .. } = create_user_access_token(
            &private_key,
            token_id,
            session_id,
            user_id,
            "",
            "",
            "",
            roles,
        )
        .unwrap();

        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id1),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );
        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id2),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );
        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id3),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id1),
                Action::TestWithApplication {
                    application_id: &Uuid::new_v4()
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_ok()
        );
        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id2),
                Action::TestWithApplication {
                    application_id: &Uuid::new_v4()
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id3),
                Action::TestWithApplication {
                    application_id: &Uuid::new_v4()
                },
                MAX_DURATION_TIME,
                true
            ))
            .is_err()
        );
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn refresh_token_authorization() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let session_id = Uuid::new_v4();
        let user_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_refresh_token(&private_key, token_id, session_id, user_id).unwrap();

        let rt = dbg!(authorize_refresh_token(&biscuit, MAX_DURATION_TIME)).unwrap();

        assert_eq!(rt.token_id, token_id);
        assert_eq!(rt.session_id, session_id);
        assert_eq!(rt.user_id, user_id);
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn refreshh_token_authorization_expiration() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let session_id = Uuid::new_v4();
        let user_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_refresh_token(&private_key, token_id, session_id, user_id).unwrap();

        let not_yet_expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() + Duration::from_secs(1)),
            )
            .unwrap();
        let expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() - Duration::from_secs(1)),
            )
            .unwrap();

        assert!(
            dbg!(authorize_refresh_token(
                &not_yet_expired_biscuit,
                MAX_DURATION_TIME
            ))
            .is_ok()
        );
        assert!(dbg!(authorize_refresh_token(&expired_biscuit, MAX_DURATION_TIME)).is_err());
    }

    /// A refresh that ran out of wall-clock budget must not read as "your
    /// session is over": the token is untouched, only the instance was busy.
    #[test]
    fn refresh_token_timeout_maps_to_service_unavailable() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let session_id = Uuid::new_v4();
        let user_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_refresh_token(&private_key, token_id, session_id, user_id).unwrap();

        let problem = authorize_refresh_token(&biscuit, Duration::ZERO)
            .expect_err("a 0ms authorizer budget must time out");

        assert!(
            matches!(problem, Hook0Problem::ServiceUnavailable),
            "a refresh authorization timeout must map to ServiceUnavailable (503), got: {problem:?}"
        );
    }

    /// An expired refresh token is a genuine denial and must stay one, so the
    /// 503 above cannot be reached by simply presenting a dead token.
    #[test]
    fn expired_refresh_token_stays_an_auth_failure() {
        let private_key = PrivateKey::new();
        let token_id = Uuid::new_v4();
        let session_id = Uuid::new_v4();
        let user_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_refresh_token(&private_key, token_id, session_id, user_id).unwrap();

        let expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() - Duration::from_secs(1)),
            )
            .unwrap();

        let problem = authorize_refresh_token(&expired_biscuit, MAX_DURATION_TIME)
            .expect_err("an expired refresh token must be refused");

        assert!(
            matches!(problem, Hook0Problem::AuthFailedRefresh),
            "an expired refresh token must stay an auth failure, got: {problem:?}"
        );
    }

    #[test]
    fn email_verification_token_is_valid_and_expires_in_24h() {
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();

        let token = create_email_verification_token(&private_key, user_id).unwrap();

        // The token now stays usable far beyond the old short window: ~24h out,
        // so an email read a few hours late still leads to a usable account.
        let expired_at = token
            .expired_at
            .expect("email verification token carries an expiration");
        let ttl_secs = (expired_at - chrono::Utc::now()).num_seconds();
        assert!(
            (ttl_secs - 24 * 60 * 60).abs() <= 60,
            "email verification token should expire ~24h from now, got {ttl_secs}s"
        );

        // It still authorizes as an email-verification token for exactly this user.
        let authorized = authorize_email_verification(&token.biscuit).unwrap();
        assert_eq!(authorized.user_id, user_id);
    }

    #[test]
    fn email_verification_token_authorization_expiration() {
        // A longer TTL only makes sense if expiry is still enforced: past its
        // lifetime the token must stop authorizing, so it can never mint a
        // session. Covers actual expiry, as opposed to replaying a token that is
        // still within its window.
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_email_verification_token(&private_key, user_id).unwrap();

        let not_yet_expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() + Duration::from_secs(1)),
            )
            .unwrap();
        let expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() - Duration::from_secs(1)),
            )
            .unwrap();

        assert!(authorize_email_verification(&not_yet_expired_biscuit).is_ok());
        assert!(authorize_email_verification(&expired_biscuit).is_err());
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn reactivation_unsubscribe_token_authorization() {
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_reactivation_unsubscribe_token(&private_key, user_id).unwrap();

        assert_eq!(
            dbg!(authorize_reactivation_unsubscribe(&biscuit)),
            Ok(AuthorizedReactivationUnsubscribeToken { user_id })
        );
    }

    /// This token travels in an email, is valid for a year, and needs no
    /// session to be used — so the whole safety of that trade rests on it
    /// buying nothing but silence. Every other authorizer must refuse it.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn reactivation_unsubscribe_token_grants_nothing_else() {
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();
        let organization_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_reactivation_unsubscribe_token(&private_key, user_id).unwrap();

        assert!(dbg!(authorize_reset_password(&biscuit)).is_err());
        assert!(dbg!(authorize_email_verification(&biscuit)).is_err());
        assert!(dbg!(authorize_refresh_token(&biscuit, MAX_DURATION_TIME)).is_err());
        assert!(
            dbg!(authorize(
                &biscuit,
                Some(organization_id),
                Action::TestSimple,
                MAX_DURATION_TIME,
                true,
            ))
            .is_err()
        );
    }

    /// Mint a password reset token the way `create_reset_password_token` does,
    /// with the version and the expiry the test needs — the two things a token
    /// cannot be asked to be after it has been signed.
    fn forge_reset_password_token(
        private_key: &PrivateKey,
        version: i64,
        user_id: Uuid,
        nonce: Uuid,
        expired_at: SystemTime,
    ) -> Biscuit {
        let created_at = SystemTime::now();

        biscuit!(
            r#"
                type("password_reset");
                version({version});
                user_id({user_id});
                nonce({nonce});
                created_at({created_at});
                expired_at({expired_at});
            "#,
        )
        .build(private_key)
        .unwrap()
    }

    /// The link carries the account it is for AND the value the account held
    /// when it was issued. Both have to survive the round trip: the handler
    /// matches its write on the second one, so a nonce that came back wrong
    /// would turn every reset into an expired link — or, worse, a nonce silently
    /// dropped would turn the guard into no guard at all.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn reset_password_token_authorization() {
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();
        let nonce = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_reset_password_token(&private_key, user_id, nonce).unwrap();

        assert_eq!(
            dbg!(authorize_reset_password(&biscuit)),
            Ok(AuthorizedResetPasswordToken { user_id, nonce })
        );
    }

    /// Links minted before the nonce existed carry no value to match a write
    /// against, so accepting them would leave every link already in circulation
    /// replayable — the whole of what the nonce is there to stop. They are
    /// refused outright rather than accepted alongside the current shape.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn a_reset_password_token_of_the_superseded_version_is_refused() {
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();
        let created_at = SystemTime::now();
        let expired_at = created_at + Duration::from_secs(60 * 30);

        let superseded = biscuit!(
            r#"
                type("password_reset");
                version(1);
                user_id({user_id});
                created_at({created_at});
                expired_at({expired_at});
            "#,
        )
        .build(&private_key)
        .unwrap();

        assert!(dbg!(authorize_reset_password(&superseded)).is_err());
    }

    /// A token whose stated expiry has gone by is refused, and by the token's own
    /// `expired_at` fact rather than by an attenuation block a caller would have
    /// had to add. Nothing enforced that before: the link's lifetime was
    /// announced in the email and checked nowhere a test could see.
    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn reset_password_token_authorization_expiration() {
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();
        let nonce = Uuid::new_v4();

        let live = forge_reset_password_token(
            &private_key,
            2,
            user_id,
            nonce,
            SystemTime::now() + Duration::from_secs(60),
        );
        let expired = forge_reset_password_token(
            &private_key,
            2,
            user_id,
            nonce,
            SystemTime::now() - Duration::from_secs(60),
        );

        assert_eq!(
            dbg!(authorize_reset_password(&live)),
            Ok(AuthorizedResetPasswordToken { user_id, nonce })
        );
        assert!(dbg!(authorize_reset_password(&expired)).is_err());
    }

    proptest! {
        /// Whatever account and whatever nonce a link is minted for, that exact
        /// pair is what comes back out — including out of a token somebody has
        /// added a block to. The write that sets the password matches on the
        /// nonce, so a pair that came back crossed would let a link for one
        /// account present the nonce of another.
        ///
        /// The crossed pair is worth a test rather than an argument because
        /// nothing here forces the two halves to come from the same place:
        /// `authorize_reset_password` reads the account and the nonce with two
        /// separate queries and takes the first answer of each, so anything that
        /// puts a second `user_id` or a second `nonce` in front of them decides
        /// the pairing by result order. Holding a link is enough to append a
        /// block to it — that is what biscuit tokens are for — so the second
        /// fact is within reach of whoever received the mail. What keeps it out
        /// is that an authorizer query only ever sees the authority block, which
        /// is a default of the library rather than anything this code states.
        #[test]
        fn a_reset_password_token_carries_back_the_pair_it_was_minted_for(
            raw_user_id in any::<u128>(),
            raw_nonce in any::<u128>(),
            raw_other_user_id in any::<u128>(),
            raw_other_nonce in any::<u128>(),
        ) {
            let private_key = PrivateKey::new();
            let user_id = Uuid::from_u128(raw_user_id);
            let nonce = Uuid::from_u128(raw_nonce);
            let other_user_id = Uuid::from_u128(raw_other_user_id);
            let other_nonce = Uuid::from_u128(raw_other_nonce);

            let RootToken { biscuit, .. } =
                create_reset_password_token(&private_key, user_id, nonce).unwrap();
            let authorized = authorize_reset_password(&biscuit).unwrap();

            prop_assert_eq!(authorized.user_id, user_id);
            prop_assert_eq!(authorized.nonce, nonce);

            // The same link with a second pair bolted on, the way a bearer can
            // attenuate any biscuit they hold. Either the token stops
            // authorizing or it comes back with the pair it was minted for;
            // what it must never do is hand back one half of each.
            let attenuated = biscuit
                .append(
                    BlockBuilder::new()
                        .fact(fact!("user_id({other_user_id})"))
                        .unwrap()
                        .fact(fact!("nonce({other_nonce})"))
                        .unwrap(),
                )
                .unwrap();
            if let Ok(authorized) = authorize_reset_password(&attenuated) {
                prop_assert_eq!(
                    (authorized.user_id, authorized.nonce),
                    (user_id, nonce)
                );
            }
        }

        /// And it is only ever a reset link: no version but the current one
        /// authorizes, whatever pair it carries. Anything else would be a way to
        /// mint a link the nonce guard cannot retire.
        #[test]
        fn no_other_version_of_a_reset_password_token_authorizes(
            version in prop_oneof![Just(0i64), Just(1i64), 3i64..64],
            raw_user_id in any::<u128>(),
            raw_nonce in any::<u128>(),
        ) {
            let private_key = PrivateKey::new();
            let forged = forge_reset_password_token(
                &private_key,
                version,
                Uuid::from_u128(raw_user_id),
                Uuid::from_u128(raw_nonce),
                SystemTime::now() + Duration::from_secs(60),
            );

            prop_assert!(authorize_reset_password(&forged).is_err());
        }
    }

    #[test_log::test]
    #[test_log(default_log_filter = "trace")]
    fn reactivation_unsubscribe_token_authorization_expiration() {
        let private_key = PrivateKey::new();
        let user_id = Uuid::new_v4();
        let RootToken { biscuit, .. } =
            create_reactivation_unsubscribe_token(&private_key, user_id).unwrap();

        let not_yet_expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() + Duration::from_secs(1)),
            )
            .unwrap();
        let expired_biscuit = biscuit
            .append(
                BlockBuilder::new()
                    .check_expiration_date(SystemTime::now() - Duration::from_secs(1)),
            )
            .unwrap();

        assert!(dbg!(authorize_reactivation_unsubscribe(&not_yet_expired_biscuit)).is_ok());
        assert!(dbg!(authorize_reactivation_unsubscribe(&expired_biscuit)).is_err());
    }
}
