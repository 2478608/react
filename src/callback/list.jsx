import { useEffect, useState, memo } from 'react';

// memo() prevents re-render if props (getItems) haven't changed
const List = memo(({ getItems }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getItems());
    console.log("Fetching items for List...");
  }, [getItems]);

  return (
    <ul>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
});

export default List;