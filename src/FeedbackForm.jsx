import { useState } from 'react'

export default function FeedbackForm({ onAdd }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!rating || !comment.trim()) {
      setError('Pick a star rating and write a comment.')
      return
    }
    onAdd({ name: name.trim() || 'Anonymous', rating, comment: comment.trim() })
    setName('')
    setRating(0)
    setComment('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name (optional)
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <fieldset>
        <legend>Rating</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            className={n <= rating ? 'star on' : 'star'}
            onClick={() => setRating(n)}
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
            aria-pressed={rating === n}
          >
            ★
          </button>
        ))}
      </fieldset>

      <label>
        Comment
        <textarea rows="4" value={comment} onChange={(e) => setComment(e.target.value)} />
      </label>

      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="send">Send feedback</button>
    </form>
  )
}
