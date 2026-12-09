# syntax=docker/dockerfile:1

# ========================
# BASE
# ========================
FROM node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS base

RUN addgroup -S -g 1001 nextjs \
    && adduser -S -u 1001 nextjs -G nextjs \
    && mkdir -p /app \
    && chown nextjs:nextjs /app

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

# ========================
# BUILD BASE
# ========================
FROM base AS build-base

RUN npm install -g yarn@1.22.22 \
    && npm cache clean --force

# ========================
# DEPS
# ========================
FROM build-base AS deps

USER nextjs

COPY --chown=nextjs:nextjs package.json yarn.lock ./

RUN --mount=type=cache,target=/tmp/yarn-cache,uid=1001,gid=1001 \
    YARN_CACHE_FOLDER=/tmp/yarn-cache \
    yarn install --frozen-lockfile --non-interactive

# ========================
# BUILDER
# ========================
FROM build-base AS builder

USER nextjs

COPY --from=deps --chown=nextjs:nextjs /app/node_modules ./node_modules
COPY --chown=nextjs:nextjs . .

# Public environment variables
ARG NEXT_PUBLIC_SITE_URL=
ARG NEXT_PUBLIC_WHATSAPP_E164=
ARG NEXT_PUBLIC_LINKEDIN_URL=
ARG NEXT_PUBLIC_GITHUB_URL=
ARG NEXT_PUBLIC_CONTACT_EMAIL=
ARG NEXT_PUBLIC_RESUME_URL=
ARG NEXT_PUBLIC_RESUME_URL_EN=

ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_WHATSAPP_E164=$NEXT_PUBLIC_WHATSAPP_E164
ENV NEXT_PUBLIC_LINKEDIN_URL=$NEXT_PUBLIC_LINKEDIN_URL
ENV NEXT_PUBLIC_GITHUB_URL=$NEXT_PUBLIC_GITHUB_URL
ENV NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL
ENV NEXT_PUBLIC_RESUME_URL=$NEXT_PUBLIC_RESUME_URL
ENV NEXT_PUBLIC_RESUME_URL_EN=$NEXT_PUBLIC_RESUME_URL_EN

# Create the cache mount's parent as nextjs so the build can write to .next.
RUN mkdir -p /app/.next

RUN --mount=type=cache,target=/app/.next/cache,uid=1001,gid=1001 \
    yarn build

# ========================
# PRODUCTION
# ========================
FROM base AS production

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=builder --chown=nextjs:nextjs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nextjs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nextjs /app/public ./public

RUN mkdir -p /app/.next/cache \
    && chown nextjs:nextjs /app/.next/cache

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
