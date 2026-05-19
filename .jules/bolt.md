
## $(date +%Y-%m-%d) - Unnecessary React Re-renders on Interval Timers
**Learning:** React components that use an interval timer to update state (like `glowingIndex`) will trigger a full re-render of all children on every tick unless explicitly memoized. This can cause significant performance overhead in list views.
**Action:** Extract list items into separate components wrapped in `React.memo` and pass only primitive props. Hoist any static animation variants (`itemVariants`) outside the parent component so their references remain stable across re-renders.
