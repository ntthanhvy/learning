# Practice 148 — Series.str.isdigit() / isnumeric() / isdecimal(): three
# different "is this a number?" checks, and the NaN-vs-False dtype trap
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/148_str_isdigit_isnumeric_isdecimal.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import numpy as np
import pandas as pd

# Same Unicode "number-like" characters this lesson used in Section 2.
# "½" = vulgar fraction one half, "⅕" = vulgar fraction one fifth,
# "²" = superscript two, "123" = plain ASCII digits.
unicode_s = pd.Series(["½", "⅕", "²", "123"])

# ---------------------------------------------------------------------------
# Exercise 1 — Section 2: the three-way strictness split.
# isnumeric() accepts all four entries; isdigit() accepts only the
# superscript and the plain digits; isdecimal() accepts only the plain
# digits.
def isnumeric_mask():
    # Return unicode_s.str.isnumeric()
    #   return unicode_s.str.isnumeric()
    ...


def isdigit_mask():
    # Return unicode_s.str.isdigit()
    #   return unicode_s.str.isdigit()
    ...


def isdecimal_mask():
    # Return unicode_s.str.isdecimal()
    #   return unicode_s.str.isdecimal()
    ...


ex1_numeric = isnumeric_mask()
ex1_digit = isdigit_mask()
ex1_decimal = isdecimal_mask()
try:
    # isnumeric(): True for every entry, including both fractions.
    ex1_numeric_all_true = bool(list(ex1_numeric) == [True, True, True, True])
    # isdigit(): False for both fractions, True for the superscript and "123".
    ex1_digit_matches = bool(list(ex1_digit) == [False, False, True, True])
    # isdecimal(): False for both fractions AND the superscript -- only
    # plain ASCII digits pass.
    ex1_decimal_matches = bool(list(ex1_decimal) == [False, False, False, True])
except Exception:
    ex1_numeric_all_true = False
    ex1_digit_matches = False
    ex1_decimal_matches = False

# ---------------------------------------------------------------------------
# Exercise 2 — Section 3: the dtype-dependent missing-value trap. The
# identical missing value becomes plain False on object dtype, but pd.NA
# on pandas' own nullable "string" dtype.
s_obj = pd.Series(["123", None, "abc"])
s_nullable = pd.Series(["123", None, "abc"], dtype="string")


def isdigit_on_object():
    # Return s_obj.str.isdigit() -- confirmed: a genuine bool dtype, the
    # missing value resolves to plain False (no NaN slot exists in bool).
    #   return s_obj.str.isdigit()
    ...


def isdigit_on_nullable_string():
    # Return s_nullable.str.isdigit() -- confirmed: pandas nullable
    # "boolean" dtype, the missing value propagates as pd.NA instead.
    #   return s_nullable.str.isdigit()
    ...


ex2_obj_result = isdigit_on_object()
ex2_nullable_result = isdigit_on_nullable_string()
try:
    ex2_obj_dtype_is_bool = bool(str(ex2_obj_result.dtype) == "bool")
    # The missing row (index 1) must be plain False, not NaN, on object dtype.
    ex2_obj_missing_is_false = bool(ex2_obj_result.iloc[1] is False or ex2_obj_result.iloc[1] == False)
    ex2_nullable_dtype_is_boolean = bool(str(ex2_nullable_result.dtype) == "boolean")
    # The missing row (index 1) must be pd.NA, not False, on nullable string dtype.
    ex2_nullable_missing_is_na = bool(pd.isna(ex2_nullable_result.iloc[1]))
except Exception:
    ex2_obj_dtype_is_bool = False
    ex2_obj_missing_is_false = False
    ex2_nullable_dtype_is_boolean = False
    ex2_nullable_missing_is_na = False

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
    check("Exercise 1: isnumeric() accepts both fractions, isdigit() accepts only the superscript, isdecimal() accepts only plain digits",
          lambda: ex1_numeric_all_true is True and ex1_digit_matches is True
          and ex1_decimal_matches is True),
    check("Exercise 2: missing value is plain False on object dtype (bool), but pd.NA on nullable string dtype (boolean)",
          lambda: ex2_obj_dtype_is_bool is True and ex2_obj_missing_is_false is True
          and ex2_nullable_dtype_is_boolean is True and ex2_nullable_missing_is_na is True),
]

print("\nAll green — lesson 148 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
