'use client'

import { useEffect, useState } from 'react'
import { Glyph } from './glyph'
import s from './theme-picker.module.css'

const modes = ['light', 'system', 'dark'] as const
type Mode = typeof modes[number]
const normalize = (s?: string | null): Mode => s === 'light' || s === 'dark' ? s : 'system'

export function ThemePicker() {
  const [mode, setMode] = useState<Mode>('system')

  function apply(choice: Mode) {
    document.documentElement.dataset.theme = choice
    setMode(choice)
  }

  useEffect(() => {
    setMode(normalize(document.documentElement.dataset.theme))
    function sync(e: StorageEvent) {
      if (e.key === 'aman-theme' || e.key === null) apply(normalize(e.newValue))
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function select(choice: Mode) {
    apply(choice)
    try { localStorage.setItem('aman-theme', choice) } catch { /* Session-only preference. */ }
  }

  return <fieldset className={s.picker}>
    <legend className="visually-hidden">Color theme</legend>
    {modes.map(option => {
      const label = option[0].toUpperCase() + option.slice(1)
      return <label key={option} title={label + ' theme'}>
        <input type="radio" name="theme" className="visually-hidden" aria-label={label}
          checked={mode === option} onChange={() => select(option)} />
        <span><Glyph name={option} size={17} /></span>
      </label>
    })}
  </fieldset>
}
