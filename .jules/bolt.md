## 2024-06-05 - Optimize animated list re-renders

**Learning:** In animated lists (like the skills grid), using an interval to update a `glowingIndex` state variable inside the parent component forces a full re-render of every item in the list on every tick, even if their props haven't changed. Furthermore, declaring complex object structures like `itemVariants` inside the render function means they get re-created every time, breaking referential equality and nullifying any memoization attempts.

**Action:** Hoist constant object structures (like `containerVariants` and `itemVariants`) outside of the component body to maintain stable references. Then, extract the individual list items into a separate component wrapped in `React.memo()`. This ensures that only the specific items whose `isGlowing` prop changes will re-render during the interval tick.
