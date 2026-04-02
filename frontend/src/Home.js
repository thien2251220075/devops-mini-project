import { useState, useEffect } from 'react';

function Home() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + "/api/items")
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  const addItem = () => {
    fetch(process.env.REACT_APP_API_URL + "/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newItem })
    })
      .then(res => res.json())
      .then(item => setItems([...items, item]));
    setNewItem("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Items</h1>
      <input type="text" value={newItem} onChange={e => setNewItem(e.target.value)} />
      <button onClick={addItem}>Add Item</button>
      <ul>{items.map((i, idx) => <li key={idx}>{i.name}</li>)}</ul>
    </div>
  );
}

export default Home;