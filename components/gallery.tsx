'use client'

import { useRef, useState } from 'react'
import type { Photograph } from '@/lib/instagram'
import { Section } from './ui'
import { Glyph } from './glyph'
import { useFeed } from './use-feed'
import s from './gallery.module.css'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const formatDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })

function Posted({ date }: { date: string }) {
  return <time dateTime={date}>{formatDate.format(new Date(date))}</time>
}

function Instagram() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <rect x="2" y="2" width="20" height="20" rx="5.7"/>
    <circle cx="12" cy="12" r="4.6"/>
    <circle cx="18" cy="6.2" r="1.3" fill="currentColor" stroke="none"/>
  </svg>
}

function Camera() {
  return <svg aria-hidden="true" viewBox="0 0 44 26" width="88" height="52" shapeRendering="crispEdges">
    <path fill="var(--tint)" d="M4 21h34v2H4zm4 2h23v1H8z"/>
    <path fill="#141e38" d="M10 4h6v2h3V4h2V3h9v1h2v2h3v1h1v14h-1v1H8v-1H7V7h1V6h2z"/>
    <path fill="#79a4ff" d="M8 7h27v3H8zm0 12h27v2H8zm12-14h2V4h7v1h2v1H20z"/>
    <path fill="#c6dcff" d="M9 7h25v1H9zm0 12h25v1H9zm13-15h7v1h-7z"/>
    <path fill="#345fea" d="M8 11h27v7H8z"/>
    <path fill="#213f93" d="M8 17h27v1H8zm24-6h3v7h-3z"/>
    <path fill="#141e38" d="M10 9h4v1h1v9h-5zM20 7h8v1h2v2h1v2h1v5h-1v2h-2v2h-9v-1h-2v-2h-1v-7h1V9h2z"/>
    <path fill="#536783" d="M11 10h3v7h-3z"/>
    <path fill="#ff9856" d="M11 5h4v1h-4zm4 3h2v1h-2z"/>
    <path fill="#deebff" d="M21 8h6v1h2v2h1v2h1v3h-1v2h-2v2h-7v-1h-2v-2h-1v-5h1v-2h2z"/>
    <path fill="#141e38" d="M22 9h4v1h2v2h1v1h1v3h-1v2h-2v1h-5v-1h-2v-2h-1v-3h1v-2h2z"/>
    <path fill="#476fff" d="M22 11h4v1h1v1h1v3h-2v1h-4v-1h-1v-3h1z"/>
    <path fill="#172858" d="M24 12h2v1h1v2h-1v1h-3v-1h-1v-2h2z"/>
    <path fill="white" d="M22 11h2v2h-2zm3 3h1v1h-1zm-1-9h4v1h-4z"/>
    <path fill="var(--apricot)" d="M38 1h1v2h2v1h-2v2h-1V4h-2V3h2zM4 12h1v3H4zm-1 1h3v1H3z"/>
    <path fill="var(--accent)" d="M3 4h2v1H3zm2 1h1v1H5zm35 8h1v1h-1zm-2 4h1v1h-1z"/>
  </svg>
}

// Decorative pixel prints inspired by Aman’s dusk skies. These are never gallery posts.
function Prints() {
  return <span className={s.prints} aria-hidden="true">
    <svg viewBox="0 0 64 60" shapeRendering="crispEdges">
      <defs>
        <linearGradient id="blue-hour" x2="0" y2="1">
          <stop stopColor="#0a1634"/><stop offset=".45" stopColor="#343f69"/>
          <stop offset=".8" stopColor="#b787a6"/><stop offset="1" stopColor="#ffd6bb"/>
        </linearGradient>
      </defs>
      <path fill="url(#blue-hour)" d="M0 0h64v60H0z"/>
      <path fill="#ffeac0" d="M12 10h2v4h2v2h4v-1h2v-2h1v4h-2v1h-6v-1h-2v-2h-1z"/>
      <path fill="#fff5d7" d="M28 9h1v1h-1zM5 27h1v1H5zm37-9h1v1h-1zM50 6h2v2h-2zM8 6h1v1H8zM32 26h1v1h-1z"/>
      <path fill="#bc8ca9" d="M64 17v23H17v-2h9v-2h5v-3h5v-2h3v-3h5v-1h6v-3h3v-3h4v-2h4v-2z"/>
      <path fill="#e9abba" d="M64 23v22H11v-3h9v-2h6v-1h7v-3h4v-3h6v-2h7v-2h8v-4h3v-2zM9 39h6v1H9z"/>
      <path fill="#ffd8c4" d="M64 34v26H0v-9h9v-2h5v-2h7v-1h7v-3h6v-2h9v-2h3v-2h9v-2h6v-1z"/>
      <path fill="#ad7b94" d="M0 52h5v1h4v2h5v-3h3v-2h7v2h4v3h8v2h3v3H0z"/>
    </svg>
    <svg viewBox="0 0 64 60" shapeRendering="crispEdges">
      <defs>
        <linearGradient id="evening" x2="0" y2="1">
          <stop stopColor="#394560"/><stop offset=".56" stopColor="#b19089"/>
          <stop offset=".84" stopColor="#ff8653"/><stop offset="1" stopColor="#f35c41"/>
        </linearGradient>
      </defs>
      <path fill="url(#evening)" d="M0 0h64v60H0z"/>
      <path fill="#ffdb8a" d="M20 43h6v2h2v6H18v-6h2z"/>
      <path fill="#171a2c" d="M0 43h4v-3h6v2h3v4h5v2h9v-2h4v-3h4v1h6v-3h6v2h4v-5h5v-2h8v24H0z"/>
      <path fill="#101522" d="M0 0h64v8h-6v3h-4v-1h-6v4h-3v-4h-4V7h-4v2h-6V6h-7v6h8v4h4v4h-6v-3h-7v2h-4v-4h-6v4h3v4h-5v4H7v-5H0zM32 21h2v3h-2zm19-8h3v4h-3zM4 28h3v2H4zM41 21h2v2h2v2h2v2h-1v8h-2v2h-1v15h-2V37h-1v-2h-2v-8h-1v-2h2v-2h2zM14 34h2v2h2v6h-2v11h-2V42h-2v-6h2z"/>
      <path fill="#ffa53c" d="M39 27h6v7h-6zM13 37h4v4h-4z"/>
      <path fill="#fff3a5" d="M40 27h4v6h-4zM14 37h2v3h-2zM4 46h2v2H4zm29-2h2v2h-2zm22 1h2v2h-2z"/>
    </svg>
    <Camera/>
  </span>
}

