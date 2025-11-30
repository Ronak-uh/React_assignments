import { useRef } from "react";

function FocusInput() {
    const inputRef = useRef(null);
    const focusInput = () => {
        inputRef.current.focus();
    };

    return (
        <div>
            <input ref={inputRef} type="text" placeholder="Click Button to Focus" />

            <button onClick={focusInput}>Focus Input</button>
        </div>
    )
}

export default FocusInput;