'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Developer } from './developer'
import { PixelWave } from './pixel-wave'
import { ThemePicker } from './theme-picker'
import { Network } from './profile-icons'
import { Glyph } from './glyph'
import s from './identity.module.css'

type Destination = { name: string; href: string }
type Props = { name:string; destinations:Destination[]; networks:Destination[]; about:string; personal:string; children:ReactNode; sections:ReactNode; footer:ReactNode }
const external = { target:'_blank', rel:'noopener noreferrer' }

export function LocalTime({location,zone}: {location:string; zone:string}) {
  const [time, setTime] = useState<Date>()
  useEffect(() => {
    function update() { setTime(new Date()) }
    update()
    const timer = setInterval(update, 10000)
    return () => clearInterval(timer)
  },[])
  return <span className={s.place}>
    <Glyph name="pin" size={16}/>{location}
    <time dateTime={time?.toISOString()} title={zone}>
      {time?.toLocaleTimeString('en-US',{ timeZone:zone,hour:'numeric',minute:'2-digit',hour12:true }) ?? 'IST'}
    </time>
  </span>
}

const searchable = (value: string) => value.trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()

function Search({ links, onAbout }: {links:Destination[];onAbout:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [term,setTerm] = useState('')
  const [selected,setSelected] = useState(0)
  const matches = [{name:'About Aman',href:''}, ...links].filter(item=>
    searchable(item.name).includes(searchable(term)))
  function open() {
    setTerm('')
    setSelected(0)
    dialog.current?.showModal()
    input.current?.focus()
  }
  useEffect(()=>{
    function shortcut(event:KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase()==='k') {
        if (document.querySelector('dialog[open]') && !dialog.current?.open) return
        event.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else open()
      }
    }
    window.addEventListener('keydown',shortcut)
    return ()=>window.removeEventListener('keydown',shortcut)
  },[])
  return <>
    <button className={s.searchButton} type="button" onClick={open} aria-haspopup="dialog"
      aria-label="Search links" aria-keyshortcuts="Control+k Meta+k" title="Search links (Ctrl or ⌘ K)">
      <Glyph name="search" size={18}/><span>Search</span><kbd aria-hidden="true" data-key="⌘ K"/>
    </button>
    <dialog ref={dialog} className={s.modal} aria-label="Search links" onClick={e=>{
      if(e.target===e.currentTarget) dialog.current?.close()
    }}>
      <div className={s.searchRow}>
        <Glyph name="search" size={19}/>
        <input type="search" ref={input} placeholder="Find a link…" aria-label="Find a link"
          value={term} autoComplete="off" aria-describedby="selection"
          onChange={e=>{setTerm(e.target.value);setSelected(0)}}
          onKeyDown={e=>{
            // A search input normally consumes Escape to clear its value.
            if (e.key === 'Escape') {
              e.preventDefault()
              dialog.current?.close()
              return
            }
            if (!matches.length) return
            if (e.key==='Enter') {
              e.preventDefault()
              document.getElementById('destination-'+selected)?.click()
            }
            if (e.key==='ArrowUp' || e.key==='ArrowDown') {
              e.preventDefault()
              const next=(selected+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length
              setSelected(next)
              document.getElementById('destination-'+next)?.scrollIntoView({block:'nearest'})
            }
          }}/>
        <button type="button" onClick={()=>dialog.current?.close()} aria-label="Close search"><Glyph name="close"/></button>
      </div>
      <div className={s.results}>
        <span className="visually-hidden" id="selection" role="status">{matches[selected]?.name ?? 'No matches'}</span>
        {matches.map(({name,href},i)=>{
          const props = { id:'destination-'+i, 'data-selected':i===selected,
            onPointerMove:()=>setSelected(i),onFocus:()=>setSelected(i) }
          const internal = href.startsWith('#')
          return href ?
            <a key={name} href={href} {...props} {...(internal ? {} : external)} onClick={()=>dialog.current?.close()}>
              {name}<Glyph name={internal ? "jump" : "external"} size={14}/>
            </a> :
            <button key={name} type="button" {...props} onClick={()=>{dialog.current?.close();onAbout()}}>
              {name}<Glyph name="home"/>
            </button>
        })}
        {!matches.length && <p>No links found.</p>}
      </div>
      <div className={s.help}>↑ ↓ Navigate &nbsp; ↵ Open &nbsp; Esc Close</div>
    </dialog>
  </>
}

export function Identity({ name,destinations,networks,about,personal,children,sections,footer }: Props) {
  const [paused,setPaused] = useState(false)
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = page.current
    if (!root || paused || !window.IntersectionObserver || !Element.prototype.animate) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const running = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (reduced.matches || target.matches(':target, :focus-within')) continue
        const reveal = target.animate([
          { opacity: .2, transform: 'translateY(18px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: 460, easing: 'cubic-bezier(.2,.75,.25,1)' })
        running.add(reveal)
        reveal.onfinish = () => running.delete(reveal)
      }
    })
    function sync() {
      observer.disconnect()
      running.forEach(animation => animation.cancel())
      running.clear()
      if (reduced.matches) return
      // Keep the first screen and deep links visible even before hydration.
      for (const item of root!.querySelectorAll('main section, footer')) {
        if (item.getBoundingClientRect().top >= window.innerHeight) observer.observe(item)
      }
    }
    sync()
    reduced.addEventListener('change',sync)
    return () => {
      reduced.removeEventListener('change',sync)
      observer.disconnect()
      running.forEach(animation => animation.cancel())
    }
  }, [paused])
  const info = useRef<HTMLDialogElement>(null)
  function openAbout() { info.current?.showModal() }
  return <div ref={page} className={s.identity} data-paused={paused}>
    <div aria-hidden="true" className={s.progress}/>
    <header className={s.header} id="top" tabIndex={-1}>
      <PixelWave paused={paused}/>
      <div className={s.toolbar}>
        <button type="button" className={s.avatar} aria-label="About Aman" aria-haspopup="dialog"
          onClick={openAbout} title="About Aman"><Developer/></button>
        <div className={s.tools}>
          <Search links={[...networks,...destinations]} onAbout={openAbout}/>
          <ThemePicker/>
        </div>
      </div>
    </header>
    <main id="content" tabIndex={-1}>
      {children}
      <nav aria-label="Profile links" className={s.links}>
        {networks.map(({name,href})=><a key={name} href={href} {...external}>
          <Network name={name}/>{name === 'X' ? <span className="visually-hidden">X</span> : name}<Glyph name="external" size={13}/>
        </a>)}
        <a href="#contact" aria-label="Contact" title="Contact">
          <Glyph name="mail" size={19}/><span className={s.contactLabel}>Contact</span>
        </a>
        <button type="button" className={s.motion} onClick={()=>setPaused(!paused)}
          aria-label={paused?'Resume animation':'Pause animation'} title={paused?'Resume animation':'Pause animation'}>
          <Glyph name={paused?'play':'pause'}/>
        </button>
      </nav>
      {sections}
    </main>
    {footer}
    <dialog ref={info} className={s.modal} aria-labelledby="about-name" onClick={e=>{
      if(e.target===e.currentTarget) info.current?.close()
    }}>
      <div className={s.about}>
        <button type="button" aria-label="Close about" onClick={()=>info.current?.close()}><Glyph name="close" size={18}/></button>
        <Developer/>
        <h2 id="about-name">{name}</h2>
        <p>{about}</p><p>{personal}</p>
      </div>
    </dialog>
  </div>
}
