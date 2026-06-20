import { createContext, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

/**
 * useContext Hook
 *
 * Purpose:
 * - Allows components to access shared data without passing props
 *   through every level of the component tree.
 *
 * Problem it Solves:
 *
 * Imagine this component structure:
 *
 * App
 *  └── Header
 *       └── Navigation
 *            └── UserProfile
 *
 * If UserProfile needs the current user, you might pass props like:
 *
 * App -> Header -> Navigation -> UserProfile
 *
 * This is called "prop drilling".
 *
 * useContext helps avoid prop drilling by allowing components
 * to access shared data directly from a Context.
 *
 * --------------------------------------------------
 *
 * Step 1: Create a Context
 *
 * const UserContext = createContext();
 *
 * A Context acts like a shared storage container.
 *
 * --------------------------------------------------
 *
 * Step 2: Provide a Value
 *
 * <UserContext.Provider value={user}>
 *   <App />
 * </UserContext.Provider>
 *
 * The Provider makes the value available to all
 * descendant components.
 *
 * --------------------------------------------------
 *
 * Step 3: Consume the Value
 *
 * const user = useContext(UserContext);
 *
 * useContext reads the current value from the nearest
 * matching Provider.
 *
 * --------------------------------------------------
 *
 * Example:
 *
 * const UserContext = createContext();
 *
 * function App() {
 *   const user = "John";
 *
 *   return (
 *     <UserContext.Provider value={user}>
 *       <Profile />
 *     </UserContext.Provider>
 *   );
 * }
 *
 * function Profile() {
 *   const user = useContext(UserContext);
 *
 *   return <h1>Hello, {user}</h1>;
 * }
 *
 * Output:
 *
 * Hello, John
 *
 * --------------------------------------------------
 *
 * How useContext Works:
 *
 * Provider
 *     ↓
 * Context Value
 *     ↓
 * useContext(Context)
 *     ↓
 * Component receives the value
 *
 * --------------------------------------------------
 *
 * When the Context Value Changes:
 *
 * <UserContext.Provider value={newUser}>
 *
 * React automatically re-renders all components
 * using:
 *
 * useContext(UserContext)
 *
 * so they receive the latest value.
 *
 * --------------------------------------------------
 *
 * Common Use Cases:
 *
 * - Current User
 * - Authentication State
 * - Theme (Dark / Light Mode)
 * - Language Settings
 * - Shopping Cart Data
 * - Application-wide Settings
 *
 * --------------------------------------------------
 *
 * Important:
 *
 * useContext does NOT store state.
 *
 * Context only provides access to data.
 *
 * Usually Context is combined with useState:
 *
 * const [user, setUser] = useState(null);
 *
 * <UserContext.Provider
 *   value={{ user, setUser }}
 * >
 *   ...
 * </UserContext.Provider>
 *
 * Then any component can read or update the shared state.
 *
 * --------------------------------------------------
 *
 * Mental Model:
 *
 * useState  -> Stores component state
 * useEffect -> Handles side effects
 * useContext -> Shares data between components
 *
 * Think of Context as a global data pipeline
 * for a section of your React component tree.
 */

export default function ContextHook() {
    const theme = useContext(ThemeContext);

    return (
        <div className="m-2">
            <h1>Use Context Hook Demo:</h1>
            {"Defined Theme is: " + (theme.toUpperCase())}
        </div>
    )
}