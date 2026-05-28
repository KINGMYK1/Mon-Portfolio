## 2024-05-18 - Prevent interval-driven full re-renders in animated skills list

**Learning:** Interval-driven full re-renders in animated lists can be prevented by extracting list items into separate components wrapped in `React.memo` (passing only primitive flag props) and hoisting static animation variant configurations outside the parent component.

**Action:** When using interval-based state changes (like glowing effects on a list of items), extract individual items into their own memoized components to avoid re-rendering the entire list when only one item changes.
