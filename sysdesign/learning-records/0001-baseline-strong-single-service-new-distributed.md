# Baseline: strong single-service and pipeline skills, new to distributed-systems theory

Recorded 2026-12-07, at course creation. Inferred from the other courses' lesson lists, because the progress DB was not reachable locally that day. There is no quiz evidence yet.

**Already covered elsewhere (use as bridges, don't re-teach):**
- `backend/` (153 lessons): schema and API design, idempotency keys, the outbox pattern, HTTP caching (ETags, Cache-Control, output caching), rate-limit headers, load shedding, distributed tracing, multi-tenancy, EF Core. The work stack is .NET.
- `dataeng/` (81 lessons): Kafka topics, partitions, keys, offsets, consumer groups, rebalancing, delivery semantics, dead-letter handling; dbt and Airflow; one lesson on "what breaks at 100×" and one on stream vs batch.
- `go/`: concurrency, an HTTP service (linkshort), Postgres with pgx. `python/`: FastAPI. `rust/`: an axum service.

**New (every course so far kept these at vocabulary level):** replication and its anomalies, partitioning and consistent hashing, consistency models and CAP, consensus, distributed transactions and sagas, clocks and partial failure, capacity estimation, and the system design interview format.

**Assumption to verify early:** the learner has never done a timed system design interview. Lesson 1's exercise and the first mock (Lesson 16) will show where the real starting point is. Record the outcome.
