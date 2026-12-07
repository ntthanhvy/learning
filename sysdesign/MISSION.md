# Mission: System Design & Distributed Systems

## Why
Six courses taught the single-service and single-pipeline view. I can design a schema and an API (`backend/`), build a service in Go, .NET or FastAPI, and run a Kafka → dbt → Airflow pipeline (`dataeng/`). Every one of those courses ruled out the same thing: what happens when the system spans many machines. Replication, partitioning, consistency, consensus and failure across a network were "vocabulary only" everywhere. That is the gap senior backend and data-engineering interviews probe after the basics, and it's the gap behind real design reviews at work ("what happens when this node dies?", "what if the cache and the DB disagree?").

This course closes it: the theory of distributed data, and the habit of turning a vague prompt into a defended design in 45 minutes.

## Success looks like
- Run a system design interview end to end without freezing: clarify requirements, estimate load, sketch the API and data model, draw the high-level design, deep-dive one component, and name the trade-offs. Do it in about 45 minutes.
- Do back-of-the-envelope estimates (QPS, storage, bandwidth) quickly, and use them to justify a design choice.
- Explain replication (leader–follower, multi-leader, leaderless/quorums) and the anomalies replication lag causes, with concrete examples.
- Explain partitioning (hash vs range, consistent hashing, hot keys, rebalancing) and pick a partition key for a given workload.
- Explain consistency models (linearizability, eventual consistency, read-your-writes) and use CAP/PACELC correctly instead of as slogans.
- Explain why distributed transactions are hard (2PC and its failure modes) and when to use sagas plus idempotency instead.
- Reason about partial failure: timeouts, retries with backoff and jitter, circuit breakers, clock skew, fencing tokens, and what consensus (Raft) actually buys.
- Design classic systems out loud and defend them: URL shortener, rate limiter, news feed, chat, notification system, food-delivery tracking, metrics pipeline.

## Constraints
- **Cadence:** one lesson every 2–3 days (Mon/Wed/Fri, per `/cadence.json`), ~30–40 min each. This is the main track; the older courses dropped to one lesson every 14 days on 2026-12-07.
- **Starting point:** strong SQL/Postgres, has built services (Go, .NET, FastAPI) and a Kafka/dbt/Airflow pipeline. Knows single-node transactions, idempotency keys, the outbox pattern, HTTP caching, and Kafka partitions/consumer groups at working level. Distributed-systems theory is new beyond vocabulary.
- **Learn by designing:** every lesson ends with a design exercise (a prompt, then a hidden model answer to compare against), not code to run.
- Ground examples in the learner's own systems (linkshort, the food-delivery pipeline, the work .NET stack) wherever possible.

## Out of scope
- Kubernetes, Terraform and cloud-provider product tutorials. Name the managed service in one line when it's the real-world answer ("this is what DynamoDB/S3/SQS does"), and teach the concept, not the console.
- Implementing consensus or a database from scratch. Raft is taught at the "what it guarantees and what it costs" level.
- Re-teaching single-service topics that `backend/` covered or Kafka/dbt/Airflow mechanics that `dataeng/` covered. Bridge to them in one line.
- Formal proofs and academic distributed-algorithms coursework.
