## 2024-05-18 - High-frequency event tracking in hooks
**Learning:** In React hooks that handle high-frequency DOM events (like scroll or mousemove), tracking intermediate state (like the exact scroll Y position) using `useState` causes extreme re-rendering thrashing, and forces event listeners to be needlessly recreated if the state is in the `useEffect` dependency array.
**Action:** Use `useRef` for tracking continuous, intermediate values where the component only needs to re-render when a derived threshold or flag (like scroll direction) changes.
