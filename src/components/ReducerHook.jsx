/**
 * useReducer Hook
 *
 * Purpose:
 * - Manages complex state logic.
 * - Alternative to useState when state updates become
 *   difficult to manage.
 *
 * Syntax:
 *
 * const [state, dispatch] = useReducer(
 *   reducer,
 *   initialState
 * );
 *
 * Components:
 *
 * 1. State
 *    - Current state value.
 *
 * 2. Dispatch
 *    - Function used to send actions.
 *
 * 3. Reducer
 *    - Function that decides how state should change.
 *
 * 4. Action
 *    - Object describing what happened.
 *
 * --------------------------------------------------
 *
 * Reducer Function:
 *
 * function reducer(state, action) {
 *   switch (action.type) {
 *     case "increment":
 *       return {
 *         count: state.count + 1
 *       };
 *
 *     case "decrement":
 *       return {
 *         count: state.count - 1
 *       };
 *
 *     default:
 *       return state;
 *   }
 * }
 *
 * --------------------------------------------------
 *
 * Data Flow:
 *
 * User Action
 *      ↓
 * dispatch(action)
 *      ↓
 * reducer(state, action)
 *      ↓
 * returns new state
 *      ↓
 * React re-renders
 *
 * --------------------------------------------------
 *
 * Mental Model:
 *
 * useState:
 *
 * setCount(count + 1);
 *
 * You directly update state.
 *
 * useReducer:
 *
 * dispatch({ type: "increment" });
 *
 * You describe what happened and the reducer
 * decides how state changes.
 *
 * --------------------------------------------------
 *
 * When to Use useReducer:
 *
 * ✓ Multiple related state values
 * ✓ Complex state transitions
 * ✓ Forms with many fields
 * ✓ Shopping carts
 * ✓ Authentication state
 * ✓ Todo applications
 *
 * --------------------------------------------------
 *
 * When useState is Better:
 *
 * ✓ Simple counters
 * ✓ Input fields
 * ✓ Toggle buttons
 * ✓ Simple local state
 *
 * --------------------------------------------------
 *
 * Rule of Thumb:
 *
 * Simple State  -> useState
 * Complex State -> useReducer
 */
import { useReducer } from "react";

export default function ReducerHook() {
    function reducer(state, action) {
        switch (action.type) {
            case "increment":
                return state + 1;
                break;
            case "decrement":
                return state - 1;
            default:
                return state;
        }
    }
    const [state, dispatch] = useReducer(reducer, 0);

    return (
        <div className="m-2">
            <h1>
                Use Reducer Hook Demo:
            </h1>
            Count: {state}
            <div className="my-1">
                <button type="button" onClick={() => dispatch({ type: 'decrement' })}>-</button>
                <button type="button" onClick={() => dispatch({ type: 'increment' })}>+</button>
            </div>
        </div>
    )
}