import { useState } from "react";

/**
  * What is State?
  *
  * State is data managed by a component that can change over time.
  * When state changes, React re-renders the component to reflect
  * the updated data in the UI.
  *
  * You can think of state as a component's memory, allowing it to
  * store and track information between renders.
  * 
  * Why we need value in the input?
  * 
  * The key idea: 
  * - onChange only tells React: "The user typed something." It does not tell the input what to display.
  * - value tells the input: "Display whatever is currently in React state."
  * 
  * 
  * Controlled Component
  *
  * onChange updates the React state when the user types.
  * value tells the input what to display based on the state.
  *
  * onChange = Input --> State
  * value    = State --> Input
  *
  * Without value, the browser controls the input.
  * With value, React controls the input.
  */

export default function StateHook() {
    const [count, setCount] = useState(0);
    const [inputValue, setInputValue] = useState("");

    return (
        <div className="m-2">
            <h1>Use State Hook Example:</h1>
            <p>You clicked {count} times</p>
            <button type="button" onClick={() => setCount(value => value + 1)}>Increment</button>

            <div className="my-1">
                <input type="text" id="value"
                    value={inputValue} onChange={(e) => setInputValue(e.target.value)}
                />

                <button onClick={() => setInputValue("")}>
                    Clear
                </button>
            </div>
        </div>
    );
}