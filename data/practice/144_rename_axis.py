# Practice 144 — .rename_axis(): naming the axis itself, and the
# None-name function trap
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/144_rename_axis.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import numpy as np
import pandas as pd

# Same small two-column frame this lesson used throughout.
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]}, index=["r1", "r2"])

# ---------------------------------------------------------------------------
# Exercise 1 — Sections 1-2: rename_axis() sets the axis NAME, never touching
# any row/column value. index= and columns= each target their own axis.
def name_the_index():
    # Return df.rename_axis("row_id") -- sets df.index.name, values untouched.
    #   return df.rename_axis("row_id")
    ...


def name_the_columns():
    # Return df.rename_axis(columns="col_id") -- sets df.columns.name only.
    #   return df.rename_axis(columns="col_id")
    ...


ex1_indexed = name_the_index()
ex1_columned = name_the_columns()
try:
    ex1_index_name_set = bool(ex1_indexed.index.name == "row_id")
    ex1_index_values_unchanged = bool(list(ex1_indexed.index) == ["r1", "r2"])
    ex1_columns_name_set = bool(ex1_columned.columns.name == "col_id")
    ex1_columned_index_name_untouched = bool(ex1_columned.index.name is None)
except Exception:
    ex1_index_name_set = False
    ex1_index_values_unchanged = False
    ex1_columns_name_set = False
    ex1_columned_index_name_untouched = False

# ---------------------------------------------------------------------------
# Exercise 2 — Sections 3-4: a function passed to rename_axis() runs on the
# CURRENT axis name (raising TypeError if that name is still None), and a
# named axis flows into reset_index()'s new column name.
df_named = df.rename_axis("row_id")


def upper_an_already_named_axis():
    # Return df_named.rename_axis(index=str.upper) -- df_named already has a
    # real name ("row_id"), so str.upper runs fine on that string.
    #   return df_named.rename_axis(index=str.upper)
    ...


def try_function_on_unnamed_axis():
    # df (not df_named) has never been named -- df.index.name is None.
    # Call df.rename_axis(index=str.upper) inside a try/except and return the
    # exception TYPE NAME as a string (e.g. "TypeError") if it raises, or the
    # string "no error" if it somehow does not.
    #   try:
    #       df.rename_axis(index=str.upper)
    #       return "no error"
    #   except Exception as e:
    #       return type(e).__name__
    ...


def reset_index_uses_the_name():
    # Return df_named.reset_index().columns.tolist() -- the new column should
    # be named "row_id", not the generic fallback "index".
    #   return df_named.reset_index().columns.tolist()
    ...


ex2_uppered = upper_an_already_named_axis()
ex2_error_name = try_function_on_unnamed_axis()
ex2_reset_cols = reset_index_uses_the_name()
try:
    ex2_uppered_name_matches = bool(ex2_uppered.index.name == "ROW_ID")
    ex2_values_still_untouched = bool(list(ex2_uppered.index) == ["r1", "r2"])
    ex2_raised_typeerror = bool(ex2_error_name == "TypeError")
    ex2_reset_used_real_name = bool(ex2_reset_cols == ["row_id", "a", "b"])
except Exception:
    ex2_uppered_name_matches = False
    ex2_values_still_untouched = False
    ex2_raised_typeerror = False
    ex2_reset_used_real_name = False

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
    check("Exercise 1: rename_axis() sets only the targeted axis's name, leaving values untouched",
          lambda: ex1_index_name_set is True and ex1_index_values_unchanged is True
          and ex1_columns_name_set is True and ex1_columned_index_name_untouched is True),
    check("Exercise 2: a function runs on the current NAME (TypeError if None), and reset_index() uses a real name",
          lambda: ex2_uppered_name_matches is True and ex2_values_still_untouched is True
          and ex2_raised_typeerror is True and ex2_reset_used_real_name is True),
]

print("\nAll green — lesson 144 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
