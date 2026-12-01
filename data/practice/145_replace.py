# Practice 145 — Series.replace() / DataFrame.replace(): value swap,
# not NaN-on-miss like .map()
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/145_replace.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import numpy as np
import pandas as pd

# Same small region Series this lesson used throughout.
regions = pd.Series(["North", "South", "West"])
partial_map = {"North": "N"}  # South/West deliberately not mentioned

# ---------------------------------------------------------------------------
# Exercise 1 — Section 1: map() with an incomplete dict turns an unmapped
# value into NaN; replace() with the IDENTICAL dict leaves it untouched.
def map_with_partial_dict():
    # Return regions.map(partial_map) -- confirmed ['N', nan, nan].
    #   return regions.map(partial_map)
    ...


def replace_with_partial_dict():
    # Return regions.replace(partial_map) -- confirmed ['N', 'South', 'West'].
    #   return regions.replace(partial_map)
    ...


ex1_mapped = map_with_partial_dict()
ex1_replaced = replace_with_partial_dict()
try:
    ex1_mapped_has_nan = bool(pd.isna(ex1_mapped.iloc[1]) and pd.isna(ex1_mapped.iloc[2]))
    ex1_mapped_first_ok = bool(ex1_mapped.iloc[0] == "N")
    ex1_replaced_matches = bool(list(ex1_replaced) == ["N", "South", "West"])
except Exception:
    ex1_mapped_has_nan = False
    ex1_mapped_first_ok = False
    ex1_replaced_matches = False

# ---------------------------------------------------------------------------
# Exercise 2 — Section 3: replacing a value with np.nan inside an
# all-integer Series silently upcasts the whole column to float64; a value
# that is never found changes nothing at all.
flags = pd.Series([1, 0, 1, -1], dtype="int64")


def replace_with_nan():
    # Return flags.replace(-1, np.nan) -- confirmed the WHOLE Series
    # upcasts to float64, not just the one replaced cell.
    #   return flags.replace(-1, np.nan)
    ...


def replace_value_never_found():
    # Return pd.Series(["a", "b"]).replace("z", "Z") -- confirmed "z" is
    # never present, so nothing changes (no error, no-op).
    #   return pd.Series(["a", "b"]).replace("z", "Z")
    ...


ex2_nan_replaced = replace_with_nan()
ex2_never_found = replace_value_never_found()
try:
    ex2_dtype_upcast = bool(str(ex2_nan_replaced.dtype) == "float64")
    ex2_original_int_dtype_untouched = bool(str(flags.dtype) == "int64")
    ex2_last_is_nan = bool(pd.isna(ex2_nan_replaced.iloc[3]))
    ex2_other_values_ok = bool(
        ex2_nan_replaced.iloc[0] == 1.0 and ex2_nan_replaced.iloc[1] == 0.0 and ex2_nan_replaced.iloc[2] == 1.0
    )
    ex2_no_match_is_noop = bool(list(ex2_never_found) == ["a", "b"])
except Exception:
    ex2_dtype_upcast = False
    ex2_original_int_dtype_untouched = False
    ex2_last_is_nan = False
    ex2_other_values_ok = False
    ex2_no_match_is_noop = False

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
    check("Exercise 1: map() NaNs an unmapped value, replace() with the same dict leaves it untouched",
          lambda: ex1_mapped_has_nan is True and ex1_mapped_first_ok is True
          and ex1_replaced_matches is True),
    check("Exercise 2: replacing with NaN silently upcasts an int64 Series to float64; a no-match value is a no-op",
          lambda: ex2_dtype_upcast is True and ex2_original_int_dtype_untouched is True
          and ex2_last_is_nan is True and ex2_other_values_ok is True
          and ex2_no_match_is_noop is True),
]

print("\nAll green — lesson 145 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
