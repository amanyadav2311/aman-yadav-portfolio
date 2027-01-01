import s from './contact.module.css'

// Whole SVG units act as pixels. Keep the landmarks within the mobile crop.
export function Delhi() {
  return <svg aria-hidden="true" viewBox="0 0 320 72" shapeRendering="crispEdges">
    <defs>
      <linearGradient id="dusk" x2="0" y2="1">
        <stop stopColor="var(--paper)"/>
        <stop offset=".6" stopColor="var(--haze)" stopOpacity=".36"/>
        <stop offset="1" stopColor="var(--sun)" stopOpacity=".6"/>
      </linearGradient>
      <pattern id="windows" width="5" height="5" patternUnits="userSpaceOnUse">
        <path fill="var(--haze)" d="M1 1h2v2H1z"/>
      </pattern>
      <g id="neem">
        <path fill="var(--night)" d="M0 0v-4h2v-3h3v-2h5v2h3v3h2v4z"/>
        <path fill="var(--shadow-side)" d="M2-6h3v-2h5v2H7v1H2z"/>
      </g>
      <g id="kite"><path fill="var(--shadow-side)" d="M0 0h3v1h2V0h2v-1h2v1H7v1H6v1H3V1H0z"/></g>
      <g id="carriage">
        <path fill="#233458" d="M0 0h26v8H0z"/>
        <path fill="#c7d8ed" d="M0 0h25v7H0z"/>
        <path fill="#f25d48" d="M0 5h25v1H0z"/>
        <path fill="#3a4f72" d="M1 1h4v3H1zm5 0h3v4H6zm4 0h5v3h-5zm6 0h3v4h-3zm4 0h4v3h-4z"/>
        <path fill="#ffe483" d="M1 1h4v2H1zm9 0h5v2h-5zm10 0h4v2h-4z"/>
      </g>
    </defs>
    <path fill="url(#dusk)" d="M0 1h320v61H0z"/>
    <path fill="var(--stars)" d="M18 8h1v1h-1zM74 12h1v1h-1zm34-6h1v1h-1zm47 5h1v1h-1zm19 5h1v1h-1zm41-7h1v1h-1zm23 2h1v1h-1zm57-5h1v1h-1zM51 14h1v3h-1zm-1 1h3v1h-3zM182 5h1v3h-1zm-1 1h3v1h-3z"/>
    <path fill="var(--orb)" d="M145 41v-6h1v-3h2v-2h2v-2h3v-1h7v1h3v2h2v2h2v3h1v6h-1v3h-21v-3z"/>
    <path fill="var(--paper)" opacity=".78" d="M137 38h16v1h-16zm23 2h21v1h-21zM58 27h21v1H58zm4-3h5v-2h8v2h9v1H62zm128-1h6v-2h13v2h6v1h-25zm77 7h15v1h-15z"/>
    <path fill="var(--haze)" opacity=".66" d="M5 25h8v-2h11v2h9v1H5zm94 9h16v1H99zm145-15h7v-2h5v-1h9v2h8v2h-29zm17 3h18v1h-18zM124 32h13v1h-13z"/>
    <use href="#kite" x="126" y="20"/><use href="#kite" x="139" y="14"/><use href="#kite" x="148" y="18"/>
    <path fill="var(--haze)" d="M0 32h20v6h12v-4h11v8h14v-4h6v-3h13v7h21v-5h12v5h6v-2h12v3h13v3h25v-3h5v-9h7v7h4v-3h12v6h33v-3h18v-4h13v6h14v-8h7v-3h7v6h12v-3h13v3h10v24H0z"/>
    <path fill="var(--skyline)" d="M0 39h17v3h14v-3h8v4h10v-9h4v-3h4v3h4v11h11v-3h8v4h21v-4h7v4h10v-8h10v12h13v-2h5v2h19v-4h17v-4h10v6h13v-3h29v-8h8v7h6v-4h8v5h14v-4h16v-4h13v3h15v5h16v16H0z"/>
    <path fill="url(#windows)" d="M50 35h10v12H50zm69 5h8v10h-8zm115-2h7v9h-7zm53 0h11v12h-11z"/>
    {/* Qutub Minar */}
    <path fill="var(--shadow-side)" d="M88 52V39h1V28h1V17h1v-6h1V8h1v3h1v6h1v11h1v11h1v13z"/>
    <path fill="var(--light)" d="M89 39h2v12h-2zm1-11h2v11h-2zm1-11h1v11h-1zm0-5h1v4h-1z"/>
    <path fill="var(--stone)" d="M89 15h7v2h-7zm0 6h7v2h-7zm-1 6h9v2h-9zm-1 10h11v2H87z"/>
    {/* India Gate */}
    <path fill="var(--shadow-side)" d="M194 56V33h-2v-3h4v-3h4v-2h11v2h4v3h4v3h-2v23h-7V43h-1v-2h-2v-1h-3v1h-2v2h-1v13z"/>
    <path fill="var(--stone)" d="M194 54V33h21v20h-4V42h-1v-2h-2v-1h-5v1h-2v2h-1v12zm2-26h17v2h-17z"/>
    <path fill="var(--light)" d="M192 30h25v2h-25zm5-3h16v1h-16zm-3 8h2v16h-2zm17 0h1v17h-1zm-10 0h8v1h-8zm-7 13h6v2h-6zm17 0h6v2h-6z"/>
    <path fill="var(--shadow-side)" d="M0 44h7v-8h9v-2h6v2h4v12h12v-3h5v-8h1v8h7v7h12v-4h12v2h25v-4h9v4h5v3h17v-8h6v-2h3v2h4v7h9v-3h8v5h15v-6h10v5h36v-6h10v5h16V37h5v-3h5v3h5v14h6v-4h15v3h13v-7h9v-2h5v2h9v18H0z"/>
    <path fill="url(#windows)" d="M8 38h17v13H8zm124 8h10v9h-10zm117-8h13v14h-13zm50 6h19v9h-19z"/>
    <path fill="var(--sun)" d="M16 41h2v2h-2zm5 5h2v2h-2zm20 2h3v2h-3zm26 2h2v2h-2zm35-2h3v2h-3zm34 3h2v2h-2zm19 0h2v2h-2zm23 0h4v2h-4zm46-1h3v2h-3zm32-9h2v2h-2zm-5 5h2v2h-2zm22 4h2v2h-2zm33-4h2v2h-2z"/>
    <path fill="var(--night)" d="M0 49h12v5h31v2h30v-2h18v3h47v-1h28v-2h10v3h23v-2h29v1h40v-2h27v-2h25v10H0z"/>
    {[4,23,32,47,55,70,81,94,111,119,141,160,166,182,190,209,218,229,238,258,269,283,292,310].map((x,i)=>
      <use key={x} href="#neem" x={x} y={57 - (i*3 % 5)}/>)}
    {/* Elevated Delhi Metro, with a stationary frame for reduced motion. */}
    <path fill="var(--night)" d="M0 60h320v12H0z"/>
    <path fill="var(--shadow-side)" d="M0 64h320v4H0z"/>
    <path fill="var(--stone)" d="M0 64h320v1H0z"/>
    {Array.from({length:10}, (_,i) =>
      <path key={i} fill="var(--night)" d={`M${i*32+9} 66h14v1h-3v2h-8v-2H${i*32+9}z`}/>)}
    <g className={s.train}>
      <use href="#carriage" x="4" y="56"/>
      <use href="#carriage" x="30" y="56"/>
      <use href="#carriage" x="56" y="56"/>
      <use href="#carriage" x="82" y="56"/>
      <path fill="#c7d8ed" d="M4 56v7H0v-3h1v-2h2v-2zm103 0h2v2h2v2h1v3h-5z"/>
      <path fill="#f25d48" d="M0 61h4v1H0zm107 0h5v1h-5z"/>
      <path fill="#fffbc9" d="M110 61h2v1h-2z"/>
    </g>
  </svg>
}
