## 2026-05-13 - [useRef for high-frequency listeners]
**Learning:** High-frequency event listeners (like scroll events) that track intermediate values (e.g., previous scroll position) using `useState` cause full component re-renders on every event fire, even if the derived state (e.g., scroll direction) doesn't change.
**Action:** Always use `useRef` to track intermediate values in high-frequency event listeners to prevent unnecessary re-renders. Only use `useState` for the final derived value that should trigger a re-render.
