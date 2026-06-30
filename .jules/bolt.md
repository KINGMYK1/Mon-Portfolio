## 2024-07-01 - Prevent Interval-Driven Full List Re-renders

**Learning:** When using `setInterval` to drive animations or visual state changes (like a looping "glow" effect) across a mapped list of elements, updating the parent component's state causes all items in the list to re-render. If these items are complex (like framer-motion elements), this leads to severe performance degradation and unnecessary CPU usage. Furthermore, defining animation variants (like `containerVariants` and `itemVariants`) inside the component body recreates these objects on every render cycle, breaking reference equality.

**Action:**
1. Always hoist static configuration objects (like animation variants) outside the component body.
2. When iterating over a list where individual item states change frequently (e.g., based on an interval timer), extract the list item into its own component.
3. Wrap the extracted item component in `React.memo` and pass only primitive values (like `isGlowing: boolean`) or stable references as props. This ensures that only the items whose props actually change will re-render during each interval tick.