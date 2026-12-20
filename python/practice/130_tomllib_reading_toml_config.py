# Practice 130 — tomllib: reading TOML config files
# Run:  cd ~/learning/python && uv run python3 practice/130_tomllib_reading_toml_config.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the lesson.

import tempfile
import tomllib
from pathlib import Path


# ---------------------------------------------------------------------------
# Exercise 1 — parse a TOML string and pull out a nested value.
# Write db_port(text) that parses `text` with tomllib.loads() and returns
# the integer under the [db] table's "port" key.
def db_port(text):
    # TODO: return tomllib.loads(text)["db"]["port"]
    pass


# ---------------------------------------------------------------------------
# Exercise 2 — load a file (binary mode!) and list names from [[srv]] entries.
# Write server_names(path) that opens `path` with mode "rb", parses it with
# tomllib.load(), and returns the list of each [[srv]] entry's "name".
def server_names(path):
    # TODO: with open(path, "rb") as f:
    #           data = tomllib.load(f)
    #       return [s["name"] for s in data["srv"]]
    pass


# ---------------------------------------------------------------------------
# Exercise 3 — turn bad TOML into None instead of a crash.
# Write try_parse(text) that returns the parsed dict, or None if `text` is
# malformed (catch tomllib.TOMLDecodeError).
def try_parse(text):
    # TODO: try:
    #           return tomllib.loads(text)
    #       except tomllib.TOMLDecodeError:
    #           return None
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


def _ex2():
    with tempfile.TemporaryDirectory() as tmp:
        p = Path(tmp) / "c.toml"
        p.write_text('[[srv]]\nname = "a"\n[[srv]]\nname = "b"\n')
        return server_names(p) == ["a", "b"]


r1 = check("Ex 1: db_port() reads a nested int", lambda: db_port("[db]\nhost = 'h'\nport = 5432\n") == 5432)
r2 = check("Ex 2: server_names() loads a file in binary mode", _ex2)
r3 = check("Ex 3: try_parse() returns dict for good, None for bad",
           lambda: try_parse("a = 1") == {"a": 1} and try_parse("a = 1\na = 2") is None)

results = [r1, r2, r3]
print("\nAll green — lesson 130 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
