/*
  useTransition Hook:

  - Used to mark state updates as "non-urgent"
  - Helps keep UI responsive during expensive renders
  - React will prioritize urgent updates (like typing/clicks)
    over transition updates (like filtering or heavy rendering)

  Example use cases:
  - Filtering large lists (search results, tables)
  - Switching tabs with heavy components
  - Updating charts / dashboards
  - Autocomplete / suggestion systems

  API:
    const [isPending, startTransition] = useTransition();

  Usage pattern:
    1. Keep user input updates urgent (setState directly)
    2. Wrap expensive updates inside startTransition()

  isPending:
    - true when transition is in progress
    - useful for showing loaders or "updating..." states

  Important:
    - Do NOT use for every state update
    - Best for expensive or large re-render operations

    useTransition lets you tell React:
    
    “This update is not urgent. Keep the UI responsive and handle this in the background.”
*/

import { useState, useTransition } from "react";

const LARGE_LIST = Array.from({ length: 20000 }, (_, i) => ({
  id: i,
  name: `Product ${i}`,
}));

export default function SearchWithTransition() {
  const [input, setInput] = useState("");
  const [filteredList, setFilteredList] = useState(LARGE_LIST);
  const [isPending, startTransition] = useTransition();

  // simulate heavy filtering (just for realism)
  const filterList = (value) => {
    return LARGE_LIST.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
  };

  const handleChange = (e) => {
    const value = e.target.value;

    // urgent update → input should stay responsive
    setInput(value);

    // non-urgent update → heavy filtering deferred
    startTransition(() => {
      const results = filterList(value);
      setFilteredList(results);
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>useTransition Demo (Large List Search)</h2>

      <input
        value={input}
        onChange={handleChange}
        placeholder="Search products..."
        style={{
          padding: 10,
          width: 300,
          fontSize: 16,
          marginBottom: 10,
        }}
      />

      {isPending && <p style={{ color: "orange" }}>Updating results...</p>}

      <p>Results: {filteredList.length}</p>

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