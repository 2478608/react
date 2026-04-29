import { useRef } from "react";
import './one.css';

function OneRef(){
    const inpref  =  useRef(null);

    const handleClick = () =>{
        inpref.current.focus();
        inpref.current.style.backgroundColor = "e0e7ff";
    };

    return(
        <div className="container">
            <h2>ref focus</h2>
            <input type="text" ref={inpref} placeholder="click button to focus ..." />
            <button onClick={handleClick}>focus</button>
        </div>
    )
}

export default OneRef;