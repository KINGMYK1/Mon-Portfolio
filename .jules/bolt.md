## 2024-05-14 - Optimize Array Operations
**Learning:** Found a common anti-pattern in the codebase where array operations are chained together, such as `Object.entries(learningDatabase.questions).filter().map()`. This causes redundant iterations over the array elements and creates unnecessary intermediate array allocations, reducing both memory efficiency and processing performance.
**Action:** Replaced chained `.filter().map()` calls with single-pass `.reduce()` logic to process items and aggregate results efficiently in one sweep.
