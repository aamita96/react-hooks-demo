import { useEffect, useState } from "react";

/**
 * useEffect Hook
 *
 * Purpose:
 * - Allows you to perform side effects after a component renders.
 * - Side effects are operations that interact with things outside
 *   of React's rendering process.
 *
 * Common Use Cases:
 * - Fetching data from an API
 * - Setting up event listeners
 * - Working with timers (setTimeout, setInterval)
 * - Updating the document title
 * - Reading from or writing to localStorage
 * - Subscribing to external services
 *
 * How useEffect Works:
 * - React renders the component.
 * - The UI is updated on the screen.
 * - React runs the useEffect callback.
 *
 * Basic Syntax:
 *
 * useEffect(() => {
 *   // side effect code
 * }, []);
 *
 * Dependency Array Behavior:
 *
 * 1. No Dependency Array
 *
 * useEffect(() => {
 *   // runs after every render
 * });
 *
 * - Runs on mount.
 * - Runs after every re-render.
 *
 * --------------------------------------------------
 *
 * 2. Empty Dependency Array
 *
 * useEffect(() => {
 *   // runs once
 * }, []);
 *
 * - Runs only when the component mounts.
 * - Similar to componentDidMount in class components.
 *
 * --------------------------------------------------
 *
 * 3. Specific Dependencies
 *
 * useEffect(() => {
 *   // runs when inputValue changes
 * }, [inputValue]);
 *
 * - Runs on mount.
 * - Runs whenever inputValue changes.
 * - Does NOT run when unrelated state changes.
 *
 * Lifecycle Phases:
 *
 * 1. Mount
 *    - Component is created and added to the DOM.
 *
 * 2. Update
 *    - Component re-renders due to state or prop changes.
 *
 * 3. Unmount
 *    - Component is removed from the DOM.
 *
 * Cleanup Function:
 *
 * useEffect(() => {
 *   // setup logic
 *
 *   return () => {
 *     // cleanup logic
 *   };
 * }, []);
 *
 * - The returned function is called the cleanup function.
 * - Runs before the component unmounts.
 * - Also runs before the effect executes again if dependencies change.
 *
 * Common Cleanup Tasks:
 * - Removing event listeners
 * - Clearing intervals or timeouts
 * - Unsubscribing from services
 *
 * Mental Model:
 *
 * Render UI
 *     ↓
 * React Updates Screen
 *     ↓
 * useEffect Runs
 *
 * Remember:
 * - useState stores data.
 * - useEffect reacts to changes and performs side effects.
 * - A component can have multiple useEffect hooks.
 * - This is often preferred because each effect can handle a single responsibility.
 */

export default function EffectHook() {
    const [count, setCount] = useState(0);
    let countDown = 0;

    // Effect #1 handles timer interval, and clears timer whenever component is removed from UI or unmounts.
    useEffect(() => {
        console.log("Runs once!");

        const timer = setInterval(() => {
            countDown += 1
            console.log(countDown);
        }, 1000);

        return () => {
            console.log("Interval cleared");
            clearInterval(timer);
        }
    }, []);

    // Effect #2 runs whenever key is pressed.
    useEffect(() => {
        const handleKeyDown = (e) => console.log(e.key);

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        }
    }, []);
    
    return (
        <div className="m-2">
            <h1>
                Use Effect Hook Demo:
            </h1>
            <p>You clicked {count} times</p>
            {/* <button type="button" onClick={() => count = count + 1}>Increment</button> */}
            <button type="button" onClick={() => setCount(value => value + 1)}>Increment</button>
        </div>
    );
}