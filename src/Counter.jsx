import { useState, useEffect } from "react"

export default function Counter() {
    let [countx, setCountx] = useState(0);
    let [county, setCounty] = useState(0);

    let incCountx = () => {
        setCountx(currCount => currCount+1);
    };

    let incCounty = () => {
        setCounty(currCount => currCount+1);
    };

    useEffect(function printSomething() {
        console.log('useEffect is a side effect');
    }, []);

    return (
        <div>
            <h3>Counterx = {countx}</h3>
            <button onClick={incCountx}>increase</button>

            <h3>Countery = {county}</h3>
            <button onClick={incCounty}>increase</button>
        </div>
    )
}