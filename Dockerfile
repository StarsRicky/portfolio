FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG VITE_SITE_URL
RUN npm run lint && npm run build

FROM scratch AS static
COPY --from=build /app/dist/ /
