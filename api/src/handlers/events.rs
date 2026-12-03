use actix_web::rt::time::timeout;
use actix_web::web::ReqData;
use aws_sdk_s3::error::DisplayErrorContext;
use aws_sdk_s3::primitives::ByteStream;
use base64::Engine;
use base64::engine::general_purpose::STANDARD as Base64;
use biscuit_auth::Biscuit;
use chrono::{DateTime, Utc};
use futures_util::future::try_join_all;
use paperclip::actix::web::{Data, Json, Path, Query};
use paperclip::actix::{Apiv2Schema, CreatedJson, NoContent, api_v2_operation};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use sqlx::types::ipnetwork::IpNetwork;
use sqlx::{query, query_as, query_scalar};
use std::collections::HashMap;
use std::str::FromStr;
use std::sync::Arc;
use std::time::{Duration, Instant};
use strum::{IntoStaticStr, VariantNames};
use tracing::{error, trace};
use uuid::Uuid;
use validator::Validate;

use paperclip::v2::models::{DataType, DefaultSchemaRaw};
use paperclip::v2::schema::Apiv2Schema;

use crate::PulsarConfig;
use crate::extractor_user_ip::UserIp;
use crate::iam::{Action, authorize_for_application};
use crate::mailer::Mail;
use crate::openapi::OaBiscuit;
use crate::opentelemetry::{
    report_event_payloads_stored_in_db_fallback, report_event_payloads_stored_in_object_storage,
    report_ingested_events, report_ingestion_duration, report_ingestion_phase_durations,
    report_replayed_events, report_request_attempts_sent_to_pulsar,
};
use crate::problems::Hook0Problem;
use crate::quotas::{Quota, QuotaNotificationType};
use hook0_protobuf::RequestAttempt;
use hook0_sentry_integration::log_object_storage_error_with_context;

#[derive(Debug, Clone, Copy, PartialEq, Eq, IntoStaticStr, VariantNames)]
pub enum PayloadContentType {
    #[strum(serialize = "text/plain")]
    Text,
    #[strum(serialize = "application/json")]
    Json,
    #[strum(serialize = "application/octet-stream+base64")]
    Binary,
}

impl FromStr for PayloadContentType {
    type Err = Hook0Problem;

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        let text: &str = Self::Text.into();
        let json: &str = Self::Json.into();
        let binary: &str = Self::Binary.into();

        match s {
            s if s == text => Ok(Self::Text),
            s if s == json => Ok(Self::Json),
            s if s == binary => Ok(Self::Binary),
            _ => Err(Hook0Problem::EventInvalidPayloadContentType),
        }
    }
}

impl Apiv2Schema for PayloadContentType {
    fn name() -> Option<String> {
        Some("PayloadContentType".to_owned())
    }

    fn raw_schema() -> DefaultSchemaRaw {
        DefaultSchemaRaw {
            data_type: Some(DataType::String),
            enum_: vec![
                serde_json::Value::String("text/plain".to_owned()),
                serde_json::Value::String("application/json".to_owned()),
                serde_json::Value::String("application/octet-stream+base64".to_owned()),
            ],
            description: Some("Content type of the event payload".to_owned()),
            ..Default::default()
        }
    }
}

impl PayloadContentType {
    pub fn validate_and_decode(&self, payload: &str) -> Result<Vec<u8>, Hook0Problem> {
        match self {
            Self::Text => Ok(payload.as_bytes().to_vec()),
            Self::Json => {
                serde_json::from_str::<Value>(payload)
                    .map_err(|e| Hook0Problem::EventInvalidJsonPayload(e.to_string()))?;
                Ok(payload.as_bytes().to_vec())
            }
            Self::Binary => Ok(Base64
                .decode(payload)
                .map_err(|e| Hook0Problem::EventInvalidBase64Payload(e.to_string()))?),
        }
    }
}

#[api_v2_operation(
    summary = "List supported event payload content types",
    description = "Returns the list of valid content types for event payloads: 'text/plain' for plain text, 'application/json' for JSON data, 'application/octet-stream+base64' for binary data encoded as base64.",
    operation_id = "payload_content_types.list",
    consumes = "application/json",
    produces = "application/json",
    tags("Events Management", "mcp", "sdk")
)]
pub async fn payload_content_types() -> Result<Json<Vec<&'static str>>, Hook0Problem> {
    Ok(Json(PayloadContentType::VARIANTS.to_vec()))
}

#[derive(Debug, Serialize, Deserialize, Apiv2Schema)]
pub struct Qs {
    application_id: Uuid,
}

#[derive(Debug)]
#[allow(non_snake_case)]
struct EventRaw {
    event__id: Uuid,
    event_type__name: String,
    payload_content_type: String,
    ip: IpNetwork,
    metadata: Option<Value>,
    occurred_at: DateTime<Utc>,
    received_at: DateTime<Utc>,
    labels: Value,
}

