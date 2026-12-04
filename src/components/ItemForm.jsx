import { useState } from 'react';
export default function ItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();               
    if (name.trim() === '') {         
      setMessage('Please enter a name.');
      return;
    }
    setMessage('');
    await onAdd(name.trim());         
    setName('');                     
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="item-name">Name</label>{' '}
      <input
        id="item-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Item name"
      />{' '}
      <button type="submit">Add</button>
      {message && <p style={{ color: 'red' }}>{message}</p>}
    </form>
  );
}