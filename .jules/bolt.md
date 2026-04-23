## 2024-06-03 - [Optimize Array Operations]
**Learning:** Found several places using chained array operations like `.filter().map()` and `.filter().forEach()`. This creates intermediate arrays and involves multiple passes over the dataset, leading to unnecessary memory allocation and redundant iterations.
**Action:** Replaced chained array operations with a single `.reduce()` pass. For future array manipulation, prioritize single-pass traversal for optimal performance and minimal memory footprint, especially on loops that run frequently on the client.
