import { useState,useMemo } from "react";
import './one.css';

function OneM(){
    const [num,setNum] = useState(0);
    const [dark  , setDark]= useState(false);

    const expCal = (num) =>{
        console.log("calculting ....");
        for(let i=0;i<10000000;i++){}
        return num*2;
    }

    const doubledNumber = useMemo(()=>{
        return expCal(num);
    },[num]);

    const themeStyles = {
        backgroundColor: dark ? '#333' : '#FFF',
        color: dark ? '#FFF' : '#333',
        padding: '20px',
        marginTop: '20px'
    };

    return(
        <div className="container">
            <input type="number" value={num} onChange={(e)=>setNum(parseInt(e.target.value) || 0)} />
            <button onClick={() => setDark(!dark)}>Togggle theme</button>

            <div style={themeStyles}>
                cal val {doubledNumber}
            </div>
        </div>
    )
}

export default OneM;