ARG NODE_VERSION=24

FROM node:${NODE_VERSION} AS build
WORKDIR /app
ENV VITE_API_ENDPOINT=API_ENDPOINT_PLACEHOLDER
ENV VITE_API_TIMEOUT=API_TIMEOUT_PLACEHOLDER
COPY frontend/ ./
RUN --mount=type=bind,source=mediakit,target=/mediakit \
    rm -rf -- dist/ && npm ci && npm run build

FROM caddy:2.11.9@sha256:4851e54a46b206517c574821bb5cc67f170d2156041e9fbc4c9193b45e84a75b
RUN sed -i '/file_server/i try_files {path} /index.html' /etc/caddy/Caddyfile
RUN apk --no-cache upgrade \
    && apk --no-cache add curl
COPY --from=build /app/dist /usr/share/caddy/

COPY frontend/scripts/docker-entrypoint.sh /docker-entrypoint.sh

EXPOSE 80
CMD ["/docker-entrypoint.sh"]
