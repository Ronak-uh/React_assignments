import React from "react";
import { useState, useCallback } from "react";

const Child = React.memo(({handleClick}) => {
    console.log('Child component rendered');

    return <button onClick={handleClick}>Click Me!</button>;
});

function Parent() {
    const [count, setCount] = useState(0);
    const handleClick = useCallback(() => {
        console.log('Button Clicked');
    },[]);

    return (
        <div>
            <p>Count : {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>

            <Child handleClick={handleClick} />
        </div>
    );
}

export default Parent;