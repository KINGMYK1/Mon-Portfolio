## 2024-06-10 - [Optimization: Prevent Unnecessary List Renders in Framer Motion]
**Learning:** Animated lists using `framer-motion` inside `setInterval` triggers full list re-renders.
**Action:** Always wrap individual list items in `React.memo` and move static `variants` outside of the parent component to optimize rendering cycles when periodic effects are involved.
