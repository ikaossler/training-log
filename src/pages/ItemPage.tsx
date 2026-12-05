import { useParams, Link, useNavigate } from 'react-router'
import type { Item } from '../types'
import { useItem } from '../hooks/useItem'
import { useSaveItem } from '../hooks/useSaveItem'
import CategoryIcon from '../components/CategoryIcon'

const STATUSES = ['Want to try', 'Active', 'Paused', 'Quit']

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
        <Link to="/" className="back-link">← All training</Link>
        <p className="error">{loadError}</p>
      </>
    )
  }

  if (!item) {
    return <p className="message">Loading...</p>
  }

  const statusClass = item.status.toLowerCase().split(' ').join('-')
  const rating = item.rating ?? 0

  return (
    <>
      <Link to="/" className="back-link">← All training</Link>

      <article className="item-page">
        {item.imageUrl && <img className="item-image" src={item.imageUrl} alt={item.title} />}

        <div className={`item-top is-${statusClass}`}>
          <div>
            <span className={`badge status-${statusClass}`}>{item.status}</span>
            <h2>{item.title}</h2>
          </div>
          <div className="item-icon">
            <CategoryIcon category={item.category} size={36} />
          </div>
        </div>

        <div className="item-body">
          {saveError && <p className="error">{saveError}</p>}

          <div className="info-grid">
            <div className="info-box">
              <span>Where</span>
              <span>{item.subtitle || '–'}</span>
            </div>
            <div className="info-box">
              <span>Type</span>
              <span>{item.category || '–'}</span>
            </div>
          </div>

          <div className="section">
            <span className="section-label">Status</span>
            <div className="segmented">
              {STATUSES.map((status) => (
                <button
                  key={status}
                  className={item.status === status ? 'selected' : ''}
                  onClick={() => handleEdit({ status })}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {item.status !== 'Want to try' && (
            <div className="section">
              <span className="section-label">How much do you like it?</span>
              <div className="rating-picker">
                {[1, 2, 3, 4, 5].map((step) => (
                  <button
                    key={step}
                    aria-label={`Rate ${step}`}
                    className={step <= rating ? 'filled' : ''}
                    onClick={() => handleEdit({ rating: step })}
                  ></button>
                ))}
              </div>
              <span className="section-label">
                {item.rating ? `${item.rating} of 5. Tap a bar to change.` : 'Not rated yet. Tap a bar to rate.'}
              </span>
            </div>
          )}

          {item.notes && (
            <div className="section">
              <span className="section-label">Notes</span>
              <p className="notes">{item.notes}</p>
            </div>
          )}

          <div className="danger-zone">
            <button className="danger-button" onClick={handleDelete}>Delete training</button>
          </div>
        </div>
      </article>
    </>
  )
}

export default ItemPage