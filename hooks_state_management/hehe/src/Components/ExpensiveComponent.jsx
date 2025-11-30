import React, { useState, useMemo} from "react";

function ExpensiveComponent({num}) {

    const expensiveCalculation = (num) =>{
        console.log('Performing expensive calculation...');
        return num * 1000;
    };

    const result = useMemo(() => expensiveCalculation(num),
[num]);

return <p>Result : {result}</p>


function App() {
    const [count, setCount] = setState(0);
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <ExpensiveComponent num={count} />
        </div>
    )
}
}

export default App;