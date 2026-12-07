import { useEffect, useRef, useState } from 'react'

/**
 * Runs an async fetcher whenever deps change, exposing loading/error/data.
 * fetcher: () => Promise<any>
 */
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    setLoading(true)
    setError(null)
    fetcher()
      .then((result) => {
        if (alive.current) setData(result)
      })
      .catch((err) => {
        if (alive.current) setError(err.message || 'Something went wrong.')
      })
      .finally(() => {
        if (alive.current) setLoading(false)
      })
    return () => {
      alive.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error }
}
