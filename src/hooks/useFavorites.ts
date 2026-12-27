import { useState } from 'react'

const KEY = 'sadaka-favorites'

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const data = JSON.parse(raw)
      if (Array.isArray(data)) return data.filter((x) => typeof x === 'string')
    }
  } catch {
    // لو البيانات بايظة نبدأ بقايمة فاضية
  }
  return []
}

export function useFavorites() {
  const [ids, setIds] = useState<string[]>(read)

  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
    localStorage.setItem(KEY, JSON.stringify(next))
    setIds(next)
  }

  function isFavorite(id: string) {
    return ids.includes(id)
  }

  return { ids, isFavorite, toggle }
}