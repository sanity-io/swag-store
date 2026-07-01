---
name: Hydrogen to Astro
overview: Migrate the storefront from Shopify Hydrogen on Oxygen to a new parallel Astro app using the Storefront API, deployed to Cloudflare, while keeping Sanity Studio and serverless functions unchanged. Cut over traffic only after commerce, cart, and i18n parity are proven.
todos:
  - id: seg-0-scaffold
    content: "Segment 0: Scaffold apps/storefront (Astro + @astrojs/cloudflare), Storefront client, health check, wrangler + Cloudflare CI preview deploy"
    status: completed
  - id: seg-1-layout-cms
    content: "Segment 1: Layout, policies, robots/sitemap, Sanity CMS pages + home (no preview), Portable Text modules"
    status: completed
  - id: seg-2-commerce
    content: "Segment 2: Collections + PDP (Shopify + Sanity), product islands, OpenAI feed, Cloudflare caching"
    status: completed
  - id: seg-3-cart
    content: "Segment 3: Cart API routes, session cookie, cart UI islands, checkout/discount deep links"
    status: completed
  - id: seg-4-i18n
    content: "Segment 4: [locale] routing, Markets @inContext, LocalizedLink + country selector"
    status: completed
  - id: seg-5-preview
    content: "Segment 5: Sanity visual editing + preview API, update studio presentationTool origins"
    status: completed
  - id: seg-6-polish
    content: "Segment 6: Analytics, newsletter API, redirects, performance pass"
    status: completed
  - id: seg-7-cutover
    content: "Segment 7: DNS cutover, disable Oxygen CI, archive web/ Hydrogen app"
    status: completed
isProject: false
---

# Hydrogen → Astro + Storefront API + Cloudflare (segmented)

## Current state (what we are leaving)

| Layer | Today | Migration impact |
|-------|--------|------------------|
| Storefront | [web/](web/) — Hydrogen 2025.7.1, React Router 7, Oxygen worker ([web/server.ts](web/server.ts)) | **Replace** with new Astro app; keep `web/` running until cutover |
| CMS | [sanity/](sanity/) + GROQ in [web/app/groq/queries.ts](web/app/groq/queries.ts) | **Keep**; port queries + typegen path |
| Deploy | [.github/workflows/oxygen-deployment-1000043130.yml](.github/workflows/oxygen-deployment-1000043130.yml) | **Add** Cloudflare workflow; retire Oxygen after cutover |
| Cart | Hydrogen `CartForm`, session in [web/app/lib/session.ts](web/app/lib/session.ts), UI in [web/app/components/CartMain.tsx](web/app/components/CartMain.tsx) | **Reimplement** via Storefront Cart API + Astro API routes |
| Preview | `hydrogen-sanity` — [web/app/routes/api.preview.ts](web/app/routes/api.preview.ts), [web/app/root.tsx](web/app/root.tsx) | **Reimplement** in Segment 5 (after commerce; per your preference) |

```mermaid
flowchart LR
  subgraph today [Today]
    Browser --> Oxygen
    Oxygen --> HydrogenRR[React Router SSR]
    HydrogenRR --> StorefrontAPI[Storefront API]
    HydrogenRR --> SanityAPI[Sanity API]
    Studio[Sanity Studio] --> SanityAPI
  end

  subgraph target [Target]
    Browser2[Browser] --> CF[Cloudflare Pages or Workers]
    CF --> AstroSSR[Astro SSR plus islands]
    AstroSSR --> StorefrontAPI2[Storefront API]
    AstroSSR --> SanityAPI2[Sanity API]
    Studio2[Sanity Studio] --> SanityAPI2
  end
```

---

## Target monorepo shape (parallel cutover)

```
swag-store/
├── apps/
│   └── storefront/          # NEW Astro app (do not delete web/ yet)
├── web/                     # Existing Hydrogen (production until cutover)
├── sanity/                  # Unchanged
├── functions/               # Unchanged
├── packages/
│   └── storefront-core/     # OPTIONAL but recommended: shared GROQ, GraphQL strings, types
└── pnpm-workspace.yaml      # Add apps/storefront (+ packages/*)
```

**Align workspace tooling:** root [package.json](package.json) still lists npm `workspaces`; [pnpm-workspace.yaml](pnpm-workspace.yaml) is authoritative — update both to include `apps/storefront`.

---

