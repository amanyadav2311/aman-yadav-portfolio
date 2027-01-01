import Image from 'next/image'
import profile from '@/profile.json'
import { Section } from './ui'
import { Glyph } from './glyph'
import { Skyline, EventIcon } from './campus-art'
import s from './campus.module.css'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})

function ViewPicker() {
  return <fieldset className={s.picker}>
    <legend className="visually-hidden">Leadership view</legend>
    <label>
      <input className="visually-hidden" type="radio" name="leadership-view" value="list" defaultChecked/>
      <span><Glyph name="list"/>List</span>
    </label>
    <label>
      <input className="visually-hidden" type="radio" name="leadership-view" value="details"/>
      <span><Glyph name="details"/>Details</span>
    </label>
  </fieldset>
}

function Leadership() {
  return <Section id="leadership" index="01" title="Leadership" action={<ViewPicker/>}>
    <ul className={s.clubs}>
      {profile.experience.map(({ organization, role, logo, url, event }) =>
        <li key={organization}>
          <Image src={logo} alt="" width={52} height={52} className={s.logo}/>
          <div className={s.club}>
            <h3><a href={url} {...external}>{organization}<Glyph name="external" size={14}/></a></h3>
            <p>{role}</p>
          </div>
          <div className={s.event}>
            <EventIcon flag={organization === 'FOSS Club'}/>
            {event.url
              ? <a href={event.url} {...external}>{event.name}<Glyph name="external" size={13}/></a>
              : event.name}
          </div>
          <div className={s.story}>
            {event.date && <time dateTime={event.date}>{dateFormat.format(new Date(event.date))}</time>}
            <p>{event.description}</p>
          </div>
        </li>
      )}
    </ul>
  </Section>
}

function Education() {
  const { institution, location, degree, url } = profile.education
  return <Section id="education" index="02" title="Education">
    <div className={s.education}>
      <div>
        <h3><a href={url} {...external}>{institution}<Glyph name="external" size={14}/></a></h3>
        <p>{degree}</p>
        <span className={s.location}><Glyph name="pin" size={14}/>{location}</span>
      </div>
      <Skyline/>
    </div>
  </Section>
}

export function Campus() {
  return <div className={s.campus}>
    <Leadership/>
    <Education/>
  </div>
}
