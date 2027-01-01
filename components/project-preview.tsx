'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { Glyph } from './glyph'
import s from './work.module.css'

type PreviewProps = {
  title: string
  src?: string | null
  alt?: string | null
  site?: string | null
}

export function ProjectPreview({ title, src, alt, site }: PreviewProps) {
  const viewer = useRef<HTMLDialogElement>(null)
  const [missing, setMissing] = useState(false)
  const [mode, setMode] = useState<'closed' | 'fit' | 'zoom'>('closed')
  if (!src || missing) {
    return <div className={s.fallback} aria-hidden="true">
      <svg viewBox="0 0 42 32" width="84" shapeRendering="crispEdges">
        <path fill="var(--accent)" d="M1 1h40v30H1z"/>
        <path fill="var(--paper)" d="M3 8h36v21H3zM4 3h2v2H4zm4 0h2v2H8zm4 0h2v2h-2z"/>
        <path fill="var(--accent)" d="M14 13h3v3h-3v2h-3v2h3v2h3v3h-3v-2h-3v-2H8v-4h3v-2h3zm14 0h-3v3h3v2h3v2h-3v2h-3v3h3v-2h3v-2h3v-4h-3v-2h-3z"/>
        <path fill="var(--apricot)" d="M22 12h2v5h-1v4h-2v5h-2v-5h1v-4h2z"/>
      </svg>
    </div>
  }

  const host = site ? new URL(site).hostname : ''
  function open() {
    setMode('fit')
    viewer.current?.showModal()
  }
  function unavailable() {
    viewer.current?.close()
    setMissing(true)
  }
  return <>
    <button type="button" className={s.preview} onClick={open} aria-haspopup="dialog"
      aria-label={'Preview ' + title + (host ? ' · ' + host : '')}>
      <span className={s.bar}>
        <span className={s.dots}/><span>{host || title}</span>
        <Glyph name="expand" size={15}/>
      </span>
      <span className={s.thumbnail}>
        <Image src={src} alt={alt || title} fill sizes="(max-width: 640px) 94vw, 356px"
          onError={unavailable}/>
      </span>
    </button>
    <dialog className={s.viewer} ref={viewer} aria-label={title + ' preview'}
      onClose={() => setMode('closed')}
      onClick={event => { if (event.currentTarget === event.target) viewer.current?.close() }}>
      <div className={s.controls}>
        <strong>{title}</strong>
        <button type="button" onClick={() => setMode(mode === 'zoom' ? 'fit' : 'zoom')}>
          {mode === 'zoom' ? 'Fit to screen' : 'Zoom in'}
        </button>
        <button type="button" aria-label="Close preview" onClick={() => viewer.current?.close()}>
          <Glyph name="close" size={19}/>
        </button>
      </div>
      {mode !== 'closed' && <div className={s.screen} data-zoom={mode === 'zoom'}
        tabIndex={mode === 'zoom' ? 0 : undefined} role="group" aria-label="Screenshot">
        <Image src={src} alt={alt || title} unoptimized width={1500} height={680} onError={unavailable}/>
      </div>}
    </dialog>
  </>
}
