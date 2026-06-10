## 2026-06-10 - Optimizing Interval-Driven Renders
**Learning:** In animated lists with an interval updating a single active index (e.g., a glowing effect), keeping the entire list rendering logic inside the main component causes a full re-render of all items on every tick.
**Action:** Extract the individual list item into a separate component wrapped in `React.memo`. Pass only primitive flags (like `isGlowing`) and ensure any complex objects (like animation variants) are hoisted outside the parent component to maintain stable references, preventing O(n) re-renders.
