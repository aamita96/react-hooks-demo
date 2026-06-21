/*
  useDeferredValue Notes:

  - Used to defer a value until more urgent updates are complete
  - Helps keep UI responsive during expensive rendering

  Key idea:
    Input updates immediately
    Derived UI (like filtering lists) may lag slightly behind

  Syntax:
    const deferredValue = useDeferredValue(value);

  Best use cases:
  - Large list filtering (search, tables)
  - Expensive UI recalculations
  - Live search suggestions
  - Dashboard analytics updates

  How it works:
  - React keeps showing previous value if rendering is busy
  - Updates to deferredValue happen in background

  Important:
  - Do NOT use for every state
  - Best when rendering cost is high
  - Works best with useMemo for expensive computations

*/

/*
==============================================================================
useTransition vs useDeferredValue
==============================================================================

Both hooks help keep the UI responsive during expensive renders, but they
solve the problem differently.

──────────────────────────────────────────────────────────────────────────────
1. useTransition → Defer STATE UPDATES
──────────────────────────────────────────────────────────────────────────────

Think:
  "This update is not urgent. React can do it later."

Syntax:
  const [isPending, startTransition] = useTransition();

Example:

  setInput(value); // urgent update

  startTransition(() => {
    setFilteredResults(expensiveFilter(value));
  });

What happens:
  - User input updates immediately.
  - React schedules the wrapped state update as low priority.
  - If React is busy, it may delay or interrupt this work.
  - UI remains responsive.

Best for:
  - Search result updates
  - Tab switching
  - Navigation
  - Large table filtering
  - Expensive state-driven renders

Bonus:
  - Provides `isPending` for loading indicators.

Mental model:
  "Delay the ACTION / UPDATE."

──────────────────────────────────────────────────────────────────────────────
2. useDeferredValue → Defer VALUE USAGE
──────────────────────────────────────────────────────────────────────────────

Think:
  "React can use an older version of this value while rendering."

Syntax:
  const deferredValue = useDeferredValue(value);

Example:

  const deferredSearch = useDeferredValue(searchTerm);

  const filteredResults = useMemo(() => {
    return expensiveFilter(deferredSearch);
  }, [deferredSearch]);

What happens:
  - searchTerm updates immediately.
  - deferredSearch may lag behind slightly.
  - Expensive rendering uses deferredSearch instead of searchTerm.
  - UI stays responsive.

Best for:
  - Search inputs
  - Large lists
  - Expensive derived computations
  - Charts and dashboards

Mental model:
  "Delay the VALUE being rendered."

──────────────────────────────────────────────────────────────────────────────
Key Difference
──────────────────────────────────────────────────────────────────────────────

useTransition:
  You defer the STATE UPDATE.

    startTransition(() => {
      setResults(data);
    });

useDeferredValue:
  You defer the VALUE used by rendering.

    const deferredValue = useDeferredValue(value);

Simple way to remember:

  useTransition  → "Delay the update"
  useDeferredValue → "Delay the value"

──────────────────────────────────────────────────────────────────────────────
Interview Answer
──────────────────────────────────────────────────────────────────────────────

useTransition and useDeferredValue both help improve UI responsiveness.

- useTransition marks state updates as low priority so React can schedule
  them later.
- useDeferredValue lets React render using an older value temporarily until
  higher-priority work is finished.

In short:

  useTransition  = defer an update
  useDeferredValue = defer a value

Neither makes code execute faster; they improve perceived responsiveness
when rendering expensive UI.

──────────────────────────────────────────────────────────────────────────────

useTransition is like telling React “handle this task later,”
while useDeferredValue is like saying “you can use an older version of this data if you’re busy.”

*/

import { useState, useDeferredValue, useMemo } from "react";

const LARGE_LIST = Array.from({ length: 20000 }, (_, i) => ({
    id: i,
    name: `Product ${i}`,
}));

export default function DeferredSearch() {
    const [input, setInput] = useState("");

    // this value lags behind "input"
    const deferredInput = useDeferredValue(input);

    const filteredList = useMemo(() => {
        // heavy computation based on deferred value
        return LARGE_LIST.filter((item) =>
            item.name.toLowerCase().includes(deferredInput.toLowerCase())
        );
    }, [deferredInput]);

    const isStale = input !== deferredInput;

    return (
        <div style={{ padding: 20 }}>
            <h2>useDeferredValue Demo</h2>

            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search products..."
                style={{ padding: 10, width: 300 }}
            />

            {isStale && <p style={{ color: "orange" }}>Updating results...</p>}

            <p>Showing results for: {deferredInput}</p>

            <div style={{ height: 400, overflow: "auto", border: "1px solid #ccc" }}>
                {filteredList.slice(0, 200).map((item) => (
                    <div key={item.id} style={{ padding: 5 }}>
                        {item.name}
                    </div>
                ))}
            </div>
        </div>
    );
}