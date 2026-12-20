# Practice 150 — Series.str.translate() and swapcase()
# Run:  cd ~/learning/data && uv run --with pandas python3 practice/150_str_translate_swapcase.py
# Replace each `...` and re-run until every check prints ✓. No `for` loops allowed.
import pandas as pd

phones = pd.Series(["(555) 123-4567", "555.987.6543", None])
words = pd.Series(["Hello-World", "a.b.c", None])


# Exercise 1 — strip "(", ")", "-", ".", and " " with ONE translate call.
def digits_only():
    #   table = str.maketrans({"(": None, ")": None, "-": None, ".": None, " ": None})
    #   return phones.str.translate(table)
    ...


# Exercise 2 — a dict keyed by plain strings silently does nothing; use maketrans.
# Map "-" to " " in `words`.
def dash_to_space():
    #   return words.str.translate(str.maketrans({"-": " "}))
    ...


# Exercise 3 — flip the case of every letter in `words`.
def swapped():
    #   return words.str.swapcase()
    ...


ex1 = digits_only()
ex2 = dash_to_space()
ex3 = swapped()


def check(name, cond):
    try:
        ok = bool(cond())
    except Exception:
        ok = False
    print(("✓" if ok else "✗"), name)
    return ok


results = [
    check("Exercise 1: one translate call leaves digits only, NaN preserved",
          lambda: ex1.iloc[:2].tolist() == ["5551234567", "5559876543"] and pd.isna(ex1.iloc[2])),
    check("Exercise 2: dash becomes a space via maketrans",
          lambda: ex2.iloc[0] == "Hello World" and ex2.iloc[1] == "a.b.c"),
    check("Exercise 3: swapcase flips each letter's case",
          lambda: ex3.iloc[0] == "hELLO-wORLD"),
]

print("\nAll green — lesson 150 done. 🎉" if all(results)
      else "\nSome ✗ left — fix and re-run. Stuck? Ask your teacher (tiếng Việt OK).")
