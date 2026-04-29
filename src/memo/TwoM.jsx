import { useState, useMemo } from 'react';
import './two.css';

// Imagine this is a large array from an API
const initialItems = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Banana' },
  { id: 3, name: 'Orange' },
  { id: 4, name: 'Mango' },
  { id: 5, name: 'Pineapple' },
];

function TwoM() {
  const [items] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(0);

  // Only re-filter the list when 'items' or 'query' changes.
  // Clicking the "Re-render" button won't trigger this logic.
  const filteredItems = useMemo(() => {
    console.log("Filtering items...");
    return items.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [items, query]);

  return (
    <div className="list-container">
      <input
        type="text"
        placeholder="Search fruits..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      
      <button onClick={() => setCount(c => c + 1)}>
        Force Re-render Count: {count}
      </button>

      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default TwoM;