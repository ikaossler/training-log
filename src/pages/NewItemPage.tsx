import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useSaveItem } from '../hooks/useSaveItem'

function NewItemPage() {
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [rating, setRating] = useState(1)
  const [notes, setNotes] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  const navigate = useNavigate()
  const { createItem, isSaving, error } = useSaveItem()

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const created = await createItem({
      title,
      subtitle,
      category,
      status,
      rating: status === 'Want to try' ? null : rating,
      notes,
      imageUrl,
    })
    if (created) {
      navigate(`/items/${created.id}`)
    }
  }

  return (
    <>
      <Link to="/" className="back-link">← All training</Link>
      <h1 className="hero">Add training</h1>
      <p className="intro">Something you want to try, do now, or have done before.</p>

      <form onSubmit={handleSubmit}>
        {isSaving && <p className="message">Saving...</p>}
        {error && <p className="error">{error}</p>}

        <label>
          Training
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>

        <label>
          Where
          <select value={subtitle} onChange={(event) => setSubtitle(event.target.value)}>
            <option value="">Choose where</option>
            <option value="At home">At home</option>
            <option value="Gym">Gym</option>
            <option value="Outdoors">Outdoors</option>
            <option value="Class / Studio">Class / Studio</option>
            <option value="Pool">Pool</option>
            <option value="Online">Online</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label>
          Type
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Choose a type</option>
            <option value="Strength">Strength</option>
            <option value="Cardio">Cardio</option>
            <option value="Flexibility">Flexibility</option>
          </select>
        </label>

        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">Choose a status</option>
            <option value="Want to try">Want to try</option>
            <option value="Active">Active</option>
            <option value="Paused">Paused</option>
            <option value="Quit">Quit</option>
          </select>
        </label>

        {status !== 'Want to try' && (
          <label>
            How much do you like it? (1–5)
            <input type="number" min="1" max="5" value={rating} onChange={(event) => setRating(Number(event.target.value))} />
          </label>
        )}

        <label>
          Notes
          <input value={notes} onChange={(event) => setNotes(event.target.value)} />
        </label>

        <label>
          Image URL (optional)
          <input value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} />
        </label>

        <button type="submit">Add training</button>
      </form>
    </>
  )
}

export default NewItemPage