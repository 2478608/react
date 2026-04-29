import { useReducer,useState } from "react";
import './two.css';

const cardReducer = (state, action) =>{
    switch(action.type){
        case 'add':
            return [...state , action.payload];
        case 'remove':
            return state.filter(item => item.id !== action.payload);
        case 'clear':
            return [];
        default:
            return state;            
    }
}

function TwoR(){
    const [card ,  dispatch]  = useReducer(cardReducer, []);
    const [itemName, setItemName] = useState("");

    const handleAdd = () =>{
        if(!itemName) return;
        const newItem = {id: Date.now() , name: itemName};
        dispatch({type : 'add' , payload:newItem});
        setItemName("");
    };

    return(
        <div className="card-container">
            <h2>Shopping cart {card.length}</h2>

            <div className="input-row">
                <input value={itemName}  onChange={(e)=> setItemName(e.target.value)} placeholder="enter item ..." />
                <button onClick={handleAdd}>Add</button>
            </div>

            <ul>
                {card.map(item => (
                    <li key={item.id}>
                        {item.name}
                        <button onClick={()=> dispatch({type:'remove' , payload:item.id})}>XXX</button>
                    </li>
                ))}
            </ul>

            {card.length > 0 && (
                <button className="clear-btn" onClick={() => dispatch({type: 'clear'})}>
                    Clear everything
                </button>
            )}
        </div>
    );
}

export default TwoR;