## Segment 0 — Foundation and decisions (1–2 days)

**Goal:** Runnable Astro app on Cloudflare with a verified Storefront API connection; no feature parity yet.

**Tasks:**
- Scaffold `apps/storefront` with Astro 5, `@astrojs/cloudflare`, Tailwind 4 (match current styling approach in [web/app/styles/](web/app/styles/)).
- Add `wrangler.toml` (or `wrangler.jsonc`) for local dev: `wrangler pages dev` / adapter SSR.
- Implement a thin **Storefront client** module (e.g. `apps/storefront/src/lib/shopify/storefront.ts`):
  - `POST https://{store}.myshopify.com/api/{version}/graphql.json`
  - `X-Shopify-Storefront-Access-Token`, `@inContext(country, language)` on queries
  - Env via `astro.env` / Wrangler secrets (mirror vars from [web/env.d.ts](web/env.d.ts): `PUBLIC_STORE_DOMAIN`, `PUBLIC_STOREFRONT_API_TOKEN`, etc.)
- Set up **GraphQL codegen** without Hydrogen CLI: `@graphql-codegen/cli` + `@shopify/api-codegen-preset` (or copy existing documents from [web/app/lib/fragments.ts](web/app/lib/fragments.ts) and route queries).
- Health-check page: `GET /api/health` runs a minimal `shop { name }` query.
- **CI:** new workflow `.github/workflows/cloudflare-deploy.yml` — build Astro, deploy to Cloudflare Pages (preview on PR, production on `main`). **Do not remove** Oxygen workflow yet.

**Exit criteria:** `pnpm --filter storefront dev` works locally; preview deploy on Cloudflare succeeds; Storefront query returns shop name.

---

## Segment 1 — Layout, static/read routes, SEO (3–5 days)

**Goal:** Marketing shell and low-risk routes without cart.

**Port (server-rendered Astro pages):**
- Global layout from [web/app/components/PageLayout.tsx](web/app/components/PageLayout.tsx), [Header](web/app/components/Header.tsx), [Footer](web/app/components/Footer.tsx) — start as **React islands** only where interactivity is required (locale selector, mobile nav).
- Policies: [web/app/routes/($locale).policies.*](web/app/routes/($locale).policies._index.tsx) — Storefront `shop.policies` query.
- Robots + sitemaps: [web/app/routes/[robots.txt].tsx](web/app/routes/[robots.txt].tsx), sitemap routes.
- CMS pages: [web/app/routes/($locale).pages.$handle.tsx](web/app/routes/($locale).pages.$handle.tsx) + [web/app/groq/queries.ts](web/app/groq/queries.ts).
- Home (content-only first): Sanity modules via `@sanity/client`; defer live `Query`/stega until Segment 5.
- Portable Text: port serializers from [web/app/serializers/](web/app/serializers/) and module components ([Grid](web/app/components/Grid.tsx), [Faqs](web/app/components/Faqs.tsx), etc.) as Astro components or `client:visible` islands.

**Shared types:**
- Point `sanity-typegen.json` at `../sanity/schema.json` (same pattern as [web/sanity-typegen.json](web/sanity-typegen.json)).
- Optionally extract GROQ + generated types to `packages/storefront-core` so Hydrogen and Astro share one source during parallel run.

**Exit criteria:** Home, `/pages/*`, `/policies/*`, robots/sitemap render on Cloudflare preview; no cart in header yet (or static “Cart (0)” placeholder).

---

## Segment 2 — Commerce read routes (5–8 days)

**Goal:** Collections and PDPs with Shopify data; Sanity overlay on products.

**Port:**
- Collections index, handle, all: [web/app/routes/($locale).collections.*](web/app/routes/($locale).collections.$handle.tsx)
- Product PDP: [web/app/routes/($locale).products.$handle.tsx](web/app/routes/($locale).products.$handle.tsx) — parallel Sanity + Storefront fetch (same pattern as today).
- Product UI: [ProductForm](web/app/components/ProductForm.tsx), [ProductItem](web/app/components/ProductItem.tsx), variant selection — **client island** (cannot be pure Astro; needs client state).
- OpenAI feed + JSON-LD: [web/app/lib/openaiProductFeed.ts](web/app/lib/openaiProductFeed.ts), API route `src/pages/api/openai-product-feed/[format].ts`.
- Caching: use `Astro.locals.runtime.caches` (Cloudflare Cache API) for header/footer-style queries; document TTL strategy (replace Hydrogen `CacheLong()`).

