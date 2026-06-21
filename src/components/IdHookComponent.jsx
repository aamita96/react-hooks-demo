import { useId } from "react"

/**
 * useId Hook
 *
 * Purpose:
 * - Generates a unique and stable ID.
 * - Primarily used for accessibility.
 *
 * Syntax:
 *
 * const id = useId();
 *
 * Example:
 *
 * const inputId = useId();
 *
 * <label htmlFor={inputId}>
 *   Username
 * </label>
 *
 * <input id={inputId} />
 *
 * Benefits:
 *
 * ✓ Unique IDs
 * ✓ Stable across re-renders
 * ✓ SSR-safe
 * ✓ Improves accessibility
 *
 * --------------------------------------------------
 * 
 * Why Do We Need useId?
 *
 * Imagine creating a reusable Input component:
 *
 * <Input />
 * <Input />
 * <Input />
 *
 * Each input needs a unique id so that its label
 * can correctly point to it.
 *
 * Without useId:
 *
 * <label htmlFor="username">Username</label>
 * <input id="username" />
 *
 * If multiple Input components are rendered,
 * duplicate IDs will be created:
 *
 * <input id="username" />
 * <input id="username" />
 * <input id="username" />
 *
 * Duplicate IDs are invalid HTML and can cause
 * accessibility issues.
 *
 * --------------------------------------------------
 *
 * Why Not Use Math.random()?
 *
 * const id = Math.random();
 *
 * Problem:
 * - A new ID is generated on every render.
 * - IDs become unstable.
 *
 * Render #1 -> id = 123
 * Render #2 -> id = 456
 * Render #3 -> id = 789
 *
 * React needs IDs to remain stable across renders.
 *
 * --------------------------------------------------
 *
 * Why Not Hardcode IDs?
 *
 * Hardcoded IDs work for a single element:
 *
 * id="email"
 *
 * But reusable components can be rendered multiple times,
 * causing duplicate IDs.
 *
 * --------------------------------------------------
 *
 * What Does useId Provide?
 *
 * const id = useId();
 *
 * React generates:
 *
 * - A unique ID
 * - A stable ID
 * - An SSR-safe ID
 *
 * The ID remains the same for the lifetime
 * of the component.
 *
 * --------------------------------------------------
 *
 * Common Use Cases:
 *
 * ✓ Connecting labels and inputs
 * ✓ Form components
 * ✓ Accessibility (ARIA attributes)
 * ✓ Reusable UI components
 *
 * Example:
 *
 * const id = useId();
 *
 * <label htmlFor={id}>Email</label>
 * <input id={id} />
 *
 * Clicking the label focuses the input.
 * Screen readers can correctly associate
 * the label with the input.
 *
 * --------------------------------------------------
 *
 * Do NOT Use useId For:
 *
 * ✗ React list keys
 * ✗ Database IDs
 * ✗ User IDs
 * ✗ Product IDs
 *
 * Use actual data IDs instead:
 *
 * users.map(user => (
 *   <li key={user.id}>
 *     {user.name}
 *   </li>
 * ));
 *
 * --------------------------------------------------
 *
 * Mental Model:
 *
 * useId = Generate unique, stable IDs
 *         for accessibility and reusable components.
 */
export default function IdHookComponent() {
    const id = useId();

    return (
        <div className="m-2">
            <h1>
                Use Id Hook Demo:
            </h1>

            <label htmlFor={id}>
                Email:
            </label>
            
            <input type="email" id={id} aria-describedby={id} className="mx-1"/>
        </div>
    )
}