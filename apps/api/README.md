# Quiet Ledger Development API

A dependency-light Node HTTP application that proves the frontend/backend contract before production infrastructure is selected.

Current characteristics:

- API prefix `/api/v1`
- structured JSON envelopes and errors
- request IDs
- one MiB request-body limit
- local-origin CORS
- injected state adapter
- volatile in-memory persistence
- no authentication

It is a development adapter, not a production server. Future persistence must implement the state-store port and future protected gameplay must add authentication, authorization, idempotency and concurrency controls.