**Exit criteria:** Browse collections and PDPs on Cloudflare; add-to-cart button present but may be wired in Segment 3.

---

## Segment 3 — Cart, checkout, discounts (5–7 days) — highest risk

**Goal:** Replace Hydrogen cart stack end-to-end.

**Architecture:**

```mermaid
sequenceDiagram
  participant Browser
  participant AstroAPI as Astro_API_routes
  participant Cookie as Cart_cookie
  participant SFAPI as Storefront_Cart_API

  Browser->>AstroAPI: POST /api/cart (add/update/remove)
  AstroAPI->>Cookie: read cartId
  AstroAPI->>SFAPI: cartCreate / cartLinesAdd / etc.
  SFAPI-->>AstroAPI: cart + checkoutUrl
  AstroAPI->>Cookie: set cartId
  AstroAPI-->>Browser: JSON cart state
  Browser->>Browser: optimistic UI island
```

**Implement:**
- Session: cart ID cookie (port logic from [web/app/lib/session.ts](web/app/lib/session.ts) using `SESSION_SECRET`; consider `iron-session` or signed cookie).
- API routes: `src/pages/api/cart.ts` — map actions from [web/app/routes/($locale).cart.tsx](web/app/routes/($locale).cart.tsx) (`CartForm` actions → explicit POST bodies).
- Client island: port [CartMain](web/app/components/CartMain.tsx), [AddToCartButton](web/app/components/AddToCartButton.tsx), [useCartFetchers](web/app/hooks/useCartFetchers.tsx) — replace Hydrogen hooks with custom fetch + optimistic state (or evaluate `@shopify/hydrogen-react` **only** for `Money`/`Image` if bundle size acceptable on Workers).
- Checkout: link to `cart.checkoutUrl` (hosted Shopify checkout — unchanged).
- Deep links: `/cart/:lines` and `/discount/:code` as Astro redirects/API routes.
- Locale → cart buyer identity: port [web/app/root.tsx](web/app/root.tsx) locale-change cart country update.

**Exit criteria:** Full add/update/remove/discount flow; checkout redirects; cart drawer matches current UX in [PageLayout](web/app/components/PageLayout.tsx).

---

## Segment 4 — i18n / Shopify Markets (3–5 days)

**Goal:** Locale-prefixed URLs and market-aware pricing.

**Port:**
- [web/app/lib/i18n.ts](web/app/lib/i18n.ts), [web/app/lib/localization.ts](web/app/lib/localization.ts), [LocalizedLink](web/app/components/LocalizedLink.tsx), [CountrySelector](web/app/components/CountrySelector.tsx).
- Astro routing: `src/pages/[locale]/...` or middleware-based prefix (mirror `($locale)` behavior from [web/app/routes/($locale).tsx](web/app/routes/($locale).tsx)).
- Middleware: validate locale, set `country`/`language` on `Astro.locals` for Storefront `@inContext`.

**Exit criteria:** `/en-ca/products/...` (and other markets) show correct currency; cart identity syncs on locale change.

---

## Segment 5 — Sanity preview and visual editing (3–5 days)

**Goal:** Editor experience parity (your chosen timing: after core commerce).

**Replace `hydrogen-sanity` with:**
- `@sanity/client` + `@sanity/visual-editing` (+ optional `@sanity/astro` helpers).
- Preview API route: replace [web/app/routes/api.preview.ts](web/app/routes/api.preview.ts) with `src/pages/api/preview.ts` (enable/disable preview cookie + redirect).
- CSP / `frame-ancestors`: port rules from [web/app/entry.server.tsx](web/app/entry.server.tsx) to Astro middleware.
- Update [sanity/sanity.config.ts](sanity/sanity.config.ts) `presentationTool`:
  - `previewUrl` → Cloudflare production + preview deploy URLs
  - `allowOrigins` → add Cloudflare domains (today localhost-only).
- Stega overlays on home/pages/PDP (replace `<Query>` from hydrogen-sanity).

**Exit criteria:** Editors open Presentation in Studio and see live preview on Cloudflare deploy; draft content visible in preview mode.

---

## Segment 6 — Analytics, newsletter, polish (2–4 days)

