// Share in-flight work and cache only the projected public data, per server process.
type Result<T> = { data: T | null; expires: number }
export class Cooldown extends Error {
  wait: number
  constructor(response: Response) {
    super('Upstream rate limit')
    const header = response.headers.get('retry-after')
    const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000
    const ms = header ? (/^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - Date.now())
      : reset - Date.now()
    this.wait = Number.isFinite(ms) && ms > 0 ? ms : 60000
  }
}

export function requireOK(response: Response) {
  if (response.status === 429 ||
      (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0')) {
    throw new Cooldown(response)
  }
  if (!response.ok) throw new Error('Upstream unavailable')
}

export function cached<T>(load: () => Promise<T | null>, lifetime: (data: T) => number) {
  let last: Result<T> | undefined
  let pending: Promise<Result<T>> | undefined

  async function update(): Promise<Result<T>> {
    try {
      const data = await load()
      return { data, expires: Date.now() + (data === null ? 60000 : lifetime(data)) }
    } catch (error) {
      return { data: null, expires: Date.now() + (error instanceof Cooldown ? error.wait : 60000) }
    }
  }

  return async () => {
    if (!last || Date.now() >= last.expires) {
      pending ??= update()
      last = await pending
      pending = undefined
    }
    return { data: last.data, refreshIn: Math.max(0, last.expires - Date.now()) }
  }
}

export function publicResponse(result: unknown) {
  return Response.json(result, { headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' } })
}
