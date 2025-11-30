import React from "react";

function Welcome() {
    function handleClick() {
        alert('Button Clicked!');
    }

    return (
        <button onClick={handleClick}>Click Me</button>
    )
};

export default Welcome;