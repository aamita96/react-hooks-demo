/**
 * useRef Hook
 *
 * useRef is used to persist mutable values across renders without causing re-renders, and it's commonly used for DOM access, 
 * timers, previous values, and tracking data that doesn't directly affect the UI.
 * 
 * Purpose:
 * - Stores a mutable value that persists across renders.
 * - Updating a ref does NOT trigger a re-render.
 *
 * Syntax:
 *
 * const myRef = useRef(initialValue);
 *
 * Returns:
 *
 * {
 *   current: initialValue
 * }
 *
 * Example:
 *
 * const countRef = useRef(0);
 *
 * countRef.current += 1;
 *
 * Unlike useState:
 *
 * useState:
 * - Triggers a re-render when updated.
 *
 * useRef:
 * - Does NOT trigger a re-render when updated.
 *
 * Mental Model:
 *
 * useState = Data that affects the UI
 * useRef   = Data that should survive renders
 *            without updating the UI
 */

import { useEffect, useRef } from "react"

export default function RefHook() {
    // A common real world usecase could be - Focus on input automatically when component loads.
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    return (
        <div className="m-2">
            <h1>
                Use Ref Hook Demo:
            </h1>

            <input type="text" name="value" id="value" placeholder="Type here..." ref={inputRef} />
        </div>
    )
}