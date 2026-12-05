import { useState, useEffect } from 'react'
import { API_URL } from '../config'
import type { Item } from '../types'

export function useItem(id: string | undefined) {
  const [item, setItem] = useState<Item | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchItem() {
      setError('')
      try {
        const response = await fetch(`${API_URL}/items/${id}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message)
        }

        setItem(data)
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Something went wrong')
      }
    }

    fetchItem()
  }, [id])

  return { item, setItem, error, setError }
}