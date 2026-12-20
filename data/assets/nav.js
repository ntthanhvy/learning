// Course navigation. Single source of truth for the lesson & reference lists.
// Include on every page: <script src="../assets/nav.js"></script> (end of body).
// Like the backend course, there is no date-locking: this course is open-ended
// and lessons are generated one at a time — register each new lesson/reference here.
(() => {
  const ROOT = /\/(lessons|reference)\//.test(location.pathname) ? "../" : "";
  // Course icon as the tab favicon (icons are shared, in /assets/icons/).
  document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="${ROOT}../assets/icons/data.svg">`);

  const LESSONS = [
    { n: 1, date: "2026-07-09", title: "Think in tables, not loops",
      file: "lessons/0001-think-in-tables-not-loops.html" },
    { n: 2, date: "2026-07-10", title: "Load & inspect real files",
      file: "lessons/0002-load-and-inspect.html" },
    { n: 3, date: "2026-07-11", title: "Missing data & cleaning",
      file: "lessons/0003-missing-data-and-cleaning.html" },
    { n: 4, date: "2026-07-12", title: "GroupBy: split, apply, combine",
      file: "lessons/0004-groupby-split-apply-combine.html" },
    { n: 5, date: "2026-07-13", title: "Merge & join",
      file: "lessons/0005-merge-and-join.html" },
    { n: 6, date: "2026-07-14", title: "Reshape: pivot & melt",
      file: "lessons/0006-reshape-pivot-and-melt.html" },
    { n: 7, date: "2026-07-15", title: "Rank & cumulative operations",
      file: "lessons/0007-rank-and-cumulative-operations.html" },
    { n: 8, date: "2026-07-16", title: "Method chaining & pipeline shape",
      file: "lessons/0008-method-chaining-pipeline-shape.html" },
    { n: 9, date: "2026-07-17", title: "Timed drills",
      file: "lessons/0009-timed-drills.html" },
    { n: 10, date: "2026-07-18", title: "Timed drills, round 2: value_counts, .str & nlargest",
      file: "lessons/0010-value-counts-str-and-nlargest.html" },
    { n: 11, date: "2026-07-19", title: "Timed drills, round 3: duplicates & pct_change",
      file: "lessons/0011-duplicates-and-pct-change.html" },
    { n: 12, date: "2026-07-20", title: "Timed drills, round 4: apply() & binning with cut()",
      file: "lessons/0012-apply-and-binning.html" },
    { n: 13, date: "2026-07-21", title: "Timed drills, round 5: rolling & expanding windows",
      file: "lessons/0013-rolling-and-expanding-windows.html" },
    { n: 14, date: "2026-07-22", title: "Melt revisited: multiple metrics at once",
      file: "lessons/0014-multi-metric-melt.html" },
    { n: 15, date: "2026-07-23", title: "Unstack: pulling a row-index level back into columns",
      file: "lessons/0015-unstack.html" },
    { n: 16, date: "2026-07-24", title: "Transform: broadcasting a group value back to every row",
      file: "lessons/0016-transform-group-relative-values.html" },
    { n: 17, date: "2026-07-25", title: "crosstab(): frequency tables done right",
      file: "lessons/0017-crosstab.html" },
    { n: 18, date: "2026-07-26", title: "qcut(): binning by rank, not by value",
      file: "lessons/0018-qcut.html" },
    { n: 19, date: "2026-07-27", title: "nunique() and explode(): counting distinct, and un-nesting lists",
      file: "lessons/0019-nunique-and-explode.html" },
    { n: 20, date: "2026-07-28", title: "idxmax() and idxmin(): WHICH row, not just the value",
      file: "lessons/0020-idxmax-and-idxmin.html" },
    { n: 21, date: "2026-07-29", title: "pd.concat(): stacking DataFrames",
      file: "lessons/0021-concat-stacking-dataframes.html" },
    { n: 22, date: "2026-07-30", title: "query(): WHERE, spelled as a string",
      file: "lessons/0022-query-method.html" },
    { n: 23, date: "2026-07-31", title: "shift(): LAG/LEAD, spelled in pandas",
      file: "lessons/0023-shift-lag-lead.html" },
    { n: 24, date: "2026-08-01", title: "np.where() and np.select(): vectorized if/else",
      file: "lessons/0024-np-where-and-np-select.html" },
    { n: 25, date: "2026-08-02", title: "select_dtypes() and the category dtype",
      file: "lessons/0025-select-dtypes-and-category.html" },
    { n: 26, date: "2026-08-03", title: "SettingWithCopy and .copy(): views vs copies",
      file: "lessons/0026-settingwithcopy-and-copy.html" },
    { n: 27, date: "2026-08-04", title: ".map(): recoding a Series value-by-value",
      file: "lessons/0027-map-value-mapping.html" },
    { n: 28, date: "2026-08-05", title: "pd.wide_to_long(): melting several metrics at once",
      file: "lessons/0028-wide-to-long.html" },
    { n: 29, date: "2026-08-06", title: "isin(): filtering against a list of values",
      file: "lessons/0029-isin.html" },
    { n: 30, date: "2026-08-07", title: "Broadcasting: why pandas arithmetic \"just works\"",
      file: "lessons/0030-broadcasting.html" },
    { n: 31, date: "2026-08-08", title: "sort_values() and reset_index() edge cases",
      file: "lessons/0031-sort-values-and-reset-index.html" },
    { n: 32, date: "2026-08-09", title: "The .dt accessor: pulling parts out of a datetime column",
      file: "lessons/0032-dt-accessor-datetime-columns.html" },
    { n: 33, date: "2026-08-10", title: "set_index(): making a real column the row label",
      file: "lessons/0033-set-index.html" },
    { n: 34, date: "2026-08-11", title: "pd.get_dummies(): one-hot encoding a category column",
      file: "lessons/0034-get-dummies-one-hot-encoding.html" },
    { n: 35, date: "2026-08-12", title: "clip(): capping values into a min/max range",
      file: "lessons/0035-clip-bounding-values.html" },
    { n: 36, date: "2026-08-13", title: "between(): a readable range filter",
      file: "lessons/0036-between-range-filtering.html" },
    { n: 37, date: "2026-08-14", title: "combine_first(): filling gaps in one Series from another",
      file: "lessons/0037-combine-first.html" },
    { n: 38, date: "2026-08-15", title: "resample(): bucketing a datetime index into fixed periods",
      file: "lessons/0038-resample.html" },
    { n: 39, date: "2026-08-16", title: "stack(): pulling columns down into the row index",
      file: "lessons/0039-stack.html" },
    { n: 40, date: "2026-08-17", title: "groupby().filter(): keeping whole groups, not rows",
      file: "lessons/0040-groupby-filter.html" },
    { n: 41, date: "2026-08-18", title: "astype(): converting a column's dtype on purpose",
      file: "lessons/0041-astype.html" },
    { n: 42, date: "2026-08-19", title: "str.extract(): pulling structured pieces out of text",
      file: "lessons/0042-str-extract.html" },
    { n: 43, date: "2026-08-20", title: "str.extractall(): every match, not just the first",
      file: "lessons/0043-str-extractall.html" },
    { n: 44, date: "2026-08-21", title: "pivot_table() vs .pivot(), and margins=True",
      file: "lessons/0044-pivot-table-and-margins.html" },
    { n: 45, date: "2026-08-22", title: "ffill() and bfill(): carrying a value across a gap",
      file: "lessons/0045-ffill-and-bfill.html" },
    { n: 46, date: "2026-08-23", title: ".at[] and .iat[]: fast single-scalar access",
      file: "lessons/0046-at-and-iat.html" },
    { n: 47, date: "2026-08-24", title: "reindex(): forcing a chosen label set",
      file: "lessons/0047-reindex.html" },
    { n: 48, date: "2026-08-25", title: "cumcount(): a running position within each group",
      file: "lessons/0048-cumcount.html" },
    { n: 49, date: "2026-08-26", title: "describe(): the fast summary-stats sanity check",
      file: "lessons/0049-describe.html" },
    { n: 50, date: "2026-08-27", title: "corr(): does this actually move with that?",
      file: "lessons/0050-corr.html" },
    { n: 51, date: "2026-08-28", title: "convert_dtypes(): the best-guess dtype pass",
      file: "lessons/0051-convert-dtypes.html" },
    { n: 52, date: "2026-08-29", title: ".xs() and droplevel(): slicing and simplifying a MultiIndex",
      file: "lessons/0052-xs-and-droplevel.html" },
    { n: 53, date: "2026-08-30", title: "to_dict() and to_records(): handing a table back to plain Python",
      file: "lessons/0053-to-dict-and-to-records.html" },
    { n: 54, date: "2026-08-31", title: ".equals() and .compare(): checking whether two DataFrames match",
      file: "lessons/0054-equals-and-compare.html" },
    { n: 55, date: "2026-09-01", title: "add_prefix() and add_suffix(): renaming a whole axis at once",
      file: "lessons/0055-add-prefix-and-add-suffix.html" },
    { n: 56, date: "2026-09-02", title: "json_normalize(): flattening nested JSON into a table",
      file: "lessons/0056-json-normalize.html" },
    { n: 57, date: "2026-09-03", title: "merge(validate=): catching row-multiplication before it ships",
      file: "lessons/0057-merge-validate.html" },
    { n: 58, date: "2026-09-04", title: "pd.merge_asof(): joining on \"nearest date,\" not an exact key",
      file: "lessons/0058-merge-asof.html" },
    { n: 59, date: "2026-09-05", title: ".dt.to_period() and timezones: calendar buckets, not fixed grids",
      file: "lessons/0059-to-period-and-timezones.html" },
    { n: 60, date: "2026-09-06", title: "str.contains(): substring filtering, and the NaN trap",
      file: "lessons/0060-str-contains.html" },
    { n: 61, date: "2026-09-07", title: "groupby().apply() and multi-function .agg()",
      file: "lessons/0061-groupby-apply-and-multi-agg.html" },
    { n: 62, date: "2026-09-08", title: "Memory/dtype optimization: memory_usage(deep=True) and downcasting",
      file: "lessons/0062-memory-and-dtype-optimization.html" },
    { n: 63, date: "2026-09-09", title: "interpolate(): filling a gap by estimating between real neighbors",
      file: "lessons/0063-interpolate.html" },
    { n: 64, date: "2026-09-10", title: "to_csv() and to_parquet(): the ETL Load step, and its silent traps",
      file: "lessons/0064-to-csv-and-to-parquet.html" },
    { n: 65, date: "2026-09-11", title: "Series.where() and .mask(): conditional replace that keeps the shape",
      file: "lessons/0065-where-and-mask.html" },
    { n: 66, date: "2026-09-12", title: "pd.NamedAgg: naming multi-column aggregations without the MultiIndex dance",
      file: "lessons/0066-namedagg.html" },
    { n: 67, date: "2026-09-13", title: "df.eval() and pd.eval(): SELECT expressions, spelled as a string",
      file: "lessons/0067-eval-and-pd-eval.html" },
    { n: 68, date: "2026-09-14", title: "factorize(): the integer codes hiding under category dtype",
      file: "lessons/0068-factorize.html" },
    { n: 69, date: "2026-09-15", title: "sample(): random rows, reproducibly",
      file: "lessons/0069-sample.html" },
    { n: 70, date: "2026-09-16", title: "align(): making two mismatched frames line up on purpose",
      file: "lessons/0070-align.html" },
    { n: 71, date: "2026-09-17", title: "pd.Grouper(): grouping by a date frequency, not just a column's values",
      file: "lessons/0071-pd-grouper.html" },
    { n: 72, date: "2026-09-18", title: ".ewm(): the moving average that never forgets, just discounts",
      file: "lessons/0072-ewm.html" },
    { n: 73, date: "2026-09-19", title: "argsort(): positions, not values — and a stale docstring to catch",
      file: "lessons/0073-argsort.html" },
    { n: 74, date: "2026-09-20", title: "np.unique(): sorted, richer, and a stricter cousin of Series.unique()",
      file: "lessons/0074-np-unique.html" },
    { n: 75, date: "2026-09-21", title: "searchsorted(): binary search on data you already sorted",
      file: "lessons/0075-searchsorted.html" },
    { n: 76, date: "2026-09-22", title: "str.split(): breaking one text column into several",
      file: "lessons/0076-str-split.html" },
    { n: 77, date: "2026-09-23", title: "str.replace(): rewriting text in place, and its flipped regex= default",
      file: "lessons/0077-str-replace.html" },
    { n: 78, date: "2026-09-24", title: ".assign(): adding columns without ever risking SettingWithCopy",
      file: "lessons/0078-assign.html" },
    { n: 79, date: "2026-09-25", title: "pandas 3.0's default str dtype, and the select_dtypes gotcha it causes",
      file: "lessons/0079-default-str-dtype.html" },
    { n: 80, date: "2026-09-26", title: "Ordered categoricals: making \"small < medium < large\" sort correctly",
      file: "lessons/0080-ordered-categorical.html" },
    { n: 81, date: "2026-09-27", title: "pd.to_datetime(format=): stop guessing, start declaring",
      file: "lessons/0081-to-datetime-format.html" },
    { n: 82, date: "2026-09-28", title: "groupby(as_index=False) and .get_group(): two groupby leftovers, finally closed",
      file: "lessons/0082-as-index-and-get-group.html" },
    { n: 83, date: "2026-09-29", title: "read_csv(dtype=) and infer_objects(): declaring vs. best-guessing a column's real type",
      file: "lessons/0083-read-csv-dtype-and-infer-objects.html" },
    { n: 84, date: "2026-09-30", title: "Nullable boolean (BooleanDtype) and pd.NA: a third truth value",
      file: "lessons/0084-nullable-boolean-and-pd-na.html" },
    { n: 85, date: "2026-10-02", title: "Sparse dtype: compressing a column that's mostly one repeated value",
      file: "lessons/0085-sparse-dtype.html" },
    { n: 86, date: "2026-10-03", title: "pd.read_sql(): the ETL Extract step via SQL, and its dtype traps",
      file: "lessons/0086-read-sql.html" },
    { n: 87, date: "2026-10-04", title: "df.to_sql(): the ETL Load step's SQL half, and its silent traps",
      file: "lessons/0087-to-sql.html" },
    { n: 88, date: "2026-10-05", title: "value_counts(normalize=True): percentages, and a silent denominator trap",
      file: "lessons/0088-value-counts-normalize.html" },
    { n: 89, date: "2026-10-06", title: "pd.testing.assert_frame_equal(): comparing tables for a real test",
      file: "lessons/0089-assert-frame-equal.html" },
    { n: 90, date: "2026-10-07", title: ".T / transpose(): flipping rows and columns, and the dtype trap",
      file: "lessons/0090-transpose.html" },
    { n: 91, date: "2026-10-08", title: "idxmax(axis=1) / idxmin(axis=1): which COLUMN, not which row",
      file: "lessons/0091-idxmax-axis1.html" },
    { n: 92, date: "2026-10-09", title: "pd.merge(how=\"cross\"): every row paired with every row",
      file: "lessons/0092-merge-how-cross.html" },
    { n: 93, date: "2026-10-10", title: "np.argmax() / np.argmin(): positions, flattening, and a NaN trap idxmax() doesn't have",
      file: "lessons/0093-np-argmax-argmin.html" },
    { n: 94, date: "2026-10-11", title: "first_valid_index() / last_valid_index(): trimming the NaN padding off a time series",
      file: "lessons/0094-first-valid-index-and-last-valid-index.html" },
    { n: 95, date: "2026-10-12", title: "np.repeat() and np.tile(): two different ways to multiply an array, and why broadcasting usually beats both",
      file: "lessons/0095-np-repeat-and-np-tile.html" },
    { n: 96, date: "2026-10-13", title: "DataFrame.insert() and .pop(): the two column-management methods that mutate in place",
      file: "lessons/0096-insert-and-pop.html" },
    { n: 97, date: "2026-10-14", title: "np.broadcast_to(): making the implicit \"stretch\" an explicit, inspectable array",
      file: "lessons/0097-np-broadcast-to.html" },
    { n: 98, date: "2026-10-15", title: "pd.date_range(): building the calendar grid, instead of trusting the one you were sent",
      file: "lessons/0098-date-range.html" },
    { n: 99, date: "2026-10-16", title: "np.intersect1d() / np.union1d() / np.setdiff1d(): SQL's INTERSECT/UNION/EXCEPT, as arrays",
      file: "lessons/0099-np-setdiff1d-intersect1d-union1d.html" },
    { n: 100, date: "2026-10-17", title: "np.vstack() / np.hstack() / np.column_stack(): the array layer under pd.concat()",
      file: "lessons/0100-np-vstack-hstack-column-stack.html" },
    { n: 101, date: "2026-10-18", title: "itertuples(): the better row-loop, for the rare case a loop is unavoidable",
      file: "lessons/0101-itertuples.html" },
    { n: 102, date: "2026-10-19", title: "np.clip(): the array-level clamp underneath Series.clip()",
      file: "lessons/0102-np-clip.html" },
    { n: 103, date: "2026-10-20", title: "pd.to_timedelta(): parsing durations, the datetime sibling",
      file: "lessons/0103-to-timedelta.html" },
    { n: 104, date: "2026-10-21", title: "Series.str.strip(): the whitespace bug hiding in every merge key",
      file: "lessons/0104-str-strip.html" },
    { n: 105, date: "2026-10-22", title: "Series.str.pad(): fixed-width alignment, and the sign trap zfill() doesn't have",
      file: "lessons/0105-str-pad.html" },
    { n: 106, date: "2026-10-23", title: "Series.str.title(): title-casing a column, and the apostrophe trap it shares with plain Python",
      file: "lessons/0106-str-title.html" },
    { n: 107, date: "2026-10-24", title: "Series.str.join(): collapsing a list column back to text, and the silent NaN it leaves behind",
      file: "lessons/0107-str-join.html" },
    { n: 108, date: "2026-10-25", title: "Series.mode(): the most-frequent value, and why it can hand back more than one",
      file: "lessons/0108-mode.html" },
    { n: 109, date: "2026-10-26", title: "np.cumsum(), np.cumprod(), np.diff(): running totals, products, and differences, one array layer down",
      file: "lessons/0109-np-cumsum-cumprod-diff.html" },
    { n: 110, date: "2026-10-27", title: "Series.cummax() / Series.cummin(): the running best-so-far, and the NumPy function that doesn't exist",
      file: "lessons/0110-cummax-cummin.html" },
    { n: 111, date: "2026-10-28", title: "np.percentile() and np.quantile(): same math, two scales, and a NaN trap pandas doesn't have",
      file: "lessons/0111-np-percentile-and-quantile.html" },
    { n: 112, date: "2026-10-29", title: "np.ravel() vs .flatten(): the view-or-copy trap hiding behind two functions that look interchangeable",
      file: "lessons/0112-np-ravel-flatten-reshape.html" },
    { n: 113, date: "2026-10-30", title: "Series.to_frame() and DataFrame.squeeze(): crossing back and forth over the Series/DataFrame line",
      file: "lessons/0113-to-frame-and-squeeze.html" },
    { n: 114, date: "2026-10-31", title: "np.average(): the weighted mean pandas' own .mean() can't compute",
      file: "lessons/0114-np-average.html" },
    { n: 115, date: "2026-11-01", title: "apply(result_type=\"expand\"): turning one row-function's tuple into real columns",
      file: "lessons/0115-apply-result-type-expand.html" },
    { n: 116, date: "2026-11-02", title: "np.piecewise(): the conditional-branching sibling of np.select() — and the Series footgun hiding inside it",
      file: "lessons/0116-np-piecewise.html" },
    { n: 117, date: "2026-11-03", title: "np.isclose() and np.allclose(): comparing floats without ever using ==",
      file: "lessons/0117-np-isclose-allclose.html" },
    { n: 118, date: "2026-11-04", title: "np.digitize(): the raw-array layer under cut() and qcut()",
      file: "lessons/0118-np-digitize.html" },
    { n: 119, date: "2026-11-05", title: "np.bincount() / np.histogram(): the counting siblings of digitize()",
      file: "lessons/0119-np-bincount-histogram.html" },
    { n: 120, date: "2026-11-06", title: "np.lexsort(): multi-key sort positions, keys passed in a backwards-looking order",
      file: "lessons/0120-np-lexsort.html" },
    { n: 121, date: "2026-11-07", title: "np.partition() / np.argpartition(): the fast \"top N\" primitive under nlargest()",
      file: "lessons/0121-np-partition-argpartition.html" },
    { n: 122, date: "2026-11-08", title: "np.isin(): the array primitive under Series.isin(), and two traps it doesn't share",
      file: "lessons/0122-np-isin.html" },
    { n: 123, date: "2026-11-09", title: "np.nan_to_num(): replacing NaN AND infinity in one call, with a default that fillna() doesn't share",
      file: "lessons/0123-np-nan-to-num.html" },
    { n: 124, date: "2026-11-10", title: "np.nonzero() and np.flatnonzero(): finding WHERE, and a tuple that is always truthy",
      file: "lessons/0124-np-nonzero-flatnonzero.html" },
    { n: 125, date: "2026-11-11", title: "np.take(): fancy indexing that also works on plain lists, with a mode= safety valve",
      file: "lessons/0125-np-take.html" },
    { n: 126, date: "2026-11-12", title: "np.roll(): shift-with-wraparound, the sibling Series.shift() doesn't have",
      file: "lessons/0126-np-roll.html" },
    { n: 127, date: "2026-11-13", title: "np.sign(): the three-way bucket code underneath a positive/negative/zero flag column",
      file: "lessons/0127-np-sign.html" },
    { n: 128, date: "2026-11-14", title: "np.vectorize(): a name that promises vectorization and does not deliver it",
      file: "lessons/0128-np-vectorize.html" },
    { n: 129, date: "2026-11-15", title: "np.abs() and np.sqrt(): the two building blocks under every error-metric column",
      file: "lessons/0129-np-abs-and-sqrt.html" },
    { n: 130, date: "2026-11-16", title: "np.floor() and np.ceil(): rounding toward infinity, not toward zero",
      file: "lessons/0130-np-floor-and-ceil.html" },
    { n: 131, date: "2026-11-17", title: "np.log() and np.exp(): the skew-fix transform, and its undo button",
      file: "lessons/0131-np-log-and-exp.html" },
    { n: 132, date: "2026-11-18", title: "np.minimum() and np.maximum(): elementwise pairwise comparison, and clip()'s hidden engine",
      file: "lessons/0132-np-minimum-and-maximum.html" },
    { n: 133, date: "2026-11-19", title: "np.round(): rounding to the nearest even digit, not the nearest half",
      file: "lessons/0133-np-round.html" },
    { n: 134, date: "2026-11-20", title: "np.trunc(): the fourth rounding direction, and np.fix()'s retirement",
      file: "lessons/0134-np-trunc-and-fix.html" },
    { n: 135, date: "2026-11-21", title: "np.mod()/np.remainder() vs np.fmod(): the sign trap, plus np.power()",
      file: "lessons/0135-np-mod-and-power.html" },
    { n: 136, date: "2026-11-22", title: "np.arange() vs np.linspace(): the float-step trap, plus np.zeros()/np.ones()/np.full()",
      file: "lessons/0136-np-arange-and-linspace.html" },
    { n: 137, date: "2026-11-23", title: "Series.std()/.var() vs np.std()/np.var(): the ddof=1 vs ddof=0 trap",
      file: "lessons/0137-std-var-and-ddof.html" },
    { n: 138, date: "2026-11-24", title: "Series.skew() and .kurt(): shape statistics, and the min-count NaN trap",
      file: "lessons/0138-skew-and-kurt.html" },
    { n: 139, date: "2026-11-25", title: "Series.sem(): the std()-derived ratio, and the constant-column contrast with skew()/kurt()",
      file: "lessons/0139-sem.html" },
    { n: 140, date: "2026-11-26", title: "Series.median() and np.median(): the sorted-middle value, and the NaN-propagation trap std() doesn't have",
      file: "lessons/0140-median-and-np-median.html" },
    { n: 141, date: "2026-11-27", title: "Series.cov() and np.cov(): the unscaled number behind corr(), and the matrix-shape trap",
      file: "lessons/0141-cov.html" },
    { n: 142, date: "2026-11-28", title: "np.ptp(): max minus min in one call, and the narrow-dtype overflow trap",
      file: "lessons/0142-np-ptp.html" },
    { n: 143, date: "2026-11-29", title: "Series.str.cat(): string concatenation, and the NaN-skip vs NaN-propagate trap",
      file: "lessons/0143-str-cat.html" },
    { n: 144, date: "2026-11-30", title: ".rename_axis(): naming the axis itself, and the None-name function trap",
      file: "lessons/0144-rename-axis.html" },
    { n: 145, date: "2026-12-01", title: "Series.replace() / DataFrame.replace(): value swap, not NaN-on-miss like .map()",
      file: "lessons/0145-replace.html" },
    { n: 146, date: "2026-12-03", title: "Series.str.findall(): every match as a Python list, and the NaN-input vs zero-match trap",
      file: "lessons/0146-str-findall.html" },
    { n: 147, date: "2026-12-04", title: "Series.truncate() / DataFrame.truncate(): label-range slicing that refuses an unsorted index, where .loc[] silently doesn't",
      file: "lessons/0147-truncate.html" },
    { n: 148, date: "2026-12-05", title: "Series.str.isdigit() / isnumeric() / isdecimal(): three different \"is this a number?\" checks, and the NaN-vs-False dtype trap",
      file: "lessons/0148-str-isdigit-isnumeric-isdecimal.html" },
    { n: 149, date: "2026-12-06", title: "Series.str.partition() / rpartition(): split on ONE occurrence only, always 3 columns, never NaN-padded",
      file: "lessons/0149-str-partition-rpartition.html" },
    { n: 150, date: "2026-12-20", title: "Series.str.translate() and swapcase(): character-level remapping in one pass, and the silent string-key trap",
      file: "lessons/0150-str-translate-swapcase.html" },
  ];

  const REFS = [
    { short: "Glossary", title: "Glossary — terms in software context (EN ↔ VN)",
      file: "reference/glossary.html" },
  ];

  const fmt = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const here = (file) => location.pathname.endsWith("/" + file.split("/").pop());

  // ---- top bar, injected on every page ----
  // Only the course name, a lessons toggle and the reference links. The full
  // lesson list lives in a slide-out drawer so it never crowds the content.
  const nav = document.createElement("nav");
  nav.className = "course-nav";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "nav-toggle";
  toggle.setAttribute("aria-controls", "lesson-drawer");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = '<span aria-hidden="true">☰</span> Lessons';
  nav.appendChild(toggle);

  const home = document.createElement("a");
  home.className = "nav-home";
  home.href = ROOT + "index.html";
  home.textContent = "Data Wrangling";
  nav.appendChild(home);

  const right = document.createElement("span");
  right.className = "nav-right";
  REFS.forEach((r) => {
    const a = document.createElement("a");
    a.href = ROOT + r.file;
    a.textContent = r.short;
    a.title = r.title;
    if (here(r.file)) a.classList.add("current-ref");
    right.appendChild(a);
  });
  nav.appendChild(right);
  document.body.prepend(nav);

  // ---- lesson drawer (toggled from the top bar; Esc or backdrop closes) ----
  const drawer = document.createElement("aside");
  drawer.id = "lesson-drawer";
  drawer.className = "lesson-drawer";
  drawer.setAttribute("aria-label", "Lessons");
  drawer.innerHTML =
    `<div class="drawer-head"><a class="drawer-title" href="${ROOT}index.html">Data Wrangling</a>` +
    `<button type="button" class="drawer-close" aria-label="Close lesson list">×</button></div>` +
    `<input class="drawer-filter" type="search" placeholder="Filter by number or title…" aria-label="Filter lessons">`;
  const list = document.createElement("ol");
  list.className = "drawer-list";
  LESSONS.forEach((l) => {
    const item = document.createElement("a");
    item.href = ROOT + l.file;
    if (here(l.file)) { item.classList.add("current"); item.setAttribute("aria-current", "page"); }
    const num = document.createElement("span");
    num.className = "dl-num";
    num.textContent = l.n;
    const title = document.createElement("span");
    title.className = "dl-title";
    title.textContent = l.title;
    item.append(num, title);
    const li = document.createElement("li");
    li.dataset.search = (l.n + " " + l.title).toLowerCase();
    li.appendChild(item);
    list.appendChild(li);
  });
  drawer.appendChild(list);
  const scrim = document.createElement("div");
  scrim.className = "drawer-scrim";
  document.body.append(drawer, scrim);

  const filter = drawer.querySelector(".drawer-filter");
  filter.addEventListener("input", () => {
    const q = filter.value.trim().toLowerCase();
    list.querySelectorAll("li").forEach((li) => { li.hidden = !!q && !li.dataset.search.includes(q); });
  });
  const setOpen = (on) => {
    document.documentElement.classList.toggle("drawer-open", on);
    toggle.setAttribute("aria-expanded", String(on));
    if (on) {
      const cur = list.querySelector(".current");
      if (cur) cur.scrollIntoView({ block: "center" });
      // Skip auto-focus on touch screens so the keyboard doesn't pop up.
      if (matchMedia("(hover: hover)").matches) filter.focus({ preventScroll: true });
    } else if (drawer.contains(document.activeElement)) {
      toggle.focus();
    }
  };
  toggle.addEventListener("click", () => setOpen(!document.documentElement.classList.contains("drawer-open")));
  drawer.querySelector(".drawer-close").addEventListener("click", () => setOpen(false));
  scrim.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.documentElement.classList.contains("drawer-open")) setOpen(false);
  });

  // ---- course home: lesson list ----
  const idx = document.getElementById("course-index");
  if (idx) {
    LESSONS.forEach((l) => {
      const row = document.createElement("div");
      row.className = "idx-day unlocked";
      row.innerHTML =
        `<span class="idx-num">Lesson ${l.n}</span>` +
        `<span class="idx-body"><a href="${ROOT + l.file}">${l.title}</a></span>` +
        `<span class="idx-status">${fmt(l.date)}</span>`;
      idx.appendChild(row);
    });
  }

  // ---- course home: references ----
  const refBox = document.getElementById("course-refs");
  if (refBox) {
    REFS.forEach((r) => {
      const row = document.createElement("div");
      row.className = "idx-day unlocked";
      row.innerHTML =
        `<span class="idx-num">Ref</span>` +
        `<span class="idx-body"><a href="${ROOT + r.file}">${r.title}</a></span>` +
        `<span class="idx-status">always open</span>`;
      refBox.appendChild(row);
    });
  }
})();

// ---- copy button on code blocks ----
// Every <pre> gets a "Copy" button (top-right). Wrapping in a div keeps the
// button pinned while the <pre> scrolls horizontally, and keeps the button
// text out of the copied/selected content. Styles live in course.css.
(() => {
  const copyText = (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText)
      return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      ok ? resolve() : reject(new Error("copy failed"));
    });
  };

  document.querySelectorAll("pre").forEach((pre) => {
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy code to clipboard");
    btn.addEventListener("click", () => {
      const code = pre.querySelector("code");
      copyText((code || pre).textContent.replace(/\n$/, "")).then(() => {
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
        }, 1500);
      }).catch(() => { btn.textContent = "Press ⌘C"; });
    });
    wrap.appendChild(btn);
  });
})();
