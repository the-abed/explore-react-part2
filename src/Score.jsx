import { useState } from "react"


export default function Score (){
    const scorerStyle = {
        border: "2px solid skyblue",
        borderRadius: "10px",
        marginBottom: "20px",
        padding: "15px"
    }

    const [runs, setRuns] = useState(0)

    const singleHandler = () =>{
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }
    const sixHandler = () =>{
        const updateRuns = runs + 6;
        setRuns(updateRuns);
    }
    const fourHandler = () =>{
        const updateRuns = runs + 4;
        setRuns(updateRuns);
    }

    return (
        <div style={scorerStyle}>
            <h3>Batsman: Jaker Ali </h3>
            <h2>Scored: {runs} </h2>
            <button onClick={singleHandler}>Single</button>
            <button onClick={fourHandler}>Four</button>
            <button onClick={sixHandler}>Six</button>
        </div>
    )
}