impl EventRaw {
    pub fn to_event(&self) -> Event {
        Event {
            event_id: self.event__id,
            event_type_name: self.event_type__name.clone(),
            payload_content_type: self.payload_content_type.clone(),
            ip: self.ip.ip().to_string(),
            metadata: self.metadata.clone(),
            occurred_at: self.occurred_at,
            received_at: self.received_at,
            labels: self.labels.clone(),
        }
    }
}

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct Event {
    event_id: Uuid,
    event_type_name: String,
    payload_content_type: String,
    ip: String,
    metadata: Option<Value>,
    occurred_at: DateTime<Utc>,
    received_at: DateTime<Utc>,
    labels: Value,
}

#[api_v2_operation(
    summary = "List latest events",
    description = "Retrieves the 100 most recently ingested events for an application. Each event includes its type, payload content type, metadata, labels, and timestamps. Use application_id query parameter to filter by application.",
    operation_id = "events.list",
    consumes = "application/json",
    produces = "application/json",
    tags("Events Management", "mcp", "sdk")
)]
pub async fn list(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    qs: Query<Qs>,
) -> Result<Json<Vec<Event>>, Hook0Problem> {
    authorize_for_application(
        &state.db,
        &biscuit,
        Action::EventList {
            application_id: &qs.application_id,
        },
        state.max_authorization_time,
        state.debug_authorizer,
    )
    .await?;

    let raw_events = query_as!(
            EventRaw,
            "
                SELECT event__id, event_type__name, payload_content_type, ip, metadata, occurred_at, received_at, labels
                FROM event.event
                WHERE application__id = $1
                ORDER BY received_at DESC
                LIMIT 100
            ",
            &qs.application_id,
        )
        .fetch_all(&state.db)
        .await
        .map_err(Hook0Problem::from)?;

    let events = raw_events.iter().map(|re| re.to_event()).collect();
    Ok(Json(events))
}

#[derive(Debug)]
#[allow(non_snake_case)]
struct EventWithPayloadRaw {
    event__id: Uuid,
    event_type__name: String,
    payload: Option<Vec<u8>>,
    payload_content_type: String,
    ip: IpNetwork,
    metadata: Option<Value>,
    occurred_at: DateTime<Utc>,
    received_at: DateTime<Utc>,
    labels: Value,
}

impl EventWithPayloadRaw {
    pub fn to_event(&self, payload: &[u8]) -> EventWithPayload {
        EventWithPayload {
            event_id: self.event__id,
            event_type_name: self.event_type__name.clone(),
            payload: Base64.encode(payload),
            payload_content_type: self.payload_content_type.clone(),
            ip: self.ip.ip().to_string(),
            metadata: self.metadata.clone(),
            occurred_at: self.occurred_at,
            received_at: self.received_at,
            labels: self.labels.clone(),
        }
    }
}

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct EventWithPayload {
    event_id: Uuid,
    event_type_name: String,
    payload: String,
    payload_content_type: String,
    ip: String,
    metadata: Option<Value>,
    occurred_at: DateTime<Utc>,
    received_at: DateTime<Utc>,
    labels: Value,
}

#[api_v2_operation(
    summary = "Get an event by its ID",
    description = "Retrieves full details of a specific event including its payload (base64-encoded), event type, content type, metadata, labels, and timestamps. The event must belong to the specified application.",
    operation_id = "events.get",
    consumes = "application/json",
    produces = "application/json",
    tags("Events Management", "mcp", "sdk")
)]
pub async fn get(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    event_id: Path<Uuid>,
    qs: Query<Qs>,
) -> Result<Json<EventWithPayload>, Hook0Problem> {
    authorize_for_application(
        &state.db,
        &biscuit,
        Action::EventGet {
            application_id: &qs.application_id,
        },
        state.max_authorization_time,
        state.debug_authorizer,
    )
    .await?;

    let event_id = event_id.into_inner();

    let raw_event = query_as!(
            EventWithPayloadRaw,
            "
                SELECT event__id, event_type__name, payload, payload_content_type, ip, metadata, occurred_at, received_at, labels
                FROM event.event
                WHERE application__id = $1 AND event__id = $2
            ",
            &qs.application_id,
            &event_id,
        )
        .fetch_optional(&state.db)
        .await
        .map_err(Hook0Problem::from)?;

    match raw_event {
        Some(re) => {
            if let Some(p) = &re.payload {
                Ok(Json(re.to_event(p)))
            } else if let Some(object_storage) = &state.object_storage {
                let key = format!(
                    "{}/event/{}/{event_id}",
                    qs.application_id,
                    re.received_at.naive_utc().date()
                );
                let payload_object = object_storage
                    .client
                    .get_object()
                    .bucket(&object_storage.bucket)
                    .key(&key)
                    .send()
                    .await
                    .map_err(|e| {
                        log_object_storage_error_with_context!(
                            "S3 GET OBJECT failed",
                            error_chain = DisplayErrorContext(&e).to_string(),
                            object_key = &key,
                        );
                        Hook0Problem::InternalServerError
                    })?;
                let payload = payload_object
                    .body
                    .collect()
                    .await
                    .map_err(|e| {
                        log_object_storage_error_with_context!(
                            "S3 GET OBJECT body collect failed",
                            error_chain = format!("{e}"),
                            object_key = &key,
                        );
                        Hook0Problem::InternalServerError
                    })?
                    .to_vec();
                Ok(Json(re.to_event(&payload)))
            } else {
                error!(
                    "Payload of event {event_id} is not in database but object storage is disabled"
                );
                Ok(Json(re.to_event(&[])))
            }
        }
        None => Err(Hook0Problem::NotFound),
    }
}

