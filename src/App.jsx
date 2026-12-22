import { useEffect, useState } from 'react'
import FeedbackForm from './FeedbackForm.jsx'
import FeedbackList from './FeedbackList.jsx'

const KEY = 'feedback-items'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export default function App() {
  const [items, setItems] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const addFeedback = (entry) =>
    setItems([{ ...entry, id: Date.now(), date: new Date().toLocaleString() }, ...items])

  const deleteFeedback = (id) => setItems(items.filter((item) => item.id !== id))

  return (
    <main>
      <h1>Tell us how we did</h1>
      <FeedbackForm onAdd={addFeedback} />
      <FeedbackList items={items} onDelete={deleteFeedback} />
    </main>
  )
}
