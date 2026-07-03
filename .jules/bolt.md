## 2024-05-24 - Prevent unnecessary re-renders in Skills grid
**Learning:** Interval-driven animations (like the glowing effect in the Skills component) that rely on `useState` inside the parent component trigger a full re-render of all child elements (the entire skills grid) on every tick.
**Action:** Extract list items into separate components wrapped in `React.memo` (passing only primitive props like `isGlowing` and static tech data). Hoist static configuration objects like Framer Motion variants outside the parent component to maintain stable references and avoid negating memoization.