type Album = { photos: Photograph[]; index: number }

export function Gallery({ profile }: { profile: string }) {
  const posts = useFeed<Photograph[]>('/api/photography')
  const [missing, setMissing] = useState<string[]>([])
  // Keep the sequence and the original focus target stable across background refreshes.
  const [album, setAlbum] = useState<Album>()
  const viewer = useRef<HTMLDialogElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const photos = album?.photos ?? posts?.filter(post => !missing.includes(post.src)) ?? []
  const active = album && photos[album.index]
  const handle = '@' + new URL(profile).pathname.split('/')[1]

  function move(by: number) {
    setAlbum(current => current && {
      ...current, index: (current.index + by + current.photos.length) % current.photos.length,
    })
  }
  function failed(src: string) {
    setMissing(previous => [...previous.filter(url => url !== src).slice(-5), src])
    if (src === active?.src) viewer.current?.close()
  }

  const account = <a href={profile} className={s.account} {...external}>
    <Instagram/>{handle}<Glyph name="external" size={14}/>
  </a>
  return <Section id="gallery" index="06" title="Photography" action={photos.length ? account : undefined}>
    {photos.length === 0 ?
      <a href={profile} className={s.invite} {...external}>
        <span>
          <strong>Photos from my travels</strong>
          <span className={s.handle}><Instagram/>{handle}<Glyph name="external" size={14}/></span>
        </span>
        <Prints/>
      </a> :
      <div className={s.grid}>
        {photos.map((photo, index) => <figure key={photo.href}>
          <button type="button" aria-haspopup="dialog" aria-label={'Open photo ' + (index + 1) + ', ' + photo.alt}
            onClick={event => {
              event.currentTarget.focus({ preventScroll: true })
              setAlbum({ photos, index })
              viewer.current?.showModal()
            }}>
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"
              referrerPolicy="no-referrer" onError={() => failed(photo.src)}/>
            <span className={s.expand}><Glyph name="expand" size={15}/></span>
          </button>
          <figcaption>
            <a href={photo.href} {...external}>
              <span className="visually-hidden">Instagram post from </span>
              <Posted date={photo.date}/><Glyph name="external" size={13}/>
            </a>
          </figcaption>
        </figure>)}
      </div>}

    <dialog ref={viewer} className={s.viewer} aria-label="Photo viewer"
      onClose={() => { swipe.current = null; setAlbum(undefined) }}
      onClick={event => { if (event.currentTarget === event.target) viewer.current?.close() }}
      onKeyDown={event => {
        if (album && (event.key === 'Home' || event.key === 'End')) {
          event.preventDefault()
          setAlbum({ photos, index: event.key === 'Home' ? 0 : photos.length - 1 })
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}>
      <div className={s.controls}>
        <span aria-live="polite">{album && <>Photo {album.index + 1} of {photos.length}</>}</span>
        {photos.length > 1 && <>
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><Glyph name="up" size={18}/></button>
          <button type="button" aria-label="Next photo" onClick={() => move(1)}><Glyph name="up" size={18}/></button>
        </>}
        <button type="button" aria-label="Close viewer" onClick={() => viewer.current?.close()}><Glyph name="close" size={20}/></button>
      </div>
      {active && <>
        <div className={s.stage}
          onTouchStart={({touches}) => {
            swipe.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
          }}
          onTouchCancel={() => { swipe.current = null }}
          onTouchEnd={({changedTouches}) => {
            const start = swipe.current
            swipe.current = null
            if (!start || !changedTouches.length) return
            const dx = changedTouches[0].clientX - start.x
            const dy = changedTouches[0].clientY - start.y
            if (Math.abs(dx) > Math.max(44, 1.5 * Math.abs(dy))) move(dx < 0 ? 1 : -1)
          }}>
          <img key={active.src} src={active.src} alt={active.alt} referrerPolicy="no-referrer"
            draggable={false} onError={() => failed(active.src)}/>
        </div>
        {photos.length > 1 && <div className={s.strip} role="group" aria-label="Choose photo">
          {photos.map((photo, index) => <button key={photo.href} type="button"
            aria-label={'Show photo ' + (index + 1)} aria-pressed={index === album.index}
            onClick={() => setAlbum({ photos, index })}>
            <img src={photo.src} alt="" referrerPolicy="no-referrer"/>
          </button>)}
        </div>}
        <div className={s.details}>
          <Posted date={active.date}/>
          <a href={active.href} {...external}>View on Instagram <Glyph name="external" size={15}/></a>
        </div>
      </>}
    </dialog>
  </Section>
}
