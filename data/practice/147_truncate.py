# Practice 147 — Series.truncate() / DataFrame.truncate(): label-range
# slicing that refuses an unsorted index, where .loc[] silently doesn't
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/147_truncate.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import numpy as np
import pandas as pd

# Same sorted integer-index Series this lesson used in Section 1.
s = pd.Series(range(5), index=[10, 20, 30, 40, 50])

# ---------------------------------------------------------------------------
# Exercise 1 — Section 1: truncate() slices by label range, BOTH ends
# inclusive -- confirm the boundary label itself is kept, not excluded.
def truncate_range():
    # Return s.truncate(before=20, after=40) -- confirmed labels 20/30/40
    # all survive, the inclusive-both-ends rule (not Python's exclusive stop).
    #   return s.truncate(before=20, after=40)
    ...


ex1_result = truncate_range()
try:
    ex1_labels_match = bool(list(ex1_result.index) == [20, 30, 40])
    ex1_values_match = bool(list(ex1_result.values) == [1, 2, 3])
    # The after= boundary (40) itself must be INCLUDED, not dropped.
    ex1_after_boundary_included = bool(40 in ex1_result.index)
except Exception:
    ex1_labels_match = False
    ex1_values_match = False
    ex1_after_boundary_included = False

# ---------------------------------------------------------------------------
# Exercise 2 — Section 2: the headline trap. Same unsorted date-label Series
# used throughout the lesson. .loc[] on it silently returns an empty result
# with no error; truncate() on the identical data raises ValueError instead.
log = pd.Series(
    [100, 200, 300, 400, 150],
    index=["2024-01-03", "2024-01-01", "2024-01-04", "2024-01-05", "2024-01-02"],
)


def loc_slice_on_unsorted():
    # Return log.loc["2024-01-02":"2024-01-04"] -- confirmed this returns an
    # EMPTY Series on this unsorted index, no error raised at all.
    #   return log.loc["2024-01-02":"2024-01-04"]
    ...


def truncate_raises_on_unsorted():
    # Call log.truncate(before="2024-01-02", after="2024-01-04") inside a
    # try/except ValueError, and return True if ValueError was raised,
    # False otherwise. truncate() must NOT silently succeed here.
    #   try:
    #       log.truncate(before="2024-01-02", after="2024-01-04")
    #       return False
    #   except ValueError:
    #       return True
    ...


ex2_loc_result = loc_slice_on_unsorted()
ex2_truncate_raised = truncate_raises_on_unsorted()
try:
    ex2_loc_is_empty = bool(len(ex2_loc_result) == 0)
    ex2_truncate_raised_valueerror = bool(ex2_truncate_raised is True)
    # Confirm sort_index() first fixes truncate() -- the correct 3 rows return.
    ex2_sorted_truncate_works = bool(
        list(log.sort_index().truncate(before="2024-01-02", after="2024-01-04").values)
        == [150, 100, 300]
    )
except Exception:
    ex2_loc_is_empty = False
    ex2_truncate_raised_valueerror = False
    ex2_sorted_truncate_works = False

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
    check("Exercise 1: truncate() keeps both before=/after= boundary labels (inclusive range)",
          lambda: ex1_labels_match is True and ex1_values_match is True
          and ex1_after_boundary_included is True),
    check("Exercise 2: .loc[] on unsorted index silently returns empty; truncate() raises ValueError instead; sort_index() fixes truncate()",
          lambda: ex2_loc_is_empty is True and ex2_truncate_raised_valueerror is True
          and ex2_sorted_truncate_works is True),
]

print("\nAll green — lesson 147 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
