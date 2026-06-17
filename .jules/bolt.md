## 2024-06-17 - Optimize Skills Component Rendering
**Learning:** Animated lists driven by frequent `setInterval` ticks (like a 2000ms glow effect) cause full re-renders of the list array if the child elements are inline mapped and configured with inline Framer Motion variants.
**Action:** Extract list items into a separate `SkillItem` component wrapped in `React.memo`, passing down only primitive tracking states (e.g. `isGlowing`), and hoist the static animation variant objects completely out of the parent component to maintain stable references.
