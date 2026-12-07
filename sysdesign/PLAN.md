# Plan: System Design & Distributed Systems

Open-ended and **sequential from `0001-…`**, with no date-lock. Lessons arrive Mon/Wed/Fri (see `/cadence.json`). Generate the next unwritten row of the spine below. Once the spine is finished, continue with the rotation in "After the spine".

**Rhythm:** two concept lessons, then one design exercise lesson that applies them. A full mock interview roughly every eighth lesson. The spine already follows this rhythm.

## The spine

| # | File | Lesson | Tangible win |
|---|------|--------|--------------|
| 1 | `0001-the-design-interview-framework.html` | The 45-minute framework | Can name the 6 steps (requirements → estimates → API → data model → high-level → deep dive & trade-offs) and apply them to a toy prompt |
| 2 | `0002-back-of-the-envelope-estimation.html` | Back-of-the-envelope estimation | Turns "100M users" into QPS, storage per year and bandwidth in under 5 minutes, using the latency-numbers table |
| 3 | `0003-scaling-the-stateless-tier.html` | Scaling the stateless tier | Explains L4 vs L7 load balancing, horizontal scaling, sticky sessions vs external session state, health checks |
| 4 | `0004-caching-at-scale.html` | Caching at scale | Picks cache-aside vs write-through vs write-behind, handles stampedes and invalidation, places a CDN. Builds on backend/'s HTTP caching lessons |
| 5 | `0005-design-url-shortener.html` | Design exercise: URL shortener | Full design of linkshort at 100M URLs/day: ID generation, read-heavy caching, 301 vs 302 |
| 6 | `0006-replication-leader-follower.html` | Replication I: leader–follower | Sync vs async replication, failover, and the three replication-lag anomalies (read-your-writes, monotonic reads, consistent prefix) |
| 7 | `0007-replication-multi-leader-and-quorums.html` | Replication II: multi-leader & leaderless | Write conflicts, last-write-wins and why it loses data, quorums (R + W > N), sloppy quorums |
| 8 | `0008-partitioning-and-consistent-hashing.html` | Partitioning (sharding) | Hash vs range partitioning, hot keys, consistent hashing, rebalancing; picks a partition key for the food-delivery orders table. Bridges dataeng/'s Kafka partitions |
| 9 | `0009-design-distributed-rate-limiter.html` | Design exercise: distributed rate limiter | Token bucket vs sliding window, where the counter lives, what happens when Redis is down |
| 10 | `0010-secondary-indexes-and-request-routing.html` | Partitioned indexes & request routing | Local vs global secondary indexes, scatter-gather cost, how a request finds its shard |
| 11 | `0011-unreliable-networks-and-clocks.html` | Partial failure: networks & clocks | Timeouts vs failure detection, clock skew, why wall clocks can't order events, logical clocks |
| 12 | `0012-reliability-patterns.html` | Retries, backoff, jitter, circuit breakers | Retry storms, exponential backoff with jitter, circuit breaker states, bulkheads, timeout budgets |
| 13 | `0013-design-news-feed.html` | Design exercise: news feed | Fan-out on write vs on read, the celebrity problem, feed cache |
| 14 | `0014-consistency-models-and-cap.html` | Consistency models, CAP & PACELC | Linearizability vs eventual consistency, CAP stated correctly, PACELC for real databases |
| 15 | `0015-consensus-and-leader-election.html` | Consensus: what Raft buys you | Leader election, terms, majority quorums, split brain, fencing tokens; why etcd/ZooKeeper exist |
| 16 | `0016-mock-interview-1.html` | Mock interview #1: design a notification system | Full 45-minute run with a rubric to self-score |
| 17 | `0017-distributed-transactions-2pc-and-sagas.html` | Distributed transactions: 2PC & sagas | Why 2PC blocks, saga choreography vs orchestration, compensations. Builds on backend/'s outbox lesson |
| 18 | `0018-delivery-semantics-at-system-level.html` | Exactly-once, really? | At-least-once + idempotency as the real exactly-once, end-to-end. Builds on dataeng/'s Kafka delivery lessons |
| 19 | `0019-design-chat-system.html` | Design exercise: chat system | WebSocket connection tier, presence, message ordering per conversation, offline delivery. Bridges backend/'s SignalR lessons |
| 20 | `0020-storage-engines-lsm-vs-btree.html` | Storage engines: B-tree vs LSM-tree | Why Postgres and Cassandra write differently, write vs read amplification, when each wins |
| 21 | `0021-batch-and-stream-at-system-level.html` | Batch vs stream, as a design choice | Lambda vs kappa, event time vs processing time, late data. Bridges dataeng/'s stream-vs-batch lesson |
| 22 | `0022-design-food-delivery-tracking.html` | Design exercise: food-delivery order tracking | Real-time courier location, geo-indexing, order state machine, ETA |
| 23 | `0023-observability-slos-error-budgets.html` | Observability, SLOs & error budgets | SLI/SLO/SLA, error budgets, the four golden signals, choosing what to alert on |
| 24 | `0024-mock-interview-2.html` | Mock interview #2: design a metrics/logging pipeline | Full run, self-scored, compared with mock #1 |

## After the spine

Keep the two-concepts-then-one-exercise rhythm, and pick from:
- **Concepts:** blob/object storage, search indexes (inverted index), geo-distribution and multi-region, CRDTs, idempotent API design across services, data migration with zero downtime, backpressure, service discovery, API gateways, event sourcing and CQRS.
- **Exercises:** distributed job scheduler, typeahead/autocomplete, ticket booking (no double-sell), payment system, file sync (Dropbox-like), leaderboard, ride matching, web crawler, distributed cache, unique ID generator.
- A mock interview every ~8 lessons, aimed at whatever the learning records show is weakest.
