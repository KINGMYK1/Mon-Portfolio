## 2024-06-19 - [Interval-Driven List Re-renders]
**Learning:** Using `setInterval` inside a parent component that renders a list (e.g., to rotate a "glowing" effect index) causes the entire list to re-render on every tick. This is an anti-pattern.
**Action:** Extract the list items into separate components and wrap them in `React.memo()`. Pass the changing condition (e.g., `isGlowing={index === glowingIndex}`) as a primitive prop. Also, hoist any static objects like animation variants outside the component to maintain stable references.
