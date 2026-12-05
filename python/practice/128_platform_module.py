# Practice 128 — platform: what OS and Python are actually running
# Run:  cd ~/learning/python && uv run python3 practice/128_platform_module.py
# Standard library only — no dependencies, no `--with` flag needed.
#
# Replace each `pass`/TODO body and re-run until every check prints ✓.
# Try each from memory before reopening the lesson.

import platform


# ---------------------------------------------------------------------------
# Exercise 1 — normalize an OS name with platform.system().
# Write current_os() that returns platform.system() — the normalized,
# title-cased OS name ('Linux', 'Darwin', or 'Windows'), not sys.platform's
# terser lowercase form.
def current_os():
    # TODO: return platform.system()
    pass


# ---------------------------------------------------------------------------
# Exercise 2 — compare the running Python's version against a minimum.
# Write meets_minimum(major_min, minor_min) that uses
# platform.python_version_tuple() to get the running interpreter's
# (major, minor, patch) as strings, converts major/minor to int, and
# returns True if (major, minor) >= (major_min, minor_min).
def meets_minimum(major_min, minor_min):
    # TODO: major, minor, _ = platform.python_version_tuple()
    # return (int(major), int(minor)) >= (major_min, minor_min)
    pass


# ---------------------------------------------------------------------------
# Exercise 3 — build a one-line fingerprint without parsing platform.platform().
# Write fingerprint() that returns a string in the exact form
# "<system()>-<machine()>", e.g. "Linux-x86_64", built from platform.system()
# and platform.machine() directly — not by parsing platform.platform()'s own
# formatted string.
def fingerprint():
    # TODO: return f"{platform.system()}-{platform.machine()}"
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
    return current_os() == platform.system() and isinstance(current_os(), str) and current_os() != ""


def _ex2():
    # The real running interpreter is 3.x, so this should always read True
    # for a conservative minimum, and False for an absurdly high one.
    low_ok = meets_minimum(3, 0) is True
    high_blocked = meets_minimum(99, 0) is False
    return low_ok and high_blocked


def _ex3():
    expected = f"{platform.system()}-{platform.machine()}"
    return fingerprint() == expected


results = [
    check("Ex 1: current_os() returns platform.system()'s normalized name", _ex1),
    check("Ex 2: meets_minimum() compares python_version_tuple() as ints", _ex2),
    check("Ex 3: fingerprint() builds '<system>-<machine>' without parsing platform()", _ex3),
]
print("\nAll green — lesson 128 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
