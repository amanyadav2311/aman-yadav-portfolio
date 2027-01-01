const paths = {
  mail: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-1 2 9 6 9-6',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  jump: 'M19 5v10H5m5-5-5 5 5 5',
  list: 'M4 6h.5M9 6h11M4 12h.5M9 12h11M4 18h.5M9 18h11',
  details: 'M4 5h16M4 9h11M4 15h16M4 19h11',
  search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 5.5 5.5',
  close: 'M6 6l12 12M6 18 18 6',
  external: 'M5 19 19 5M6 5h13v13',
  pause: 'M8 5v14m8-14v14',
  play: 'M6.5 4v16L20 12Z',
  pin: 'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  home: 'M3 10 12 3l9 7v11h-6v-8H9v8H3z',
  light: 'M12 1.8v2.4m0 15.6v2.4M1.8 12h2.4m15.6 0h2.4M4.8 4.8 6.5 6.5m11 11 1.7 1.7m0-14.4-1.7 1.7m-11 11-1.7 1.7M16.7 12a4.7 4.7 0 1 1-9.4 0 4.7 4.7 0 1 1 9.4 0',
  system: 'M4 3.8h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Zm8 13v4m-4 0h8',
  dark: 'M20.8 14.2A9.2 9.2 0 0 1 9.7 3a9.2 9.2 0 1 0 11.1 11.2Z',
  edit: 'm4 16 12-12a2.83 2.83 0 0 1 4 4L8 20l-5 1Zm10-10 4 4',
  check: 'm4 12 5 5L20 6',
  copy: 'M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-9a2 2 0 0 1 1-2ZM15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1',
  download: 'M12 3v12m-5-5 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3',
  up: 'M12 21V4M5 11l7-7 7 7',
}

export function Glyph({ name, size = 16 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} stroke="currentColor"
    strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={paths[name]}/></svg>
}
