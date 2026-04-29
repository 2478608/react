import { useState, useCallback } from 'react';
import List from './list';
import './two.css';

function App() {
  const [number, setNumber] = useState(1);
  const [dark, setDark] = useState(false);

  // useCallback ensures this function instance is the same
  // unless 'number' changes.
  const getItems = useCallback(() => {
    return [number, number + 1, number + 2];
  }, [number]);

  return (
    <div className={`app ${dark ? 'dark' : 'light'}`}>
      <input 
        type="number" 
        value={number} 
        onChange={e => setNumber(parseInt(e.target.value))} 
      />
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
      
      <div className="list-wrapper">
        <List getItems={getItems} />
      </div>
    </div>
  );
}

export default App;