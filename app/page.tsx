import type { Metadata } from 'next'
import { site } from '@/site'
import profile from '@/profile.json'
import { Work, workLinks } from '@/components/work'
import { Music, GitHubActivity } from '@/components/activity'
import { Gallery } from '@/components/gallery'
import { Campus } from '@/components/campus'
import { Frame, Section } from '@/components/ui'
import { ContactEmail } from '@/components/contact'
import { Delhi } from '@/components/delhi'
import { Glyph } from '@/components/glyph'
import c from '@/components/contact.module.css'
import { Peace } from '@/components/profile-icons'
import { Identity, LocalTime } from '@/components/identity'
import s from '@/components/identity.module.css'

const clubs = profile.experience.map(({organization,url}) => ({ name:organization, href:url }))
const work = { projects: profile.projects, groups: profile.tools }
const destinations = [
  {name:'Contact · Email Aman', href:'#contact'},
  {name:'Résumé · PDF', href:profile.resumeUrl},
  {name:'Spotify', href:'#music'},
  {name:'Leadership', href:'#leadership'},
  {name:'Education', href:'#education'},
  ...workLinks(work),
  {name:'GitHub activity', href:'#activity'},
  {name:'Photography gallery · @arclime_', href:'#gallery'}, ...clubs,
]
const networks = [
  {name:'GitHub', href:profile.links.github},
  {name:'LinkedIn', href:profile.links.linkedin},
  {name:'X', href:profile.links.x},
]

const title = profile.name + ' — ' + profile.roles.slice(0,2).join(' & ')
const image = {
  url: '/aman-portfolio.png', width: 1200, height: 630,
  alt: profile.name + ' with an illustrated avatar and a pixel mountain sunset',
}

export const metadata: Metadata = {
  title, description: profile.intro,
  alternates: { canonical: '/' },
  robots: { index: site.indexable, follow: site.indexable },
  openGraph: {
    type: 'website', siteName: profile.name, url: site.origin,
    title, description: profile.intro, images: [image],
  },
  twitter: { card: 'summary_large_image', title, description: profile.intro, images: [image] },
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name, url: site.origin, image: site.origin + '/aman-avatar.jpg',
  description: profile.intro, jobTitle: profile.roles.slice(0,2),
  sameAs: networks.map(network => network.href),
}

export default function Home() {
  return <div className={s.stage}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,'\\u003c')}}/>
    <Frame className={s.sheet}>
      <Identity name={profile.name} destinations={destinations} networks={networks} about={profile.about} personal={profile.personal}
        footer={<footer className={c.footer}>
          <Delhi/>
          <div className={c.credit}>
            <span>© {new Date().getUTCFullYear()} {profile.name}</span>
            <a href="#top">Back to top <Glyph name="up"/></a>
          </div>
        </footer>}
        sections={<>
          <Music profile={profile.links.spotify}/>
          <Campus/>
          <Work {...work}/>
          <GitHubActivity profile={profile.links.github}/>
          <Gallery profile={profile.links.photography}/>
          <Section id="contact" index="07" title="Contact" action={
            <div className={c.resume}>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="View résumé PDF in a new tab">
                Résumé <span>PDF</span><Glyph name="external" size={14}/>
              </a>
              <a href={profile.resumeUrl} download="Aman_Kumar_Yadav_Resume.pdf" aria-label="Download résumé PDF" title="Download résumé PDF">
                <Glyph name="download" size={17}/>
              </a>
            </div>
          }>
            <div className={c.invite}>
              <p>Let’s work <em>together.</em></p>
              <ContactEmail email={profile.email}/>
            </div>
          </Section>
        </>}>
        <div className={s.bio}>
          <div className={s.nameplate}>
            <h1>{profile.name}<Peace/></h1>
            <LocalTime location={profile.location} zone={profile.timezone}/>
          </div>
          <p className={s.role}>{profile.roles.slice(0,2).join(' & ')}</p>
          <p className={s.intro}>{profile.intro}</p>
        </div>
      </Identity>
    </Frame>
  </div>
}
