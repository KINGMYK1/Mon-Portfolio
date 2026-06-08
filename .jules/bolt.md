## 2024-06-08 - Interval-Driven Re-renders in Animated Grids
**Learning:** Animated grid components (like Skills.tsx) that use `setInterval` to create a glowing effect across items cause the entire parent component and all child components to re-render on every tick.
**Action:** Extract list items into a separate component wrapped in `React.memo` and pass down only primitive flags (like `isGlowing`). Ensure animation variants (`itemVariants` and `containerVariants`) are hoisted outside the component so they don't break memoization.
