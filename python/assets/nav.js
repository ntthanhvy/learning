// Course navigation. Single source of truth for the lesson & reference lists.
// Include on every page: <script src="../assets/nav.js"></script> (end of body).
// Phase 1 (Days 1-7) is date-locked to the filenames pre-assigned in PLAN.md;
// from 2026-08-05 the course is open-ended — register each new lesson here.
(() => {
  const ROOT = /\/(lessons|reference)\//.test(location.pathname) ? "../" : "";
  // Course icon as the tab favicon (icons are shared, in /assets/icons/).
  document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="${ROOT}../assets/icons/python.svg">`);

  const LESSONS = [
    { n: 1, date: "2026-07-29", title: "Names, objects & mutability",
      file: "lessons/0001-names-objects-and-mutability.html" },
    { n: 2, date: "2026-07-30", title: "Comprehensions & slicing: retiring the loop",
      file: "lessons/0002-comprehensions-and-slicing.html" },
    { n: 3, date: "2026-07-31", title: "dict & set: grouping without pandas",
      file: "lessons/0003-dict-set-and-grouping.html" },
    { n: 4, date: "2026-08-01", title: "Functions that pull their weight",
      file: "lessons/0004-functions-args-and-key.html" },
    { n: 5, date: "2026-08-02", title: "Iterators & generators: lazy pipelines",
      file: "lessons/0005-iterators-and-generators.html" },
    { n: 6, date: "2026-08-03", title: "Files, formats & context managers",
      file: "lessons/0006-files-formats-and-with.html" },
    { n: 7, date: "2026-08-04", title: "Dataclasses, typing & an ETL capstone",
      file: "lessons/0007-dataclasses-typing-capstone.html" },
    { n: 8, date: "2026-08-05", title: "Exceptions: catching failure on purpose",
      file: "lessons/0008-exceptions.html" },
    { n: 9, date: "2026-08-06", title: "Modules, packages & imports",
      file: "lessons/0009-modules-imports-and-layout.html" },
    { n: 10, date: "2026-08-07", title: "Environments & pyproject.toml",
      file: "lessons/0010-environments-and-pyproject.html" },
    { n: 11, date: "2026-08-08", title: "Testing with pytest",
      file: "lessons/0011-testing-with-pytest.html" },
    { n: 12, date: "2026-08-09", title: "Decorators",
      file: "lessons/0012-decorators.html" },
    { n: 13, date: "2026-08-10", title: "pathlib",
      file: "lessons/0013-pathlib.html" },
    { n: 14, date: "2026-08-11", title: "datetime & timezones",
      file: "lessons/0014-datetime-and-timezones.html" },
    { n: 15, date: "2026-08-12", title: "logging",
      file: "lessons/0015-logging.html" },
    { n: 16, date: "2026-08-13", title: "FastAPI handlers, path/query params & status codes",
      file: "lessons/0016-fastapi-handlers-and-status-codes.html" },
    { n: 17, date: "2026-08-14", title: "pydantic models: validation, coercion & settings",
      file: "lessons/0017-pydantic-models-and-validation.html" },
    { n: 18, date: "2026-08-15", title: "Request/response schemas: the type hints ARE the contract",
      file: "lessons/0018-request-response-schemas.html" },
    { n: 19, date: "2026-08-16", title: "Dependency injection with Depends() & structuring an app",
      file: "lessons/0019-dependency-injection-and-app-structure.html" },
    { n: 20, date: "2026-08-17", title: "async/await: what it buys, when it doesn't, and blocking-call traps",
      file: "lessons/0020-async-await-and-blocking-calls.html" },
    { n: 21, date: "2026-08-18", title: "Talking to PostgreSQL from Python",
      file: "lessons/0021-talking-to-postgresql.html" },
    { n: 22, date: "2026-08-19", title: "Testing endpoints with httpx",
      file: "lessons/0022-testing-with-httpx.html" },
    { n: 23, date: "2026-08-20", title: "Error handling: custom exceptions, exception handlers & a consistent error shape",
      file: "lessons/0023-error-handling-and-exception-handlers.html" },
    { n: 24, date: "2026-08-21", title: "ASGI middleware: wrapping every request/response",
      file: "lessons/0024-asgi-middleware.html" },
    { n: 25, date: "2026-08-22", title: "Deploying with uvicorn: workers, reload & env-based config",
      file: "lessons/0025-deploying-with-uvicorn.html" },
    { n: 26, date: "2026-08-23", title: "Capstone: a small FastAPI + pydantic service, end to end",
      file: "lessons/0026-fastapi-capstone.html" },
    { n: 27, date: "2026-08-24", title: "itertools: chaining, grouping & combining without hand-rolled loops",
      file: "lessons/0027-itertools.html" },
    { n: 28, date: "2026-08-25", title: "Unpacking: naming the pieces instead of indexing for them",
      file: "lessons/0028-unpacking.html" },
    { n: 29, date: "2026-08-26", title: "Writing your own context manager",
      file: "lessons/0029-writing-context-managers.html" },
    { n: 30, date: "2026-08-27", title: "Making your own objects behave like built-ins",
      file: "lessons/0030-object-model-dunder-and-property.html" },
    { n: 31, date: "2026-08-28", title: "__hash__: why a custom __eq__ can silently break dict and set",
      file: "lessons/0031-hash-eq-and-mutability.html" },
    { n: 32, date: "2026-08-29", title: "@classmethod and @staticmethod",
      file: "lessons/0032-classmethod-and-staticmethod.html" },
    { n: 33, date: "2026-08-30", title: "enum: naming a closed set of choices",
      file: "lessons/0033-enum.html" },
    { n: 34, date: "2026-08-31", title: "match/case: structural pattern matching",
      file: "lessons/0034-match-case.html" },
    { n: 35, date: "2026-09-01", title: "__slots__: trading dynamic attributes for memory and safety",
      file: "lessons/0035-slots.html" },
    { n: 36, date: "2026-09-02", title: "functools: memoizing, freezing arguments, and folding",
      file: "lessons/0036-functools.html" },
    { n: 37, date: "2026-09-03", title: "Descriptors: how @property and @classmethod actually work",
      file: "lessons/0037-descriptors.html" },
    { n: 38, date: "2026-09-04", title: "Regular expressions: pattern-matching text with re",
      file: "lessons/0038-regular-expressions.html" },
    { n: 39, date: "2026-09-05", title: "argparse: turning a script into a real command-line tool",
      file: "lessons/0039-argparse.html" },
    { n: 40, date: "2026-09-06", title: "contextlib: ready-made context managers beyond @contextmanager",
      file: "lessons/0040-contextlib-utilities.html" },
    { n: 41, date: "2026-09-07", title: "typing extras: Protocol, TypedDict & generics",
      file: "lessons/0041-typing-extras.html" },
    { n: 42, date: "2026-09-08", title: "The walrus operator: assignment expressions",
      file: "lessons/0042-walrus-operator.html" },
    { n: 43, date: "2026-09-09", title: "Review day: retrieval across six earlier lessons",
      file: "lessons/0043-review-retrieval-day.html" },
    { n: 44, date: "2026-09-10", title: "Review day 2: retrieval across six more lessons",
      file: "lessons/0044-review-retrieval-day-2.html" },
    { n: 45, date: "2026-09-11", title: "Review day 3: retrieval across six more lessons",
      file: "lessons/0045-review-retrieval-day-3.html" },
    { n: 46, date: "2026-09-12", title: "f-strings and the format spec mini-language",
      file: "lessons/0046-fstrings-and-format-spec.html" },
    { n: 47, date: "2026-09-13", title: "Structuring a spoken technical answer",
      file: "lessons/0047-interview-answer-shape.html" },
    { n: 48, date: "2026-09-14", title: "Reading someone else's code out loud",
      file: "lessons/0048-code-walkthrough-answer-shape.html" },
    { n: 49, date: "2026-09-15", title: "Review day 4: retrieval across six more lessons",
      file: "lessons/0049-review-retrieval-day-4.html" },
    { n: 50, date: "2026-09-16", title: "Abstract base classes: enforcing a shape by inheritance",
      file: "lessons/0050-abstract-base-classes.html" },
    { n: 51, date: "2026-09-17", title: "heapq & bisect: sorted-order structures without re-sorting",
      file: "lessons/0051-heapq-and-bisect.html" },
    { n: 52, date: "2026-09-18", title: "Review day 5: retrieval across six more lessons",
      file: "lessons/0052-review-retrieval-day-5.html" },
    { n: 53, date: "2026-09-19", title: "collections.deque & namedtuple: queues and lightweight records",
      file: "lessons/0053-deque-and-namedtuple.html" },
    { n: 54, date: "2026-09-20", title: "The random module: choosing, shuffling & repeatable randomness",
      file: "lessons/0054-random-module.html" },
    { n: 55, date: "2026-09-21", title: "Review day 6: retrieval across six more lessons",
      file: "lessons/0055-review-retrieval-day-6.html" },
    { n: 56, date: "2026-09-22", title: "The operator module: itemgetter, attrgetter & methodcaller",
      file: "lessons/0056-operator-module.html" },
    { n: 57, date: "2026-09-23", title: "dataclasses.field() and frozen=True",
      file: "lessons/0057-dataclass-field-and-frozen.html" },
    { n: 58, date: "2026-09-24", title: "Review day 7: retrieval across the six backend lessons",
      file: "lessons/0058-review-retrieval-day-7.html" },
    { n: 59, date: "2026-09-25", title: "hashlib: fingerprinting data instead of comparing it byte for byte",
      file: "lessons/0059-hashlib-and-content-hashing.html" },
    { n: 60, date: "2026-09-26", title: "unittest.mock: faking the outside world in a test",
      file: "lessons/0060-unittest-mock.html" },
    { n: 61, date: "2026-09-27", title: "Review day 8: retrieval across six more lessons",
      file: "lessons/0061-review-retrieval-day-8.html" },
    { n: 62, date: "2026-09-28", title: "shutil: copying, moving & removing whole file trees",
      file: "lessons/0062-shutil-file-and-tree-operations.html" },
    { n: 63, date: "2026-09-29", title: "Review day 9: retrieval across four more lessons",
      file: "lessons/0063-review-retrieval-day-9.html" },
    { n: 64, date: "2026-09-30", title: "zipfile: reading and writing zip archives",
      file: "lessons/0064-zipfile-reading-and-writing-archives.html" },
    { n: 65, date: "2026-10-02", title: "tempfile: scratch space that cleans itself up",
      file: "lessons/0065-tempfile-scratch-space.html" },
    { n: 66, date: "2026-10-03", title: "csv.DictWriter: the write side of Day 6's DictReader",
      file: "lessons/0066-csv-dictwriter.html" },
    { n: 67, date: "2026-10-04", title: "Review day 10: retrieval across Days 64-66",
      file: "lessons/0067-review-retrieval-day-10.html" },
    { n: 68, date: "2026-10-05", title: "subprocess: running another program from Python",
      file: "lessons/0068-subprocess-running-external-commands.html" },
    { n: 69, date: "2026-10-06", title: "statistics: summary numbers without pandas",
      file: "lessons/0069-statistics-module.html" },
    { n: 70, date: "2026-10-07", title: "decimal: exact arithmetic for money",
      file: "lessons/0070-decimal-exact-arithmetic.html" },
    { n: 71, date: "2026-10-08", title: "Review day 11: retrieval across Days 68-70",
      file: "lessons/0071-review-retrieval-day-11.html" },
    { n: 72, date: "2026-10-09", title: "pickle: serializing Python objects",
      file: "lessons/0072-pickle-serializing-python-objects.html" },
    { n: 73, date: "2026-10-10", title: "concurrent.futures: running I/O-bound work at the same time",
      file: "lessons/0073-concurrent-futures-threadpoolexecutor.html" },
    { n: 74, date: "2026-10-11", title: "uuid & configparser",
      file: "lessons/0074-uuid-and-configparser.html" },
    { n: 75, date: "2026-10-12", title: "Review day 12: retrieval across Days 72-74",
      file: "lessons/0075-review-retrieval-day-12.html" },
    { n: 76, date: "2026-10-13", title: "json.dumps/loads, indent, and default=",
      file: "lessons/0076-json-dumps-loads-and-default.html" },
    { n: 77, date: "2026-10-14", title: "secrets: tokens and timing-safe compare",
      file: "lessons/0077-secrets-tokens-and-timing-safe-compare.html" },
    { n: 78, date: "2026-10-15", title: "pprint: readable nested data at a glance",
      file: "lessons/0078-pprint.html" },
    { n: 79, date: "2026-10-16", title: "Review day 13: retrieval across Days 76-78",
      file: "lessons/0079-review-retrieval-day-13.html" },
    { n: 80, date: "2026-10-17", title: "difflib: comparing sequences of text",
      file: "lessons/0080-difflib-comparing-sequences.html" },
    { n: 81, date: "2026-10-18", title: "io.StringIO & io.BytesIO: file-shaped objects with no file",
      file: "lessons/0081-io-stringio-bytesio.html" },
    { n: 82, date: "2026-10-19", title: "base64: binary data as plain text",
      file: "lessons/0082-base64-encoding.html" },
    { n: 83, date: "2026-10-20", title: "Review day 14: retrieval across Days 80-82",
      file: "lessons/0083-review-retrieval-day-14.html" },
    { n: 84, date: "2026-10-21", title: "traceback: capturing failure as text",
      file: "lessons/0084-traceback-module.html" },
    { n: 85, date: "2026-10-22", title: "warnings: flagging trouble without stopping",
      file: "lessons/0085-warnings-module.html" },
    { n: 86, date: "2026-10-23", title: "inspect: asking a function about its own signature",
      file: "lessons/0086-inspect-module.html" },
    { n: 87, date: "2026-10-24", title: "Review day 15: retrieval across Days 84-86",
      file: "lessons/0087-review-retrieval-day-15.html" },
    { n: 88, date: "2026-10-25", title: "collections.ChainMap: layered lookups without merging",
      file: "lessons/0088-chainmap-layered-lookups.html" },
    { n: 89, date: "2026-10-26", title: "hmac: keyed hashing for message authentication",
      file: "lessons/0089-hmac-keyed-hashing-for-authentication.html" },
    { n: 90, date: "2026-10-27", title: "graphlib: ordering tasks by their dependencies",
      file: "lessons/0090-graphlib-topological-sorting.html" },
    { n: 91, date: "2026-10-28", title: "Review day 16: retrieval across Days 88-90",
      file: "lessons/0091-review-retrieval-day-16.html" },
    { n: 92, date: "2026-10-29", title: "weakref: references that don't keep things alive",
      file: "lessons/0092-weakref-and-weak-references.html" },
    { n: 93, date: "2026-10-30", title: "sqlite3: a real database with no server to run",
      file: "lessons/0093-sqlite3-embedded-database.html" },
    { n: 94, date: "2026-10-31", title: "ast.literal_eval: parsing Python literals safely",
      file: "lessons/0094-ast-literal-eval.html" },
    { n: 95, date: "2026-11-01", title: "Review day 17: retrieval across Days 92-94",
      file: "lessons/0095-review-retrieval-day-17.html" },
    { n: 96, date: "2026-11-02", title: "struct: packing and unpacking binary data",
      file: "lessons/0096-struct-packing-and-unpacking.html" },
    { n: 97, date: "2026-11-03", title: "getpass: reading a secret without echoing it",
      file: "lessons/0097-getpass-reading-secrets-without-echo.html" },
    { n: 98, date: "2026-11-04", title: "string.Template: substitution without evaluation",
      file: "lessons/0098-string-template.html" },
    { n: 99, date: "2026-11-05", title: "Review day 18: retrieval across Days 96-98",
      file: "lessons/0099-review-retrieval-day-18.html" },
    { n: 100, date: "2026-11-06", title: "timeit: benchmarking small code correctly",
      file: "lessons/0100-timeit-benchmarking-small-code.html" },
    { n: 101, date: "2026-11-07", title: "importlib: imports as data, not syntax",
      file: "lessons/0101-importlib-dynamic-imports.html" },
    { n: 102, date: "2026-11-08", title: "array: typed sequences without a list's per-item overhead",
      file: "lessons/0102-array-typed-sequences.html" },
    { n: 103, date: "2026-11-09", title: "Review day 19: retrieval across Days 100-102",
      file: "lessons/0103-review-retrieval-day-19.html" },
    { n: 104, date: "2026-11-10", title: "types.SimpleNamespace: attribute access without a class",
      file: "lessons/0104-types-simplenamespace.html" },
    { n: 105, date: "2026-11-11", title: "locale: formatting numbers the way a reader expects",
      file: "lessons/0105-locale-module.html" },
    { n: 106, date: "2026-11-12", title: "shelve: a dict that survives the process ending",
      file: "lessons/0106-shelve-persistent-dicts.html" },
    { n: 107, date: "2026-11-13", title: "Review day 20: retrieval across Days 104-106",
      file: "lessons/0107-review-retrieval-day-20.html" },
    { n: 108, date: "2026-11-14", title: "queue: handing work between threads safely",
      file: "lessons/0108-queue-thread-safe-producer-consumer.html" },
    { n: 109, date: "2026-11-15", title: "multiprocessing: sidestepping the GIL for real CPU work",
      file: "lessons/0109-multiprocessing-sidestepping-the-gil.html" },
    { n: 110, date: "2026-11-16", title: "fractions: exact rational numbers, no float imprecision",
      file: "lessons/0110-fractions-exact-rationals.html" },
    { n: 111, date: "2026-11-17", title: "Review day 21: retrieval across Days 108-110",
      file: "lessons/0111-review-retrieval-day-21.html" },
    { n: 112, date: "2026-11-18", title: "threading.Lock: protecting shared state by hand",
      file: "lessons/0112-threading-lock.html" },
    { n: 113, date: "2026-11-19", title: "glob & fnmatch: filename pattern matching",
      file: "lessons/0113-glob-and-fnmatch.html" },
    { n: 114, date: "2026-11-20", title: "shlex: splitting and quoting shell-style strings",
      file: "lessons/0114-shlex-split-and-quote.html" },
    { n: 115, date: "2026-11-21", title: "Review day 22: retrieval across Days 112-114",
      file: "lessons/0115-review-retrieval-day-22.html" },
    { n: 116, date: "2026-11-22", title: "urllib.parse: taking a URL apart and putting one together",
      file: "lessons/0116-urllib-parse.html" },
    { n: 117, date: "2026-11-23", title: "unicodedata: when two identical-looking strings aren't equal",
      file: "lessons/0117-unicodedata-normalization.html" },
    { n: 118, date: "2026-11-24", title: "ipaddress: IP addresses as real objects, not strings",
      file: "lessons/0118-ipaddress.html" },
    { n: 119, date: "2026-11-25", title: "Review day 23: retrieval across Days 116-118",
      file: "lessons/0119-review-retrieval-day-23.html" },
    { n: 120, date: "2026-11-26", title: "mimetypes: guessing a file's type from its name",
      file: "lessons/0120-mimetypes.html" },
    { n: 121, date: "2026-11-27", title: "tracemalloc: watching where memory actually goes",
      file: "lessons/0121-tracemalloc.html" },
    { n: 122, date: "2026-11-28", title: "binascii: bytes as hex text, and a fast checksum",
      file: "lessons/0122-binascii.html" },
    { n: 123, date: "2026-11-29", title: "Review day 24: retrieval across Days 120-122",
      file: "lessons/0123-review-retrieval-day-24.html" },
    { n: 124, date: "2026-11-30", title: "Path.stat(): file metadata without opening the file",
      file: "lessons/0124-stat-file-metadata.html" },
    { n: 125, date: "2026-12-01", title: "filecmp: comparing files and whole directories",
      file: "lessons/0125-filecmp-comparing-files-and-directories.html" },
    { n: 126, date: "2026-12-03", title: "gzip: compressing and reading files on the fly",
      file: "lessons/0126-gzip-compressing-files.html" },
    { n: 127, date: "2026-12-04", title: "Review day 25: retrieval across Days 124-126",
      file: "lessons/0127-review-retrieval-day-25.html" },
    { n: 128, date: "2026-12-05", title: "platform: what OS and Python are actually running",
      file: "lessons/0128-platform-module.html" },
    { n: 129, date: "2026-12-06", title: "tarfile: reading and writing .tar archives",
      file: "lessons/0129-tarfile-tar-archives.html" },
    { n: 130, date: "2026-12-20", title: "tomllib: reading TOML config files",
      file: "lessons/0130-tomllib-reading-toml-config.html" },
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
  home.textContent = "Python Intensive";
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
    `<div class="drawer-head"><a class="drawer-title" href="${ROOT}index.html">Python Intensive</a>` +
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
