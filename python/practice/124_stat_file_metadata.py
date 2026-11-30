# Practice 124 — Path.stat(): file metadata without opening the file
# Run:  cd ~/learning/python && uv run python3 practice/124_stat_file_metadata.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the lesson.

import stat
import tempfile
from pathlib import Path


# ---------------------------------------------------------------------------
# Exercise 1 — read st_size off a file this function writes itself.
# Write file_size(dir_path, name, text) that writes `text` to a file called
# `name` inside the directory `dir_path` (a Path), then returns that file's
# .stat().st_size.
def file_size(dir_path, name, text):
    # TODO: p = dir_path / name
    # p.write_text(text)
    # return p.stat().st_size
    pass


# ---------------------------------------------------------------------------
# Exercise 2 — decode permission bits with stat.filemode() after chmod().
# Write permission_string(dir_path, name, mode) that creates a file called
# `name` inside `dir_path`, calls .chmod(mode) on it, and returns
# stat.filemode() of its resulting st_mode.
def permission_string(dir_path, name, mode):
    # TODO: p = dir_path / name
    # p.write_text("x")
    # p.chmod(mode)
    # return stat.filemode(p.stat().st_mode)
    pass


# ---------------------------------------------------------------------------
# Exercise 3 — catch FileNotFoundError from .stat() on a missing path.
# Write safe_stat_size(path) that returns path.stat().st_size if the path
# exists, or -1 if calling .stat() raises FileNotFoundError.
def safe_stat_size(path):
    # TODO: try: return path.stat().st_size
    # except FileNotFoundError: return -1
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
    with tempfile.TemporaryDirectory() as tmp:
        size = file_size(Path(tmp), "sample.txt", "hello\nworld\n")
        return size == 12


def _ex2():
    with tempfile.TemporaryDirectory() as tmp:
        result = permission_string(Path(tmp), "secret.txt", 0o600)
        return result == "-rw-------"


def _ex3():
    with tempfile.TemporaryDirectory() as tmp:
        real = Path(tmp) / "real.txt"
        real.write_text("hi")
        missing = Path(tmp) / "missing.txt"
        return safe_stat_size(real) == 2 and safe_stat_size(missing) == -1


results = [
    check("Ex 1: file_size reads st_size off a freshly written file", _ex1),
    check("Ex 2: permission_string decodes st_mode after chmod()", _ex2),
    check("Ex 3: safe_stat_size catches FileNotFoundError on a missing path", _ex3),
]
print("\nAll green — lesson 124 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
