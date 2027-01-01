// Small, decorative pixel drawings on integer grids.
export function EventIcon({ flag }: { flag: boolean }) {
  return <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
    {flag ? <>
      <path fill="var(--ink)" d="M2 1h2v1h5v1h6v8H9v-1H4v5H2z"/>
      <path fill="var(--paper)" d="M4 3h5v1h5v6h-4V9H4z"/>
      <path fill="var(--ink)" d="M4 3h2v2H4zm4 1h2v2H8zM6 5h2v2H6zM4 7h2v2H4zm4 0h2v2H8zm2-1h2v2h-2zm2-2h2v2h-2zm0 4h2v2h-2z"/>
      <path fill="var(--apricot)" d="M6 12h2v2H6zm5 1h3v1h-3z"/>
    </> : <>
      <path fill="#925619" d="M4 1h8v2h3v4h-1v1h-3v1h-1v1H9v2h3v3H4v-3h3v-2H6V9H5V8H2V7H1V3h3z"/>
      <path fill="var(--paper)" d="M2 4h2v3H3V6H2zm10 0h2v2h-1v1h-1z"/>
      <path fill="#ffb12c" d="M5 2h6v5h-1v1H9v1H7V8H6V7H5zm0 11h6v1H5z"/>
      <path fill="#ffe497" d="M5 2h5v1H7v4H6V6H5z"/>
    </>}
  </svg>
}

function Tree({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <path fill="#203f92" d="M5 0h4v3h2v3h2v8h-2v2H8v5H6v-5H3v-2H1V6h2V3h2z"/>
    <path fill="#4577ee" d="M5 0h4v3h2v6H9v3H7v2H3v-2H1V6h2V3h2z"/>
    <path fill="#86bbff" d="M5 0h3v3H5v3H3v4H1V6h2V3h2z"/>
  </g>
}

export function Skyline() {
  return <svg viewBox="0 0 116 52" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="light-dark(#ffad71,#ffecae)" d="M82 6h8v2h3v3h2v8h-2v3h-3v2h-8v-2h-3v-3h-2v-8h2V8h3z"/>
    <path fill="light-dark(transparent,var(--paper))" d="M80 4h9v1h-3v3h-2v6h2v2h3v1h5v-2h2V4z"/>
    <path fill="light-dark(#89baff,#465887)" opacity=".65" d="M6 18h5v-3h4v-3h7v3h4v3h5v2H6zM34 6h5V4h6v2h5v2H34zm54 11h5v-3h5v-2h6v3h3v2h5v2H88z"/>
    <path fill="var(--accent)" d="M24 5h3v2h-3zm3 2h2v2h-2zm2-2h3v2h-3zm39 6h2v1h-2zm2 1h2v2h-2zm2-1h2v1h-2z"/>
    <path fill="#254997" d="M57 2h2v13h-2zM13 26h90v21H13z"/>
    <path fill="#ff8850" d="M59 2h7v1h4v5h-5V7h-6z"/>
    <path fill="#5187f6" d="M16 24h84v2H16zm4-3h76v3H20z"/>
    <path fill="light-dark(#a4c7ff,#465c9a)" d="M15 28h86v17H15z"/>
    {[19,26,33,40,73,80,87,94].map(x => <path key={x} fill={x%2 ? "light-dark(#315ab7,#ffdb8a)" : "light-dark(#315ab7,#203568)"}
      d={`M${x} 30h4v6h-4zm0 9h4v6h-4z`}/>)}
    <path fill="#203f92" d="M38 22h4v-2h4v-2h4v-2h4v-2h8v2h4v2h4v2h4v2h4v5h-3v18h3v3H38v-3h3V27h-3z"/>
    <path fill="light-dark(#5686f3,#365395)" d="M42 23h4v-2h4v-2h4v-2h8v2h4v2h4v2h4v1H42zm1 5h30v17H43z"/>
    <path fill="#e0efff" d="M39 25h38v2H39zm16-6h6v4h-6zM40 45h36v2H40z"/>
    {[43,50,62,69].map(x => <path key={x} fill="light-dark(#d3e6ff,#a6c0fe)"
      d={`M${x} 28h4v2h-1v13h1v2h-4v-2h1V30h-1z`}/>)}
    <path fill="#1c3a83" d="M55 34h1v-2h4v2h1v11h-6z"/>
    <Tree x={12} y={27}/><Tree x={88} y={27}/>
    <Tree x={3} y={29}/><Tree x={99} y={29}/>
    <path fill="#315ab7" d="M1 48h114v1H1zM7 50h30v1H7zm74 0h25v1H81z"/>
    <path fill="var(--accent)" d="M1 35h2v2H1zm108-8h2v2h-2zM31 14h2v2h-2zM75 4h1v1h-1z"/>
  </svg>
}
