import { useState } from "react"

export default function Counter (){

    const [count, setCount] = useState(0);

    const handleAdd = ()=>{
        const newCount = count + 1;
        setCount(newCount)
    }

    const counterStyle = {
        border: "2px solid skyblue",
        borderRadius: "10px",
        marginBottom: "20px",
        padding: "15px"
    }
    return (
        <div style={counterStyle}>
            <h4>Count: {count} </h4>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}