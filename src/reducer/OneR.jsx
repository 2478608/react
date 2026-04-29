import { useReducer } from "react";
import './one.css';

const reducer = (state , action) =>{
    switch(action.type){
        case 'inc':
            return {count : state.count+1};
        case 'dec':
            return {count : state.count-1};
        case 'reset':
            return {count : 0};
        default:
            return state;            
    }
};


function OneR(){
    const [state,dispatch] = useReducer(reducer , {count:0});

    return(
        <div className="container">
            <h1>useReducer counter</h1>
            <h2>{state.count}</h2>

            <button onClick={() => dispatch({type:'inc'})}>+1</button>
            <button onClick={() => dispatch({type:'dec'})}>-1</button>
            <button onClick={() => dispatch({type:'reset'})}>reset</button>
        </div>
    )
}

export default OneR;