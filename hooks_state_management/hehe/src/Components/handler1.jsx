import React from "react";

function Greet() {
    function sayHello(name) {
        alert ( 'Hello ' + name);
    }

    return (
        <button onClick={() => sayHello('Chelsey Dietrich')}>Greet Me!</button>
    )
}

export default Greet;