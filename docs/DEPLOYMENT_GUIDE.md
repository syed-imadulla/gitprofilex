# Deployment Guide

GitProfileX is designed to run everywhere, from lightweight Vercel serverless functions to fully containerized Docker deployments.

## Vercel Deployment

GitProfileX uses a standard Monorepo setup which Vercel handles natively.

1. Import your GitProfileX fork into Vercel.
2. The `vercel.json` at the root automatically handles monorepo rewrites:
   - `/api/*` rewrites to `apps/api`
   - `/*` rewrites to `apps/playground`
3. Environment variables:
   - `GITHUB_TOKEN` (optional but highly recommended to avoid rate limits).

## Docker Deployment

GitProfileX provides production-ready, multi-stage Dockerfiles.

### Using Docker Compose

The easiest way to spin up both the API and the Playground locally or on a VM:

```bash
docker-compose up -d --build
```

This starts:
- **API** on `http://localhost:4000`
- **Playground** on `http://localhost:3000`

### Building Individual Images

```bash
# API
docker build -t gitprofilex-api -f apps/api/Dockerfile .

# Playground
docker build -t gitprofilex-playground -f apps/playground/Dockerfile .
```
