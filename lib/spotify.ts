import { cached, Cooldown, requireOK } from './remote'
import { type readOwner, saveOwner } from './spotify-store'

export type Song = {
  title: string
  artists: string
  url: string
  cover: string | null
  playedAt: string | null
}

export type MusicTrack = Song & { nowPlaying?: Pick<Song, 'title' | 'artists' | 'url'> }

type Track = {
  type?: string; id?: string; name?: string; is_local?: boolean; is_playable?: boolean
  artists?: { name?: string }[]
  external_urls?: { spotify?: string }
  album?: { images?: { url?: string }[] }
}

function song(item: Track | undefined, playedAt: string | null): Song | null {
  if (item?.type !== 'track' || item.is_local || item.is_playable === false ||
      typeof item.name !== 'string' || !item.name.trim() || !Array.isArray(item.artists)) return null
  const url = item.external_urls?.spotify
  if (typeof url !== 'string' || !/^https:\/\/open\.spotify\.com\/track\/[a-zA-Z0-9]{22}$/.test(url) ||
      !url.endsWith('/' + item.id)) return null
  const artists = item.artists.map(a => typeof a?.name === 'string' && a.name.trim()).filter(Boolean).join(', ')
  if (!artists) return null
  const images = item.album?.images
  const cover = Array.isArray(images) ? images.find(image =>
    typeof image?.url === 'string' && /^https:\/\/i\.scdn\.co\/image\/[a-zA-Z0-9]+$/.test(image.url))?.url : null
  return { title: item.name, artists, url, cover: cover ?? null, playedAt }
}

function lastPlayed(history: { items?: {played_at?: string; track?: Track}[] } | null) {
  const last = history?.items?.[0]
  if (typeof last?.played_at !== 'string' || !/^\d{4}-\d\d-\d\dT/.test(last.played_at)) return null
  const timestamp = Date.parse(last.played_at)
  if (!Number.isFinite(timestamp) || timestamp > Date.now()) return null
  return song(last.track, new Date(timestamp).toISOString())
}

type Grant = NonNullable<ReturnType<typeof readOwner>>
type Playback = { song: MusicTrack; lifetime: number }

export function musicReader(owner: () => Grant | null, request = fetch, persist = saveOwner) {
  let token = ''
  let expires = 0
  let rotated = ''
  let grant: Grant | null = null
  let resumeAfter = 0

  async function refresh(auth: Grant) {
    const body = new URLSearchParams({ grant_type:'refresh_token', refresh_token: rotated || auth.refreshToken })
    const headers = new Headers()
    if (auth.secret) {
      headers.set('Authorization', 'Basic ' + Buffer.from(auth.clientId + ':' + auth.secret).toString('base64'))
    } else {
      body.set('client_id', auth.clientId)
    }
    const response = await request('https://accounts.spotify.com/api/token', {
      method:'POST', headers, body, redirect:'error', signal:AbortSignal.timeout(8000), cache:'no-store',
    })
    requireOK(response)
    const data = await response.json()
    if (!data.access_token || !(data.expires_in > 0)) throw new Error('No access token')
    if (data.refresh_token && data.refresh_token !== auth.refreshToken) {
      rotated = data.refresh_token
      if (auth.local) {
        persist({ clientId: auth.clientId, userId: auth.userId, refreshToken: rotated })
        grant = { ...auth, refreshToken: rotated }
      }
    }
    // The local helper verifies the account before storing its grant. Manually
    // configured hosts need the same check before any playback can be shared.
    if (!auth.local) {
      const me = await request('https://api.spotify.com/v1/me', {
        headers: { Authorization: 'Bearer ' + data.access_token },
        cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000),
      })
      requireOK(me)
      if ((await me.json()).id !== auth.userId) throw new Error('Unexpected account')
    }
    token = data.access_token
    expires = Date.now() + (data.expires_in - 60) * 1000
  }

  async function load(): Promise<Playback | null> {
    if (Date.now() < resumeAfter) return null
    const auth = owner()
    if (!auth) return null
    if (grant?.refreshToken !== auth.refreshToken || grant.clientId !== auth.clientId ||
        grant.userId !== auth.userId || grant.local !== auth.local) {
      token = ''
      rotated = ''
      grant = auth
    }
    if (!token || Date.now() >= expires) await refresh(auth)
    let retried = false
    async function player(path: string) {
      const send = () => request('https://api.spotify.com/v1/me/player/' + path, {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000),
      })
      try {
        let response = await send()
        if (response.status === 401 && !retried) {
          retried = true
          token = ''
          await refresh(grant!)
          response = await send()
        }
        if (response.status === 401) token = ''
        requireOK(response)
        return response.status === 204 ? null : await response.json()
      } catch (error) {
        // A missing scope or a temporary failure may affect only one endpoint.
        if (!token || error instanceof Cooldown) throw error
        return null
      }
    }

    // Only history can establish the last play time, even during a new song.
    const previous = lastPlayed(await player('recently-played?limit=1'))
    const current = await player('currently-playing').catch(error => {
      if (!(error instanceof Cooldown) || !previous || !token) throw error
      // Keep this confirmed play for at most one minute, then respect any
      // remaining cooldown without displaying stale data or calling Spotify.
      resumeAfter = Date.now() + error.wait
      return null
    })
    if (current?.is_playing === true && current.currently_playing_type === 'track') {
      const track = song(current.item, null)
      const remaining = current.item?.duration_ms - current.progress_ms
      if (track && !(remaining <= 0)) {
        const lifetime = Number.isFinite(remaining) ? Math.min(60000, remaining) : 60000
        if (!previous) return {song:track, lifetime}
        const { title, artists, url } = track
        return { song:{...previous, nowPlaying:{ title, artists, url }}, lifetime }
      }
    }
    return previous ? { song:previous, lifetime:60000 } : null
  }

  const read = cached(load, result => result.lifetime)
  return async () => {
    const { data, refreshIn } = await read()
    return { data: data?.song ?? null, refreshIn }
  }
}
