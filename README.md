# Decisioning API

Consent-safe personalisation decisioning API. Given a visitor context, URL, and consent level, returns which variant they should see.

## System Architecture

![System Architecture](image.png)

## Decision Flow

![Decision Flow](docs/decision-flow.png)

---

## Stack

- Fastify 5 + TypeScript
- Vitest for testing
- pnpm package manager

## Quick Start

```bash
pnpm install
pnpm dev        # starts dev server on :3000
pnpm test       # run tests
```

## API

### GET /config/:siteId

Returns the site's rule configuration with caching headers.

- **ETag**: SHA-256 hash of config (strong ETag)
- **Cache-Control**: `public, max-age=60, stale-while-revalidate=300`
- Supports `If-None-Match` → 304 Not Modified

**CDN / Edge / Origin caching behaviour:**

- **Origin** serves fresh responses for 60 s (`max-age=60`). Within that window every request is served from the origin's in-memory store with no re-computation.
- **CDN / Edge** nodes cache the response and may serve stale copies for up to 5 min while revalidating in the background (`stale-while-revalidate=300`). This keeps latency low for globally distributed readers even when the origin response changes.
- **ETag** enables conditional requests (`If-None-Match`): when a CDN or browser cache expires, it can revalidate without re-downloading the full payload — the origin returns `304 Not Modified` if the config hasn't changed.

### POST /decide

Returns the variant a visitor should see based on rules and consent.

```json
{
  "siteId": "site-abc",
  "visitor": {
    "visitorId": "v1",
    "country": "DE",
    "language": "en",
    "deviceType": "desktop",
    "referrerDomain": null,
    "returning": false,
    "traits": {}
  },
  "consent": {
    "marketing": true,
    "analytics": true
  }
}
```

## Consent Boundary

When `consent.marketing = false`, only safe contextual fields are passed to the rule engine: `country`, `language`, `deviceType`, `referrerDomain`. Fields like `visitorId`, `returning`, and `traits` are structurally removed — rules referencing them automatically fail.

## Seed Data

- **site-abc**: country=DE → variant-de, returning=true → variant-returning, fallback → variant-default
- **site-xyz**: deviceType=mobile → variant-mobile, fallback → variant-default

## Frontend (Next.js Demo UI)

```bash
cd frontend
pnpm install
pnpm dev        # starts on :3001 (backend must be running on :3000)
```

### LLM Copy Assistant — Logging, Trace & Safety

- Every LLM pipeline stage emits a structured log with a `[LLM:<stage>]` prefix — stages are `call`, `tool-call`, `validation-fail`, `retry`, `fallback`, and `success`. These appear in the server console and can be routed to any structured logging / tracing backend.
- **Tool-calling pattern**: The model receives a `getApprovedClaims` tool definition, calls it to retrieve allowed claims, then generates headlines constrained to those claims. This mirrors real LLM tool-use flows (OpenAI function calling / Anthropic tool use).
- **Claim validation** is enforced server-side: the service checks `usedClaimIds ⊆ allowedClaims` after every generation. If the model returns a claim ID not in the allowed set, the response is rejected.
- On validation failure the service retries exactly once. If the retry also fails validation, a deterministic fallback headline (built from the first allowed claim) is returned — the model never controls which claims reach the user without passing validation.
- The `provider` field in every response makes it transparent whether the output came from the model (`"mock"`) or the safety fallback (`"fallback"`).

## Further Improvements

- **Cache `/decide` on the preview page** — debounce or cache recent decisions client-side to avoid redundant API calls on rapid profile switches.
- **Rate-limit & protect admin endpoints** — add rate limiting and authentication (e.g. API keys or JWT) to admin-facing routes like the preview panel.
- **Real LLM provider** — replace the mock headline generator with an actual LLM provider (e.g. Claude API) for production-quality copy generation.
