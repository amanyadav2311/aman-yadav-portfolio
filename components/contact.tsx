'use client'

import { useEffect, useRef, useState } from 'react'
import { Glyph } from './glyph'
import s from './contact.module.css'

export function ContactEmail({ email }: { email: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready')
  const field = useRef<HTMLInputElement>(null)
  const reset = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(reset.current), [])
  useEffect(() => {
    if (state === 'manual') {
      field.current?.focus()
      field.current?.select()
    }
  }, [state])

  async function copy() {
    clearTimeout(reset.current)
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
      reset.current = setTimeout(() => setState('ready'), 2500)
    } catch {
      setState('manual')
      field.current?.focus()
      field.current?.select()
    }
  }

  return <>
    <div className={s.email}>
      <a href={'mailto:' + email}><Glyph name="mail" size={19}/>{email}</a>
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        <Glyph name={state === 'copied' ? 'check' : 'copy'} size={18}/>
        {state === 'copied' && <span aria-hidden="true">Copied</span>}
      </button>
    </div>
    <p role="status" className={state === 'manual' ? s.hint : 'visually-hidden'}>
      {state === 'copied' && 'Email address copied.'}
      {state === 'manual' && 'Copy the selected address with Ctrl+C, ⌘C or the touch menu.'}
    </p>
    {state === 'manual' && <input ref={field} aria-label="Email address to copy" className={s.field}
      value={email} readOnly onClick={e => e.currentTarget.select()}/>}
  </>
}
