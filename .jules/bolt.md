## 2025-02-23 - Memoizing Interval-Driven Skill Items

**Learning:** When using Framer Motion with `React.memo()` in a list driven by an interval (like the glowing skill cards), updating an index via `setInterval` in the parent component causes a full re-render of the list if the children are not properly memoized. Furthermore, animation variant objects must be hoisted outside the component as static constants.

**Action:** Extracted `SkillItem` as a separate component wrapped in `React.memo`, passing down only primitive flag props (`isGlowing`). Hoisted `containerVariants` and `itemVariants` outside `Skills` to maintain stable references. This prevents 14 skill items from completely re-rendering and forcefully unmounting/remounting every 2 seconds.
