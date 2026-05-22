## 2024-05-22 - Optimizing animated lists with React.memo
**Learning:** Interval-driven animations that update local state in a parent component (like the "glowing" effect in the Skills list) cause the entire list and all its children to re-render on every tick.
**Action:** Extract the list items into separate components wrapped in `React.memo`, passing only primitive flag props (like `isGlowing`) and ensuring any complex props (like animation variants or tech objects) have stable references by hoisting them outside the component or using `useMemo`.
