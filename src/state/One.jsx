import React,{ useState } from "react";
import './one.css';

function One(){
    const [count, setCount] =  useState(0);

    return(
        <div className="container">
            <p>the curr counter is <strong>{count}</strong></p>

            <div className="button-group">
                <button onClick={()=> setCount(prev => prev+1)}>inc</button>
                <button onClick={()=> setCount(prev => prev-1)}>dec</button>
                <button onClick={()=> setCount(0)}>reset</button>
            </div>
        </div>
    );
}

export default One;
