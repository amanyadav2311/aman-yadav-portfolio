import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { createCipheriv, createDecipheriv, randomBytes, randomUUID } from 'node:crypto'
import { join } from 'node:path'

export type Owner = { clientId: string; refreshToken: string; userId: string }
const directory = join(process.cwd(), '.private')
const file = join(directory, 'spotify.json')
const keyFile = join(directory, 'spotify.key')

function key() {
  try {
    return readFileSync(keyFile)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
    const bytes = randomBytes(32)
    writeFileSync(keyFile, bytes, { flag: 'wx', mode: 0o600 })
    return bytes
  }
}

// Keep the local grant outside public/, Next's build output and source control.
export function saveOwner(owner: Owner) {
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key(), iv)
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(owner), 'utf8'), cipher.final()])
  const sealed = { iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64'), data: encrypted.toString('base64') }
  const temp = join(directory, randomUUID() + '.tmp')
  writeFileSync(temp, JSON.stringify(sealed), { flag: 'wx', mode: 0o600 })
  renameSync(temp, file)
}

export function clearOwner() {
  rmSync(file, { force: true })
  rmSync(keyFile, { force: true })
}

export function readOwner(userId: string) {
  if (process.env.SPOTIFY_DISABLED === 'true') return null
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim()
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN?.trim()
  if (clientId && refreshToken) {
    return { clientId, refreshToken, userId, secret: process.env.SPOTIFY_CLIENT_SECRET?.trim(), local: false }
  }
  try {
    const sealed = JSON.parse(readFileSync(file, 'utf8'))
    const opener = createDecipheriv('aes-256-gcm', readFileSync(keyFile), Buffer.from(sealed.iv, 'base64'))
    opener.setAuthTag(Buffer.from(sealed.tag, 'base64'))
    const plain = Buffer.concat([opener.update(Buffer.from(sealed.data, 'base64')), opener.final()])
    const data: Owner = JSON.parse(plain.toString('utf8'))
    if (data.userId === userId && data.clientId && data.refreshToken) {
      return { ...data, local: true, secret: undefined }
    }
  } catch { /* A missing or invalid grant leaves only the profile link. */ }
  return null
}

export function saveVerified(owner: Owner) {
  if (process.env.SPOTIFY_DISABLED === 'true' ||
      (process.env.SPOTIFY_CLIENT_ID?.trim() && process.env.SPOTIFY_REFRESH_TOKEN?.trim())) return false
  saveOwner(owner)
  const saved = readOwner(owner.userId)
  return !!saved?.local && saved.clientId === owner.clientId && saved.refreshToken === owner.refreshToken
}

// A local operator can open a short setup window on one private HTTPS preview.
// Only the public client ID, approved address and expiry are persisted here.
const setupFile = join(directory, 'spotify-preview.json')
export function previewAddress(value: string) {
  const url = new URL(value)
  if (url.protocol !== 'https:' || !/^[a-z0-9]+--3000--preview\.chatgpt\.site$/.test(url.host) ||
      value !== url.origin + '/api/spotify/connect') throw new Error('Invalid private preview address')
  return url
}

export function enablePreview(clientId: string, redirect: string) {
  previewAddress(redirect)
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  writeFileSync(setupFile, JSON.stringify({clientId,redirect,expires:Date.now()+1800000}), {mode:0o600})
}

export function closePreview() {
  rmSync(setupFile, {force:true})
}

export function readPreview() {
  if (process.env.SPOTIFY_DISABLED === 'true') return null
  try {
    const {clientId,redirect,expires} = JSON.parse(readFileSync(setupFile,'utf8'))
    if (!/^[a-f0-9]{32}$/i.test(clientId) || !Number.isFinite(expires) || Date.now() >= expires) return null
    return {clientId:String(clientId), redirect:previewAddress(redirect), expires:Number(expires)}
  } catch { return null }
}
