# Tokenwise — LLM Cost Optimizer

A responsive LLM spend estimator for engineering leads and founders who want to understand token costs and model optimization opportunities. It supports multiple workload lines, editable token prices, sequential savings scenarios, charts, browser persistence, and a shareable report snapshot.

## Quick start
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` if configuring integrations.
4. Run `npm run dev` and open the local URL printed by Vite.
5. Run `npm test` and `npm run build`.

## Deploy
Import the public GitHub repository into Vercel or Netlify. Build command: `npm run build`; output directory: `dist`. This starter is a client-side application. Do not collect real customer leads until a server-side database and email integration are connected.

## Screenshots and demo
## Live Demo

[Visit Tokenwise — LLM Cost Optimizer](https://tokenwise-llm-cost-optimizer-vert.vercel.app/)

Screenshots and demo video will be added here.
### Dashboard
![Tokenwise Dashboard](dashboard.png.png)

### Optimization Snapshot
![Optimization Snapshot](optimization.png.png)

### Model Pricing Comparison
![Model Pricing](model-pricing.png.png)

## Decisions
1. React + TypeScript: typed UI and calculations with a familiar ecosystem.
2. Deterministic cost engine: calculations must be inspectable and reproducible; AI is not used for arithmetic.
3. Editable prices: all starter catalog prices are estimates and must be verified against official provider pages before a real estimate is trusted.
4. Sequential levers: each saving is calculated on the remaining spend, preventing additive double-counting.
5. Browser persistence first: enables a functional prototype without exposing credentials; production lead storage needs a server-side backend.

## Limitations before production
- The plain-English intake uses conservative pattern extraction only; it is not yet an LLM integration.
- Price catalog and quality tiers require current official verification and benchmark citations.
- Lead capture is browser-local, not a real backend or transactional email.
- Share links encode the report in the URL; use a server-side public report ID and strip personal information before production.
- Add rate limiting, server-side input validation, a hard daily LLM spend cap, generated Open Graph images, and automated accessibility/Lighthouse checks.
