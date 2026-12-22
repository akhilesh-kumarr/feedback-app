export default function FeedbackList({ items, onDelete }) {
  if (items.length === 0) return <p>No feedback yet. Be the first to add some.</p>

  const average = items.reduce((sum, i) => sum + i.rating, 0) / items.length

  return (
    <section>
      <h2>
        {average.toFixed(1)} ★ from {items.length} response{items.length > 1 ? 's' : ''}
      </h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <div className="stars">{'★'.repeat(item.rating) + '☆'.repeat(5 - item.rating)}</div>
            <p>{item.comment}</p>
            <small>{item.name}, {item.date}</small>
            <button className="delete" onClick={() => onDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
