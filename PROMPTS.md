# Prompts

## Current prototype
No LLM prompt is executed. The UI uses conservative deterministic numeric pattern extraction and explicitly asks users to review the extracted fields.

## Planned production intake prompt
System:
You convert a user's description of LLM API usage into structured workload estimates. Extract only facts explicitly stated. Never invent provider, model, volume, token counts, task type, quality requirement, cacheable-prefix share, or batch eligibility. Use null for unknown values. Return JSON only matching the supplied schema. Do not calculate costs or recommend models.

User:
{{workload_description}}

## Required output schema (conceptual)
{
  "workloads": [{
    "name": "string",
    "provider": "string|null",
    "model": "string|null",
    "requestsPerMonth": "number|null",
    "inputTokensPerRequest": "number|null",
    "outputTokensPerRequest": "number|null",
    "taskType": "chat|classification|summarization|code|rag|agentic|null",
    "qualityRequirement": "frontier|good|cheapest|null",
    "cacheablePrefixSharePercent": "number|null",
    "batchEligibleSharePercent": "number|null",
    "inferredFields": ["field names"]
  }]
}

Validate with Zod on the server before returning data. Reject malformed or out-of-range values and fall back to the manual form. Keep all cost arithmetic in `src/lib/engine.ts`.

## Experiments
Record actual prompt versions, malformed examples, latency, and validation failures here after testing.
