## 2024-05-24 - [Preventing O(N) re-renders in AI Chat]
**Learning:** Controlled inputs in chat interfaces (like `AIAssistant.jsx`) cause O(N) re-renders of the entire message history on every keystroke if mapped inline, leading to severe typing lag in long conversations.
**Action:** Extract the message bubble into a `React.memo` component to keep typing performance at O(1) regardless of conversation length.
