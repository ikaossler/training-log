import { useParams, Link, useNavigate } from 'react-router'
import type { Item } from '../types'
import { useItem } from '../hooks/useItem'
import { useSaveItem } from '../hooks/useSaveItem'

function ItemPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { item, setItem, error: loadError } = useItem(id)
  const { updateItem, deleteItem, error: saveError } = useSaveItem()

  const handleDelete = async () => {
    const deleted = await deleteItem(id)
    if (deleted) {
      navigate('/')
    }
  }

  const handleEdit = async (changes: Partial<Item>) => {
    const updated = await updateItem(id, changes)
    if (updated) {
      setItem(updated)
    }
  }

  if (loadError && !item) {
    return (
      <>
        <p>{loadError}</p>
        <Link to="/">← Back</Link>
      </>
    )
  }

  if (!item) {
    return <p>Loading...</p>
  }

  return (
    <article>
      {saveError && <p>{saveError}</p>}
      <h2>{item.title}</h2>
      {item.imageUrl && <img src={item.imageUrl} alt={item.title} />}
      <p>Where: {item.subtitle}</p>
      <p>Type: {item.category}</p>
      <p>Status: {item.status}</p>
      <p>Rating: {item.rating ?? 'Not rated yet'}</p>
      <p>{item.notes}</p>
      <Link to="/">← Back</Link>

      <button onClick={() => handleEdit({ status: 'Active' })}>Active</button>
      <button onClick={() => handleEdit({ status: 'Paused' })}>Paused</button>
      <button onClick={() => handleEdit({ status: 'Quit' })}>Quit</button>
      <button onClick={() => handleEdit({ status: 'Want to try' })}>Want to try</button>

           {item.status !== 'Want to try' && (
        <>
          <button onClick={() => handleEdit({ rating: 1 })}>1</button>
          <button onClick={() => handleEdit({ rating: 2 })}>2</button>
          <button onClick={() => handleEdit({ rating: 3 })}>3</button>
          <button onClick={() => handleEdit({ rating: 4 })}>4</button>
          <button onClick={() => handleEdit({ rating: 5 })}>5</button>
        </>
      )}

      <button onClick={handleDelete}>Delete</button>
    </article>
  )
}

export default ItemPage