## 2023-10-27 - Preventing List Re-renders from Timers
**Learning:** Continuous state updates (like `setInterval` driving animations such as `glowingIndex`) inside a list component cause all list items to re-render unnecessarily, severely impacting performance as bundle scales.
**Action:** Extract list items into separate components and wrap them in `React.memo` to ensure they only re-render when their specific props (like `isGlowing`) change, rather than on every parent tick.
