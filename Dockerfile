# syntax=docker/dockerfile:1
FROM ghcr.io/typst/typst:0.15.0 AS typst

FROM node:24-alpine AS build
# Tyquire compiles posts by shelling out to the Typst CLI
COPY --from=typst /bin/typst /usr/local/bin/typst
WORKDIR /app

# Install from the manifests alone, so this layer is reused from the registry cache
# until the dependencies change, rather than on every post edit
COPY package.json package-lock.json .npmrc ./
RUN --mount=type=cache,id=npm,target=/root/.npm npm ci

ARG BASE_PATH
ENV BASE_PATH=$BASE_PATH
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --start-interval=3s \
    CMD ["sh", "-c", "wget -q --spider http://127.0.0.1:8080/ || exit 1"]

EXPOSE 8080
