/**
 * useImperativeHandle Hook
 *
 * Purpose:
 * - Allows a child component to customize what is exposed
 *   to the parent when the parent uses a ref.
 *
 * Usually:
 *
 * const inputRef = useRef();
 *
 * <input ref={inputRef} />
 *
 * Parent gets access to the entire DOM element.
 *
 * With useImperativeHandle:
 *
 * - The child controls what the parent can access.
 * - Exposes only specific methods or properties.
 *
 * Commonly used with:
 *
 * React.forwardRef()
 * useRef()
 * useImperativeHandle()
 *
 * Mental Model:
 *
 * Parent
 *   ↓
 * ref
 *   ↓
 * Child
 *   ↓
 * useImperativeHandle
 *   ↓
 * Expose custom methods
 */

import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export default function ImperativeHandleHook() {
    const modalRef = useRef();

    return (
        <div className="m-2">
            <h1>
                Use ImperativeHandle Hook Demo:
            </h1>

            <Modal ref={modalRef} />
            <button type="button" onClick={() => modalRef.current.open()}>Open Modal</button>
            <button type="button" onClick={() => modalRef.current.close()}>Close Modal</button>
        </div>
    );
}

const Modal = forwardRef((props, ref) => {
    const [isOpen, setIsOpen] = useState(false);

    useImperativeHandle(ref, () => ({
        open() {
            setIsOpen(true);
        },
        close() {
            setIsOpen(false);
        }
    }));

    return (
        isOpen && (
            <>
                <div>
                    Modal Content
                </div>
            </>

        )
    )
})