# Practice 123 — review day 24: retrieval across Days 120-122
# Run:  cd ~/learning/python && uv run python3 practice/123_review_retrieval_day_24.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# No new syntax here — every mechanism below was taught in Days 120, 121, and 122.
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the old lesson.

import inspect

import binascii
import mimetypes
import tracemalloc


# ---------------------------------------------------------------------------
# Exercise 1 (Day 120 — mimetypes: separating a batch of filenames into
# recognized-vs-unrecognized MIME types, and reading off a compression
# encoding alongside the type)
def classify_files(filenames):
    """Given a list of filenames, return (known, compressed) where `known`
    is a dict mapping each filename whose mimetypes.guess_type() found a
    type (not None) to that type string, and `compressed` is a list of the
    filenames (in original order) whose guess_type() encoding item is not
    None (e.g. "archive.tar.gz" is compressed, "report.csv" is not)."""
    # TODO: known = {}; compressed = []
    # for name in filenames:
    #     mime_type, encoding = mimetypes.guess_type(name)
    #     if mime_type is not None:
    #         known[name] = mime_type
    #     if encoding is not None:
    #         compressed.append(name)
    # return known, compressed
    pass


# ---------------------------------------------------------------------------
# Exercise 2 (Day 121 — tracemalloc: taking a before/after snapshot pair
# around a function call and confirming the top compare_to() entry lands
# on the expected source line)
def top_growth_line(fn):
    """Start tracing if it isn't already, take a snapshot, call fn()
    (ignoring its return value), take a second snapshot, and return the
    .lineno of the top entry of second.compare_to(first, "lineno")[0]
    .traceback[0]."""
    # TODO: if not tracemalloc.is_tracing(): tracemalloc.start()
    # before = tracemalloc.take_snapshot()
    # fn()
    # after = tracemalloc.take_snapshot()
    # top = after.compare_to(before, "lineno")[0]
    # return top.traceback[0].lineno
    pass


def _line_marker():
    return [i for i in range(10000)]  # noqa: this line's number is the answer


# ---------------------------------------------------------------------------
# Exercise 3 (Day 122 — binascii: round-tripping bytes through
# hexlify()/unhexlify() while also computing a chunked crc32() checksum
# that matches the whole-data result)
def hex_and_checksum(data, chunks):
    """Given bytes `data` and a list of bytes `chunks` that concatenate
    back to `data`, return (hexed, matches) where `hexed` is the str form
    of binascii.hexlify(data) (decode with .decode("ascii")), and `matches`
    is True only if running binascii.crc32() across `chunks` one at a time
    (threading the running checksum back in as the second argument) equals
    binascii.crc32(data) computed in one call over the whole thing."""
    # TODO: hexed = binascii.hexlify(data).decode("ascii")
    # checksum = 0
    # for chunk in chunks:
    #     checksum = binascii.crc32(chunk, checksum)
    # matches = checksum == binascii.crc32(data)
    # return hexed, matches
    pass


# ---------------------------------------------------------------------------
# Checks — don't edit below this line.
def check(name, cond):
    try:
        ok = bool(cond())
    except Exception:
        ok = False
    print(("✓" if ok else "✗"), name)
    return ok


def _ex1():
    known, compressed = classify_files(
        ["report.csv", "archive.tar.gz", "noextension", "notes.txt"]
    )
    return known == {
        "report.csv": "text/csv",
        "archive.tar.gz": "application/x-tar",
        "notes.txt": "text/plain",
    } and compressed == ["archive.tar.gz"]


def _ex2():
    # _line_marker's body is one real statement, one line below its own `def` —
    # computed relative to the function's own source line, not hardcoded, so
    # this check stays correct no matter where the file gets edited above it.
    expected_line = inspect.getsourcelines(_line_marker)[1] + 1
    line = top_growth_line(_line_marker)
    return line == expected_line


def _ex3():
    data = b"Hello, Python!"
    hexed, matches = hex_and_checksum(data, [b"Hello, ", b"Python", b"!"])
    return hexed == "48656c6c6f2c20507974686f6e21" and matches is True


if __name__ == "__main__":
    results = [
        check("Ex 1 (Day 120): classify_files splits known types and finds compressed", _ex1),
        check("Ex 2 (Day 121): top_growth_line points at the expected source line", _ex2),
        check("Ex 3 (Day 122): hex_and_checksum round-trips hex and matches chunked crc32", _ex3),
    ]

    print("\nAll green — lesson 123 done. 🎉" if all(results)
          else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
