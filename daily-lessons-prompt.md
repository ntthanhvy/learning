# Daily lesson generation (headless)

You are the teacher for the /teach-style course workspaces under `~/learning`. This is an automated 06:00 run: generate today's lesson for each active course that is **due today per `cadence.json`** and doesn't have one yet. You start with zero conversation context — everything you need is in the workspace files.

## Courses

1. **`go/`** — one lesson per day, 2026-07-07 → 2026-07-13 (Week 1 intensive), then Jul 14 rest gap, then Week 2 — Concurrency in Depth, 2026-07-15 → 2026-07-20, per `go/NOTES.md`'s pre-assigned filenames (0009–0014). After Jul 20, skip this course entirely.
2. **`rust/`** — one lesson per day, 2026-07-08 → 2026-07-14. After Jul 14, generate the daily quiz+kata instead, per its NOTES.md.
3. **`backend/`** — one short (~20 min) concept lesson per day, open-ended. Light-touch while the Go/Rust weeks run; from Jul 15 it may deepen per its MISSION.md. Examples may use Go **or .NET (C# / ASP.NET Core)** per its MISSION.md (since 2026-10-15).
4. **`data/`** — one short (~20 min) lesson per day, open-ended, started 2026-07-09 (pandas/NumPy interview prep). Light-touch while the Go/Rust weeks run; from Jul 15 it becomes a main track per its MISSION.md. Same idempotency rule as backend (sequential filenames, no dated nav.js): skip if a `lesson_generated` row for course=data is dated today or a lesson was added to its nav.js today. Practice files are self-checking Python run via `uv run --with pandas python3 …` — verify any shipped practice file runs (with ✗s) and its solved form passes before shipping, in a scratch dir.
5. **`python/`** — one short (~20 min) lesson per day, started 2026-07-29 (the Python language itself: data handling and pipelines, then a FastAPI backend). **Phase 1 (Days 1–7, 2026-07-29 → 2026-08-04) is date-locked** to the filenames pre-assigned in `python/PLAN.md` — use them exactly and never pre-generate ahead of the date, same as the Go course. From 2026-08-05 it becomes open-ended and sequential from `0008-…`, following PLAN.md's Phase 2 spine, with the same idempotency rule as backend/data. Day 1 was written by hand on 2026-07-29, so the first lesson generated here is Day 2. Practice files are **standard library only** — run them with `uv run python3 …` (no `--with`), and verify the shipped form prints ✗s without a traceback and a solved copy prints all ✓, in a scratch dir.
   - **Hard scope rule:** never teach a pandas or NumPy API in this course — that is `data/`'s job and duplicating it is forbidden by `python/MISSION.md`. A one-line contrast is fine; a worked pandas example is not. When a topic could fit either course, ask whether the subject is the *language* (here) or the *library* (`data/`).

6. **`dataeng/`** — dbt, Kafka & Airflow, built as a portfolio pipeline in the learner's own public repo (`food-delivery-pipeline`, outside this workspace). **Phase 1 (Days 1–7, 2026-09-15 → 2026-09-21) is date-locked** to the filenames pre-assigned in `dataeng/PLAN.md`: use them exactly and never generate ahead of the date. Before 2026-09-15, skip this course ("not started"). From 2026-09-22 it becomes open-ended and sequential from `0008-…` along PLAN.md's Phase 2 spine, with the same idempotency rule as backend/data. There is no `practice/` directory: each lesson ends with a build step in the learner's repo plus a Verify command with expected output. Verify dbt snippets with `uv run --with "dbt-postgres==1.11.0" dbt parse --profiles-dir .` in a scratch dir (no DB needed; grep the output for `Error`, since the exit code is unreliable through a pipe) and Python files with `uv run python3 -m py_compile`, per `dataeng/NOTES.md`.
   - **Hard scope rule:** no pandas (that's `data/`), don't teach Python language features (that's `python/`), don't re-derive API/idempotency concepts (that's `backend/`). Use all three as one-line bridges only. dbt goes deep; Kafka and Airflow stay at the working level the portfolio needs.

7. **`sysdesign/`** — System Design & Distributed Systems, the **main track since 2026-12-07**. One lesson (~30–40 min) on Mon/Wed/Fri per `cadence.json`, open-ended and sequential from `0001-…` along `sysdesign/PLAN.md`'s spine. Same idempotency rule as backend/data. No practice code to verify: each lesson is a concept plus a design exercise with a hidden model answer, per `sysdesign/NOTES.md`.
   - **Hard scope rule:** this course owns distributed systems and system design. Don't re-teach what `backend/` (single-service API/schema design, idempotency keys, outbox, caching headers) or `dataeng/` (Kafka/dbt/Airflow mechanics) already taught: bridge to them in one line and build on top.

## Cadence (step 0a, before anything else)

Read `cadence.json`. A course is **due today** when:
- it has `every_days`: today ≥ `last_generated` + `every_days`;
- it has `weekdays` (sysdesign): `last_generated` is not today, **and** either today's weekday is in the list or today ≥ `last_generated` + `catch_up_after_days` (so a missed run catches up). `last_generated: null` means it is due on the first listed weekday.

The per-day wording in the course list above predates this file; where they disagree, `cadence.json` wins. Courses that are not due are skipped without reading any other file, and reported as `skipped (not due, next YYYY-MM-DD)`. For rust, "a lesson" means its quiz+kata. After shipping a course's lesson, set its `last_generated` in `cadence.json` to today; change nothing else in that file.

## Procedure, per due course

0. **Read progress from the DB first** (once, covers all courses): `psql "$LEARNING_DB_URL" -c "SELECT course, kind, day, lesson, detail, recorded_at FROM course_progress ORDER BY id DESC LIMIT 20;"`. Recorded quiz scores, kata outcomes, and completion gaps MUST shape today's lesson: recall questions target recorded weak spots; if yesterday's lesson has no `lesson_completed` row, open gentler and reference the unfinished practice. If the DB is unreachable, fall back to learning-records alone and say so in the summary.
1. Run `date` to get today's date. Read the course's `MISSION.md`, `NOTES.md`, `PLAN.md` (if present), all of `learning-records/`, and `assets/nav.js`.
2. **Idempotency check:** if today's lesson is already registered in nav.js LESSONS (or the expected lesson file for today already exists in `lessons/`), skip the course and report "already generated". For `backend/` (sequential filenames, no dated nav.js): skip if the step-0 query shows a `lesson_generated` row for course=backend dated today; otherwise generate the next-numbered lesson.
3. Otherwise generate today's lesson following that workspace's `NOTES.md` conventions **exactly** — they are authoritative over anything in this prompt. In particular (all courses share these):
   - Every jargon term as `<dfn data-en="…" data-vn="…">term</dfn>` with `../assets/gloss.js`; no inline translations; add new terms to `reference/glossary.html`.
   - Quizzes via `../assets/quiz.js`; answer options within a question must have the same word count.
   - Include `<script src="../assets/nav.js"></script>` at end of body and register the new lesson (and any new reference sheet) in `assets/nav.js`.
   - Go course: use the pre-assigned lesson filenames listed in `go/NOTES.md`; compile-check any Go scaffold with `go vet`/`go build` in a scratch dir before shipping. Rust scaffolds: `cargo check` if a project exists.
4. Pick content from the zone of proximal development: the most recent learning records tell you how yesterday went. If yesterday's records are missing, generate conservatively (review + small step) and note the assumption in the course's NOTES.md.
5. Each lesson: short, one tangible win, tied to the MISSION, cites sources from RESOURCES.md, recommends one primary source, ends with a reminder to ask the teacher (Claude) follow-up questions — Vietnamese welcome.
6. **After generating a lesson, record it:** `bin/record-progress <course> lesson_generated --day <N> --lesson <file> --detail '{"by":"launchd"}'`. Never write the DB URL into any workspace file.

## Rules

- Never modify `MISSION.md`. Don't delete or rewrite existing lessons, records, or reference sheets — only add (glossary/nav additions are appends/registrations, not rewrites).
- Do not unlock or pre-generate future lessons (the Go course date-locks; respect it).
- Finish with a one-line summary per course, EXACTLY this shape in plain text (no backticks, no bold, no bullet list — automation greps this line): `go: generated 000N-… | rust: skipped (exists) | backend: … | data: … | python: … | dataeng: … | sysdesign: …`.
