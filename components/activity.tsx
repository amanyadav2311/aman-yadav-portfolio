'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useFeed } from './use-feed'
import type { Day } from '@/lib/github'
import type { MusicTrack } from '@/lib/spotify'
import { Section } from './ui'
import { Network } from './profile-icons'
import { Glyph } from './glyph'
import s from './activity.module.css'

const external = { target: '_blank', rel: 'noopener noreferrer' }

function SpotifyMark() {
  return <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path fillRule="evenodd" d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24ZM5.1 7.1c4.1-1.3 10.1-1 14 1.3a1.13 1.13 0 1 1-1.15 1.95C14.55 8.36 9.18 8.1 5.77 9.26A1.13 1.13 0 1 1 5.1 7.1Zm.64 4.07c3.86-1.14 8.57-.84 11.87 1.17a.94.94 0 1 1-.98 1.6c-2.83-1.73-7.01-2.01-10.35-.97a.94.94 0 1 1-.54-1.8Zm.56 3.81c3.75-.85 7.05-.6 9.93 1.1a.75.75 0 1 1-.77 1.29c-2.52-1.5-5.4-1.7-8.83-.93a.75.75 0 1 1-.33-1.46Z"/>
  </svg>
}

function Cassette() {
  return <svg aria-hidden="true" className={s.cassette} viewBox="0 0 90 36" shapeRendering="crispEdges">
    <path fill="#141e38" d="M22 3h44v2h2v26h-2v2H22v-2h-2V5h2z"/>
    <path fill="#6186ff" d="M22 5h44v26H22z"/>
    <path fill="#adc8ff" d="M22 5h44v2H24v22h-2z"/>
    <path fill="#141e38" d="M26 8h36v16H26zm6 19h24v2h2v4H30v-4h2z"/>
    <path fill="#fff6da" d="M28 10h32v12H28z"/>
    <path fill="#ffa05c" d="M28 10h32v4H28z"/>
    <path fill="#141e38" d="M32 14h4v2h2v4h-8v-4h2zm20 0h4v2h2v4h-8v-4h2zm-12 2h8v3h-8z"/>
    <path fill="#fff" d="M33 16h2v2h-2zm20 0h2v2h-2zM36 29h16v2H36z"/>
    <path fill="var(--accent)" d="M6 12h8v4h-6v9H2v-4h4zm72-8h10v10h-5v-3h3V8h-6v9h-5v-3h3z"/>
    <path fill="var(--apricot)" d="M12 3h2v2h2v2h-2v2h-2V7h-2V5h2zm63 20h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
  </svg>
}

function Played({ at }: {at:string}) {
  const ms = Date.now() - Date.parse(at)
  const age = ms < 60000 ? 'Just now' : ms < 3600000 ? Math.floor(ms/60000) + ' min ago'
    : ms < 86400000 ? Math.floor(ms/3600000) + ' hr ago' : new Intl.RelativeTimeFormat('en').format(-Math.floor(ms/86400000),'day')
  const precise = new Date(at).toLocaleString('en-IN',{dateStyle:'long',timeStyle:'long'})
  return <time dateTime={at} title={precise} aria-label={precise}>{age}</time>
}

function NowPlaying() {
  return <span className={s.live}><span className={s.equalizer} aria-hidden="true"><i/><i/><i/><i/></span>Now playing</span>
}

export function Music({ profile }: {profile:string}) {
  const track = useFeed<MusicTrack>('/api/music',true)
  const current = track?.nowPlaying
  const [failed,setFailed] = useState<string>()
  const account = <a className={s.profile} href={profile} {...external}>
    <SpotifyMark/>Aman on Spotify<Glyph name="external" size={14}/>
  </a>
  return <section className={s.music} aria-label="Spotify" id="music">
    {track ? <>
      <div className={s.song}>
        <a className={s.cover} href={track.url} {...external} aria-label={'Open ' + track.title + ' on Spotify'}>
          {track.cover && track.cover !== failed
            ? <img src={track.cover} alt="" width={76} height={76} referrerPolicy="no-referrer" onError={()=>setFailed(track.cover!)}/>
            : <Cassette/>}
        </a>
        <div className={s.metadata}>
          <div className={s.listening} aria-live="polite">
            {track.playedAt && <>Last played <Played at={track.playedAt}/></>}
            {(!track.playedAt || current?.url === track.url) && <NowPlaying/>}
          </div>
          <strong title={track.title}><a href={track.url} {...external}>{track.title}</a></strong>
          <span title={track.artists}>{track.artists}</span>
        </div>
      </div>
      <div className={s.musicLinks}>
        <a className={s.play} href={track.url} {...external}><Glyph name="play" size={14}/>Play on Spotify</a>
        {account}
      </div>
      {current && current.url !== track.url &&
        <a className={s.current} href={current.url} {...external} title={current.title + ' · ' + current.artists}>
          <NowPlaying/>
          <span className={s.currentSong}>{current.title} <span>· {current.artists}</span></span>
          <Glyph name="external" size={14}/>
        </a>}
    </> : <div className={s.musicFallback}>{account}<Cassette/></div>}
  </section>
}

