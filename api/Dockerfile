ARG RUST_VERSION=1.100-trixie

FROM rust:${RUST_VERSION} AS builder-rust
WORKDIR /app
ARG FEATURES=""

RUN apt-get update && apt-get install -y protobuf-compiler

RUN --mount=type=bind,source=Cargo.toml,target=Cargo.toml \
    --mount=type=bind,source=Cargo.lock,target=Cargo.lock \
    --mount=type=bind,source=api,target=api \
    --mount=type=bind,source=cli,target=cli \
    --mount=type=bind,source=ci/validate-dockerfiles,target=ci/validate-dockerfiles \
    --mount=type=bind,source=play,target=play \
    --mount=type=bind,source=clients/rust,target=clients/rust \
    --mount=type=bind,source=clients/mcp,target=clients/mcp \
    --mount=type=bind,source=clients/sdkgen,target=clients/sdkgen \
    --mount=type=bind,source=clients/dashboard-examples,target=clients/dashboard-examples \
    --mount=type=bind,source=ci/release-packages,target=ci/release-packages \
    --mount=type=bind,source=output-worker,target=output-worker \
    --mount=type=bind,source=sentry-integration,target=sentry-integration \
    --mount=type=bind,source=protobuf,target=protobuf \
    --mount=type=cache,sharing=private,target=/app/target/ \
    --mount=type=cache,sharing=private,target=/usr/local/cargo/registry/ \
    <<EOF
set -e
cd api || exit 1
SQLX_OFFLINE=true cargo build --locked --release --no-default-features --features "${FEATURES}"
cd .. || exit 1
cp ./target/release/hook0-api /
EOF

FROM debian:trixie-slim
ARG UID=10001
RUN apt-get update -y \
    && apt-get install -y --no-install-recommends adduser curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*
RUN adduser \
    --disabled-password \
    --gecos "" \
    --home "/nonexistent" \
    --shell "/sbin/nologin" \
    --no-create-home \
    --uid "${UID}" \
    appuser
USER appuser
COPY --from=builder-rust /hook0-api /
ENV DISABLE_SERVING_WEBAPP=true

CMD ["/hook0-api"]
