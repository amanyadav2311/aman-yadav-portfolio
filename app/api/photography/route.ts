import profile from '@/profile.json'
import { instagramReader } from '@/lib/instagram'
import { publicResponse } from '@/lib/remote'

const handle = /^https:\/\/(?:www\.)?instagram\.com\/([a-z0-9._]{1,30})\/?$/i.exec(profile.links.photography)?.[1] ?? ''
const read = instagramReader(handle, () => process.env.INSTAGRAM_ACCESS_TOKEN)

export async function GET() {
  if (!handle || process.env.INSTAGRAM_DISABLED === 'true' || !process.env.INSTAGRAM_ACCESS_TOKEN?.trim()) {
    return publicResponse({ data: null, refreshIn: 3600000 })
  }
  return publicResponse(await read())
}
