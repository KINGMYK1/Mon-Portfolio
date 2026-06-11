
## 2026-06-11 - React.memo Limitations with Framer Motion Variants
**Learning:** When trying to memoize components using Framer Motion variants passed as props, the memoization breaks because the variant objects (`itemVariants`) are re-created on each render if defined inside the parent component.
**Action:** Always hoist static animation variant configurations (like `containerVariants` and `itemVariants`) *outside* of the React component body to ensure stable references, allowing `React.memo` to effectively prevent unnecessary re-renders.
