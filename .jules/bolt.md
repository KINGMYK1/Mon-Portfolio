## 2026-04-24 - [Optimize Chained Array Operations]
**Learning:** Found an anti-pattern in the codebase where array operations are chained (e.g., `.filter().map()` or `.filter().forEach()`), which requires multiple passes over the same array and degrades performance. This codebase uses it to build HTML elements dynamically or shape arrays before processing.
**Action:** Always combine chained operations into single-pass operations using `.reduce()` to improve iteration efficiency and reduce redundant loops.
