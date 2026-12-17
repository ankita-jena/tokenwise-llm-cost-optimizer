# Architecture

```mermaid
flowchart TD
 A[Visitor] --> B[React workload form]
 B --> C[Browser local storage]
 B --> D[Plain-English parser]
 D --> E[Review and edit fields]
 E --> F[Deterministic TypeScript cost engine]
 F --> G[Results and chart]
 G --> H[Share snapshot]
 G --> I[Lead capture UI]
 I -. production integration .-> J[Serverless API]
 J --> K[Supabase]
 J --> L[Transactional email]
```

## Data flow
The visitor enters one or more workload lines. The intake helper extracts only explicitly stated numeric fields and leaves uncertain values unchanged. The visitor reviews the form. The deterministic engine calculates current token spend and applies caching, batch, then routing scenarios sequentially. Results are rendered per line and in aggregate.

## Stack
Vite, React, TypeScript, Recharts, Lucide, and Vitest. The stack keeps the prototype light and deployable as static assets.

## Bounded LLM cost and latency
The current prototype does not call an LLM, so its LLM spend is zero. A production intake endpoint should enforce per-IP rate limits, maximum text length, request timeout, schema validation, daily spend cap below $5, and a manual-form fallback.

## At 10,000 reports/day
Move report storage and calculations behind versioned serverless APIs; use Postgres/Supabase with indexes and retention policies; add queue-based email delivery, caching, observability, abuse controls, and load tests. Store only a public report ID in share URLs.
