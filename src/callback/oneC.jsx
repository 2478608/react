import { useState, useCallback } from 'react';
import './one.css';

function OneC() {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  // Without useCallback, this function is "new" on every render
  // With it, the reference stays the same unless 'count' changes
  const increment = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []); // Empty dependency means it's created only once

  const themeStyle = {
    backgroundColor: dark ? '#333' : '#FFF',
    color: dark ? '#FFF' : '#333',
    padding: '20px'
  };

  return (
    <div className="container" style={themeStyle}>
      <h1>useCallback Basic</h1>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
      <p>Changing theme won't re-create the increment function.</p>
    </div>
  );
}

export default OneC;