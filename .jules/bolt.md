## 2024-04-28 - [Array iteration optimization]
**Learning:** Found scattered instances of inefficient chained array iterations (.filter().map() and .filter().forEach()) which scan arrays multiple times.
**Action:** When working on generic list processings, immediately consider a single pass iteration such as .reduce() or a simple loop for complex iterations to avoid O(2N) complexity.
