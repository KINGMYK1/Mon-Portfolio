## 2024-05-11 - [useScroll Optimization]
**Learning:** High-frequency event listeners (like scroll or mousemove) bound to a React state will cause significant unnecessary re-renders when only an intermediate value (like tracking the previous position) is needed to compute the actual state change.
**Action:** Always use `useRef` rather than `useState` for mutable variables in custom hooks that track high-frequency event intermediates to preserve performance and prevent cascading re-renders.