**Port:**
- Analytics: replace Hydrogen `Analytics.Provider` in [web/app/root.tsx](web/app/root.tsx) with GTM/dataLayer or your existing analytics approach ([hydrogen-analytics skill patterns](https://shopify.dev/docs/api/hydrogen/latest/utilities/analytics)).
- Newsletter: [web/app/routes/($locale).newsletter.ts](web/app/routes/($locale).newsletter.ts) → Astro API route writing Sanity `customer` docs.
- Subscribe page, discount flows, redirects ([web/app/lib/redirect.ts](web/app/lib/redirect.ts) + Storefront redirect lookup on 404).
- Performance: image optimization via `@sanity/image-url` + Shopify CDN URLs; audit Workers bundle size.

---

## Segment 7 — Cutover and decommission (2–3 days)

**Goal:** Production traffic on Cloudflare; remove Hydrogen/Oxygen.

**Tasks:**
- DNS: point storefront domain to Cloudflare (or Shopify custom domain per your setup).
- Run parallel for 1–2 weeks: compare key flows (PDP, cart, checkout, locales).
- Switch [.github/workflows/oxygen-deployment-1000043130.yml](.github/workflows/oxygen-deployment-1000043130.yml) off or archive; make Cloudflare workflow required.
- Rename or remove `web/` after confidence window; update root README and [README.md](README.md) dev instructions.
- Remove Hydrogen-only deps: `@shopify/hydrogen`, `@shopify/mini-oxygen`, `hydrogen-sanity`, MiniOxygen diagnostics plugin.

**Exit criteria:** Production on Cloudflare; Oxygen deployment disabled; `web/` archived or deleted.

---

## Cloudflare hosting recommendation

| Option | When to use |
|--------|-------------|
| **Cloudflare Pages** (SSR via `@astrojs/cloudflare`) | Default — simple Git integration, preview URLs, matches “deploy to Cloudflare” ask |
| **Workers** (same adapter, advanced `wrangler` config) | If you need custom bindings, Durable Objects, or complex edge logic later |

Use **Wrangler secrets** for `SESSION_SECRET`, `SANITY_API_TOKEN`, `PRIVATE_STOREFRONT_API_TOKEN` (if used server-only). Keep Storefront **public** token in env only where needed client-side (prefer server-only mutations for cart).

---

## Risk register (plan for these explicitly)

| Risk | Mitigation |
|------|------------|
| Cart/session on Workers | API routes only for mutations; signed httpOnly cart cookie |
| Workers CPU/time limits | Cache Storefront reads; avoid waterfall on PDP (parallel `Promise.all`) |
| Visual editing complexity | Deferred to Segment 5; Studio unchanged until then |
| Dual maintenance during parallel run | Shared `packages/storefront-core` for GROQ + GraphQL documents |
| Node version (e.g. Node 24) | Pin **Node 22 LTS** in `.nvmrc` / CI for Astro app; unrelated to Hydrogen MiniOxygen issues |
| Customer Account API | Currently unused ([web/app/graphql/customer-account/](web/app/graphql/customer-account/)) — defer post-cutover |

---

## Suggested segment order and dependencies

```mermaid
flowchart TD
  S0[Segment_0_Foundation]
  S1[Segment_1_Layout_SEO_CMS]
  S2[Segment_2_Commerce_read]
  S3[Segment_3_Cart]
  S4[Segment_4_i18n]
  S5[Segment_5_Preview]
  S6[Segment_6_Analytics_polish]
  S7[Segment_7_Cutover]

  S0 --> S1
  S1 --> S2
  S2 --> S3
  S2 --> S4
  S3 --> S6
  S4 --> S6
  S2 --> S5
  S5 --> S6
  S6 --> S7
```

Segments 3 and 4 can overlap after Segment 2; Segment 5 can start once PDP/home loaders are stable (does not require cart).

---

## What stays untouched (by design)

- [sanity/](sanity/) Studio, schemas, deploy workflow
- [functions/](functions/) and [sanity.blueprint.ts](sanity.blueprint.ts)
- Shopify Admin / catalog / Markets configuration
- Hosted Shopify Checkout (no custom checkout build)

---

## First PR scope (recommended)

Single PR for **Segment 0 only**: `apps/storefront` scaffold, Storefront health check, Cloudflare preview deploy, workspace + CI wiring — no user-facing pages yet. Validates hosting and API before committing to cart/preview work.
