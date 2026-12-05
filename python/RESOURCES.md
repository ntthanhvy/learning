# Python Intensive — Resources

Ground every lesson in these. Prefer the official docs for behavior, the named
authors for *why*. Cite inline; each lesson recommends exactly one primary source.

## Knowledge — the language

- [Docs: The Python Tutorial](https://docs.python.org/3/tutorial/)
  The official guided introduction. Use for: the canonical spelling of any core-language feature; ch. 4–5 (control flow, data structures) back the whole intensive week.
- [Docs: The Python Language Reference — Data model](https://docs.python.org/3/reference/datamodel.html)
  Authoritative on objects, identity, and special methods. Use for: Day 1's names-vs-objects claims, and any "why does it behave like that" question.
- [Article: "Facts and Myths about Python names and values" — Ned Batchelder](https://nedbatchelder.com/text/names.html)
  The clearest explanation anywhere of assignment, aliasing, and mutability, with diagrams. Use for: Day 1 — this is the primary source for the object model.
- [Book: _Fluent Python_, 2nd ed. — Luciano Ramalho](https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/)
  The standard text on idiomatic Python. Use for: depth on the data model, sequences, iterators/generators, and dataclasses. (Paid — the docs cover the same ground for this course's purposes.)
- [Docs: Sorting HOW TO](https://docs.python.org/3/howto/sorting.html)
  Official guide to `sorted()`, `key=`, and stability. Use for: Day 4 — the shortest path to sorting fluency.
- [Docs: `itertools`](https://docs.python.org/3/library/itertools.html) · [`collections`](https://docs.python.org/3/library/collections.html) · [`operator`](https://docs.python.org/3/library/operator.html)
  The stdlib modules that replace most hand-written data-munging loops and lambdas. Use for: Days 3, 5, 53, and 56; the `itertools` recipes section is lesson-grade on its own, and `operator`'s "Mapping Operators to Functions" table covers every arithmetic/comparison spelling Day 56 only samples two of.
- [Talk/course: "Generators: The Final Frontier" — David Beazley](https://www.dabeaz.com/generators/)
  Deep, practical treatment of generators as data-pipeline building blocks. Use for: Day 5's lazy-pipeline framing.
- [Blog: Trey Hunner](https://treyhunner.com/blog/archives/)
  Careful, beginner-aware writing on comprehensions, unpacking, and looping idioms. Use for: Day 2 — good at explaining *when not to* use a comprehension.
- [Docs: `dataclasses`](https://docs.python.org/3/library/dataclasses.html) · [`typing`](https://docs.python.org/3/library/typing.html)
  Use for: Day 7 — structuring records and reading annotated signatures; also Day 57 — `field()`'s `default_factory`/`repr`/`compare` keywords and `frozen=True`, the two escape hatches Day 7 deferred.
- [Docs: `abc`](https://docs.python.org/3/library/abc.html)
  Use for: Day 50 — abstract base classes, `@abstractmethod`, and how they differ from Day 41's structural `Protocol`.
- [Docs: `heapq`](https://docs.python.org/3/library/heapq.html) · [`bisect`](https://docs.python.org/3/library/bisect.html)
  Use for: Day 51 — priority queues and binary search over a plain Python list, without a full re-sort on every change.
- [Docs: `hashlib`](https://docs.python.org/3/library/hashlib.html)
  Use for: Day 59 — content hashing for change detection and de-duplication, chunked file hashing via `.update()`, and why a fast general-purpose digest like `sha256` is the wrong tool for password storage (`pbkdf2_hmac()` or a dedicated library instead).
- [Docs: `unittest.mock`](https://docs.python.org/3/library/unittest.mock.html)
  Use for: Day 60 — `Mock`/`patch()` for faking network calls, dates, and other side effects in a test; the "Where to patch" section is the primary source for the "patched the wrong path" failure mode Day 60 spends a whole section on. Standard library, unlike `pytest` itself.
- [Docs: `shutil`](https://docs.python.org/3/library/shutil.html)
  Use for: Day 62 — copying/moving a file or a whole directory tree, `copytree()`'s destination-must-not-exist safety rule, `rmtree()`'s unrecoverable-deletion risk, and `disk_usage()`.
- [Docs: `zipfile`](https://docs.python.org/3/library/zipfile.html)
  Use for: Day 64 — reading and writing zip archives: `namelist()`/`open()` for inspecting or reading a member without extracting the rest, `extractall()`, `write()`/`writestr()` with `arcname` control, and the path-traversal risk of extracting an untrusted archive.
- [Docs: `tempfile`](https://docs.python.org/3/library/tempfile.html)
  Use for: Day 65 — `TemporaryDirectory()` and `NamedTemporaryFile()` as self-cleaning scratch space for pipeline staging, collision-proof unique naming, and the `delete=False` escape hatch for code that needs to reopen a temp file by path.
- [Docs: `csv`](https://docs.python.org/3/library/csv.html)
  Use for: Day 6 — `csv.reader`/`csv.DictReader` for the read side; Day 66 — `csv.writer`/`csv.DictWriter`, `fieldnames=`, the `newline=""` rule for avoiding doubled line endings, and `extrasaction=`/`restval=` for mismatched dict keys.
- [Docs: `json`](https://docs.python.org/3/library/json.html)
  Use for: Day 6 — `json.load`/`json.dump` for the file-based round trip; Day 76 — `dumps()`/`loads()` for working with JSON as an in-memory string, `indent=`/`sort_keys=` for human-readable output, and `default=` for serializing a type (`dataclass`, `datetime`) `json` doesn't know natively, the `cls=` full-encoder option being the natural next step beyond it.
- [Docs: `subprocess`](https://docs.python.org/3/library/subprocess.html)
  Use for: Day 68 — `subprocess.run()`, the list-of-arguments form vs. the injection risk of `shell=True`, `returncode`/`check=True`, and separating captured `stdout` from `stderr`.
- [Docs: `statistics`](https://docs.python.org/3/library/statistics.html)
  Use for: Day 69 — `mean()`/`median()`/`mode()`/`stdev()`/`variance()` on a plain list or iterable, and why each answers a different "typical value" or "spread" question.
- [Docs: `decimal`](https://docs.python.org/3/library/decimal.html)
  Use for: Day 70 — `Decimal` for exact base-10 arithmetic, the float-construction trap (`Decimal(0.1)` vs. `Decimal("0.1")`), and `quantize()` with an explicit rounding mode for rounding money to cents.
- [Docs: `pickle`](https://docs.python.org/3/library/pickle.html)
  Use for: Day 72 — `dumps()`/`loads()`/`dump()`/`load()` for serializing arbitrary Python objects (including `dataclass` instances `json` can't hold), the `"wb"`/`"rb"` binary-mode rule, and the documented warning against unpickling data from an untrusted source.
- [Docs: `concurrent.futures`](https://docs.python.org/3/library/concurrent.futures.html)
  Use for: Day 73 — `ThreadPoolExecutor`'s `submit()`/`map()` and `Future.result()` for running I/O-bound calls concurrently, the GIL's I/O-release behavior that makes threading help here but not for CPU-bound work, and `ProcessPoolExecutor`/`as_completed()` as the named-but-undemonstrated next steps.
- [Docs: `uuid`](https://docs.python.org/3/library/uuid.html) · [`configparser`](https://docs.python.org/3/library/configparser.html)
  Use for: Day 74 — `uuid.uuid4()` for coordination-free unique identifiers and why it's preferred over `uuid1()`; `configparser.ConfigParser` for reading/writing INI-style config files, its string-only raw values, and the typed `getint()`/`getfloat()`/`getboolean()` readers.
- [Docs: `secrets`](https://docs.python.org/3/library/secrets.html)
  Use for: Day 77 — `token_hex()`/`token_urlsafe()` for cryptographically secure tokens (vs. Day 54's `random`, never safe for this), `secrets.choice()` for picking from a fixed alphabet securely, and `compare_digest()` for timing-safe comparison of a secret against untrusted input; the "Recipes and best practices" section is the primary source for the timing-attack claim.
- [Docs: `pprint`](https://docs.python.org/3/library/pprint.html)
  Use for: Day 78 — `pprint()`/`pformat()` for readable multi-line output on any nested Python object (not only JSON-shaped data, unlike Day 76's `json.dumps(indent=)`), `sort_dicts=` for alphabetical vs. insertion key order, and `width=`/`depth=` for layout control.
- [Docs: `difflib`](https://docs.python.org/3/library/difflib.html)
  Use for: Day 80 — `unified_diff()` for a `git diff`-shaped line-by-line comparison, `SequenceMatcher.ratio()` for a 0.0-1.0 similarity score instead of a rendered diff, and `get_close_matches()` for ranking known candidates against one input word (a "did you mean…?" suggestion).
- [Docs: `io`](https://docs.python.org/3/library/io.html)
  Use for: Day 81 — `StringIO`/`BytesIO` as in-memory, file-like objects for code that expects an open file (`csv`, `json`), `.getvalue()` for reading back everything written, and `.seek(0)` for rewinding before a read.
- [Docs: `base64`](https://docs.python.org/3/library/base64.html)
  Use for: Day 82 — `b64encode()`/`b64decode()` for carrying arbitrary bytes through a text-only format (JSON, a log line), `urlsafe_b64encode()`/`urlsafe_b64decode()` for the URL-safe `-`/`_` alphabet variant, and why encoding is not encryption.
- [Docs: `traceback`](https://docs.python.org/3/library/traceback.html)
  Use for: Day 84 — `format_exc()`/`print_exc()` for capturing or writing out the same report an uncaught exception would print, from inside a running `except` block; `print_exc()`'s `file=` redirect; and how Day 15's `logging` `exc_info=True` calls this module internally.
- [Docs: `warnings`](https://docs.python.org/3/library/warnings.html)
  Use for: Day 85 — `warn()` for a non-fatal "probably wrong, keep going" signal distinct from `raise` and from Day 15's `logging.warning()`; `catch_warnings(record=True)`/`simplefilter("always")` for asserting a warning fired in a test; and `filterwarnings("error", ...)` for escalating a warning category into a real exception.
- [Docs: `inspect`](https://docs.python.org/3/library/inspect.html)
  Use for: Day 86 — `signature()`/`Signature`/`Parameter` for reading a function's parameter names, defaults, and kinds as data instead of text; `bind()`/`apply_defaults()` for matching real arguments against a signature without calling the function, the mechanism behind Day 19's `Depends()`; and the `is*` predicate family (`isfunction`, `isclass`, `isbuiltin`) for telling apart what kind of object something actually is.
- [Docs: `hmac`](https://docs.python.org/3/library/hmac.html)
  Use for: Day 89 — `hmac.new(key, msg, digestmod)` for keyed message authentication, `digestmod` being a required argument unlike `hashlib`'s own named functions, confirming `hashlib.sha256(key + msg)` is not the same as a real HMAC tag, and bridging to Day 59's chunked `.update()` and Day 77's `compare_digest()` for safe verification.
- [Docs: `graphlib`](https://docs.python.org/3/library/graphlib.html)
  Use for: Day 90 — `TopologicalSorter` for ordering tasks by their dependencies, `add(node, *predecessors)` and `static_order()` for the common case, `CycleError` for the no-valid-order case, and the manual `prepare()`/`get_ready()`/`done()` protocol for finding which steps could run concurrently.
- [Docs: `weakref`](https://docs.python.org/3/library/weakref.html)
  Use for: Day 92 — `weakref.ref()` for a reference that doesn't keep its target alive, `WeakValueDictionary`/`WeakKeyDictionary` for a self-cleaning cache keyed or valued by live objects, and `finalize()` for a once-only cleanup callback run on collection; `WeakSet` and `proxy()` are named but undemonstrated next steps.
- [Docs: `sqlite3`](https://docs.python.org/3/library/sqlite3.html)
  Use for: Day 93 — `connect()`/`cursor()` and `?` parameterized queries for an embedded database with no server, `with con:` for transaction commit/rollback (not connection close), `sqlite3.Row` for lookup by column name, and `sqlite3.IntegrityError` for a violated schema constraint; named (`:name`) placeholders and custom row factories are undemonstrated next steps.
- [Docs: `ast.literal_eval()`](https://docs.python.org/3/library/ast.html#ast.literal_eval)
  Use for: Day 94 — parsing Python literal syntax (numbers, strings, bytes, bools, `None`, and literal lists/tuples/dicts/sets) safely, as the one correct alternative to `eval()` for untrusted or semi-trusted text; the function's own reference entry states the safe-subset guarantee directly, and the surrounding `ast` module page is the natural next step beyond today's single function.
- [Docs: `struct`](https://docs.python.org/3/library/struct.html)
  Use for: Day 96 — `pack()`/`unpack()` for converting between Python values and a fixed byte layout described by a format string, the `>`/`<`/`=` byte-order prefixes and the native-mode alignment padding `=` turns off, and `struct.error` on a malformed format or wrong-sized buffer; `Struct` objects and `pack_into()`/`unpack_from()` are the natural next steps beyond today's single-shot calls.
- [Docs: `getpass`](https://docs.python.org/3/library/getpass.html)
  Use for: Day 97 — `getpass()` for reading a line from the terminal without echoing it, the `stream=` parameter for redirecting where the prompt itself is written, the exact fallback conditions behind `GetPassWarning` when no real tty is available, and `getuser()`'s environment-variable lookup order for a default (not authenticated) identity.
- [Docs: `string.Template`](https://docs.python.org/3/library/string.html#template-strings)
  Use for: Day 98 — `substitute()`/`safe_substitute()` for filling `$identifier`/`${identifier}` placeholders by plain key lookup (never evaluating a Python expression, unlike an f-string's `{}`), the `$$` escape for a literal dollar sign, and `get_identifiers()`/`is_valid()` (3.11+) for validating a template loaded from outside the program before substituting anything into it.
- [Docs: `timeit`](https://docs.python.org/3/library/timeit.html)
  Use for: Day 100 — `timeit()`/`repeat()` and the `Timer` class for measuring how long a small snippet takes, the default `number=1_000_000` and total-not-average return value, `setup=` for excluding one-time data construction from the timed total, `globals=` for opting into the calling scope's names, and why `repeat()`'s `min()` is the trustworthy statistic over its average or last value.
- [Docs: `importlib`](https://docs.python.org/3/library/importlib.html)
  Use for: Day 101 — `import_module()` for loading a module by a runtime string name instead of a fixed `import` statement, `importlib.util.find_spec()` for checking importability without raising, `reload()` as the deliberate exception to a module's code running only once, and `importlib.metadata.version()` for reading an installed package's version from install-time metadata.
- [Docs: `array`](https://docs.python.org/3/library/array.html)
  Use for: Day 102 — `array.array(typecode, values)` for a typed sequence packed as fixed-width machine values instead of a `list`'s pointers to separate objects, the `TypeError` every mismatched-type write raises, the measured memory gap over an equivalent `list`, and `tobytes()`/`frombytes()` for a raw-byte round trip.
- [Docs: `types.SimpleNamespace`](https://docs.python.org/3/library/types.html#types.SimpleNamespace)
  Use for: Day 104 — `types.SimpleNamespace(**kwargs)` for dot-accessible attributes built from arbitrary keyword arguments with no class declared first, the plain `AttributeError` a missing attribute raises, `object_hook=types.SimpleNamespace` for turning parsed JSON into nested dot-access objects, and the contrast with Day 7's `dataclass` (required fields, no required shape here).
- [Docs: `locale`](https://docs.python.org/3/library/locale.html)
  Use for: Day 105 — `locale.setlocale()` as process-wide global state (not scoped to a function or module), `locale.format_string()`/`locale.currency()` for locale-aware number/currency formatting with `grouping=True`, `locale.atof()` for parsing a locale-grouped string back to `float`, and the contrast with f-string `{n:,}` grouping, which is a fixed English-style convention unaffected by the active locale.
- [Docs: `shelve`](https://docs.python.org/3/library/shelve.html)
  Use for: Day 106 — `shelve.open()` for a persistent, dict-like object store keyed by `str`, built on Day 72's `pickle` for serializing values with no schema or SQL required (unlike Day 93's `sqlite3`), the restriction that keys (not values) must be strings, and the `writeback=True` fix for the trap where mutating a stored mutable value in place silently fails to persist.
- [Docs: `queue`](https://docs.python.org/3/library/queue.html)
  Use for: Day 108 — `queue.Queue` for exchanging items safely between threads with no manual `threading.Lock` (Day 73), `put()`/`get()`'s default blocking behavior vs. `put_nowait()`/`get_nowait()`'s immediate `Full`/`Empty` exceptions, `task_done()`/`join()` for confirming every item was fully processed rather than merely removed, and `LifoQueue`/`PriorityQueue`/`SimpleQueue` as named-but-undemonstrated next steps.
- [Docs: `multiprocessing`](https://docs.python.org/3/library/multiprocessing.html)
  Use for: Day 109 — `Process`'s `target=`/`args=` plus `start()`/`join()` for running real parallel CPU work across separate processes instead of Day 73's GIL-bound threads, `multiprocessing.Queue` for passing picklable results back across the process boundary, `Pool.map()`/`apply_async()` for the batch-shaped equivalent of `ThreadPoolExecutor`, and the documented `if __name__ == "__main__":` guard requirement tied to the `spawn`/`fork`/`forkserver` start methods.
- [Docs: `fractions`](https://docs.python.org/3/library/fractions.html)
  Use for: Day 110 — `Fraction(numerator, denominator)`/`Fraction(str)` for exact rational-number arithmetic with no binary or decimal rounding, the `numerator`/`denominator` properties (always in lowest terms, denominator guaranteed positive), the float-construction trap where `Fraction(0.1)` captures `float`'s own pre-existing binary imprecision instead of fixing it, and `limit_denominator()` for the closest simple fraction to a messy float.
- [Docs: `threading` — Lock Objects](https://docs.python.org/3/library/threading.html#lock-objects)
  Use for: Day 112 — `threading.Lock`'s `acquire()`/`release()`/`locked()`, the guarantee that only one blocked thread proceeds when the lock turns unlocked, `with lock:` as the idiomatic release-on-exception-too spelling, the deadlock trap of acquiring the same plain `Lock` twice from one thread, and `RLock` as the documented reentrant escape hatch the "RLock Objects" section covers immediately after.
- [Docs: `pathlib.Path.glob`/`rglob`](https://docs.python.org/3/library/pathlib.html#pathlib.Path.glob) · [`fnmatch`](https://docs.python.org/3/library/fnmatch.html)
  Use for: Day 113 — `Path.glob()`/`Path.rglob()` for shell-style wildcard search over a real directory tree, the `**` recursive-wildcard segment as the one piece of glob syntax allowed to cross a `/` boundary, and `fnmatch()`/`fnmatchcase()` for testing one filename string already in hand against the same pattern syntax, including the OS-dependent case-normalization `fnmatch()` applies and `fnmatchcase()` always skips.
- [Docs: `shlex`](https://docs.python.org/3/library/shlex.html)
  Use for: Day 114 — `shlex.split()` for parsing a command-line-shaped string into the argument list `subprocess.run()` (Day 68) expects, respecting quoted substrings; `shlex.quote()` for making one value safe to embed in a shell command string, the fix Day 68's `shell=True` injection example needed; and `shlex.join()` as the exact inverse of `split()`, confirmed to round-trip back to the original list.
- [Docs: `urllib.parse`](https://docs.python.org/3/library/urllib.parse.html)
  Use for: Day 116 — `urlparse()` for splitting a URL string into its named pieces (scheme, netloc, path, query), `parse_qs()` for reading a raw query string's values back as lists (handling a repeated key correctly), `urlencode()` as its write-direction inverse for building a query string from a dict, and `quote()`/`unquote()` for percent-encoding a single raw value, the URL equivalent of Day 114's `shlex.quote()`.
- [Docs: `unicodedata`](https://docs.python.org/3/library/unicodedata.html)
  Use for: Day 117 — `unicodedata.normalize()` for rewriting a string into one standard Unicode shape ("NFC"/"NFD") so two strings that only differ in how a character was built become equal under `==` and under set/dict membership, and `unicodedata.name()`/`.category()` for identifying a mystery character and classifying a character's kind.
- [Docs: `ipaddress`](https://docs.python.org/3/library/ipaddress.html)
  Use for: Day 118 — `ip_address()` for parsing and validating a single IPv4/IPv6 address (and why a hand-written regex gets range checks wrong), `ip_network()` for parsing a CIDR range and checking membership with `in`, and the `strict=False` escape hatch for building a network from an address that isn't the range's exact start.
- [Docs: `mimetypes`](https://docs.python.org/3/library/mimetypes.html)
  Use for: Day 120 — `guess_type()` for guessing a MIME type and compression encoding from a filename's extension alone (never from the file's real bytes), `guess_extension()` as its reverse direction, and `add_type()` for registering a project-specific extension the built-in table doesn't know.
- [Docs: `tracemalloc`](https://docs.python.org/3/library/tracemalloc.html)
  Use for: Day 121 — `start()`/`is_tracing()` for turning allocation tracing on and checking it, `take_snapshot()`/`Snapshot.compare_to()` for pointing at the exact source line responsible for memory growth between two points in time (confirmed live against Day 1's mutable-default-argument trap), and `get_traced_memory()`/`reset_peak()` for a quick current/peak byte count without a full snapshot diff.
- [Docs: `binascii`](https://docs.python.org/3/library/binascii.html)
  Use for: Day 122 — `hexlify()`/`unhexlify()` for converting bytes to/from a hex-digit string (the function `bytes.hex()` calls underneath), `binascii.Error` as the real `ValueError` subclass raised on malformed hex input, and `crc32()` as a fast, chunked, non-cryptographic checksum distinct from Day 59's `hashlib` digests.
- [Docs: `os.stat_result`](https://docs.python.org/3/library/os.html#os.stat_result) · [`stat`](https://docs.python.org/3/library/stat.html)
  Use for: Day 124 — `Path.stat()`/`os.stat()` for a file's size (`st_size`) and last-modified time (`st_mtime`, seconds since the Unix epoch) in one call, `stat.filemode()`/`S_ISREG()`/`S_ISDIR()` for decoding the packed `st_mode` integer, and `Path.chmod()` for setting permission bits.
- [Docs: `filecmp`](https://docs.python.org/3/library/filecmp.html)
  Use for: Day 125 — `filecmp.cmp()`'s `shallow` parameter, the default `shallow=True`'s stat-signature-only coincidental-match trap, `filecmp.dircmp` for sorting a directory-tree comparison into `left_only`/`right_only`/`same_files`/`diff_files`, and `filecmp.cmpfiles()` for checking one explicit list of shared filenames.
- [Docs: `gzip`](https://docs.python.org/3/library/gzip.html)
  Use for: Day 126 — `gzip.open()`'s drop-in `open()`-shaped interface for reading/writing a `.gz` file in text or binary mode, the `compresslevel` speed/size trade-off, and the one-shot `gzip.compress()`/`gzip.decompress()` functions for in-memory bytes with no file involved, including `gzip.BadGzipFile` on malformed input.
- [Docs: `platform`](https://docs.python.org/3/library/platform.html) · [`sys.platform`](https://docs.python.org/3/library/sys.html#sys.platform)
  Use for: Day 128 — `platform.system()`'s normalized, title-cased OS name vs. `sys.platform`'s terser, historically quirky lowercase string (`'win32'` even on 64-bit Windows); `platform.machine()`/`release()`/`uname()` for architecture and kernel/OS version detail; `python_version()`/`python_version_tuple()`/`python_implementation()` for the running interpreter itself; and `platform.platform()` as a human-readable one-line fingerprint never meant to be parsed by code.
- [PEP 8 — Style Guide for Python Code](https://peps.python.org/pep-0008/)
  Use for: naming and layout conventions, so written code looks like the ecosystem's.

## Knowledge — backend (Phase 2b)

- [Docs: FastAPI](https://fastapi.tiangolo.com/)
  Unusually good official tutorial — genuinely teaches the concepts, not just the API. Use for: the whole backend phase; the "Tutorial - User Guide" is the spine.
- [Docs: pydantic](https://docs.pydantic.dev/latest/)
  Use for: validation, coercion rules, custom validators, and settings management.
- [Docs: pytest](https://docs.pytest.org/en/stable/)
  Use for: Phase 2a testing lessons; fixtures and `parametrize` especially.
- [Docs: uv — Astral](https://docs.astral.sh/uv/)
  The environment/dependency tool this course already uses to run practice files. Use for: the environments lesson.

## Practice

- [Exercism — Python track](https://exercism.org/tracks/python)
  Free, mentored, idiom-focused exercises. Use for: retrieval practice after a lesson; its feedback targets idiomatic style, which suits this course's goal.
- [Advent of Code](https://adventofcode.com/)
  Parsing-heavy puzzles solvable with the stdlib alone. Use for: realistic "messy input → structured records" drills, especially after Days 5–6.
- [Real Python — Python Interview Questions and Answers](https://realpython.com/python-interview-questions/)
  Groups questions by the same fundamentals this course already teaches (data model, comprehensions, generators, decorators). Use for: Day 47's four-part answer-shape drill and general interview prep — closes the interview-prep Gap noted below since Day 1.

## Wisdom — communities

- [r/learnpython](https://www.reddit.com/r/learnpython/)
  High-volume, beginner-friendly, fast answers. Use for: "is this idiomatic?" questions while the fundamentals are still settling.
- [Python Discord](https://www.pythondiscord.com/)
  Large, well-moderated, with live help channels. Use for: real-time unblocking and code review from practitioners.

## Gaps

- ~~No source chosen yet for **Python-specific interview prep**~~ — closed Day 47 (2026-09-13): Real Python's interview-questions guide, added to Practice above.
- No canonical free text for FastAPI *architecture* beyond one file — the official docs stop at structure basics. Day 19 already teaches and cites `bigger-applications` directly for `APIRouter`/`include_router()`, so this is now closer to a citation nicety than an unmet learner need; still open if a dedicated project-layout reference surfaces.
