# ADR 0003: Transport-Neutral Services

**Status:** Accepted in v0.90 and retained in v0.91

Page controllers call domain services. Services call repository interfaces. Local and HTTP adapters implement the same operations. The current prototype remains local-first while a server can be introduced without changing page-level call shapes. Browser state is not considered authoritative for future progression or transactions.
