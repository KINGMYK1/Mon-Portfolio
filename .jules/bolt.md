## 2024-05-13 - [useScroll Direction Optimization]
**Learning:** `useState` in high-frequency event listeners like `scroll` can cause severe performance issues by triggering excessive re-renders and listener re-attachments.
**Action:** Use `useRef` for intermediate values in hooks that listen to high-frequency events to prevent unnecessary re-renders.
