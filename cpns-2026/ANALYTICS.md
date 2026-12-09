# Career Intelligence (Formasi Explorer 5.2)
- Four analytical views: overview/benchmark, comparison of up to four education keys, compensation distribution, and readiness/competency themes.
- Quotas are summed once per source row/ID; comparisons display pairwise intersection, unique union and repeated count. Different education categories are not additive.
- Concentration: HHI = sum of squared shares (displayed x 10,000); effective number = 1/HHI. Benchmark compares current subset against the entire same active source.
- Compensation: empirical weighted percentiles of announced lower/upper bounds and arithmetic midpoint. Per-row or per-seat weighting. Invalid/missing salary is excluded, coverage is reported. These are not realized wages.
- Readiness: simple, local scenario for age, STR and target income; unknown/conditional fields are not a positive administrative determination. No personal data is stored. No prediction of acceptance or competitor strength.
- Competency themes: opt-in lazy analysis of existing BKN job-description files, using transparent lexical patterns, multiple categories per row, covered denominator and missing-data notice. Not an official mandatory competency list or SKB syllabus. Confirm the original requirements and PDF.
- Existing source separation, education engine, original PDF library and detail requirements are retained.
- Tests: node cpns-2026/tests/analytics.cjs; Chromium via tests/analytics-browser.cjs (Playwright and axe-core).
