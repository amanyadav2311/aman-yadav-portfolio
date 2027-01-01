import profile from '@/profile.json'
import { githubReader } from '@/lib/github'
import { publicResponse } from '@/lib/remote'

const handle = new URL(profile.links.github).pathname.split('/')[1]
const read = githubReader(handle)

export async function GET() {
  if (process.env.GITHUB_ACTIVITY_DISABLED === 'true') return publicResponse({data:null, refreshIn:3600000})
  return publicResponse(await read())
}
