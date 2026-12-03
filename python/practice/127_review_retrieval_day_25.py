# Practice 127 — review day 25: retrieval across Days 124-126
# Run:  cd ~/learning/python && uv run python3 practice/127_review_retrieval_day_25.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# No new syntax here — every mechanism below was taught in Days 124, 125, and 126.
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the old lesson.

import os
import stat
import filecmp
import gzip
import tempfile
from pathlib import Path


# ---------------------------------------------------------------------------
# Exercise 1 (Day 124 — Path.stat(): reading st_size/st_mode off a file this
# function writes and chmod()s itself)
def size_and_permissions(dir_path, name, text, mode):
    """Write `text` to a file called `name` inside `dir_path` (a Path), call
    .chmod(mode) on it, and return (size, perm_string) where `size` is
    .stat().st_size and `perm_string` is stat.filemode() of the resulting
    st_mode."""
    # TODO: p = dir_path / name
    # p.write_text(text)
    # p.chmod(mode)
    # st = p.stat()
    # return st.st_size, stat.filemode(st.st_mode)
    pass


# ---------------------------------------------------------------------------
# Exercise 2 (Day 125 — filecmp: catching the shallow=True coincidental-match
# trap directly against its shallow=False fix)
def compare_both_ways(dir_path, name_a, name_b):
    """Given two files (by name, inside dir_path) that may share a stat
    signature despite different content, return (shallow_result,
    deep_result) — the result of filecmp.cmp() with shallow=True (the
    default) and with shallow=False, for the same pair."""
    # TODO: a = dir_path / name_a; b = dir_path / name_b
    # shallow_result = filecmp.cmp(a, b)
    # filecmp.clear_cache()
    # deep_result = filecmp.cmp(a, b, shallow=False)
    # return shallow_result, deep_result
    pass


# ---------------------------------------------------------------------------
# Exercise 3 (Day 126 — gzip: round-tripping bytes through
# gzip.compress()/decompress() while confirming a repetitive payload
# actually shrinks on disk)
def shrink_and_roundtrip(path, data):
    """Write `data` (bytes) to `path` with gzip.open() in "wb" mode, then
    return (shrunk, roundtrip) where `shrunk` is True if the file on disk
    (os.path.getsize) is smaller than len(data), and `roundtrip` is the
    result of gzip.decompress(gzip.compress(data)) (an entirely in-memory
    round trip, no file involved for this second part)."""
    # TODO: with gzip.open(path, "wb") as f: f.write(data)
    # shrunk = os.path.getsize(path) < len(data)
    # roundtrip = gzip.decompress(gzip.compress(data))
    # return shrunk, roundtrip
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


def _ex1(tmp):
    size, perm = size_and_permissions(Path(tmp), "secret.txt", "hello\nworld\n", 0o600)
    return size == 12 and perm == "-rw-------"


def _ex2(tmp):
    d = Path(tmp)
    a = d / "a.txt"; a.write_text("aaaa")
    b = d / "b.txt"; b.write_text("bbbb")
    t = a.stat().st_mtime
    os.utime(b, (t, t))
    shallow_result, deep_result = compare_both_ways(d, "a.txt", "b.txt")
    return shallow_result is True and deep_result is False


def _ex3(tmp):
    path = Path(tmp) / "shrink.gz"
    data = b"a repeated phrase for compression! " * 2000
    shrunk, roundtrip = shrink_and_roundtrip(path, data)
    return shrunk is True and roundtrip == data


with tempfile.TemporaryDirectory() as _tmp1:
    r1 = check("Ex 1 (Day 124): size_and_permissions reads st_size/st_mode after chmod()", lambda: _ex1(_tmp1))

with tempfile.TemporaryDirectory() as _tmp2:
    r2 = check("Ex 2 (Day 125): compare_both_ways contrasts shallow=True vs shallow=False", lambda: _ex2(_tmp2))

with tempfile.TemporaryDirectory() as _tmp3:
    r3 = check("Ex 3 (Day 126): shrink_and_roundtrip confirms shrinkage and round-trips in memory", lambda: _ex3(_tmp3))

results = [r1, r2, r3]
print("\nAll green — lesson 127 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
