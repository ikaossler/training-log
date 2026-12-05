import { useState } from 'react'
import { API_URL } from '../config'
import type { Item } from '../types'

export function useSaveItem() {
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  async function createItem(newItem: Partial<Item>) {
    setIsSaving(true)
    setError('')
    try {
      const response = await fetch(`${API_URL}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message)
      }
      return data as Item
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not save')
      return null
    } finally {
      setIsSaving(false)
    }
  }

  async function updateItem(id: string | undefined, changes: Partial<Item>) {
    setIsSaving(true)
    setError('')
    try {
      const response = await fetch(`${API_URL}/items/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message)
      }
      return data as Item
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not save')
      return null
    } finally {
      setIsSaving(false)
    }
  }

  async function deleteItem(id: string | undefined) {
    setIsSaving(true)
    setError('')
    try {
      const response = await fetch(`${API_URL}/items/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message)
      }
      return true
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not delete')
      return false
    } finally {
      setIsSaving(false)
    }
  }

  return { createItem, updateItem, deleteItem, isSaving, error }
}