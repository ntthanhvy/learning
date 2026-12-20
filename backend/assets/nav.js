// Course navigation. Single source of truth for the lesson & reference lists.
// Include on every page: <script src="../assets/nav.js"></script> (end of body).
// Unlike the Go course, there is no date-locking: this course is open-ended and
// lessons are generated one at a time — register each new lesson/reference here.
(() => {
  const ROOT = /\/(lessons|reference)\//.test(location.pathname) ? "../" : "";
  // Course icon as the tab favicon (icons are shared, in /assets/icons/).
  document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="${ROOT}../assets/icons/backend.svg">`);

  const LESSONS = [
    { n: 1, date: "2026-07-07", title: "What happens after fetch()?",
      file: "lessons/0001-what-happens-after-fetch.html" },
    { n: 2, date: "2026-07-08", title: "Tables are not JSON",
      file: "lessons/0002-tables-are-not-json.html" },
    { n: 3, date: "2026-07-09", title: "The API contract",
      file: "lessons/0003-the-api-contract.html" },
    { n: 4, date: "2026-07-10", title: "Who are you?",
      file: "lessons/0004-who-are-you.html" },
    { n: 5, date: "2026-07-11", title: "Should I add an index?",
      file: "lessons/0005-should-i-add-an-index.html" },
    { n: 6, date: "2026-07-12", title: "What actually happens inside a transaction",
      file: "lessons/0006-what-actually-happens-in-a-transaction.html" },
    { n: 7, date: "2026-07-13", title: "What a 500 should (and shouldn't) tell the client",
      file: "lessons/0007-what-a-500-should-tell-the-client.html" },
    { n: 8, date: "2026-07-14", title: "Why two instances break your \"stateless\" server",
      file: "lessons/0008-two-instances-break-your-server.html" },
    { n: 9, date: "2026-07-15", title: "Where caching belongs",
      file: "lessons/0009-where-caching-belongs.html" },
    { n: 10, date: "2026-07-16", title: "Background jobs",
      file: "lessons/0010-background-jobs.html" },
    { n: 11, date: "2026-07-17", title: "Rate limiting & backpressure",
      file: "lessons/0011-rate-limiting-and-backpressure.html" },
    { n: 12, date: "2026-07-18", title: "Authorization: what are you allowed to do?",
      file: "lessons/0012-authorization-what-are-you-allowed-to-do.html" },
    { n: 13, date: "2026-07-19", title: "Logging & monitoring: how you find out something's wrong",
      file: "lessons/0013-logging-and-monitoring.html" },
    { n: 14, date: "2026-07-20", title: "Reading a backend PR: substance over style",
      file: "lessons/0014-reading-a-backend-pr.html" },
    { n: 15, date: "2026-07-21", title: "Pagination: offset vs. cursor",
      file: "lessons/0015-pagination-offset-vs-cursor.html" },
    { n: 16, date: "2026-07-22", title: "API versioning: what changes safely, what doesn't",
      file: "lessons/0016-api-versioning.html" },
    { n: 17, date: "2026-07-23", title: "SQL injection & input validation",
      file: "lessons/0017-sql-injection-and-input-validation.html" },
    { n: 18, date: "2026-07-24", title: "Connection pool sizing & exhaustion",
      file: "lessons/0018-connection-pool-sizing-and-exhaustion.html" },
    { n: 19, date: "2026-07-25", title: "Schema migrations: evolving a table without breaking anything",
      file: "lessons/0019-schema-migrations.html" },
    { n: 20, date: "2026-07-26", title: "Synthesis: reviewing one small feature end-to-end",
      file: "lessons/0020-synthesis-mark-order-urgent.html" },
    { n: 21, date: "2026-07-27", title: "Configuration: what belongs in code, what belongs in the environment",
      file: "lessons/0021-configuration-env-vs-code.html" },
    { n: 22, date: "2026-07-28", title: "CSRF: the other half of cookie auth",
      file: "lessons/0022-csrf-the-other-half-of-cookie-auth.html" },
    { n: 23, date: "2026-07-29", title: "Mass assignment & overexposure",
      file: "lessons/0023-mass-assignment-and-overexposure.html" },
    { n: 24, date: "2026-07-30", title: "SSRF: server-side request forgery",
      file: "lessons/0024-ssrf-server-side-request-forgery.html" },
    { n: 25, date: "2026-07-30", title: "Concurrency is not parallelism, and a goroutine is not a thread",
      file: "lessons/0025-concurrency-parallelism-threads-coroutines.html" },
    { n: 26, date: "2026-07-31", title: "Idempotency keys: making POST safe to retry",
      file: "lessons/0026-idempotency-keys-safe-retries.html" },
    { n: 27, date: "2026-08-01", title: "Graceful shutdown: what happens the instant before a process dies",
      file: "lessons/0027-graceful-shutdown.html" },
    { n: 28, date: "2026-08-02", title: "Circuit breaker: stop calling what's already down",
      file: "lessons/0028-circuit-breaker.html" },
    { n: 29, date: "2026-08-03", title: "The outbox pattern: making a DB write and an event atomic",
      file: "lessons/0029-outbox-pattern.html" },
    { n: 30, date: "2026-08-04", title: "Webhook signature verification: trusting a request from outside",
      file: "lessons/0030-webhook-signature-verification.html" },
    { n: 31, date: "2026-08-05", title: "Service-to-service auth: when the caller isn't a person",
      file: "lessons/0031-service-to-service-auth.html" },
    { n: 32, date: "2026-08-06", title: "Retries: exponential backoff and jitter",
      file: "lessons/0032-retries-exponential-backoff-and-jitter.html" },
    { n: 33, date: "2026-08-07", title: "Optimistic locking: the version-column alternative to FOR UPDATE",
      file: "lessons/0033-optimistic-locking-version-columns.html" },
    { n: 34, date: "2026-08-08", title: "Soft delete: keeping the row, hiding the record",
      file: "lessons/0034-soft-delete.html" },
    { n: 35, date: "2026-08-09", title: "Upsert: INSERT ... ON CONFLICT",
      file: "lessons/0035-upsert-insert-on-conflict.html" },
    { n: 36, date: "2026-08-10", title: "The N+1 query problem",
      file: "lessons/0036-n-plus-one-queries.html" },
    { n: 37, date: "2026-08-11", title: "Transaction isolation levels",
      file: "lessons/0037-transaction-isolation-levels.html" },
    { n: 38, date: "2026-08-12", title: "Foreign key referential actions: what happens to the children",
      file: "lessons/0038-foreign-key-referential-actions.html" },
    { n: 39, date: "2026-08-13", title: "MVCC: how Postgres actually does isolation",
      file: "lessons/0039-mvcc-how-postgres-does-isolation.html" },
    { n: 40, date: "2026-08-14", title: "Deadlocks: when two transactions wait on each other forever",
      file: "lessons/0040-deadlocks.html" },
    { n: 41, date: "2026-08-15", title: "context.Context: the cancellation signal riding along with every request",
      file: "lessons/0041-context-cancellation-and-deadlines.html" },
    { n: 42, date: "2026-08-16", title: "Interfaces and the driver abstraction",
      file: "lessons/0042-interfaces-and-the-driver-abstraction.html" },
    { n: 43, date: "2026-08-17", title: "Database views and materialized views",
      file: "lessons/0043-database-views-and-materialized-views.html" },
    { n: 44, date: "2026-08-18", title: "JSONB: when one column is allowed to be a schema of its own",
      file: "lessons/0044-jsonb-semi-structured-columns.html" },
    { n: 45, date: "2026-08-19", title: "Unit vs. integration tests: where the line actually is",
      file: "lessons/0045-unit-vs-integration-tests.html" },
    { n: 46, date: "2026-08-20", title: "Audit logging: recording what happened, not just what's true now",
      file: "lessons/0046-audit-logging-recording-what-happened.html" },
    { n: 47, date: "2026-08-21", title: "Health checks: why checking the DB in the wrong one causes cascading restarts",
      file: "lessons/0047-health-checks-cascading-restarts.html" },
    { n: 48, date: "2026-08-22", title: "Password hashing: storing a secret you should never be able to read back",
      file: "lessons/0048-password-hashing.html" },
    { n: 49, date: "2026-08-23", title: "Dead-letter queues: what happens to a job that never succeeds",
      file: "lessons/0049-dead-letter-queues.html" },
    { n: 50, date: "2026-08-24", title: "The bulkhead pattern: giving each dependency its own lifeboat",
      file: "lessons/0050-bulkhead-pattern.html" },
    { n: 51, date: "2026-08-25", title: "ETags and conditional requests: a fingerprint for \"did this change?\"",
      file: "lessons/0051-etags-and-conditional-requests.html" },
    { n: 52, date: "2026-08-26", title: "CORS: why the browser blocks your own fetch()",
      file: "lessons/0052-cors-same-origin-policy.html" },
    { n: 53, date: "2026-08-27", title: "File uploads: why your API shouldn't proxy the bytes",
      file: "lessons/0053-file-uploads-presigned-urls.html" },
    { n: 54, date: "2026-08-28", title: "Full-text search: why LIKE '%word%' doesn't scale",
      file: "lessons/0054-full-text-search-postgres.html" },
    { n: 55, date: "2026-08-29", title: "Table partitioning: one logical table, many physical ones",
      file: "lessons/0055-table-partitioning.html" },
    { n: 56, date: "2026-08-30", title: "Advisory locks: coordinating processes without a new row",
      file: "lessons/0056-postgres-advisory-locks.html" },
    { n: 57, date: "2026-08-31", title: "Cache stampede: when the cache itself causes the outage",
      file: "lessons/0057-cache-stampede-thundering-herd.html" },
    { n: 58, date: "2026-09-01", title: "Synthesis: the same \"is this current?\" check, three layers",
      file: "lessons/0058-same-version-three-layers.html" },
    { n: 59, date: "2026-09-02", title: "Row-level security: the database enforces the same rule your handler does",
      file: "lessons/0059-row-level-security.html" },
    { n: 60, date: "2026-09-03", title: "CHECK constraints: teaching the row its own rules",
      file: "lessons/0060-check-constraints.html" },
    { n: 61, date: "2026-09-04", title: "statement_timeout & lock_timeout: a query that should have died minutes ago",
      file: "lessons/0061-statement-timeout-and-lock-timeout.html" },
    { n: 62, date: "2026-09-05", title: "OAuth, OpenID Connect, PKCE, and refresh tokens: \"Sign in with Google,\" properly named",
      file: "lessons/0062-oauth-oidc-pkce-refresh-tokens.html" },
    { n: 63, date: "2026-09-06", title: "Polling, long polling, SSE, and WebSockets: how \"real-time\" actually gets to the browser",
      file: "lessons/0063-polling-sse-websockets.html" },
    { n: 64, date: "2026-09-07", title: "Secrets management: the credential that isn't a password",
      file: "lessons/0064-secrets-management.html" },
    { n: 65, date: "2026-09-08", title: "Distributed tracing: one request ID, many services",
      file: "lessons/0065-distributed-tracing-and-correlation-ids.html" },
    { n: 66, date: "2026-09-09", title: "API gateway & BFF: naming the layer in front of your services",
      file: "lessons/0066-api-gateway-and-bff.html" },
    { n: 67, date: "2026-09-10", title: "The job-status resource: how a client finds out a background job finished",
      file: "lessons/0067-job-status-resource-pattern.html" },
    { n: 68, date: "2026-09-11", title: "SLOs, error budgets, and postmortems: what you do with the signal once monitoring finds it",
      file: "lessons/0068-slo-error-budgets-and-postmortems.html" },
    { n: 69, date: "2026-09-12", title: "Load balancing: the layer named since Lesson 8, taught for the first time",
      file: "lessons/0069-load-balancing-algorithms-l4-l7.html" },
    { n: 70, date: "2026-09-13", title: "Feature flags: separating \"deployed\" from \"on\"",
      file: "lessons/0070-feature-flags.html" },
    { n: 71, date: "2026-09-14", title: "Load shedding: choosing who gets turned away",
      file: "lessons/0071-load-shedding.html" },
    { n: 72, date: "2026-09-15", title: "Event-driven architecture: naming the paradigm behind the mechanisms",
      file: "lessons/0072-event-driven-architecture-vocabulary.html" },
    { n: 73, date: "2026-09-16", title: "COPY and bulk insert: loading a million rows without a million round trips",
      file: "lessons/0073-copy-and-bulk-insert.html" },
    { n: 74, date: "2026-09-17", title: "Primary key design: choosing what identifies a row",
      file: "lessons/0074-primary-key-design.html" },
    { n: 75, date: "2026-09-18", title: "Database triggers: code that runs without anyone calling it",
      file: "lessons/0075-database-triggers.html" },
    { n: 76, date: "2026-09-19", title: "Window functions and CTEs: SQL that sees more than one row at a time",
      file: "lessons/0076-window-functions-and-ctes.html" },
    { n: 77, date: "2026-09-20", title: "Recursive CTEs: querying a tree without knowing how deep it goes",
      file: "lessons/0077-recursive-ctes.html" },
    { n: 78, date: "2026-09-21", title: "Multi-tenant data models: one app, many customers, whose rows are whose",
      file: "lessons/0078-multi-tenant-data-models.html" },
    { n: 79, date: "2026-09-22", title: "PgBouncer: pooling the pools",
      file: "lessons/0079-pgbouncer-external-connection-pooling.html" },
    { n: 80, date: "2026-09-23", title: "Timestamps: storing time without losing it",
      file: "lessons/0080-timestamps-and-time-zones.html" },
    { n: 81, date: "2026-09-24", title: "Request validation: writing the shape down instead of checking it by hand",
      file: "lessons/0081-request-validation-and-json-schema.html" },
    { n: 82, date: "2026-09-25", title: "A fixed set of values: Postgres ENUM vs. CHECK-constrained text",
      file: "lessons/0082-postgres-enum-type.html" },
    { n: 83, date: "2026-09-26", title: "Problem Details: the error contract someone already standardized",
      file: "lessons/0083-problem-details-rfc7807.html" },
    { n: 84, date: "2026-09-27", title: "Sagas: what replaces a transaction once two services are involved",
      file: "lessons/0084-sagas-and-eventual-consistency.html" },
    { n: 85, date: "2026-09-28", title: "Read replicas: why the same query can return different answers a moment apart",
      file: "lessons/0085-read-replicas-and-replication-lag.html" },
    { n: 86, date: "2026-09-29", title: "The write-ahead log: the fourth letter of ACID, finally named",
      file: "lessons/0086-write-ahead-log-durability.html" },
    { n: 87, date: "2026-09-30", title: "Change data capture: tapping the WAL instead of polling a table",
      file: "lessons/0087-change-data-capture.html" },
    { n: 88, date: "2026-10-02", title: "Event sourcing: when the log stops being a side effect and becomes the data",
      file: "lessons/0088-event-sourcing.html" },
    { n: 89, date: "2026-10-03", title: "Canary releases vs. blue-green deployments: small blast radius, one layer down",
      file: "lessons/0089-canary-releases-and-blue-green-deployments.html" },
    { n: 90, date: "2026-10-04", title: "Backups and disaster recovery: what survives when the WAL itself doesn't",
      file: "lessons/0090-backups-and-disaster-recovery.html" },
    { n: 91, date: "2026-10-05", title: "Delivery semantics: the three guarantees hiding behind every retry",
      file: "lessons/0091-delivery-semantics-exactly-once-myth.html" },
    { n: 92, date: "2026-10-06", title: "Savepoints: rolling back part of a transaction, not all of it",
      file: "lessons/0092-savepoints-partial-rollback.html" },
    { n: 93, date: "2026-10-07", title: "Deferrable constraints: checking at commit instead of mid-transaction",
      file: "lessons/0093-deferrable-constraints.html" },
    { n: 94, date: "2026-10-08", title: "Lock modes: why ALTER TABLE blocks reads that FOR UPDATE never touches",
      file: "lessons/0094-postgres-lock-modes.html" },
    { n: 95, date: "2026-10-09", title: "SKIP LOCKED: claiming one job off a queue table without blocking",
      file: "lessons/0095-skip-locked-job-claiming.html" },
    { n: 96, date: "2026-10-10", title: "Rate-limit headers: telling a client its quota before it gets rejected",
      file: "lessons/0096-rate-limit-response-headers.html" },
    { n: 97, date: "2026-10-11", title: "HATEOAS: letting the response say what to do next",
      file: "lessons/0097-hateoas-hypermedia-controls.html" },
    { n: 98, date: "2026-10-12", title: "Autovacuum and bloat: the cleanup Lesson 39 said was out of scope",
      file: "lessons/0098-autovacuum-and-table-bloat.html" },
    { n: 99, date: "2026-10-13", title: "Clickjacking: the attack that never touches your API",
      file: "lessons/0099-clickjacking-and-security-headers.html" },
    { n: 100, date: "2026-10-14", title: "CSP's real job: locking down scripts, not just frames",
      file: "lessons/0100-content-security-policy-script-src.html" },
    { n: 101, date: "2026-10-15", title: "gRPC: the other API shape",
      file: "lessons/0101-grpc-the-other-api-shape.html" },
    { n: 102, date: "2026-10-15", title: "WebSocket vs SignalR: a protocol and the library on top of it",
      file: "lessons/0102-websocket-vs-signalr.html" },
    { n: 103, date: "2026-10-16", title: "Dependency injection: who hands a handler its database?",
      file: "lessons/0103-dependency-injection-di-container.html" },
    { n: 104, date: "2026-10-17", title: "The middleware pipeline: order is the feature",
      file: "lessons/0104-aspnet-middleware-pipeline.html" },
    { n: 105, date: "2026-10-18", title: "IHostedService: a worker living inside your app process",
      file: "lessons/0105-ihostedservice-background-services.html" },
    { n: 106, date: "2026-10-19", title: "EF Core's own flavor of N+1",
      file: "lessons/0106-ef-core-change-tracking-n-plus-one.html" },
    { n: 107, date: "2026-10-20", title: "async/await: C#'s coroutine, named properly this time",
      file: "lessons/0107-async-await-task-sync-over-async.html" },
    { n: 108, date: "2026-10-21", title: "Fan out to 3 services, get all results or the first error",
      file: "lessons/0108-structured-concurrency-errgroup-whenall.html" },
    { n: 109, date: "2026-10-22", title: "Fan out to 3 is easy. Fan out to 3,000 needs a limit.",
      file: "lessons/0109-bounded-fan-out-setlimit-semaphoreslim.html" },
    { n: 110, date: "2026-10-23", title: "First result wins: Task.WhenAny and Go's select, minus the losers",
      file: "lessons/0110-first-result-wins-whenany-select-cancel.html" },
    { n: 111, date: "2026-10-24", title: "One call, one deadline: context.WithTimeout vs CancellationTokenSource's timeout",
      file: "lessons/0111-single-call-timeout-withtimeout-cancelafter.html" },
    { n: 112, date: "2026-10-25", title: "After the timeout fires: retry-with-backoff, now in C# too",
      file: "lessons/0112-retry-with-backoff-after-a-timeout.html" },
    { n: 113, date: "2026-10-26", title: "Circuit breaker, now in C# too",
      file: "lessons/0113-circuit-breaker-lock-statement.html" },
    { n: 114, date: "2026-10-27", title: "The bulkhead pattern, now in C# too",
      file: "lessons/0114-bulkhead-pattern-semaphoreslim-concurrentdictionary.html" },
    { n: 115, date: "2026-10-28", title: "Worker pools: the other way to bound fan-out",
      file: "lessons/0115-worker-pools-channel-t.html" },
    { n: 116, date: "2026-10-29", title: "Graceful shutdown, now in C# too",
      file: "lessons/0116-graceful-shutdown-ihostapplicationlifetime.html" },
    { n: 117, date: "2026-10-30", title: "Health checks, now in C# too",
      file: "lessons/0117-health-checks-ihealthcheck-aspnet-core.html" },
    { n: 118, date: "2026-10-31", title: "Rate limiting, now in C# too",
      file: "lessons/0118-rate-limiting-aspnetcore-ratelimiter-middleware.html" },
    { n: 119, date: "2026-11-01", title: "Optimistic locking, now in C# too",
      file: "lessons/0119-optimistic-concurrency-efcore-rowversion.html" },
    { n: 120, date: "2026-11-02", title: "The outbox pattern, now in C# too",
      file: "lessons/0120-outbox-pattern-efcore-savechanges.html" },
    { n: 121, date: "2026-11-03", title: "Idempotency keys, now in C# too",
      file: "lessons/0121-idempotency-keys-iendpointfilter-idistributedcache.html" },
    { n: 122, date: "2026-11-04", title: "Webhook signature verification, now in C# too",
      file: "lessons/0122-webhook-signature-verification-hmacsha256-fixedtimeequals.html" },
    { n: 123, date: "2026-11-05", title: "Service-to-service auth, now in C# too",
      file: "lessons/0123-service-to-service-auth-addcertificate-addjwtbearer.html" },
    { n: 124, date: "2026-11-06", title: "Password hashing, now in C# too",
      file: "lessons/0124-password-hashing-identity-passwordhasher.html" },
    { n: 125, date: "2026-11-07", title: "Problem Details, now in C# too",
      file: "lessons/0125-problem-details-aspnetcore-iproblemdetailsservice.html" },
    { n: 126, date: "2026-11-08", title: "ETags, now in C# too",
      file: "lessons/0126-etags-aspnetcore-requestheaders-responseheaders.html" },
    { n: 127, date: "2026-11-09", title: "Cache-Control, now in C# too",
      file: "lessons/0127-cache-control-aspnetcore-cachecontrolheadervalue.html" },
    { n: 128, date: "2026-11-10", title: "Output caching, now in C# too",
      file: "lessons/0128-output-caching-aspnetcore-addoutputcache.html" },
    { n: 129, date: "2026-11-11", title: "Evicting an output cache on purpose",
      file: "lessons/0129-output-cache-tag-eviction-ioutputcachestore.html" },
    { n: 130, date: "2026-11-12", title: "Writing your own output-cache policy",
      file: "lessons/0130-custom-output-cache-policy-ioutputcachepolicy.html" },
    { n: 131, date: "2026-11-13", title: "Resolving output-cache policies dynamically",
      file: "lessons/0131-dynamic-output-cache-policies-ioutputcachepolicyprovider.html" },
    { n: 132, date: "2026-11-14", title: "Request validation, now in C# too",
      file: "lessons/0132-aspnetcore-model-validation-dataannotations-apicontroller.html" },
    { n: 133, date: "2026-11-15", title: "Writing a reusable validation rule once",
      file: "lessons/0133-custom-validationattribute-reusable-rules.html" },
    { n: 134, date: "2026-11-16", title: "Making a custom validation rule run in the browser too",
      file: "lessons/0134-client-side-validation-iclientmodelvalidator.html" },
    { n: 135, date: "2026-11-17", title: "The output cache's own size limits and its locking switch",
      file: "lessons/0135-output-cache-size-limits-and-locking.html" },
    { n: 136, date: "2026-11-18", title: "Writing the client-side rule itself",
      file: "lessons/0136-jquery-unobtrusive-validation-adapter.html" },
    { n: 137, date: "2026-11-19", title: "CORS, now in C# too",
      file: "lessons/0137-cors-aspnetcore-addcors-usecors.html" },
    { n: 138, date: "2026-11-20", title: "Rate-limit headers, now in C# too",
      file: "lessons/0138-rate-limit-headers-aspnetcore-getstatistics.html" },
    { n: 139, date: "2026-11-21", title: "Audit logging, now in C# too",
      file: "lessons/0139-audit-logging-efcore-savechanges-changetracker.html" },
    { n: 140, date: "2026-11-22", title: "Distributed tracing, now in C# too",
      file: "lessons/0140-distributed-tracing-aspnetcore-activity-activitysource.html" },
    { n: 141, date: "2026-11-23", title: "Feature flags, now in C# too",
      file: "lessons/0141-feature-flags-aspnetcore-featuremanagement-featuregate.html" },
    { n: 142, date: "2026-11-24", title: "Server-Sent Events, now in C# too",
      file: "lessons/0142-server-sent-events-aspnetcore-typedresults-sseitem.html" },
    { n: 143, date: "2026-11-25", title: "Load shedding, now in C# too",
      file: "lessons/0143-load-shedding-aspnetcore-concurrencylimiter.html" },
    { n: 144, date: "2026-11-26", title: "Multi-tenant data, now in C# too",
      file: "lessons/0144-multi-tenant-efcore-hasqueryfilter.html" },
    { n: 145, date: "2026-11-27", title: "Naming more than one query filter",
      file: "lessons/0145-efcore-named-query-filters.html" },
    { n: 146, date: "2026-11-28", title: "Two Includes, one JOIN, way too many rows",
      file: "lessons/0146-ef-core-split-queries-cartesian-explosion.html" },
    { n: 147, date: "2026-11-29", title: "The loading strategy that waits for a decision",
      file: "lessons/0147-ef-core-explicit-loading-entry-collection-load.html" },
    { n: 148, date: "2026-11-30", title: "The flag that remembers whether you already loaded it",
      file: "lessons/0148-efcore-isloaded-navigationentry.html" },
    { n: 149, date: "2026-12-01", title: "Upsert, now in C# too (and the gap that stays open)",
      file: "lessons/0149-upsert-efcore-executeupdate.html" },
    { n: 150, date: "2026-12-03", title: "ExecuteUpdate's increment trick, and its own concurrency check",
      file: "lessons/0150-efcore-executeupdate-setproperty-increment.html" },
    { n: 151, date: "2026-12-04", title: "ExecuteUpdate can't see navigations -- so route around it with Select",
      file: "lessons/0151-efcore-executeupdate-navigations-select-projection.html" },
    { n: 152, date: "2026-12-05", title: "ExecuteUpdate runs alone -- BeginTransaction is how you group it with others",
      file: "lessons/0152-efcore-executeupdate-transactions-begintransaction.html" },
    { n: 153, date: "2026-12-06", title: "ExecuteUpdate's four named limits, closing out the five-lesson arc",
      file: "lessons/0153-efcore-executeupdate-limitations.html" },
    { n: 154, date: "2026-12-20", title: "SQL Server's MERGE: the upsert Lesson 149 left open",
      file: "lessons/0154-sql-server-merge-upsert-holdlock.html" },
  ];

  const REFS = [
    { short: "Glossary", title: "Glossary — terms in software context (EN ↔ VN)",
      file: "reference/glossary.html" },
    { short: "Concurrency", title: "Concurrency vocabulary & decision rules — thread vs coroutine, I/O- vs CPU-bound",
      file: "reference/concurrency-vocabulary.html" },
  ];

  const fmt = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const here = (file) => location.pathname.endsWith("/" + file.split("/").pop());

  // ---- top bar, injected on every page ----
  // Only the course name, a lessons toggle and the reference links. The full
  // lesson list lives in a slide-out drawer so it never crowds the content.
  const nav = document.createElement("nav");
  nav.className = "course-nav";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "nav-toggle";
  toggle.setAttribute("aria-controls", "lesson-drawer");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = '<span aria-hidden="true">☰</span> Lessons';
  nav.appendChild(toggle);

  const home = document.createElement("a");
  home.className = "nav-home";
  home.href = ROOT + "index.html";
  home.textContent = "Backend Foundations";
  nav.appendChild(home);

  const right = document.createElement("span");
  right.className = "nav-right";
  REFS.forEach((r) => {
    const a = document.createElement("a");
    a.href = ROOT + r.file;
    a.textContent = r.short;
    a.title = r.title;
    if (here(r.file)) a.classList.add("current-ref");
    right.appendChild(a);
  });
  nav.appendChild(right);
  document.body.prepend(nav);

  // ---- lesson drawer (toggled from the top bar; Esc or backdrop closes) ----
  const drawer = document.createElement("aside");
  drawer.id = "lesson-drawer";
  drawer.className = "lesson-drawer";
  drawer.setAttribute("aria-label", "Lessons");
  drawer.innerHTML =
    `<div class="drawer-head"><a class="drawer-title" href="${ROOT}index.html">Backend Foundations</a>` +
    `<button type="button" class="drawer-close" aria-label="Close lesson list">×</button></div>` +
    `<input class="drawer-filter" type="search" placeholder="Filter by number or title…" aria-label="Filter lessons">`;
  const list = document.createElement("ol");
  list.className = "drawer-list";
  LESSONS.forEach((l) => {
    const item = document.createElement("a");
    item.href = ROOT + l.file;
    if (here(l.file)) { item.classList.add("current"); item.setAttribute("aria-current", "page"); }
    const num = document.createElement("span");
    num.className = "dl-num";
    num.textContent = l.n;
    const title = document.createElement("span");
    title.className = "dl-title";
    title.textContent = l.title;
    item.append(num, title);
    const li = document.createElement("li");
    li.dataset.search = (l.n + " " + l.title).toLowerCase();
    li.appendChild(item);
    list.appendChild(li);
  });
  drawer.appendChild(list);
  const scrim = document.createElement("div");
  scrim.className = "drawer-scrim";
  document.body.append(drawer, scrim);

  const filter = drawer.querySelector(".drawer-filter");
  filter.addEventListener("input", () => {
    const q = filter.value.trim().toLowerCase();
    list.querySelectorAll("li").forEach((li) => { li.hidden = !!q && !li.dataset.search.includes(q); });
  });
  const setOpen = (on) => {
    document.documentElement.classList.toggle("drawer-open", on);
    toggle.setAttribute("aria-expanded", String(on));
    if (on) {
      const cur = list.querySelector(".current");
      if (cur) cur.scrollIntoView({ block: "center" });
      // Skip auto-focus on touch screens so the keyboard doesn't pop up.
      if (matchMedia("(hover: hover)").matches) filter.focus({ preventScroll: true });
    } else if (drawer.contains(document.activeElement)) {
      toggle.focus();
    }
  };
  toggle.addEventListener("click", () => setOpen(!document.documentElement.classList.contains("drawer-open")));
  drawer.querySelector(".drawer-close").addEventListener("click", () => setOpen(false));
  scrim.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.documentElement.classList.contains("drawer-open")) setOpen(false);
  });

  // ---- course home: lesson list ----
  const idx = document.getElementById("course-index");
  if (idx) {
    LESSONS.forEach((l) => {
      const row = document.createElement("div");
      row.className = "idx-day unlocked";
      row.innerHTML =
        `<span class="idx-num">Lesson ${l.n}</span>` +
        `<span class="idx-body"><a href="${ROOT + l.file}">${l.title}</a></span>` +
        `<span class="idx-status">${fmt(l.date)}</span>`;
      idx.appendChild(row);
    });
  }

  // ---- course home: references ----
  const refBox = document.getElementById("course-refs");
  if (refBox) {
    REFS.forEach((r) => {
      const row = document.createElement("div");
      row.className = "idx-day unlocked";
      row.innerHTML =
        `<span class="idx-num">Ref</span>` +
        `<span class="idx-body"><a href="${ROOT + r.file}">${r.title}</a></span>` +
        `<span class="idx-status">always open</span>`;
      refBox.appendChild(row);
    });
  }
})();

// ---- copy button on code blocks ----
// Every <pre> gets a "Copy" button (top-right). Wrapping in a div keeps the
// button pinned while the <pre> scrolls horizontally, and keeps the button
// text out of the copied/selected content. Styles live in course.css.
(() => {
  const copyText = (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText)
      return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      ok ? resolve() : reject(new Error("copy failed"));
    });
  };

  document.querySelectorAll("pre").forEach((pre) => {
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy code to clipboard");
    btn.addEventListener("click", () => {
      const code = pre.querySelector("code");
      copyText((code || pre).textContent.replace(/\n$/, "")).then(() => {
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
        }, 1500);
      }).catch(() => { btn.textContent = "Press ⌘C"; });
    });
    wrap.appendChild(btn);
  });
})();
