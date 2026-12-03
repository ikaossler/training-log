import { useState, useEffect } from 'react'
import { API_URL } from '../config'
import type { Item } from '../types'

export function useItems(status: string) {
  const [items, setItems] = useState<Item[]>([])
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

  return { items, isLoading, error }
}