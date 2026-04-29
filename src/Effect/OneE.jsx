import React,{ useEffect, useState } from "react";
import './one.css';

function OneE(){
     const [windowWid, setWindowWid ] = useState(window.innerWidth);

     useEffect(()=>{
        const handleRes= () =>{
            setWindowWid(window.innerWidth);
        };

        window.addEventListener('resize', handleRes);

        return ()=>{
            window.removeEventListener('resize' , handleRes);
        }
     }, []);

     return(
        <div className="card">
            <h1>window monitor</h1>
            <p>resize your browser window to see update</p>
            <div className="display-box">
                {windowWid}px
            </div>
        </div>
     );
}

export default OneE;
