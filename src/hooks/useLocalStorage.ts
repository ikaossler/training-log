import { useState, useEffect } from 'react'

export function useLocalStorage(key: string, initialValue: string) {
  const [value, setValue] = useState<string>(
    () => localStorage.getItem(key) ?? initialValue
  )

  useEffect(() => {
    localStorage.setItem(key, value)
  }, [key, value])

  return [value, setValue] as const
}