import React, {useState} from "react";
import './two.css';

function Two(){
    const [inp, setInp] = useState("");
    const [todo , setTodo] = useState([]);

    const addTask = () =>{
        if(inp.trim() === "") return;
        
        const newTask = {
            id: Date.now(),
            text : inp,
            comppleted : false
        };

        setTodo([...todo , newTask]);
        setInp("");
    }

    const delTask = (id) => {
        const upd = todo.filter(task => task.id !== id);
        setTodo(upd);
    }

    return(
        <div className="todo-container">
            <h2>My Task</h2>

            <div className="input-section">
                <input type="text" value={inp} onChange={(e)=> setInp(e.target.value)} placeholder="what need to be done"/>
                <button onClick={addTask}>Add task</button>
            </div>



            <ul>
                {todo.map(task => (
                    <li key={task.id}>{task.text}
                    <button className="delete-btn" onClick={()=>delTask(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>

            {todo.length === 0 &&  <p>No task yet</p> }

        </div>        
    );
}

export default Two;