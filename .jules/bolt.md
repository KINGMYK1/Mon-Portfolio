## 2025-05-29 - List Rendering in Animated Components
**Learning:** Found a specific bottleneck where `setInterval` in a functional component was causing entire lists to re-render constantly (every 2s in `Skills`). Even small components can impact performance if un-memoized items trigger heavy tree re-calculations.
**Action:** When working with animated lists driven by intervals, always extract the individual item into a separate component, wrap it in `React.memo()`, and hoist animation variant objects outside the component body.
