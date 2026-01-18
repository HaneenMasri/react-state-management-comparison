# Questions

1. **Why Redux Toolkit?**  
   Redux Toolkit simplifies Redux development by reducing boilerplate code, providing a standard way to write Redux logic, and including built-in tools for immutable updates, async actions (with `createAsyncThunk`), and state slices (`createSlice`). It makes Redux easier, safer, and more efficient to use.

2. **How is Redux better for large apps?**  
   Redux centralizes the state in a single store, which improves predictability and debugging in large applications. It enforces a clear structure for managing state, enables time-travel debugging, makes components more testable, and reduces prop-drilling by letting multiple components access shared state directly.

# Part 4: Comparison

## Comparison Table: Props Drilling vs Context vs Redux Toolkit
| Feature               | Props Drilling                      | Context API                                   | Redux Toolkit                            |
| --------------------- | ----------------------------------- | --------------------------------------------- | ---------------------------------------- |
| **State Location**    | Local to parent component           | Centralized in a Provider subtree                 | Fully centralized in a single store      |
| **Passing Data**      | Hard in deep component trees        | Easy within Provider subtree                  | Easy across the whole app                |
| **Boilerplate Code**  | Minimal                             | Moderate                                      | Low (`createSlice` & `createAsyncThunk`) |
| **Re-render Control** | Parent rerender may affect children | Can optimize with `useMemo` or split contexts | Selectors & memoization built-in         |
| **Best Use Case**     | Small apps / few layers             | Medium apps / subtree state sharing           | Large apps / complex & async state       |
| **Async Actions**     | Difficult                           | Possible but manual                           | Built-in via `createAsyncThunk`          |
| **Debugging**         | Hard in large apps                  | Moderate                                      | Excellent with Redux DevTools            |


## Final Questions

1. **When to use Context?**  
   Use Context when you need to share state between a few components or across a subtree without passing props manually, and the state is not highly complex or frequently updated.

2. **When to use Redux?**  
   Use Redux (especially Redux Toolkit) for large applications where state is shared across many components, complex, or involves async operations like fetching data from APIs.

3. **Can they be used together?**  
   Yes. Context can be used for UI-level state (like theme or language) while Redux manages the global application state. They complement each other.

---


- **Redux DevTools:**  
  A browser extension that allows you to inspect every action and state change in your Redux store, enabling time-travel debugging and easier tracking of bugs.

- **Async Actions:**  
  With Redux Toolkit, `createAsyncThunk` simplifies handling asynchronous operations like API calls, automatically dispatching `pending`, `fulfilled`, and `rejected` actions.
