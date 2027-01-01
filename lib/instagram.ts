import { cached, Cooldown, requireOK } from './remote'

export type Photograph = { src: string; alt: string; href: string; date: string }

type Media = { media_type?: string; media_url?: string; alt_text?: string }
type Post = Media & {
  id?: string; username?: string; permalink?: string; timestamp?: string
  children?: { data?: Media[] }
}

const fields = 'media_type,media_url,alt_text'
const dateLabel = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })

function imageUrl(item: Media) {
  const src = item?.media_url
  if (item?.media_type !== 'IMAGE' || typeof src !== 'string' || !URL.canParse(src)) return null
  const url = new URL(src)
  if (url.protocol !== 'https:' || url.username || url.password || url.port || url.hash ||
      !/^(?:[a-z0-9-]+\.)+(?:cdninstagram\.com|fbcdn\.net)$/.test(url.hostname) ||
      url.pathname === '/' || [...url.searchParams.keys()].some(k => k.toLowerCase() === 'access_token')) return null
  return url.href
}

function photograph(post: Post, handle: string): Photograph | null {
  if (post?.username !== undefined &&
      (typeof post.username !== 'string' || post.username.toLowerCase() !== handle)) return null
  if (typeof post?.permalink !== 'string' || !URL.canParse(post.permalink)) return null
  const link = new URL(post.permalink)
  const path = /^\/(?:([\w.]+)\/)?p\/([\w-]+)\/?$/.exec(link.pathname)
  if (!path || (path[1] && path[1].toLowerCase() !== handle) ||
      !['https://www.instagram.com', 'https://instagram.com'].includes(link.origin) ||
      link.username || link.password) return null

  // Require an explicit zone and reject normalized dates such as February 30.
  if (typeof post.timestamp !== 'string' ||
      !/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:?\d\d)$/.test(post.timestamp)) return null
  const time = Date.parse(post.timestamp)
  if (!Number.isFinite(time) || time > Date.now()) return null
  const date = post.timestamp.slice(0,10)
  if (!new Date(date).toISOString().startsWith(date)) return null

  // Carousel children have their own alt text but share the parent post link.
  const items = post.media_type === 'CAROUSEL_ALBUM' ? post.children?.data : [post]
  if (!Array.isArray(items)) return null
  for (const item of items) {
    const src = imageUrl(item)
    if (!src) continue
    const alt = typeof item.alt_text === 'string' ? item.alt_text.trim() : ''
    return {
      src, alt: alt || `Photo by @${handle} on ${dateLabel.format(time)}`,
      href: `https://www.instagram.com/p/${path[2]}/`, date: new Date(time).toISOString(),
    }
  }
  return null
}

export function instagramReader(handle: string, accessToken: () => string | undefined, request = fetch) {
  const expected = handle.toLowerCase()
  return cached(async () => {
    const token = accessToken()?.trim()
    if (!token || !/^[a-z0-9._]{1,30}$/.test(expected)) return null

    async function get(path: string, params: Record<string, string>) {
      const response = await request('https://graph.instagram.com/v27.0/' + path + '?' + new URLSearchParams(params), {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000),
      })
      if (!response.ok && response.headers.has('retry-after')) throw new Cooldown(response)
      requireOK(response)
      if (response.status === 204) return null
      const result = await response.json()
      return result?.error ? null : result
    }

    const owner = await get('me', { fields: 'user_id,username' })
    if (typeof owner?.username !== 'string' || owner.username.toLowerCase() !== expected ||
        typeof owner.user_id !== 'string' || !/^\d+$/.test(owner.user_id)) return null
    const feed = await get(owner.user_id + '/media', {
      fields: `id,username,permalink,timestamp,${fields},children{${fields}}`, limit: '24',
    })
    if (!Array.isArray(feed?.data)) return null

    const posts = new Map<string, Photograph>()
    for (const post of feed.data) {
      const photo = photograph(post, expected)
      if (photo && (posts.get(photo.href)?.date ?? '') < photo.date) posts.set(photo.href, photo)
    }
    if (!posts.size) return null
    return [...posts.values()].sort((a,b) => b.date.localeCompare(a.date)).slice(0,6)
  }, () => 15 * 60 * 1000)
}
