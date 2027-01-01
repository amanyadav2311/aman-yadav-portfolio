import { Section } from './ui'
import { Glyph } from './glyph'
import { ProjectPreview } from './project-preview'
import { ToolIcon } from './tool-icon'
import s from './work.module.css'

type Project = {
  id: string
  title: string
  summary: string
  contribution: string
  tools: string[]
  image?: string | null
  imageAlt?: string | null
  liveUrl?: string | null
  repoUrl?: string | null
  designUrl?: string | null
}

type WorkData = {
  projects: Project[]
  groups: { group: string; items: string[] }[]
}

export function workLinks({ projects, groups }: WorkData) {
  return [
    ...(projects.length ? [{ name: 'Selected projects', href: '#projects' }] : []),
    ...projects.map(project => ({ name: project.title, href: '#project-' + project.id })),
    ...(groups.some(group => group.items.length) ? [{ name: 'Tech stack', href: '#stack' }] : []),
  ]
}

function ProjectEntry({ project }: { project: Project }) {
  const { id, title, summary, contribution, tools, image, imageAlt, liveUrl, repoUrl, designUrl } = project
  const destinations = [
    { label: 'Website', href: liveUrl },
    { label: 'GitHub', href: repoUrl },
    { label: 'Design', href: designUrl },
  ]

  return <article id={'project-' + id} aria-labelledby={id + '-title'} tabIndex={-1} className={s.project}>
    <ProjectPreview title={title} src={image} alt={imageAlt} site={liveUrl}/>
    <div className={s.heading}>
      <h3 id={id + '-title'}>{title}</h3>
      {destinations.map(({ label, href }) => href &&
        <a key={label} href={href} target="_blank" rel="noopener noreferrer">
          {label}<span className="visually-hidden"> for {title}</span><Glyph name="external" size={13}/>
        </a>)}
    </div>
    <p className={s.summary}>{summary}</p>
    <p>{contribution}</p>
    {tools.length > 0 && <div className={s.team}>
      <strong>Team stack</strong>{' '}
      <span>{tools.join(' · ')}</span>
    </div>}
  </article>
}

export function Work({ projects, groups }: WorkData) {
  const stack = groups.filter(({items}) => items.length)
  return <>
    {projects.length > 0 && <Section id="projects" index="03" title="Selected projects">
      <div className={s.grid}>
        {projects.map(project => <ProjectEntry key={project.id} project={project}/>)}
      </div>
    </Section>}
    {stack.length > 0 && <Section id="stack" index={projects.length ? '04' : '03'} title="Tech stack">
      <dl className={s.stack}>
        {stack.map(({group,items}) => <div key={group}>
          <dt>{group}</dt>
          <dd>
            <ul>
              {items.map(item => <li key={item}><ToolIcon name={item}/>{item}</li>)}
            </ul>
          </dd>
        </div>)}
      </dl>
    </Section>}
  </>
}
