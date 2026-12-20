// Course navigation. Single source of truth for the lesson & reference lists.
// Include on every page: <script src="../assets/nav.js"></script> (end of body).
// Phase 1 (Days 1-7) is date-locked to the filenames pre-assigned in PLAN.md;
// from 2026-09-22 the course is open-ended — register each new lesson here.
(() => {
  const ROOT = /\/(lessons|reference)\//.test(location.pathname) ? "../" : "";
  // Course icon as the tab favicon (icons are shared, in /assets/icons/).
  document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="${ROOT}../assets/icons/dataeng.svg">`);

  const LESSONS = [
    // Phase 1 — date-locked, filenames pre-assigned in PLAN.md. Register each
    // lesson here on its day, never ahead of it. Example shape:
    // { n: 1, date: "2026-09-15", title: "…", file: "lessons/0001-….html" },
    { n: 1, date: "2026-09-15", title: "The pipeline map & the repo", file: "lessons/0001-pipeline-map-and-repo.html" },
    { n: 2, date: "2026-09-16", title: "dbt: sources, staging & ref()", file: "lessons/0002-dbt-sources-and-staging.html" },
    { n: 3, date: "2026-09-17", title: "dbt: tests catch bad data", file: "lessons/0003-dbt-tests.html" },
    { n: 4, date: "2026-09-18", title: "dbt: marts, facts, dimensions & incremental", file: "lessons/0004-dbt-marts-and-incremental.html" },
    { n: 5, date: "2026-09-19", title: "Kafka: topics, partitions, keys & offsets", file: "lessons/0005-kafka-topics-partitions-offsets.html" },
    { n: 6, date: "2026-09-20", title: "Kafka → warehouse: at-least-once, landed safely", file: "lessons/0006-kafka-consumer-to-warehouse.html" },
    { n: 7, date: "2026-09-21", title: "Airflow orchestrates the batch & ship it", file: "lessons/0007-airflow-orchestrates-dbt.html" },
    // Phase 2 — open-ended, sequential from here. Register each new lesson on
    // the day it's generated.
    { n: 8, date: "2026-09-22", title: "dbt: the intermediate layer", file: "lessons/0008-dbt-intermediate-layer.html" },
    { n: 9, date: "2026-09-23", title: "dbt snapshots: SCD Type 2 for commission_rate", file: "lessons/0009-dbt-snapshots-scd2.html" },
    { n: 10, date: "2026-09-24", title: "dbt: Jinja, macros & var()", file: "lessons/0010-dbt-jinja-and-macros.html" },
    { n: 11, date: "2026-09-25", title: "dbt packages: dbt_utils and when to write a test instead", file: "lessons/0011-dbt-utils-and-packages.html" },
    { n: 12, date: "2026-09-26", title: "dbt unit tests vs. data tests", file: "lessons/0012-dbt-unit-tests.html" },
    { n: 13, date: "2026-09-27", title: "dbt incremental strategies in depth", file: "lessons/0013-dbt-incremental-strategies.html" },
    { n: 14, date: "2026-09-28", title: "dbt docs, exposures & model contracts", file: "lessons/0014-dbt-docs-exposures-contracts.html" },
    { n: 15, date: "2026-09-29", title: "dbt in CI: GitHub Actions, state:modified+, deferral", file: "lessons/0015-dbt-in-ci.html" },
    { n: 16, date: "2026-09-30", title: "Kafka delivery semantics & the idempotent producer", file: "lessons/0016-kafka-delivery-semantics.html" },
    { n: 17, date: "2026-10-02", title: "Schema evolution: why JSON-without-a-schema bites", file: "lessons/0017-kafka-schema-evolution.html" },
    { n: 18, date: "2026-10-03", title: "Retention vs log compaction, and consumer lag", file: "lessons/0018-kafka-retention-compaction-and-consumer-lag.html" },
    { n: 19, date: "2026-10-04", title: "Airflow: logical date, data interval & safe backfills", file: "lessons/0019-airflow-logical-date-and-backfills.html" },
    { n: 20, date: "2026-10-05", title: "Airflow TaskFlow API, and why XCom is not a data transport", file: "lessons/0020-airflow-taskflow-and-xcom.html" },
    { n: 21, date: "2026-10-06", title: "Airflow Assets: data-aware scheduling", file: "lessons/0021-airflow-assets.html" },
    { n: 22, date: "2026-10-07", title: "Airflow Connections, Variables & never hard-coding credentials", file: "lessons/0022-airflow-connections-and-variables.html" },
    { n: 23, date: "2026-10-08", title: "Kafka Connect and CDC with Debezium", file: "lessons/0023-kafka-connect-and-cdc-with-debezium.html" },
    { n: 24, date: "2026-10-09", title: "Cosmos: dbt models as individual Airflow tasks", file: "lessons/0024-airflow-cosmos-dbt-as-tasks.html" },
    { n: 25, date: "2026-10-10", title: "Airflow sensors, deferrable operators & deadline alerts", file: "lessons/0025-airflow-sensors-deferrable-sla.html" },
    { n: 26, date: "2026-10-11", title: "One-command demo: make demo, and a README that reads in 2 minutes", file: "lessons/0026-portfolio-one-command-demo.html" },
    { n: 27, date: "2026-10-12", title: "The data-quality story: what is tested where, and why", file: "lessons/0027-data-quality-story.html" },
    { n: 28, date: "2026-10-13", title: "What breaks at 100×: partitions, incremental models & warehouse choice", file: "lessons/0028-what-breaks-at-100x.html" },
    { n: 29, date: "2026-10-14", title: "A mock design-review walkthrough of the repo", file: "lessons/0029-design-review-walkthrough.html" },
    { n: 30, date: "2026-10-15", title: "Stream processing vs. \"land it and let dbt do it\"", file: "lessons/0030-stream-processing-vs-land-and-let-dbt.html" },
    { n: 31, date: "2026-10-16", title: "dbt environments: dev/CI/prod targets & generate_schema_name", file: "lessons/0031-dbt-environments-and-schema-naming.html" },
    { n: 32, date: "2026-10-17", title: "dbt test severity (warn/error) & store_failures", file: "lessons/0032-dbt-test-severity-and-store-failures.html" },
    { n: 33, date: "2026-10-18", title: "dbt seeds vs. sources", file: "lessons/0033-dbt-seeds-vs-sources.html" },
    { n: 34, date: "2026-10-19", title: "Kafka consumer group rebalancing", file: "lessons/0034-kafka-consumer-group-rebalancing.html" },
    { n: 35, date: "2026-10-20", title: "Airflow retries, for real: on_retry_callback and try_number on the production DAG", file: "lessons/0035-airflow-retry-callback-on-the-real-dag.html" },
    { n: 36, date: "2026-10-21", title: "dbt_utils date_spine: making zero-order days visible", file: "lessons/0036-dbt-utils-date-spine.html" },
    { n: 37, date: "2026-10-22", title: "Kafka consumer lag monitoring: a real Python check script", file: "lessons/0037-kafka-consumer-lag-monitoring-script.html" },
    { n: 38, date: "2026-10-23", title: "Finishing Day 21's TODO: a real growth check with a Variable cursor", file: "lessons/0038-airflow-asset-growth-check-variable-cursor.html" },
    { n: 39, date: "2026-10-24", title: "dbt CI for real: closing Day 15's two TODOs", file: "lessons/0039-dbt-ci-slim-build-artifact.html" },
    { n: 40, date: "2026-10-25", title: "dbt model versions: changing a contracted model without breaking its consumer", file: "lessons/0040-dbt-model-versions.html" },
    { n: 41, date: "2026-10-26", title: "Kafka poison messages: a dead-letter table so one bad event doesn't wedge the consumer forever", file: "lessons/0041-kafka-dead-letter-events.html" },
    { n: 42, date: "2026-10-27", title: "dbt custom generic tests: writing your own, not just importing one", file: "lessons/0042-dbt-custom-generic-test.html" },
    { n: 43, date: "2026-10-28", title: "dbt snapshots: hard deletes, the gap Day 9 left open", file: "lessons/0043-dbt-snapshot-hard-deletes.html" },
    { n: 44, date: "2026-10-29", title: "dbt: testing an event sequence, not just a value", file: "lessons/0044-dbt-status-sequence-test.html" },
    { n: 45, date: "2026-10-30", title: "Airflow trigger rules: a task that runs even when dbt_build fails", file: "lessons/0045-airflow-trigger-rules.html" },
    { n: 46, date: "2026-10-31", title: "Closing Day 45's TODO: a real dead-letter alert, not a print", file: "lessons/0046-airflow-dead-letter-alert-threshold.html" },
    { n: 47, date: "2026-11-01", title: "Closing Day 46's other TODO: a per-run delta, not a running total", file: "lessons/0047-airflow-dead-letter-delta-cursor.html" },
    { n: 48, date: "2026-11-02", title: "dbt_utils generate_series: a delivery-time histogram, zero buckets included", file: "lessons/0048-dbt-utils-generate-series-histogram.html" },
    { n: 49, date: "2026-11-03", title: "A per-city delivery-time histogram: crossing two grids, not one", file: "lessons/0049-dbt-histogram-by-city.html" },
    { n: 50, date: "2026-11-04", title: "Kafka producer backpressure: BufferError and the delivery report you're ignoring", file: "lessons/0050-kafka-producer-backpressure.html" },
    { n: 51, date: "2026-11-05", title: "Airflow TaskGroups: the thing Cosmos was using all along", file: "lessons/0051-airflow-task-groups.html" },
    { n: 52, date: "2026-11-06", title: "dbt node selection: --select, --exclude & the +/@ graph operators", file: "lessons/0052-dbt-node-selection.html" },
    { n: 53, date: "2026-11-07", title: "dbt selectors.yml: naming a selection expression once", file: "lessons/0053-dbt-selectors-yml.html" },
    { n: 54, date: "2026-11-08", title: "Airflow max_active_runs: the knob a backfill actually needs", file: "lessons/0054-airflow-max-active-runs.html" },
    { n: 55, date: "2026-11-09", title: "Kafka partition assignment: why Day 34's rebalance paused every consumer", file: "lessons/0055-kafka-partition-assignment-strategy.html" },
    { n: 56, date: "2026-11-10", title: "Airflow max_consecutive_failed_dag_runs: pausing the DAG, not just failing one run", file: "lessons/0056-airflow-max-consecutive-failed-dag-runs.html" },
    { n: 57, date: "2026-11-11", title: "dbt retry: resuming a failed build instead of rerunning it whole", file: "lessons/0057-dbt-retry.html" },
    { n: 58, date: "2026-11-12", title: "Kafka on_lost: when a slow message, not a crash, gets a consumer evicted", file: "lessons/0058-kafka-on-lost-and-max-poll-interval.html" },
    { n: 59, date: "2026-11-13", title: "dbt path:, source: & config: selectors: the three Day 52 left as vocabulary", file: "lessons/0059-dbt-path-source-config-selectors.html" },
    { n: 60, date: "2026-11-14", title: "dbt selector composition: union, intersection, exclude & default: true", file: "lessons/0060-dbt-selector-union-intersection-default.html" },
    { n: 61, date: "2026-11-15", title: "Airflow on_failure_callback: the hook Day 35 named and never built", file: "lessons/0061-airflow-on-failure-callback.html" },
    { n: 62, date: "2026-11-16", title: "Kafka dead-letter replay: the follow-up Day 41 named and never built", file: "lessons/0062-kafka-dead-letter-replay.html" },
    { n: 63, date: "2026-11-17", title: "A per-restaurant delivery-time histogram: the grain Day 48 named and left alone", file: "lessons/0063-dbt-histogram-by-restaurant.html" },
    { n: 64, date: "2026-11-18", title: "Wiring Day 37's lag check into the real DAG, before dbt_build runs", file: "lessons/0064-airflow-check-kafka-lag-task.html" },
    { n: 65, date: "2026-11-19", title: "A per-courier delivery-time histogram: the other half of Day 48's gap", file: "lessons/0065-dbt-histogram-by-courier.html" },
    { n: 66, date: "2026-11-20", title: "Kafka static group membership: a restart that skips the rebalance", file: "lessons/0066-kafka-static-group-membership.html" },
    { n: 67, date: "2026-11-21", title: "Closing Day 64's TODO: an on_failure_callback on check_kafka_lag", file: "lessons/0067-airflow-kafka-lag-failure-callback.html" },
    { n: 68, date: "2026-11-22", title: "Static membership with two consumers: one restarts, the other never notices", file: "lessons/0068-kafka-static-membership-two-consumers.html" },
    { n: 69, date: "2026-11-23", title: "Airflow dynamic task mapping: one task per city, not one task for all", file: "lessons/0069-airflow-dynamic-task-mapping.html" },
    { n: 70, date: "2026-11-24", title: "dbt model contracts: closing Day 14's primary_key and foreign_key gap", file: "lessons/0070-dbt-primary-foreign-key-constraints.html" },
    { n: 71, date: "2026-11-25", title: "Airflow .expand_kwargs() and .partial(): closing Day 69's two named gaps", file: "lessons/0071-airflow-expand-kwargs-and-partial.html" },
    { n: 72, date: "2026-11-26", title: "A static member's restart that overruns its own grace window", file: "lessons/0072-kafka-static-membership-timeout-overrun.html" },
    { n: 73, date: "2026-11-27", title: "Airflow map_index_template: naming a mapped instance, not just numbering it", file: "lessons/0073-airflow-map-index-template.html" },
    { n: 74, date: "2026-11-28", title: "Kafka static membership: when both members overrun their windows at once", file: "lessons/0074-kafka-static-membership-simultaneous-overrun.html" },
    { n: 75, date: "2026-11-29", title: "Airflow: an XComArg straight into .expand_kwargs(), no list wrapper", file: "lessons/0075-airflow-expand-kwargs-xcomarg.html" },
    { n: 76, date: "2026-11-30", title: "dbt snapshots: the change a scheduled run can never see", file: "lessons/0076-dbt-snapshot-missed-intermediate-change.html" },
    { n: 77, date: "2026-12-01", title: "Scheduling Day 62's dead-letter replay: the second DAG slot that finally exists", file: "lessons/0077-airflow-dead-letter-replay-schedule.html" },
    { n: 78, date: "2026-12-03", title: "dbt hooks: a post-hook ANALYZE and an on-run-end audit log", file: "lessons/0078-dbt-hooks-analyze-and-run-log.html" },
    { n: 79, date: "2026-12-04", title: "map_index_template from a return value: why xcom_pull on yourself reads None", file: "lessons/0079-airflow-map-index-template-xcom-pull-timing.html" },
    { n: 80, date: "2026-12-05", title: "Kafka: raising partition count live, and why old keys don't remap", file: "lessons/0080-kafka-alter-partitions-live.html" },
    { n: 81, date: "2026-12-06", title: "dbt: on-run-start, and reading {{ results }}'s own per-node status", file: "lessons/0081-dbt-on-run-start-and-result-status.html" },
    { n: 82, date: "2026-12-20", title: "Airflow: giving the replay script an exit code that means something", file: "lessons/0082-airflow-skip-on-exit-code-dead-letter-replay.html" },
  ];

  const REFS = [
    { short: "Glossary", title: "Glossary — terms in software context (EN ↔ VN)",
      file: "reference/glossary.html" },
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
  home.textContent = "Data Pipelines";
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
    `<div class="drawer-head"><a class="drawer-title" href="${ROOT}index.html">Data Pipelines</a>` +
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
