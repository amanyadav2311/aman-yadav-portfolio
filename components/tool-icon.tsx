import { Network } from './profile-icons'

function Mark({ name }: { name: string }) {
  switch (name) {
    case 'HTML':
    case 'CSS':
      return <>
        <path fill={name === 'HTML' ? '#e65126' : '#1975bc'} d="M2 1h20l-2 19-8 3-8-3Z"/>
        <path fill="#fff" d={name === 'HTML'
          ? 'M6 5h12l-.3 2.5H9l.2 2.3h8.3l-.8 7.4L12 19l-4.8-1.8L7 14.1h2.5l.2 1.4 2.3.9 2.4-.9.3-3.2H6.6Z'
          : 'M6 5h12l-1.3 12.2L12 19l-4.8-1.8L7 14h2.5l.2 1.5 2.3.9 2.4-.9.3-3.2H9.4l-.2-2.5h5.7l.2-2.3H6.3Z'}/>
      </>
    case 'JavaScript':
      return <>
        <rect width="24" height="24" rx="3" fill="#f7df1e"/>
        <path fill="none" stroke="#161616" strokeWidth="2.25" d="M11 10v8a3 3 0 0 1-5.6 1.2M21 12.6c-2-3.4-7.3-1.8-5.5 1.6 1.1 1.7 6.3 1.4 5.3 5-.9 2.5-5.3 2.2-6.5-.3"/>
      </>
    case 'React':
      return <g stroke="light-dark(#009cbc,#61dafb)" fill="none" strokeWidth="1.55">
        <circle cx="12" cy="12" r="1.45" strokeWidth="2.1"/>
        {[0,60,120].map(angle => <ellipse key={angle} cx="12" cy="12" rx="11" ry="4.2" transform={`rotate(${angle} 12 12)`}/>)}
      </g>
    case 'Node.js':
      return <>
        <path fill="#509644" d="m12 0 10.4 6v12L12 24 1.6 18V6Z"/>
        <path fill="#76b852" d="m12 0 10.4 6L12 24 1.6 18Z"/>
        <path fill="#8bc653" d="M12 0 1.6 6v12Z"/>
      </>
    case 'Express':
      return <path fill="none" stroke="currentColor" strokeWidth="1.65"
        d="M2 12h9c0-8-9-8-9 0s7.5 7.5 9 3m2-9 9 12M22 6l-9 12"/>
    case 'Git':
      return <>
        <rect fill="#f05033" x="3.3" y="3.3" width="17.4" height="17.4" rx="2" transform="rotate(45 12 12)"/>
        <path stroke="#fff" fill="none" strokeWidth="1.8" d="m7 4 10 10m-6-6v10"/>
        <g fill="#fff"><circle cx="11" cy="8" r="2"/><circle cx="11" cy="17" r="2"/><circle cx="17" cy="14" r="2"/></g>
      </>
    case 'Vite':
      return <>
        <path fill="#7657fa" d="m0 3 12 2 12-2-12 21Z"/>
        <path fill="#47caff" d="m0 3 12 2v19Z"/>
        <path fill="#ffca28" d="M10 2 18 0l-3 8 4-1-9 14 2-10-4 1Z"/>
      </>
    default:
      return <path stroke="currentColor" fill="none" strokeWidth="2" d="m8 6-6 6 6 6m8-12 6 6-6 6"/>
  }
}

export function ToolIcon({ name }: { name: string }) {
  if (name === 'GitHub') return <Network name="GitHub"/>
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24">
    <Mark name={name}/>
  </svg>
}