const formatDate = new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const month = new Intl.DateTimeFormat('en-GB',{month:'short',timeZone:'UTC'})
const date = (day:Day) => formatDate.format(new Date(day.date))
const count = (n:number) => n.toLocaleString('en') + (n === 1 ? ' contribution' : ' contributions')
const describe = (day:Day) => count(day.count) + ' on ' + date(day)

function Calendar({ days: year }: {days:Day[]}) {
  const [recent, setRecent] = useState(false)
  const days = recent ? year.slice(-90) : year
  const active = days.filter(day => day.count > 0).length
  return <div className={s.chart} data-recent={recent}>
    <div className={s.summary}>
      <div>
        <strong>{count(days.reduce((total, day) => total + day.count, 0))}</strong>
        <span>{active} active {active === 1 ? 'day' : 'days'}</span>
      </div>
      <fieldset className={s.range}>
        <legend className="visually-hidden">Contribution range</legend>
        <label>
          <input type="radio" className="visually-hidden" name="range" checked={!recent} onChange={() => setRecent(false)}/>
          <span>Last year</span>
        </label>
        <label>
          <input type="radio" className="visually-hidden" name="range" checked={recent} onChange={() => setRecent(true)}/>
          <span>90 days</span>
        </label>
      </fieldset>
    </div>
    <p className={s.dates}>{date(days[0])} – {date(days[days.length-1])}</p>
    <ContributionGrid key={days[0].date} days={days}/>
  </div>
}

function ContributionGrid({ days }: {days:Day[]}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [selected,select] = useState(() => {
    const latest = days.findLastIndex(d => d.count > 0)
    return latest < 0 ? days.length - 1 : latest
  })
  const [hover,show] = useState<number>()
  const offset = new Date(days[0].date).getUTCDay()
  const weeks = Math.ceil((days.length + offset)/7)
  const columns = {gridTemplateColumns:'repeat(' + weeks + ', minmax(0, 1fr))'}
  const visible = days[hover ?? selected] ?? days[days.length-1]

  useEffect(() => {
    const el = scroller.current!
    function edges() {
      el.toggleAttribute('data-before', el.scrollLeft > 1)
      el.toggleAttribute('data-after', el.scrollWidth - el.clientWidth - el.scrollLeft > 1)
    }
    function reveal() {
      const active = el.querySelector<HTMLElement>('[tabindex="0"]')
      if (active) el.scrollLeft = active.offsetLeft - el.clientWidth / 2
      edges()
    }
    const observer = new ResizeObserver(reveal)
    observer.observe(el)
    el.addEventListener('scroll', edges, {passive:true})
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', edges)
    }
  },[])

  function move(event:KeyboardEvent<HTMLButtonElement>, index:number) {
    const target = {ArrowLeft:index-7, ArrowRight:index+7, ArrowUp:index-1,
      ArrowDown:index+1, Home:0, End:days.length-1}[event.key]
    if (target === undefined) return
    event.preventDefault()
    const next = Math.max(0,Math.min(days.length-1,target))
    scroller.current?.querySelectorAll('button')[next]?.focus()
  }
  return <>
    <div className={s.calendar}>
      <div className={s.weekdays} aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
      <div ref={scroller} className={s.scroller}>
        <div className={s.weeks}>
          <div className={s.months} style={columns} aria-hidden="true">
            {days.map((d,i) => {
              const week = Math.floor((i+offset)/7)
              const firstMonth = i === 0 && days[20]?.date.slice(0,7) === d.date.slice(0,7)
              const enoughSpace = week < weeks - (days.length <= 90 ? 1 : 2)
              return (d.date.endsWith('-01') || firstMonth) && enoughSpace &&
                <span key={d.date} style={{gridColumn:week+1,gridRow:1}}>{month.format(new Date(d.date))}</span>
            })}
          </div>
          <div className={s.days} style={columns} role="group" aria-label="Contributions by date"
            aria-describedby="calendar-keys" onPointerLeave={()=>show(undefined)}>
            {days.map((d,i) => <button key={d.date} type="button" tabIndex={i===selected?0:-1}
              aria-label={describe(d)} aria-pressed={selected===i} data-level={d.level}
              style={{gridColumn:Math.floor((i+offset)/7)+1,gridRow:(i+offset)%7+1}}
              onPointerEnter={()=>show(i)} onFocus={()=>{show(undefined);select(i)}}
              onClick={()=>select(i)} onKeyDown={e=>move(e,i)}/>)}
          </div>
        </div>
      </div>
    </div>
    <span className="visually-hidden" id="calendar-keys">Arrow keys move by day or week. Home and End jump to the first and last dates.</span>
    <div className={s.caption}>
      <span>{describe(visible)}</span>
      <span className={s.legend} aria-hidden="true">Less{[0,1,2,3,4].map(level=><i key={level} data-level={level}/>)}More</span>
    </div>
  </>
}

export function GitHubActivity({ profile }: {profile:string}) {
  const days = useFeed<Day[]>('/api/github')
  const account = <a className={s.profile} href={profile} {...external}>
    <Network name="GitHub"/>@{new URL(profile).pathname.split('/')[1]}<Glyph name="external" size={14}/>
  </a>
  return <Section id="activity" title="GitHub activity" index="05" action={days?.length ? account : undefined}>
    {days?.length ? <Calendar key={days[0].date} days={days}/> : account}
  </Section>
}
