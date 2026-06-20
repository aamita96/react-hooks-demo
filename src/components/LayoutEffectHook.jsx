/**
 * useLayoutEffect Hook
 *
 * Purpose:
 * - Runs synchronously after React updates the DOM
 *   but BEFORE the browser paints (renders) the screen.
 *
 * Syntax:
 *
 * useLayoutEffect(() => {
 *   // logic
 * }, []);
 *
 * Mental Model:
 *
 * useEffect:
 *
 * Render
 *    ↓
 * Browser Paints Screen
 *    ↓
 * useEffect Runs
 *
 * -----------------------------------
 *
 * useLayoutEffect:
 *
 * Render
 *    ↓
 * DOM Updated
 *    ↓
 * useLayoutEffect Runs
 *    ↓
 * Browser Paints Screen
 *
 * -----------------------------------
 *
 * Key Difference:
 *
 * useEffect
 * - Runs AFTER paint.
 * - User may briefly see the old UI.
 *
 * useLayoutEffect
 * - Runs BEFORE paint.
 * - User never sees intermediate UI changes.
 * 
 * Why does it exist? 
 * 
 *  Common Real World usecase could be - you need to:
 * - Measure element width
 * - Measure element height
 * - Calculate position
 * - Scroll an element
 */

import { useEffect, useLayoutEffect, useRef } from "react"

export default function LayoutEffectHook() {
    const divRef = useRef();

    useLayoutEffect(() => {
        console.log("layout effect!");
        console.log(divRef.current.offsetWidth);
    }, []);

    useEffect(() => {
        console.log("Effect Hook!");
    }, []);

    return (
        <div className="m-2">
            <h1>
                Use LayoutEffect Hook Demo:
            </h1>

            <div ref={divRef}>
                Hello World!
            </div>
            
            {/* <span ref={divRef}>
                Hello World!
            </span> */}
        </div>
    )
}