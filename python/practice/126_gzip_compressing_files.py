# Practice 126 — gzip: compressing and reading files on the fly
# Run:  cd ~/learning/python && uv run python3 practice/126_gzip_compressing_files.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the lesson.

import gzip
import os
from pathlib import Path


# ---------------------------------------------------------------------------
# Exercise 1 — write and read back a compressed file with gzip.open().
# Write roundtrip_bytes(path, data) that writes `data` (bytes) to `path`
# using gzip.open() in "wb" mode, then reads it back using gzip.open() in
# "rb" mode, and returns the bytes read back.
def roundtrip_bytes(path, data):
    # TODO: with gzip.open(path, "wb") as f: f.write(data)
    # with gzip.open(path, "rb") as f: return f.read()
    pass


# ---------------------------------------------------------------------------
# Exercise 2 — confirm a repetitive payload actually shrinks on disk.
# Write compressed_is_smaller(path, data) that writes `data` (bytes) to
# `path` with gzip.open() in "wb" mode, then returns True if the resulting
# file's size (os.path.getsize) is smaller than len(data), False otherwise.
def compressed_is_smaller(path, data):
    # TODO: with gzip.open(path, "wb") as f: f.write(data)
    # return os.path.getsize(path) < len(data)
    pass


# ---------------------------------------------------------------------------
# Exercise 3 — round-trip in-memory bytes with gzip.compress()/decompress().
# Write roundtrip_in_memory(data) that compresses `data` (bytes) with
# gzip.compress(), then decompresses the result with gzip.decompress(),
# and returns the final decompressed bytes — with no file involved at all.
def roundtrip_in_memory(data):
    # TODO: return gzip.decompress(gzip.compress(data))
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
    path = Path(tmp) / "roundtrip.gz"
    data = b"hello world\n" * 50
    return roundtrip_bytes(path, data) == data


def _ex2(tmp):
    path = Path(tmp) / "shrink.gz"
    data = b"a repeated phrase for compression! " * 2000
    return compressed_is_smaller(path, data) is True


def _ex3():
    data = b"in-memory round trip, no file at all! " * 100
    return roundtrip_in_memory(data) == data


import tempfile

with tempfile.TemporaryDirectory() as _tmp1:
    r1 = check("Ex 1: roundtrip_bytes writes and reads back with gzip.open()", lambda: _ex1(_tmp1))

with tempfile.TemporaryDirectory() as _tmp2:
    r2 = check("Ex 2: compressed_is_smaller confirms the file actually shrinks", lambda: _ex2(_tmp2))

r3 = check("Ex 3: roundtrip_in_memory uses gzip.compress()/decompress()", _ex3)

results = [r1, r2, r3]
print("\nAll green — lesson 126 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
