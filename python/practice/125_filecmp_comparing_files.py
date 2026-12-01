# Practice 125 — filecmp: comparing files and whole directories
# Run:  cd ~/learning/python && uv run python3 practice/125_filecmp_comparing_files.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the lesson.

import filecmp
import os
from pathlib import Path


# ---------------------------------------------------------------------------
# Exercise 1 — compare two files with filecmp.cmp().
# Write files_match(dir_path, name_a, name_b) that returns True if the two
# files (by name, inside dir_path) have the same content, False otherwise,
# using filecmp.cmp().
def files_match(dir_path, name_a, name_b):
    # TODO: return filecmp.cmp(dir_path / name_a, dir_path / name_b)
    pass


# ---------------------------------------------------------------------------
# Exercise 2 — catch the shallow=True coincidental-match trap directly.
# Write deep_files_match(dir_path, name_a, name_b) that returns the result of
# filecmp.cmp() called with shallow=False — a real content comparison,
# not a stat-signature comparison.
def deep_files_match(dir_path, name_a, name_b):
    # TODO: return filecmp.cmp(dir_path / name_a, dir_path / name_b, shallow=False)
    pass


# ---------------------------------------------------------------------------
# Exercise 3 — sort a two-directory fixture with filecmp.dircmp.
# Write diff_filenames(dir1, dir2) that returns the sorted list of filenames
# in dircmp(dir1, dir2).diff_files — names present in both directories whose
# content/signature doesn't match.
def diff_filenames(dir1, dir2):
    # TODO: dc = filecmp.dircmp(dir1, dir2)
    # return sorted(dc.diff_files)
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
    d = Path(tmp)
    (d / "a.txt").write_text("hello world\n")
    (d / "b.txt").write_text("hello world\n")
    (d / "c.txt").write_text("goodbye\n")
    return files_match(d, "a.txt", "b.txt") is True and files_match(d, "a.txt", "c.txt") is False


def _ex2(tmp):
    d = Path(tmp)
    a = d / "same_size_a.txt"
    b = d / "same_size_b.txt"
    a.write_text("aaaa")
    b.write_text("bbbb")
    # Force an identical stat signature (same size, same st_mtime) despite
    # different content, so shallow=True would be fooled.
    t = a.stat().st_mtime
    os.utime(b, (t, t))
    filecmp.clear_cache()
    return deep_files_match(d, "same_size_a.txt", "same_size_b.txt") is False


def _ex3(tmp):
    base = Path(tmp)
    d1 = base / "dir1"
    d2 = base / "dir2"
    d1.mkdir()
    d2.mkdir()
    (d1 / "same.txt").write_text("same\n")
    (d2 / "same.txt").write_text("same\n")
    (d1 / "diff.txt").write_text("v1\n")
    (d2 / "diff.txt").write_text("v2\n")
    (d1 / "only1.txt").write_text("only1\n")
    return diff_filenames(d1, d2) == ["diff.txt"]


import tempfile

with tempfile.TemporaryDirectory() as _tmp1:
    r1 = check("Ex 1: files_match compares two files with filecmp.cmp()", lambda: _ex1(_tmp1))

with tempfile.TemporaryDirectory() as _tmp2:
    r2 = check("Ex 2: deep_files_match catches the shallow=True coincidental-match trap", lambda: _ex2(_tmp2))

with tempfile.TemporaryDirectory() as _tmp3:
    r3 = check("Ex 3: diff_filenames sorts dircmp's diff_files list", lambda: _ex3(_tmp3))

results = [r1, r2, r3]
print("\nAll green — lesson 125 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