/// Event to be ingested into Hook0.
#[derive(Debug, Deserialize, Apiv2Schema, Validate)]
pub struct EventPost {
    /// UUID of the application this event belongs to.
    application_id: Uuid,
    /// Optional unique identifier for this event (client-generated UUID). If not provided, a UUIDv7 will be generated by the server.
    event_id: Option<Uuid>,
    /// The type of event (e.g., 'user.created', 'order.completed'). Length: 1-200 characters.
    #[validate(non_control_character, length(min = 1, max = 200))]
    event_type: String,
    /// The event payload. For binary content, use base64 encoding. Max length: 699050 characters (512 KiB base64-encoded).
    #[validate(length(max = 699_050))] // 512 kio of payload * 4/3 (base64) in bytes
    payload: String,
    /// Content type of the payload. Valid values: text/plain, application/json, application/octet-stream+base64. Length: 1-100 characters.
    #[validate(non_control_character, length(min = 1, max = 100))]
    payload_content_type: String,
    /// Optional metadata key-value pairs associated with the event.
    #[validate(custom(function = "crate::validators::metadata"))]
    metadata: Option<HashMap<String, String>>,
    /// Timestamp when the event occurred.
    occurred_at: DateTime<Utc>,
    /// Labels for event filtering and routing to subscriptions.
    #[validate(custom(function = "crate::validators::labels"))]
    labels: HashMap<String, String>,
}

#[derive(Debug, Serialize, Apiv2Schema)]
pub struct IngestedEvent {
    application_id: Uuid,
    event_id: Uuid,
    received_at: DateTime<Utc>,
}

