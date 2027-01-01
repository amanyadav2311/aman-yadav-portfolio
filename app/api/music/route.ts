import profile from '@/profile.json'
import { publicResponse } from '@/lib/remote'
import { musicReader } from '@/lib/spotify'
import { readOwner } from '@/lib/spotify-store'

const user = new URL(profile.links.spotify).pathname.split('/')[2]
const read = musicReader(() => readOwner(user))

export async function GET() {
  // A missing connection should not delay the first track after authorization.
  if (!readOwner(user)) return publicResponse({data:null,refreshIn:60000})
  return publicResponse(await read())
}
