FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable pnpm && corepack prepare pnpm@9.1.0 --activate

FROM base AS builder
WORKDIR /app
COPY . .
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
RUN pnpm build
RUN pnpm deploy --filter=@gitprofilex/api --prod /prod/api

FROM base AS runner
WORKDIR /app
COPY --from=builder /prod/api .

EXPOSE 3000
CMD ["npm", "start"]