#[api_v2_operation(
    summary = "Ingest an event",
    description = "Sends an event to Hook0 for processing. The event will be matched against active subscriptions based on event type and labels, triggering webhook deliveries to matching endpoints. Requires event_type, payload, payload_content_type, labels, and occurred_at.",
    operation_id = "events.ingest",
    consumes = "application/json",
    produces = "application/json",
    tags("Events Management", "mcp", "sdk")
)]
pub async fn ingest(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    ip: UserIp,
    body: Json<EventPost>,
) -> Result<CreatedJson<IngestedEvent>, Hook0Problem> {
    let started_at = Instant::now();
    // Phase durations are accumulated here and only reported once the event has actually been ingested, so a request that fails halfway reports nothing.
    let mut phases: Vec<(&'static str, Duration)> = Vec::with_capacity(10);

    let application_id = body.application_id;

    let phase_started_at = Instant::now();
    authorize_for_application(
        &state.db,
        &biscuit,
        Action::EventIngest {
            application_id: &application_id,
        },
        state.max_authorization_time,
        state.debug_authorizer,
    )
    .await?;
    phases.push(("authorization", phase_started_at.elapsed()));

    let phase_started_at = Instant::now();
    if let Err(e) = body.validate() {
        return Err(Hook0Problem::Validation(e));
    }
    let metadata = match body.metadata.as_ref() {
        Some(m) => serde_json::to_value(m.clone())
            .expect("could not serialize subscription metadata into JSON"),
        None => json!({}),
    };
    let labels = serde_json::to_value(body.labels.clone())
        .expect("could not serialize event labels into JSON");
    phases.push(("validation", phase_started_at.elapsed()));

    let phase_started_at = Instant::now();

    let can_exceed_events_per_day_quota = query_scalar!(
        "
            SELECT o.price__id
            FROM event.application AS a
            INNER JOIN iam.organization AS o ON o.organization__id = a.organization__id
            WHERE a.application__id = $1
        ",
        &application_id
    )
    .fetch_one(&state.db)
    .await
    .map_err(Hook0Problem::from)?
    .is_some();

    let events_per_days_limit = state
        .quotas
        .get_limit_for_application(&state.db, Quota::EventsPerDay, &application_id)
        .await?;

    let current_events_per_day = if can_exceed_events_per_day_quota {
        0
    } else {
        // The daily allowance belongs to the organization, so today's events of all its applications
        // count, soft-deleted ones included: otherwise deleting an application and creating a new one
        // would hand out a fresh allowance. An application whose limit was overridden is the exception:
        // it keeps a budget of its own, exactly like `Quotas::get_limit_for_application` resolves it.
        query_scalar!(
            r#"
                SELECT COALESCE(SUM(epd.amount), 0)::integer AS "amount!"
                FROM event.application AS target
                INNER JOIN event.application AS counted
                    ON counted.organization__id = target.organization__id
                    AND (target.events_per_day_limit IS NULL OR counted.application__id = target.application__id)
                INNER JOIN event.events_per_day AS epd
                    ON epd.application__id = counted.application__id
                    AND epd.date = current_date
                WHERE target.application__id = $1
            "#,
            application_id
        )
        .fetch_one(&state.db)
        .await
        .map_err(Hook0Problem::from)?
    };

    phases.push(("quota_checks", phase_started_at.elapsed()));

    let can_ingest = if can_exceed_events_per_day_quota {
        true
    } else {
        current_events_per_day < events_per_days_limit
    };

    if can_ingest {
        if state.enable_quota_based_email_notifications {
            let actual_consumption_percent = 100 * current_events_per_day / events_per_days_limit;

            if actual_consumption_percent
                > i32::from(state.quota_notification_events_per_day_threshold)
            {
                let phase_started_at = Instant::now();

                // Template Mail — `recipient_first_name` is intentionally None
                // here and hydrated per-admin inside the send loop
                // (`quotas.rs::send_organization_email_notification`). A render
                // attempt before hydration returns Err (see
                // `mailer.rs::Mail::render` fail-fast check).
                let mail = Mail::QuotaEventsPerDayWarning {
                    recipient_first_name: None,
                    pricing_url_hash: "#pricing".to_owned(),
                    actual_consumption_percent,
                    current_events_per_day,
                    events_per_days_limit,
                    extra_variables: Vec::new(),
                };
                state
                    .quotas
                    .send_application_email_notification(
                        &state,
                        Quota::EventsPerDay,
                        QuotaNotificationType::Warning,
                        application_id,
                        mail,
                    )
                    .await?;

                phases.push(("quota_notification", phase_started_at.elapsed()));
            }
        }

        let phase_started_at = Instant::now();
        let content_type = PayloadContentType::from_str(&body.payload_content_type)?;
        let payload = content_type.validate_and_decode(&body.payload)?;
        phases.push(("payload_decode", phase_started_at.elapsed()));

        let phase_started_at = Instant::now();
        let mut tx = state.db.begin().await?;
        phases.push(("db_begin", phase_started_at.elapsed()));

        let phase_started_at = Instant::now();
        let payload_to_insert = if let Some(true) =
            state.object_storage.as_ref().map(|object_storage| {
                object_storage.store_event_payloads
                    && (object_storage.store_event_only_for.is_empty()
                        || object_storage
                            .store_event_only_for
                            .contains(&application_id))
            }) {
            None
        } else {
            Some(&payload)
        };
        let event = query_as!(
                IngestedEvent,
                "
                    INSERT INTO event.event (application__id, event__id, event_type__name, payload, payload_content_type, ip, metadata, occurred_at, received_at, labels)
                    VALUES ($1, COALESCE($2, uuidv7()), $3, $4, $5, $6, $7, $8, statement_timestamp(), $9)
                    RETURNING application__id AS application_id, event__id AS event_id, received_at
                ",
                application_id,
                body.event_id,
                &body.event_type,
                payload_to_insert,
                &body.payload_content_type,
                IpNetwork::from(ip.into_inner()),
                metadata,
                &body.occurred_at,
                labels,
            )
            .fetch_one(&mut *tx)
            .await
            .map_err(Hook0Problem::from)?;

        phases.push(("db_insert", phase_started_at.elapsed()));

        if let Some(object_storage) = &state.object_storage
            && object_storage.store_event_payloads
            && (object_storage.store_event_only_for.is_empty()
                || object_storage
                    .store_event_only_for
                    .contains(&application_id))
        {
            let phase_started_at = Instant::now();

            let key = format!(
                "{application_id}/event/{}/{}",
                event.received_at.naive_utc().date(),
                event.event_id
            );
            match object_storage
                .client
                .put_object()
                .bucket(&object_storage.bucket)
                .key(&key)
                .content_type(&body.payload_content_type)
                .body(ByteStream::from(payload.clone()))
                .send()
                .await
            {
                Ok(_) => {
                    report_event_payloads_stored_in_object_storage(1);
                    phases.push(("object_storage_put", phase_started_at.elapsed()));
                }
                Err(e) if object_storage.db_fallback_on_write_failure => {
                    // The row was inserted with a NULL payload (destined for object
                    // storage). Since the write failed and the DB fallback is enabled,
                    // backfill the payload into the DB column so the event is still
                    // deliverable — the output-worker reads the DB payload first.
                    log_object_storage_error_with_context!(
                        "S3 PUT OBJECT failed; falling back to storing the payload in the database",
                        error_chain = DisplayErrorContext(&e).to_string(),
                        object_key = &key,
                    );
                    query!(
                        "UPDATE event.event SET payload = $1 WHERE application__id = $2 AND event__id = $3",
                        &payload,
                        application_id,
                        event.event_id,
                    )
                    .execute(&mut *tx)
                    .await
                    .map_err(Hook0Problem::from)?;
                    report_event_payloads_stored_in_db_fallback(1);
                    // Kept apart from `object_storage_put` so that the cost of a failed
                    // PUT (usually a timeout) plus its recovery does not pollute the
                    // distribution of healthy writes.
                    phases.push(("object_storage_put_fallback", phase_started_at.elapsed()));
                }
                Err(e) => {
                    // DB fallback disabled: fail the request (and roll back the tx) so
                    // the payload is never stored in the database.
                    log_object_storage_error_with_context!(
                        "S3 PUT OBJECT failed",
                        error_chain = DisplayErrorContext(&e).to_string(),
                        object_key = &key,
                    );
                    return Err(Hook0Problem::InternalServerError);
                }
            }
        }

        let phase_started_at = Instant::now();
        tx.commit().await?;
        phases.push(("commit", phase_started_at.elapsed()));

        if let Some(pulsar) = &state.pulsar {
            let phase_started_at = Instant::now();

            match send_request_attempts_to_pulsar(
                &state.db,
                pulsar,
                application_id,
                event.event_id,
                event.received_at,
                &body.event_type,
                &payload,
                &body.payload_content_type,
                false,
            )
            .await
            {
                Ok(()) => {
                    phases.push(("request_attempts_enqueue", phase_started_at.elapsed()));
                }
                Err(e) => {
                    error!(
                        application_id = %application_id,
                        event_id = %event.event_id,
                        error = ?e,
                        "Some/all request attempts may not have been enqueued to Pulsar after commit; output-worker will need to reconcile"
                    );
                    // Kept apart from the success phase so the cost of a failed enqueue (usually
                    // the producer lock timing out) does not pollute the distribution of healthy
                    // sends — same rationale as `object_storage_put_fallback`.
                    phases.push((
                        "request_attempts_enqueue_failed",
                        phase_started_at.elapsed(),
                    ));
                }
            }
        }

        report_ingested_events(1);
        report_ingestion_duration(started_at.elapsed());
        report_ingestion_phase_durations(&phases);

        Ok(CreatedJson(event))
    } else {
        if state.enable_quota_based_email_notifications {
            // Template Mail — same hydration pattern as
            // `QuotaEventsPerDayWarning` above.
            let mail = Mail::QuotaEventsPerDayReached {
                recipient_first_name: None,
                pricing_url_hash: "#pricing".to_owned(),
                current_events_per_day,
                events_per_days_limit,
                extra_variables: Vec::new(),
            };
            state
                .quotas
                .send_application_email_notification(
                    &state,
                    Quota::EventsPerDay,
                    QuotaNotificationType::Reached,
                    application_id,
                    mail,
                )
                .await?;
        }
        Err(Hook0Problem::TooManyEventsToday(events_per_days_limit))
    }
}

#[derive(Debug, Deserialize, Apiv2Schema)]
pub struct ReplayEvent {
    application_id: Uuid,
}

#[api_v2_operation(
    summary = "Replay an event",
    description = "Re-triggers webhook deliveries for an existing event. All active subscriptions matching the event type and labels will receive the event again. Useful for retrying failed deliveries or testing webhooks.",
    operation_id = "events.replay",
    consumes = "application/json",
    tags("Events Management", "mcp", "sdk")
)]
pub async fn replay(
    state: Data<crate::State>,
    _: OaBiscuit,
    biscuit: ReqData<Biscuit>,
    event_id: Path<Uuid>,
    body: Json<ReplayEvent>,
) -> Result<NoContent, Hook0Problem> {
    let event_id = event_id.into_inner();

    authorize_for_application(
        &state.db,
        &biscuit,
        Action::EventReplay {
            application_id: &body.application_id,
        },
        state.max_authorization_time,
        state.debug_authorizer,
    )
    .await?;

    let mut tx = state.db.begin().await?;

    struct ReplayedEvent {
        received_at: DateTime<Utc>,
        event_type: String,
        payload: Option<Vec<u8>>,
        payload_content_type: String,
    }
    let replayed = query_as!(
        ReplayedEvent,
        "
            UPDATE event.event
            SET dispatched_at = NULL
            WHERE event__id = $1
                AND application__id = $2
            RETURNING received_at, event_type__name AS event_type, payload, payload_content_type
        ",
        event_id,
        body.application_id,
    )
    .fetch_optional(&mut *tx)
    .await
    .map_err(Hook0Problem::from)?;

    match replayed {
        Some(event) => {
            if let Some(pulsar) = &state.pulsar {
                let payload = if let Some(p) = event.payload {
                    Some(p)
                } else if let Some(os) = &state.object_storage {
                    let key = format!(
                        "{}/event/{}/{event_id}",
                        body.application_id,
                        event.received_at.naive_utc().date(),
                    );
                    match os
                        .client
                        .get_object()
                        .bucket(&os.bucket)
                        .key(&key)
                        .send()
                        .await
                    {
                        Ok(obj) => match obj.body.collect().await {
                            Ok(ab) => Some(ab.to_vec()),
                            Err(e) => {
                                log_object_storage_error_with_context!(
                                    "S3 GET OBJECT body collect failed",
                                    error_chain = format!("{e}"),
                                    object_key = &key,
                                );
                                None
                            }
                        },
                        Err(e) => {
                            log_object_storage_error_with_context!(
                                "S3 GET OBJECT failed",
                                error_chain = DisplayErrorContext(&e).to_string(),
                                object_key = &key,
                            );
                            None
                        }
                    }
                } else {
                    None
                };

                if let Some(p) = payload {
                    send_request_attempts_to_pulsar(
                        &mut *tx,
                        pulsar,
                        body.application_id,
                        event_id,
                        event.received_at,
                        &event.event_type,
                        &p,
                        &event.payload_content_type,
                        true,
                    )
                    .await?;

                    tx.commit().await?;
                    report_replayed_events(1);
                    Ok(NoContent)
                } else {
                    tx.rollback().await?;
                    Err(Hook0Problem::InternalServerError)
                }
            } else {
                tx.commit().await?;
                report_replayed_events(1);
                Ok(NoContent)
            }
        }
        None => Err(Hook0Problem::NotFound),
    }
}

