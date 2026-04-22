## 2024-04-23 - Avoid chained array iterations
**Learning:** Found multiple instances of chained array operations like `.filter().map()`, `.filter().forEach()`, and `.filter().length` in `src/services/geminiService.js` and `src/components/seoHeader/SeoHeader.js`. This causes redundant iterations and unnecessary intermediate array creation.
**Action:** Used single-pass `.reduce()` methods to perform both filtering and mapping/aggregation simultaneously to reduce execution overhead.
