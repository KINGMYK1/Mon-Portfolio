## 2024-06-04 - Prevent interval-driven full re-renders in Skills list
**Learning:** Interval-driven animations (like glowing effects every X seconds) cause full parent component re-renders, impacting all children in a list. In a React/Framer Motion setup, this is a significant bottleneck.
**Action:** Hoist static animation variants outside components and extract list items into `React.memo` components, passing only primitive flags (like `isGlowing`) as props.
