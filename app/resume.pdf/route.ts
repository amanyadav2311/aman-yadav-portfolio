import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export async function GET() {
  const name = 'Aman_Kumar_Yadav_Resume.pdf'
  const pdf = await readFile(join(process.cwd(), 'assets', name))
  return new Response(new Uint8Array(pdf), { headers: {
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline; filename="' + name + '"',
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    'X-Content-Type-Options': 'nosniff',
  } })
}
