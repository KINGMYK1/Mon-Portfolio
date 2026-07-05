## 2024-11-20 - Prevent Full Re-renders in Interval-Driven Animations

**Learning:** When using Framer Motion combined with state-driven intervals (like a glowing index effect) in React, rendering everything within the parent component causes the entire list and all its child components to fully re-render on every interval tick.

**Action:** Extracted the individual items (SkillCards) into a separate component wrapped in `React.memo` and hoisted the Framer Motion variants (`itemVariants`, `containerVariants`) outside of the parent component body. This ensures stable references and means only the two items that change state (one glowing, one stopping glow) will re-render during the interval tick.
