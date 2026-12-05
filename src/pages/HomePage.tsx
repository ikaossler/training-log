import { useLocalStorage } from '../hooks/useLocalStorage'
import { useItems } from '../hooks/useItems'
import ItemCard from '../components/ItemCard'
import StatusFilter from '../components/StatusFilter'
import StatusStats from '../components/StatusStats'

function HomePage() {
  const [status, setStatus] = useLocalStorage('status-filter', '')
  const { items, isLoading, error } = useItems(status)
  const { items: allItems } = useItems('')

  return (
    <>
      <h1 className="hero">What’s next<br />for your body?</h1>
      <p className="intro">
        Keep track of the training you want to try, do now, or have left behind.
      </p>
      <p className="demo-note">
        This is a shared demo, so feel free to try things out. Everyone sees the same list.
      </p>

      <StatusStats items={allItems} />
      <StatusFilter status={status} onChange={setStatus} />

      {isLoading && <p className="message">Loading items...</p>}
      {error && <p className="error">{error}</p>}

      <ul className="item-list">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </ul>
    </>
  )
}

export default HomePage