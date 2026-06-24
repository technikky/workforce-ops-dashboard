import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * A typed `useState` that transparently persists to localStorage.
 *
 * - Reads the initial value synchronously on mount (falling back to
 *   `initialValue` when nothing is stored or parsing fails).
 * - Writes back on every change.
 * - Accepts a functional updater, just like `useState`.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const initialRef = useRef(initialValue)

  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialRef.current
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? (JSON.parse(stored) as T) : initialRef.current
    } catch {
      return initialRef.current
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage may be full or unavailable (e.g. private mode) — fail soft.
    }
  }, [key, value])

  const set = useCallback((next: T | ((prev: T) => T)) => {
    setValue(next)
  }, [])

  return [value, set] as const
}
