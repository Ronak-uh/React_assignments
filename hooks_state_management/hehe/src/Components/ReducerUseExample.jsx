import { useReducer } from "react";

const initialState = { count : 0};

function reducer(state, action) {
    switch (action.type) {
        case '+':
            return { count : state.count + 1};
        
        case '-' :
            return {count : state.count - 1};

        default : 
        return state;
        
    }
}

function CounterRef () {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div>
            <p>Count : {state.count}</p>

            <button onClick={() => dispatch({ type : '+'})}>+</button>
            <button onClick={() => dispatch({ type : '-'})}>-</button>
        </div>
    )
}

export default CounterRef;
