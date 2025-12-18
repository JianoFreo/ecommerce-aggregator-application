# Meta Ecommerce Aggregator

A pnpm-powered monorepo that bundles a NestJS backend and a Next.js frontend to surface cross-marketplace deals (Amazon, eBay, Shopify). Shared schemas live under `packages/shared` via Zod.

## Stack Overview

- **Backend**: NestJS (REST + GraphQL), Prisma placeholder, in-memory cache standing in for Redis, mocked marketplace integrations.
- **Frontend**: Next.js 14 App Router + Tailwind with bespoke theme tokens; landing/search/product detail experiences.
- **Shared**: Zod schemas for products/offers/filters reused on both sides.
- **Infra**: Docker Compose wiring backend, frontend, Postgres, Redis, Meilisearch (standing in for Elasticsearch).

## Getting Started

1. **Install dependencies**
   ```bash
   pnpm install
   ```
2. **Environment variables**
   Copy `.env.example` to `.env` as needed. Key vars:
   - `PORT` (default `4000`)
   - `NEXT_PUBLIC_API_BASE` (frontend -> backend URL)
   - Marketplace API keys (mock defaults provided)
3. **Run locally**
   ```bash
   pnpm dev
   ```
   This runs backend + frontend concurrently (via workspace scripts).
4. **Docker Compose**
   ```bash
   docker compose up --build
   ```
   Spins up backend (http://localhost:4000), frontend (http://localhost:3000), Postgres (5432), Redis (6379), Meilisearch (7700).

## Testing & Linting

- Backend unit tests: `pnpm --filter @meta-ecommerce/backend test`
- Backend e2e tests: `pnpm --filter @meta-ecommerce/backend test:e2e`
- Frontend lint: `pnpm --filter @meta-ecommerce/frontend lint`
- Format all: `pnpm format`

## Project Layout

- `apps/backend`: NestJS application (Products, Search, Integrations modules, GraphQL gateway).
- `apps/frontend`: Next.js 14 application with landing/search/detail experiences + shared components.
- `packages/shared`: Zod schemas/DTO definitions reused by both apps.

## Deployment Notes

- Replace mocked connectors with real API clients and move cache provider to Redis.
- Configure Prisma schema + migrations for persistent storage.
- Swap Meilisearch with Elasticsearch/OpenSearch if needed.
- Tighten security (OAuth secrets, HTTPS, request validation) before production.
