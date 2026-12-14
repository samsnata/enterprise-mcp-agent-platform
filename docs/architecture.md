# Enterprise automation: architecture and delivery contract

Status: proposed design, not a deployed or benchmarked system.

## Customer workflow

Request → tool selection → authorization → approval → execution.

## System boundaries

Mock CRM; no live writes. External integrations must be isolated behind typed adapters. No credentials or customer records belong in this repository.

```mermaid
flowchart LR
 A[Client] --> B[Validated API]
 B --> C[Domain workflow]
 C --> D[Read-only evidence or model]
 C --> E[Policy gate]
 E --> F[Human review]
 C --> G[Redacted telemetry]
```

## Architecture decisions

- Keep domain logic independent of HTTP and vendor SDKs so it can be tested without external services.
- Validate inputs at trust boundaries; treat retrieved documents as data, never as executable instructions.
- Fail closed on missing authorization, unavailable evidence or invalid model outputs.
- Require explicit human approval for consequential external writes; use idempotency keys and bounded retries.
- Separate tenant data, redact logs and version datasets, prompts and models.

## Customer acceptance

Measure Tool success, unauthorized action rate. Establish baseline and thresholds with the customer before rollout. Use held-out cases and report failures as well as aggregate metrics. No measured results are claimed yet.

## Rollout

Local synthetic demo → integration sandbox → shadow evaluation → limited pilot. Roll back to the last approved version if safety or reliability gates fail.
