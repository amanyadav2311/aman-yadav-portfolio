'use client'

import { useEffect, useState } from 'react'

// Respect the server's remaining cache lifetime, even when a second visitor
// arrives near the end of a song. Never keep a "playing" label across tab sleep.
export function useFeed<T>(path: string, music = false) {
  const [data,setData] = useState<T | null>(null)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    let fallback: ReturnType<typeof setTimeout>
    let controller: AbortController | undefined
    let due = 0
    async function sync() {
      clearTimeout(timer)
      clearTimeout(fallback)
      controller?.abort()
      if (document.hidden) {
        if (music) setData(null)
        return
      }
      if (Date.now() < due && !music) {
        timer = setTimeout(sync, Math.min(due - Date.now(), 86400000))
        return
      }
      const current = new AbortController()
      controller = current
      // Keep keyboard focus and the row height stable during a normal refresh.
      // A slow response must not leave a stale track onscreen.
      if (music) fallback = setTimeout(() => setData(null), 1500)
      try {
        const signal = AbortSignal.any([current.signal, AbortSignal.timeout(45000)])
        const response = await fetch(path, { signal, cache: 'no-store' })
        if (!response.ok) throw new Error()
        const result = await response.json()
        if (current.signal.aborted) return
        setData(result.data ?? null)
        due = Date.now() + Math.max(1000, result.refreshIn || 60000)
      } catch {
        if (current.signal.aborted) return
        setData(null)
        due = Date.now() + 60000
      }
      clearTimeout(fallback)
      timer = setTimeout(sync, Math.min(due - Date.now(), 86400000))
    }
    sync()
    document.addEventListener('visibilitychange',sync)
    return () => {
      clearTimeout(timer)
      clearTimeout(fallback)
      controller?.abort()
      document.removeEventListener('visibilitychange',sync)
    }
  },[path,music])
  return data
}
