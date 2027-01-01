import Image from 'next/image'
import s from './developer.module.css'

export function Developer() {
  return <span className={s.avatar}>
    <Image src="/aman-avatar.jpg" alt="Aman's illustrated avatar with headphones and pixel sunglasses"
      width={460} height={460} unoptimized loading="eager"/>
    <svg className={s.spark} viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#fff" d="M7 1h2v4h2v2h4v2h-4v2H9v4H7v-4H5V9H1V7h4V5h2Z"/>
    </svg>
  </span>
}
