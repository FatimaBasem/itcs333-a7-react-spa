import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import ItemForm from './components/ItemForm';

export default function App() {
  const [items, setItems] = useState([]);        // list of items
  const [loading, setLoading] = useState(true);  // true while the request is running
  const [error, setError] = useState('');        // error message ('' = no error)
  const [selected, setSelected] = useState(null); // item chosen for the detail view

 
  useEffect(() => {
    async function loadItems() {
      try {
        const response = await fetch('/api/items');
        if (!response.ok) {                      // e.g. status 500
          throw new Error(`HTTP ${response.status}`);
        }
        setItems(await response.json());
      } catch (err) {
        setError('Error: failed to load items.');
      } finally {
        setLoading(false);                       // hide "Loading..." in both cases
      }
    }
    loadItems();
  }, []);

  async function addItem(name) {
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const created = await response.json();
      setItems([...items, created]);             // copy old items + the new one
    } catch (err) {
      setError('Error: failed to add item.');
    }
  }

  return (
    <div>
      <h1>Items</h1>

      {loading && <p role="status">Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && <ItemList items={items} onSelect={setSelected} />}

      {selected && <ItemDetail item={selected} onClose={() => setSelected(null)} />}

      <ItemForm onAdd={addItem} />
    </div>
  );
}