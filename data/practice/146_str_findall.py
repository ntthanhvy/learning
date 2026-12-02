# Practice 146 — Series.str.findall(): every match as a Python list,
# and the NaN-input vs zero-match trap
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/146_str_findall.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import numpy as np
import pandas as pd

# Same small notes Series this lesson used throughout.
notes = pd.Series(["tags: urgent, gift", "tags: bulk", "no tags here", None])

# ---------------------------------------------------------------------------
# Exercise 1 — Sections 1/2: a real zero-match row returns [], a genuinely
# -missing input row returns NaN (not []), and .str.len() preserves that
# distinction rather than collapsing both to 0.
def findall_matches():
    # Return notes.str.findall(r"urgent|gift|bulk|fragile").
    #   return notes.str.findall(r"urgent|gift|bulk|fragile")
    ...


def match_counts():
    # Return findall_matches().str.len() -- confirmed NaN stays NaN,
    # a real zero-match row correctly counts 0.
    #   return findall_matches().str.len()
    ...


ex1_matches = findall_matches()
ex1_counts = match_counts()
try:
    ex1_row0_matches = bool(list(ex1_matches.iloc[0]) == ["urgent", "gift"])
    ex1_row2_is_empty_list = bool(
        isinstance(ex1_matches.iloc[2], list) and len(ex1_matches.iloc[2]) == 0
    )
    ex1_row3_is_nan = bool(pd.isna(ex1_matches.iloc[3]))
    ex1_row3_not_a_list = bool(not isinstance(ex1_matches.iloc[3], list))
    ex1_count_row2_is_zero = bool(ex1_counts.iloc[2] == 0.0)
    ex1_count_row3_is_nan = bool(pd.isna(ex1_counts.iloc[3]))
except Exception:
    ex1_row0_matches = False
    ex1_row2_is_empty_list = False
    ex1_row3_is_nan = False
    ex1_row3_not_a_list = False
    ex1_count_row2_is_zero = False
    ex1_count_row3_is_nan = False

# ---------------------------------------------------------------------------
# Exercise 2 — Section 3: a pattern with two capture groups returns a list
# of tuples, not plain strings -- unlike zero or one capture group.
codes = pd.Series(["a1 b2"])


def findall_no_groups():
    # Return codes.str.findall(r"[a-z]\d") -- no groups, plain strings.
    #   return codes.str.findall(r"[a-z]\d")
    ...


def findall_two_groups():
    # Return codes.str.findall(r"([a-z])(\d)") -- two groups, TUPLES.
    #   return codes.str.findall(r"([a-z])(\d)")
    ...


ex2_no_groups = findall_no_groups()
ex2_two_groups = findall_two_groups()
try:
    ex2_no_groups_are_strings = bool(
        all(isinstance(m, str) for m in ex2_no_groups.iloc[0])
    )
    ex2_no_groups_match = bool(list(ex2_no_groups.iloc[0]) == ["a1", "b2"])
    ex2_two_groups_are_tuples = bool(
        all(isinstance(m, tuple) for m in ex2_two_groups.iloc[0])
    )
    ex2_two_groups_match = bool(list(ex2_two_groups.iloc[0]) == [("a", "1"), ("b", "2")])
except Exception:
    ex2_no_groups_are_strings = False
    ex2_no_groups_match = False
    ex2_two_groups_are_tuples = False
    ex2_two_groups_match = False

# ---------------------------------------------------------------------------
# Checks — don't edit below this line.
def check(name, cond):
    try:
        ok = bool(cond())
    except Exception:
        ok = False
    print(("✓" if ok else "✗"), name)
    return ok


results = [
    check("Exercise 1: zero-match row is [], missing-input row is NaN, .str.len() preserves the distinction",
          lambda: ex1_row0_matches is True and ex1_row2_is_empty_list is True
          and ex1_row3_is_nan is True and ex1_row3_not_a_list is True
          and ex1_count_row2_is_zero is True and ex1_count_row3_is_nan is True),
    check("Exercise 2: zero/one capture group returns strings, two capture groups returns tuples",
          lambda: ex2_no_groups_are_strings is True and ex2_no_groups_match is True
          and ex2_two_groups_are_tuples is True and ex2_two_groups_match is True),
]

print("\nAll green — lesson 146 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
