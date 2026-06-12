## 2024-05-24 - Preventing interval-driven full re-renders in animated lists
**Learning:** Animated lists that use `setInterval` to cycle state (e.g., a glowing effect) trigger a re-render of the entire list on every interval tick. This is inefficient.
**Action:** Extract list items into separate components wrapped in `React.memo`, passing only primitive flag props (like `isGlowing`). Also, hoist static animation variant configurations outside the parent component to maintain stable references.
