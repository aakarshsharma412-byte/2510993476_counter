import React, { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function Increment() {
        setCount(count + 1);
    }

    function Decrement() {
        setCount(count - 1);
    }

    function Inc5() {
        setCount(count + 5);
    }

    return (
        <div>
            {count}<br />
            <button onClick={Increment}>Increment</button><br />
            <button onClick={Decrement}>Decrement</button><br />
            <button onClick={Inc5}>Increase by 5</button><br />
        </div>
    );
}

export default Counter;