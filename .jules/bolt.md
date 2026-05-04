
## 2026-05-04 - [Preventing Interval-Driven Full Re-renders with React.memo]
**Learning:** In Framer Motion heavily animated components, updating a simple index state on an interval (e.g. `setInterval`) can cause full parent re-renders, recalculating large lists of `motion.div` components unnecessarily every few seconds and leading to UI overhead.
**Action:** Extract list items into separate components wrapped in `React.memo`, passing only the specific props (like an `isGlowing` boolean) they need. Also, lift static animation variant configurations (like `containerVariants` or `itemVariants`) outside the component to prevent recreating object references on every render.
