export default function ItemDetail({ item, onClose }) {
  return (
    <div>
      <h2>Details</h2>
      <p>Name: {item.name}</p>
      <p>{`Price: $${item.price}`}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}