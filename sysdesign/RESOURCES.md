# Resources

Cite these inline in lessons. Prefer the primary source; recommend one per lesson.

## Primary
- **Designing Data-Intensive Applications, 2nd ed.** (Martin Kleppmann & Chris Riccomini, O'Reilly). The spine of the theory lessons: replication, partitioning, transactions, distributed-systems trouble, consistency and consensus, batch and stream. If only the 1st edition (2017) is at hand, the chapters map closely: Ch. 5 Replication, Ch. 6 Partitioning, Ch. 7 Transactions, Ch. 8 The Trouble with Distributed Systems, Ch. 9 Consistency and Consensus.
- **System Design Interview, Vol. 1 and Vol. 2** (Alex Xu; Vol. 2 with Sahn Lam). The framework and classic exercises: rate limiter, consistent hashing, URL shortener, news feed, chat, notification system, proximity service, metrics monitoring.

## Free and authoritative
- Martin Kleppmann, *Distributed Systems* lecture notes and videos (University of Cambridge): https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf
- Raft: *In Search of an Understandable Consensus Algorithm* (Ongaro & Ousterhout) and the visualisation at https://raft.github.io/
- Jepsen, *Consistency Models*: https://jepsen.io/consistency
- Google SRE Book (free online), chapters on SLOs, monitoring and handling overload: https://sre.google/sre-book/table-of-contents/
- Amazon Builders' Library: *Timeouts, retries, and backoff with jitter*, *Avoiding insurmountable queue backlogs*, *Using load shedding to avoid overload*: https://aws.amazon.com/builders-library/
- *Latency Numbers Every Programmer Should Know* (Jeff Dean's table, for estimation lessons).
- The Dynamo paper (DeCandia et al., 2007), for leaderless replication and quorums.
- Pat Helland, *Life beyond Distributed Transactions*, for sagas and entity-level consistency.
