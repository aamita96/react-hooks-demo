/**
 * useCallback Hook
 *
 * Purpose:
 * - Memoizes (caches) a function.
 * - Prevents React from creating a new function
 *   on every render.
 *
 * Syntax:
 *
 * const memoizedFunction = useCallback(
 *   () => {
 *     // function logic
 *   },
 *   [dependencies]
 * );
 *
 * Mental Model:
 *
 * useMemo    = Cache a VALUE
 * useCallback = Cache a FUNCTION
 *
 * --------------------------------------------------
 *
 * Without useCallback:
 *
 * function App() {
 *   const handleClick = () => {
 *     console.log("Clicked");
 *   };
 * }
 *
 * Every render creates a NEW function object.
 *
 * --------------------------------------------------
 *
 * With useCallback:
 *
 * const handleClick = useCallback(() => {
 *   console.log("Clicked");
 * }, []);
 *
 * React reuses the same function instance
 * between renders until dependencies change.
 *
 * --------------------------------------------------
 *
 * When to Use:
 *
 * ✓ Passing callbacks to memoized child components
 * ✓ Preventing unnecessary re-renders
 * ✓ Event handlers used in dependency arrays
 *
 * --------------------------------------------------
 *
 * When NOT to Use:
 *
 * ✗ Every function
 * ✗ Small applications without performance issues
 * ✗ Simple event handlers
 *
 * useCallback itself has a cost.
 */

import { useCallback, useState, memo } from "react"

export default function CallbackHook() {
    const [count, setCount] = useState(60);

    const showCount = useCallback(() => {
        alert(`Count ${count}`);
    }, [count]);

    return (
        <div className="m-2">
            <h1>
                Use Callback Hook Demo:
            </h1>
            <p>
                Count: {count}
            </p>
            <div className="my-1">
                <button type="button" onClick={() => setCount(count + 1)}>+</button> &nbsp;
                <button type="button" onClick={showCount}>Show Count</button>
            </div>
            <Child handler={showCount} />
        </div>
    )
}

/*
 * React.memo()
 * ------------
 * React.memo is a Higher Order Component (HOC) that memoizes a functional component.
 *
 * Normally, when a parent component re-renders, all of its child components
 * re-render as well, even if their props have not changed.
 *
 * React.memo prevents unnecessary re-renders by performing a shallow comparison
 * of the component's props. If the props are the same as the previous render,
 * React reuses the previous rendered result instead of rendering the component again.
 *
 * Benefits:
 * - Improves performance for expensive components.
 * - Reduces unnecessary rendering of child components.
 * - Useful for lists, tables, cards, charts, and other frequently rendered UI.
 *
 * Important:
 * - React.memo only compares props, not state.
 * - If the component's own state changes, it will still re-render.
 * - Objects, arrays, and functions are compared by reference.
 *   Creating new objects/functions on every render may defeat memoization.
 * - Often used together with useMemo() and useCallback().
 *
 * Example:
 *
 * const UserCard = React.memo(function UserCard({ user }) {
 *   return <div>{user.name}</div>;
 * });
 *
 * In this example, UserCard will only re-render when the 'user' prop changes.
 */
const Child = memo(function SomeChild({ handler }) {
    console.log('Child render');
    
    return (
        <div className="m-2">
            <h3> I am child of Callback Memo</h3>
            <button onClick={handler}>Show Parent Count</button>
        </div>
    )
})