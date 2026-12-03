import { useState, useEffect } from 'react'
import { API_URL } from '../config'
import type { Item } from '../types'
import ItemCard from '../components/ItemCard'
import StatusFilter from '../components/StatusFilter'

function HomePage() {
  const [items, setItems] = useState<Item[]>([])
  const [status, setStatus] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchItems() {
      setIsLoading(true)
      setError('')
      try {
        let url = `${API_URL}/items`
        if (status !== '') {
          url = `${API_URL}/items?status=${status}`
        }
        const response = await fetch(url)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message)
        }

        setItems(data)
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Something went wrong')
      } finally {
        setIsLoading(false)
      }
    }

    fetchItems()
  }, [status])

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