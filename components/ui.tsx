import type { ComponentProps, ReactNode } from 'react'
import s from './ui.module.css'

export function Frame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={s.frame + ' ' + className}>{children}</div>
}

type SectionProps = {
  id: string
  title: string
  index?: string
  action?: ReactNode
  children: ReactNode
}

const illustrated = new Set(['leadership','education','projects','stack','activity','gallery','contact'])

export function Section({ id, title, index, action, children }: SectionProps) {
  return <section id={id} aria-labelledby={id + '-title'} className={s.section}>
    <div className={s.band}>
      <h2 id={id + '-title'}>
        {illustrated.has(id)
          ? <svg aria-hidden="true" width="24" height="24" viewBox="0 0 20 20" shapeRendering="crispEdges">
              <use href={'/section-icons.svg#' + id}/>
            </svg>
          : index && <span aria-hidden>{index}</span>}
        {title}
      </h2>
      {action}
    </div>
    <div className={s.inside}>{children}</div>
  </section>
}

type Variant = 'primary' | 'outline' | 'quiet'
function control(variant: Variant, extra = '') {
  return [s.button, s[variant], extra].filter(Boolean).join(' ')
}

export function Button({ variant = 'primary', className, ...props }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type="button" className={control(variant, className)} {...props}/>
}

export function ButtonLink({ variant = 'primary', className, ...props }: ComponentProps<'a'> & { variant?: Variant }) {
  return <a className={control(variant, className)} {...props}/>
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className={s.badge}>{children}</span>
}

export function TextField({ label, id, ...props }: ComponentProps<'input'> & { label: string; id: string }) {
  return <label className={s.field} htmlFor={id}>{label}
    <input type="text" id={id} {...props}/>
  </label>
}
