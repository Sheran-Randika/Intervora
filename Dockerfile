# syntax=docker/dockerfile:1
# Production image (Next.js standalone output). Migrations run on start-up
# before the server accepts traffic.
FROM node:22.23.5-alpine AS base
RUN apk add --no-cache libc6-compat
ENV NEXT_TELEMETRY_DISABLED=1
RUN corepack enable

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* .npmrc* ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
ARG NEXT_PUBLIC_SERVER_URL=http://localhost:3000
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL \
    NEXT_OUTPUT=standalone \
    NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Static pages are prerendered from the CMS, so the build needs a reachable,
# migrated database. Credentials arrive as BuildKit secrets and are not stored
# in any image layer:
#   docker build --network host \
#     --secret id=database_url,env=DATABASE_URL --secret id=payload_secret,env=PAYLOAD_SECRET .
RUN --mount=type=secret,id=database_url,required=true \
    --mount=type=secret,id=payload_secret,required=true \
    DATABASE_URL="$(cat /run/secrets/database_url)" \
    PAYLOAD_SECRET="$(cat /run/secrets/payload_secret)" \
    pnpm build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Migration tooling (payload CLI + sources) for `pnpm migrate` on start-up.
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nextjs:nodejs /app/src ./src
COPY --from=builder --chown=nextjs:nodejs /app/tsconfig.json /app/package.json ./
USER nextjs
EXPOSE 3000
CMD ["sh", "-c", "node node_modules/payload/bin.js migrate && node server.js"]
