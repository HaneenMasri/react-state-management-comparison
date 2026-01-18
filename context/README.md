1️⃣ React State Management: Context API Implementation

Purpose: Transition from Props Drilling → Context API for cleaner, scalable state management.

Key Features:

Separate Contexts: UserContext & ThemeContext for separation of concerns.

State Encapsulation: Fetching users (Axios) & theme toggle logic live inside Providers.

Direct Consumption: useContext allows components (UserInfo, Header) to access data directly without passing props through intermediate components.

2️⃣ Project Questions

1. Why is Context better than props drilling?

Cleaner Component Tree: No need to pass data through components that don’t use it (Layout/Header).

Centralized State: All logic in Providers → easier to debug & update.

Scalability: Adding new global state (auth, language, theme) without refactoring every component.

2. Context limitations:

Unnecessary Re-renders: Every consumer re-renders when context value changes → performance hit if frequent updates.

Component Reusability: Components tightly coupled to a specific context harder to reuse elsewhere.

Complexity in Large Apps: Managing many contexts can be cumbersome → may need Redux/Zustand.

3. When NOT to use Context:

High-Frequency Updates: Avoid for rapidly changing state (mouse position, typing input).

Local UI State: Simple UI interactions (dropdown, modal open/close) → useState better.

Performance-Critical Lists: Large lists (e.g., 10,000 items) → context change triggers full re-render unnecessarily.