import { useState } from 'react'
import { useItems } from '../hooks/useItems'
import ItemCard from '../components/ItemCard'
import StatusFilter from '../components/StatusFilter'

function HomePage() {
  const [status, setStatus] = useState('')
  const { items, isLoading, error } = useItems(status)

  return (
    <>
      {isLoading && <p>Loading items...</p>}
      {error && <p>{error}</p>}

      <StatusFilter status={status} onChange={setStatus} />

      <ul>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </ul>
    </>
  )
}

export default HomePage