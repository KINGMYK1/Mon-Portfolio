## 2025-05-28 - Optimizing React Re-renders in Animated Grids
**Learning:** In React applications using Framer Motion and `setInterval` for continuous animations (like a rotating glow effect), passing down dynamically generated variants or updating state in the parent causes the entire grid to re-render.
**Action:** Extract list items into separate components wrapped in `React.memo`, pass primitive flags (like `isGlowing`) as props, and hoist static animation variants outside the component. This prevents interval-driven full re-renders and reduces it to only the affected items.
