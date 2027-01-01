import { cached, requireOK } from './remote'

export type Day = { date: string; count: number; level: number }

// GitHub returns date/level on each grid cell and the exact count on a linked tooltip.
// Reject incomplete markup instead of turning missing activity into zeroes.
export function calendar(html: string): Day[] | null {
  const counts = new Map<string, number>()
  for (const [, id, total] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[0-9,]+) contributions? on /gi)) {
    counts.set(id, total === 'No' ? 0 : Number(total.replaceAll(',', '')))
  }
  const days: Day[] = []
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1]
    const level = Number(/data-level="([0-4])"/.exec(tag)?.[1])
    const count = counts.get(/\bid="([^"]+)"/.exec(tag)?.[1] ?? '')
    if (!date || !Number.isFinite(Date.parse(date)) || !Number.isInteger(level) ||
        count === undefined || !Number.isSafeInteger(count) || (count === 0) !== (level === 0)) return null
    days.push({date, level, count})
  }

  days.sort((a,b) => a.date.localeCompare(b.date))
  const total = /([0-9,]+)\s+contributions?\s+in the last year/i.exec(html)?.[1]
  if (!total || days.length < 365 || days.length > 372 ||
      days.reduce((sum,d) => sum + d.count,0) !== Number(total.replaceAll(',',''))) return null
  if (days.some((day,i) => i > 0 && Date.parse(day.date) - Date.parse(days[i-1].date) !== 86400000)) return null
  return days
}

export function githubReader(handle: string, request = fetch) {
  return cached(async () => {
    const response = await request('https://github.com/users/' + encodeURIComponent(handle) + '/contributions', {
      headers: { 'Accept-Language':'en-US', Accept:'text/html' },
      signal: AbortSignal.timeout(12000), cache: 'no-store', redirect:'error',
    })
    requireOK(response)
    if (response.status === 204) return null
    return calendar(await response.text())
  }, () => 60 * 60 * 1000)
}
