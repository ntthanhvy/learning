# Practice 143 — Series.str.cat(): string concatenation, and the
# NaN-skip vs NaN-propagate trap
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/143_str_cat.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import numpy as np
import pandas as pd

# Same small first/last name Series this lesson used throughout.
first = pd.Series(["Ann", "Bo", "Cy"])
last = pd.Series(["Lee", "Shah", "Diaz"])

# ---------------------------------------------------------------------------
# Exercise 1 — Section 1: the no-argument aggregate form returns one
# combined string; the elementwise form (another Series passed in) returns
# a same-length Series.
def cat_aggregate():
    # Return first.str.cat(sep=", ") -- one combined string, no other Series.
    #   return first.str.cat(sep=", ")
    ...


def cat_elementwise():
    # Return first.str.cat(last, sep=" ") -- elementwise, row by row.
    #   return first.str.cat(last, sep=" ")
    ...


ex1_agg = cat_aggregate()
ex1_elem = cat_elementwise()
try:
    ex1_agg_is_str = bool(isinstance(ex1_agg, str))
    ex1_agg_matches = bool(ex1_agg == "Ann, Bo, Cy")
    ex1_elem_is_series = bool(isinstance(ex1_elem, pd.Series))
    ex1_elem_same_len = bool(len(ex1_elem) == len(first))
    ex1_elem_matches = bool(list(ex1_elem) == ["Ann Lee", "Bo Shah", "Cy Diaz"])
except Exception:
    ex1_agg_is_str = False
    ex1_agg_matches = False
    ex1_elem_is_series = False
    ex1_elem_same_len = False
    ex1_elem_matches = False

# ---------------------------------------------------------------------------
# Exercise 2 — Section 3: the aggregate form skips a missing value entirely
# (fewer joined pieces than rows); the elementwise form propagates it to a
# whole-row NaN instead. na_rep= fixes both the same way.
first_nan = pd.Series(["Ann", None, "Cy"])
last_with_gap = pd.Series(["Lee", "Shah", None])


def cat_aggregate_skips_nan():
    # Return first_nan.str.cat(sep=", ") -- default na_rep=None, NaN SKIPPED.
    #   return first_nan.str.cat(sep=", ")
    ...


def cat_elementwise_propagates_nan():
    # Return first.str.cat(last_with_gap, sep=" ") -- default na_rep=None,
    # the row with the missing value becomes NaN (not dropped, not partial).
    #   return first.str.cat(last_with_gap, sep=" ")
    ...


def cat_elementwise_na_rep():
    # Same as above, but pass na_rep="?" to fill the gap instead of NaN.
    #   return first.str.cat(last_with_gap, sep=" ", na_rep="?")
    ...


ex2_agg_skip = cat_aggregate_skips_nan()
ex2_elem_propagate = cat_elementwise_propagates_nan()
ex2_elem_filled = cat_elementwise_na_rep()
try:
    ex2_agg_skipped_the_nan = bool(ex2_agg_skip == "Ann, Cy")
    ex2_elem_row_is_nan = bool(pd.isna(ex2_elem_propagate.iloc[2]))
    ex2_elem_other_rows_ok = bool(
        ex2_elem_propagate.iloc[0] == "Ann Lee" and ex2_elem_propagate.iloc[1] == "Bo Shah"
    )
    ex2_filled_row_matches = bool(ex2_elem_filled.iloc[2] == "Cy ?")
except Exception:
    ex2_agg_skipped_the_nan = False
    ex2_elem_row_is_nan = False
    ex2_elem_other_rows_ok = False
    ex2_filled_row_matches = False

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
    check("Exercise 1: no-arg form returns one str; elementwise form returns a same-length Series",
          lambda: ex1_agg_is_str is True and ex1_agg_matches is True
          and ex1_elem_is_series is True and ex1_elem_same_len is True
          and ex1_elem_matches is True),
    check("Exercise 2: aggregate form skips NaN, elementwise form propagates it, na_rep= fixes both",
          lambda: ex2_agg_skipped_the_nan is True and ex2_elem_row_is_nan is True
          and ex2_elem_other_rows_ok is True and ex2_filled_row_matches is True),
]

print("\nAll green — lesson 143 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
