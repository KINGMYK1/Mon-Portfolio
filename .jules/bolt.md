## 2024-06-05 - Optimize animated list with interval updates
**Learning:** Animated lists with state-driven elements that update on an interval (like a glowing effect stepping through items) cause the entire parent component and list to re-render. This is especially true if static objects like `variants` are recreated on every render.
**Action:** Extract list items into their own components wrapped in `React.memo`, passing only simple primitive props (like `isGlowing`). Hoist static configurations (like Framer Motion `variants`) outside the component to keep references stable.
