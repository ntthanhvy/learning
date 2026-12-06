# Practice 149 — Series.str.partition() / rpartition(): split on ONE
# occurrence only, always 3 columns, never NaN-padded
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/149_str_partition_rpartition.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import numpy as np
import pandas as pd

# Same key=value style Series this lesson used in Sections 1-3.
s = pd.Series(["key=value", "a=b=c=d", "no_equals_here"])

# ---------------------------------------------------------------------------
# Exercise 1 — Sections 1/2: first-cut vs last-cut contrast on a row that
# contains the separator more than once ("a=b=c=d").
def partition_pieces():
    # Return s.str.partition("=")
    #   return s.str.partition("=")
    ...


def rpartition_pieces():
    # Return s.str.rpartition("=")
    #   return s.str.rpartition("=")
    ...


ex1_partition = partition_pieces()
ex1_rpartition = rpartition_pieces()
try:
    # partition() cuts at the FIRST "=": "a", "=", "b=c=d".
    ex1_partition_row1 = list(ex1_partition.iloc[1]) == ["a", "=", "b=c=d"]
    # rpartition() cuts at the LAST "=": "a=b=c", "=", "d".
    ex1_rpartition_row1 = list(ex1_rpartition.iloc[1]) == ["a=b=c", "=", "d"]
except Exception:
    ex1_partition_row1 = False
    ex1_rpartition_row1 = False

# ---------------------------------------------------------------------------
# Exercise 2 — Section 3: partition() is always exactly 3 columns and never
# NaN-pads, unlike str.split(expand=True) on the identical ragged data.
def partition_shape():
    # Return s.str.partition("=").shape
    #   return s.str.partition("=").shape
    ...


def split_expand_shape():
    # Return s.str.split("=", expand=True).shape
    #   return s.str.split("=", expand=True).shape
    ...


def not_found_row():
    # Return s.str.partition("=").loc[2].tolist() -- the row with no "=" at all.
    #   return s.str.partition("=").loc[2].tolist()
    ...


ex2_partition_shape = partition_shape()
ex2_split_shape = split_expand_shape()
ex2_not_found = not_found_row()
try:
    # partition() is fixed at 3 columns regardless of how many "=" any row has.
    ex2_partition_is_3col = bool(ex2_partition_shape == (3, 3))
    # split(expand=True) is shaped by the widest row ("a=b=c=d" -> 4 pieces).
    ex2_split_is_4col = bool(ex2_split_shape == (3, 4))
    # The not-found row keeps the original string whole, with "" fillers --
    # never NaN.
    ex2_not_found_matches = bool(ex2_not_found == ["no_equals_here", "", ""])
except Exception:
    ex2_partition_is_3col = False
    ex2_split_is_4col = False
    ex2_not_found_matches = False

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
    check("Exercise 1: partition() cuts at the first '=', rpartition() cuts at the last '='",
          lambda: ex1_partition_row1 is True and ex1_rpartition_row1 is True),
    check("Exercise 2: partition() is always exactly 3 columns with '' fillers, unlike split(expand=True)'s 4-column NaN-padded shape",
          lambda: ex2_partition_is_3col is True and ex2_split_is_4col is True
          and ex2_not_found_matches is True),
]

print("\nAll green — lesson 149 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
