import { useRef, useState } from "react";
import './two.css';

function Tworef(){
    const [startTime, setStartTime] = useState(null);
    const [now, setNow] = useState(null);

    const timerRef = useRef(null);

    const handleStart = () =>{
        setStartTime(Date.now());
        setNow(Date.now());

        clearInterval(timerRef.current);

        timerRef.current = setInterval(()=>{
            setNow(Date.now());
        } , 10);
    }

    const handleStop = () =>{
        clearInterval(timerRef.current);
    }

    let secondPass = 0;
    if(startTime != null && now != null){
        secondPass = (now-startTime)/1000;
    }

    return(
        <div className="timer-container">
            <h1>time pass: {secondPass.toFixed(3)}</h1>
            <div className="controles">
                <button onClick={handleStart} className="start">Start</button>
                <button onClick={handleStop} className="stop">Stop</button>
            </div>
        </div>
    )
}

export default Tworef;