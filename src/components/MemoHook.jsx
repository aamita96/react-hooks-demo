import { useMemo, useState } from "react";

/**
 * useMemo Hook
 *
 * Purpose:
 * - Memoizes (caches) the result of a calculation.
 * - Prevents expensive computations from running
 *   on every render.
 *
 * Syntax:
 *
 * const memoizedValue = useMemo(
 *   () => {
 *     return expensiveCalculation();
 *   },
 *   [dependencies]
 * );
 *
 * How it Works:
 *
 * 1. React runs the calculation.
 * 2. React stores (caches) the result.
 * 3. On future renders:
 *    - If dependencies changed:
 *      Recalculate and update cache.
 *    - If dependencies did not change:
 *      Return cached value.
 *
 * Mental Model:
 *
 * useMemo = Cache a computed value
 *
 * useState = Store state
 * useRef   = Store mutable values
 * useMemo  = Store computed results
 */
export default function MemoHook() {
    const users = useMemo(() => expensiveCalculation(), []);
    const [count, setCount] = useState(0);

    // const activeUsers = users.filter(user => user.isActive); // Without useMemo - expensive calculation runs every render which reduces the page performance.

    const activeUsers = useMemo(() => {
        console.log('fetching...');
        return users.filter(
            user => user.isActive
        );
    }, [users]);

    const expensiveCount = useMemo(() => count ** 2, [count]);
    return (
        <div className="m-2">
            <h1>
                Use Memo Hook Demo:
            </h1>

            <div className="my-1">
                <p>
                    Count: {count}
                </p>
                <p>
                    Expensive Count: {expensiveCount}
                </p>
                <button type="button" onClick={() => setCount(count - 1)}>-</button>
                <button type="button" onClick={() => setCount(count + 1)}>+</button>
            </div>

            <ul>
                {activeUsers.map(user => <li key={user.id}>{"id:" + user.id + " | email:" + user.email + " | active:" + user.isActive}</li>)}
            </ul>
        </div>
    )
}

function expensiveCalculation() {
    console.log("expensive calculation by fetching alot of data");
    const users = Array.from({ length: 10000 }, (_, i) => ({
        id: i + 1,
        firstName: `User${i + 1}`,
        lastName: `Lastname${i + 1}`,
        email: `user${i + 1}@example.com`,
        age: 18 + (i % 50),
        city: `City${(i % 100) + 1}`,
        country: "USA",
        department: [
            "Engineering",
            "Marketing",
            "Sales",
            "HR",
            "Finance",
        ][i % 5],
        salary: 40000 + (i % 100) * 1000,
        isActive: i % 3 === 0,
        createdAt: new Date(
            2020 + (i % 5),
            i % 12,
            (i % 28) + 1
        ).toISOString(),
    }));

    return users;
}