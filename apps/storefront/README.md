# Storefront (Astro + Cloudflare)

Astro storefront using Shopify Storefront API, deployed to Cloudflare Pages.

## Requirements

- Node.js 22+ (see `.nvmrc`)

## Development

```bash
pnpm install
pnpm --filter storefront dev
```

Copy env vars from `web/.env` into `apps/storefront/.env` (see `.env.example`).

## Health check

`GET /api/health` — verifies Storefront API connectivity.

## Deploy

Cloudflare Pages via `.github/workflows/cloudflare-deploy.yml`.