#[allow(clippy::too_many_arguments)]
async fn send_request_attempts_to_pulsar<'e, E>(
    executor: E,
    pulsar: &Arc<PulsarConfig>,
    application_id: Uuid,
    event_id: Uuid,
    event_received_at: DateTime<Utc>,
    event_type: &str,
    payload: &[u8],
    payload_content_type: &str,
    wait_for_receipts: bool,
) -> Result<(), Hook0Problem>
where
    E: sqlx::PgExecutor<'e>,
{
    #[derive(Debug, Clone)]
    #[allow(non_snake_case)]
    struct RawRequestAttempt {
        request_attempt__id: Uuid,
        subscription__id: Uuid,
        created_at: DateTime<Utc>,
        http_method: String,
        http_url: String,
        http_headers: serde_json::Value,
        secret: Uuid,
        worker_id: Option<Uuid>,
        worker_queue_type: Option<String>,
    }

    // Rows are materialized (rather than streamed) so that when `executor` is the pool the connection
    // goes back to the pool before the Pulsar sends below, which can block on the shared producer lock.
    let request_attempts = query_as!(
        RawRequestAttempt,
        "
            SELECT
                ra.request_attempt__id,
                ra.subscription__id,
                ra.created_at,
                t_http.method AS http_method,
                t_http.url AS http_url,
                t_http.headers AS http_headers,
                s.secret,
                COALESCE(sw.worker__id, ow.worker__id) AS worker_id,
                COALESCE(w1.queue_type, w2.queue_type) AS worker_queue_type
            FROM webhook.request_attempt AS ra
            INNER JOIN webhook.subscription AS s ON s.subscription__id = ra.subscription__id
            INNER JOIN webhook.target_http AS t_http ON t_http.target__id = s.target__id
            LEFT JOIN webhook.subscription__worker AS sw ON sw.subscription__id = ra.subscription__id
            LEFT JOIN infrastructure.worker AS w1 ON w1.worker__id = sw.worker__id
            INNER JOIN event.application AS a ON a.application__id = s.application__id
            LEFT JOIN iam.organization__worker AS ow ON ow.organization__id = a.organization__id AND ow.default = true
            LEFT JOIN infrastructure.worker AS w2 ON w2.worker__id = ow.worker__id
            WHERE ra.event__id = $1
                AND ra.succeeded_at IS NULL AND ra.failed_at IS NULL
                AND NOT ra.paused
                AND a.deleted_at IS NULL
        ",
        &event_id,
    )
    .fetch_all(executor)
    .await?;

    let mut receipt_futures = Vec::new();

    for ra in request_attempts {
        if let Some(worker_id) = ra.worker_id
            && ra.worker_queue_type.as_deref() == Some("pulsar")
        {
            let request_attempt = RequestAttempt {
                application_id,
                request_attempt_id: ra.request_attempt__id,
                event_id,
                event_received_at,
                subscription_id: ra.subscription__id,
                created_at: ra.created_at,
                retry_count: 0,
                http_method: ra.http_method,
                http_url: ra.http_url,
                http_headers: ra.http_headers,
                event_type_name: event_type.to_owned(),
                payload: payload.to_owned(),
                payload_content_type: payload_content_type.to_owned(),
                secret: ra.secret,
            };

            let send_future = timeout(
                Duration::from_secs(3),
                pulsar.request_attempts_producer.lock(),
            )
            .await
            .map_err(|_| {
                error!("Timed out while waiting access to Pulsar producer");
                Hook0Problem::InternalServerError
            })?
            .send_non_blocking(
                format!(
                    "persistent://{}/{}/{}.request_attempt",
                    pulsar.tenant, pulsar.namespace, worker_id,
                ),
                request_attempt,
            )
            .await
            .map_err(|e| {
                error!("Error while sending a message to Pulsar: {e}");
                Hook0Problem::InternalServerError
            })?;

            if wait_for_receipts {
                let request_attempt_id = ra.request_attempt__id;
                let receipt_timeout = pulsar.send_receipt_timeout;
                receipt_futures.push(async move {
                    timeout(receipt_timeout, send_future)
                        .await
                        .map_err(|_| {
                            error!(%request_attempt_id, "Pulsar broker receipt timed out");
                            Hook0Problem::InternalServerError
                        })?
                        .map_err(|e| {
                            error!(%request_attempt_id, error = %e, "Pulsar broker rejected message");
                            Hook0Problem::InternalServerError
                        })?;
                    Ok::<(), Hook0Problem>(())
                });
            }

            report_request_attempts_sent_to_pulsar(1);
        }
    }

    if !receipt_futures.is_empty() {
        let start = Instant::now();
        let amount = receipt_futures.len();
        try_join_all(receipt_futures).await?;
        trace!(
            amount,
            elapsed_ms = start.elapsed().as_millis(),
            "Got all receipts from Pulsar"
        );
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    use strum::VariantNames;

    #[test]
    fn payload_content_type_schema_contract() {
        let schema = PayloadContentType::raw_schema();

        // Verify it's a string type
        assert_eq!(schema.data_type, Some(DataType::String));

        // Verify enum values are present and correct
        let enum_values = &schema.enum_;
        assert!(
            !enum_values.is_empty(),
            "PayloadContentType should have enum values"
        );
        assert_eq!(enum_values.len(), 3);

        let values: Vec<&str> = enum_values
            .iter()
            .map(|v| v.as_str().expect("Enum value should be a string"))
            .collect();

        assert!(values.contains(&"text/plain"), "Missing text/plain");
        assert!(
            values.contains(&"application/json"),
            "Missing application/json"
        );
        assert!(
            values.contains(&"application/octet-stream+base64"),
            "Missing application/octet-stream+base64"
        );

        // Verify description is set
        assert!(schema.description.is_some());
    }

    #[test]
    fn payload_content_type_schema_snapshot() {
        let schema = PayloadContentType::raw_schema();
        insta::assert_json_snapshot!(
            "payload_content_type_schema",
            serde_json::to_value(&schema).unwrap()
        );
    }

    #[test]
    fn payload_content_type_parsing() {
        for v in PayloadContentType::VARIANTS {
            let parsed_and_serialized: &str = PayloadContentType::from_str(v).unwrap().into();
            assert_eq!(*v, parsed_and_serialized);
        }
    }

    #[test]
    fn validate_json_payload() {
        let valid_payload = r#"{"test": true}"#;
        let invalid_payload = r#"{"test": true"#;

        assert_eq!(
            valid_payload.as_bytes().to_vec(),
            PayloadContentType::Json
                .validate_and_decode(valid_payload)
                .unwrap()
        );
        assert!(matches!(
            PayloadContentType::Json.validate_and_decode(invalid_payload),
            Err(Hook0Problem::EventInvalidJsonPayload(_))
        ));
    }

    #[test]
    fn validate_binary_payload() {
        let empty: Vec<u8> = vec![];
        let valid_payload = b"test";
        let valid_encoded_payload = Base64.encode(valid_payload);
        let invalid_payload = "   ";

        assert_eq!(
            empty,
            PayloadContentType::Binary.validate_and_decode("").unwrap()
        );
        assert_eq!(
            valid_payload,
            PayloadContentType::Binary
                .validate_and_decode(&valid_encoded_payload)
                .unwrap()
                .as_slice()
        );
        assert!(matches!(
            PayloadContentType::Binary.validate_and_decode(invalid_payload),
            Err(Hook0Problem::EventInvalidBase64Payload(_))
        ));
    }
}

#[cfg(test)]
mod events_per_day_quota_tests {
    use crate::google_ads::test_support::{
        issue_user_token, seed_event, seed_membership, seed_org, seed_user, test_state,
    };
    use crate::middleware_get_user_ip::GetUserIp;
    use crate::quotas::{QuotaLimits, QuotaValue, Quotas};
    use actix_web::http::StatusCode;
    use actix_web::{App, test, web};
    use sqlx::PgPool;
    use std::net::SocketAddr;

    /// What the plan allows per day: small, so that a handful of events reaches it.
    const EVENTS_ALLOWED_PER_DAY: QuotaValue = 3;

    /// Where the requests come from. The real user IP middleware reads it, and ingestion stores it.
    const CLIENT_ADDRESS: &str = "127.0.0.1:40000";

    /// Ingest one event into an application through the real endpoint and return the response status.
    /// A macro rather than a function because the type of an initialized actix test service is not
    /// nameable here.
    macro_rules! ingest {
        ($app:expr, $user_token:expr, $application_id:expr) => {{
            let request = test::TestRequest::post()
                .uri("/api/v1/event")
                .peer_addr(
                    CLIENT_ADDRESS
                        .parse::<SocketAddr>()
                        .expect("parse the client address"),
                )
                .insert_header(("Authorization", format!("Bearer {}", $user_token)))
                .set_json(serde_json::json!({
                    "application_id": $application_id,
                    "event_type": "test.resource.created",
                    "payload": "{\"i\":1}",
                    "payload_content_type": "application/json",
                    "occurred_at": chrono::Utc::now(),
                    "labels": {"k": "v"},
                }))
                .to_request();
            test::call_service(&$app, request).await.status()
        }};
    }

    /// Ingestion reads today's consumption from this view, which a background task refreshes in
    /// production. Refreshing it here takes the staleness out of what the test measures.
    async fn refresh_events_per_day(pool: &PgPool) {
        sqlx::query("REFRESH MATERIALIZED VIEW event.events_per_day")
            .execute(pool)
            .await
            .expect("refresh event.events_per_day");
    }

    /// The daily allowance belongs to the organization. Deleting an application frees its slot for a
    /// new one, but the events the deleted application received today must still count, otherwise
    /// deleting and recreating an application hands out a fresh allowance as often as one likes.
    ///
    /// Driven through the real endpoint and middlewares against a real Postgres.
    #[sqlx::test]
    async fn rotating_applications_does_not_reset_the_organizations_daily_event_quota(
        pool: PgPool,
    ) {
        let keypair = biscuit_auth::KeyPair::new();
        let private_key = keypair.private();

        let user = seed_user(&pool).await;
        let org = seed_org(&pool, user).await;
        seed_membership(&pool, user, org, "editor").await;
        let user_token = issue_user_token(&pool, &private_key, user, org, "editor").await;

        // The first application received an event today, then was deleted to make room for the
        // second one, which also received an event: the organization is at 2 of its 3 events.
        let (deleted_application, _) = seed_event(&pool, org).await;
        sqlx::query(
            "UPDATE event.application SET deleted_at = statement_timestamp() WHERE application__id = $1",
        )
        .bind(deleted_application)
        .execute(&pool)
        .await
        .expect("soft-delete the first application");
        let (current_application, _) = seed_event(&pool, org).await;

        let mut state = test_state(pool.clone(), private_key.clone(), None).await;
        state.quotas = Quotas::new(
            true,
            QuotaLimits {
                global_free_organizations_per_user_limit: QuotaValue::MAX,
                global_applications_per_organization_limit: QuotaValue::MAX,
                global_members_per_organization_limit: QuotaValue::MAX,
                global_events_per_day_limit: EVENTS_ALLOWED_PER_DAY,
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
            App::new()
                .app_data(web::Data::new(state))
                .wrap(GetUserIp {
                    reverse_proxy_cidrs: vec![],
                    behind_cloudflare: false,
                })
                .service(
                    web::scope("/api/v1").service(
                        web::scope("/event")
                            .wrap(biscuit_auth)
                            .route("", web::post().to(super::ingest)),
                    ),
                ),
        )
        .await;

        // Under the limit: accepted. This is also what shows the test can ingest at all, so the
        // refusal below cannot come from a broken setup.
        refresh_events_per_day(&pool).await;
        assert_eq!(
            ingest!(app, user_token, current_application),
            StatusCode::CREATED,
            "an organization under its daily limit must be able to ingest"
        );

        // The organization is now at 3 of 3, while the current application alone is only at 2.
        refresh_events_per_day(&pool).await;
        assert_eq!(
            ingest!(app, user_token, current_application),
            StatusCode::TOO_MANY_REQUESTS,
            "the events a deleted application received today must still count against the organization"
        );
    }
}
