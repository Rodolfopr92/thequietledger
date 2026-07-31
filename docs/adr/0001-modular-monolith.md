# ADR 0001: Modular Monolith

**Status:** Accepted in v0.91

The Quiet Ledger will scale as one product with explicit feature and domain boundaries. Microfrontends and independent backend services are rejected until team size, deployment independence or measured load justify them. This keeps transactions, canon, testing and local development coherent while leaving extraction seams through services, repositories and packages.
