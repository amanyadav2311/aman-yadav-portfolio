'use client'

import { useEffect, useRef } from 'react'

// Render the still landscape once. The lake reflects rows from that image as the
// ripples move, so pointer interaction never requires repainting the mountains.
function landscape(width:number, height:number, dark:boolean) {
  const scene = document.createElement('canvas')
  scene.width = width
  scene.height = height
  const ctx = scene.getContext('2d')!
  let seed = 71
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const rect = (x:number,y:number,w:number,h:number) =>
    ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
  const horizon = Math.round(height*.74)
  const sky = ctx.createLinearGradient(0,0,0,horizon)
  sky.addColorStop(0,dark?'#111935':'#96c5ec')
  sky.addColorStop(.6,dark?'#434b8b':'#f0e7de')
  sky.addColorStop(1,dark?'#dd888c':'#ffb478')
  ctx.fillStyle = sky
  rect(0,0,width,height)
  if (dark) {
    for(let i=0;i<65;i++) {
      ctx.fillStyle = i%3 ? '#becafa96' : '#fffbe9'
      rect(random()*width,random()*height*.48,1,1)
    }
  }
  const sun = Math.round(width*.555)
  const radius = Math.round(height*.138)
  const center = Math.round(height*.452)
  ctx.fillStyle = dark ? '#fff1c8' : '#fffbdc'
  for(let i=-radius;i<=radius;i++){
    const half=Math.round(Math.sqrt((radius+.3)**2-i*i))
    rect(sun-half,center+i,half*2+1,1)
  }
  ctx.fillStyle = dark ? '#ac9dd341' : '#fffcf585'
  for (const [u,v,len] of [[.04,.28,.18],[.19,.13,.07],[.325,.36,.13],[.58,.5,.06],[.8,.39,.11],[.69,.285,.13]]) {
    for(let i=0;i<10;i++) rect(width*(u+random()*len*.74),height*v+random()*3,random()*width*len*.55+2,1)
  }
  const peaks = [
    [36,43,31,47,53,41,32,41,50,57,60,56,50,42,34,46,39,48,40],
    [51,53,45,53,48,60,56,50,57,62,67,61,59,54,51,43,47,39,34],
    [40,48,56,61,63,66,60,65,66,71,74,74,67,65,61,56,62,52,43],
    [54,61,65,69,65,69,70,75,78,80,83,83,80,77,72,69,65,63,52],
  ]
  const palette = dark ? ['#656198','#454783','#283464','#142248'] : ['#b4b2cf','#8297bd','#4f73a2','#284b78']
  function pine(x:number,y:number,h:number) {
    rect(x,y-h,1,h)
    for(let j=2;j<h*.9;j++) {
      const reach = Math.floor(j*(.12+random()*.11))
      rect(x-reach,y-h+j,reach*2+1,1)
    }
  }
  peaks.forEach((ridge,k)=>{
    ctx.fillStyle = palette[k]
    for(let x=0;x<width;x++){
      const position = x/width*(ridge.length-1)
      const j = Math.floor(position)
      const noise = Math.sin(x*.19+k)*1.05 + Math.sin(x*.55+k)*.53 + random()*1.2
      const y = Math.round((ridge[j]+(ridge[j+1]-ridge[j])*(position-j))*height*.01+noise)
      if (y>=horizon) continue
      rect(x,y,1,horizon-y)
      if (k>=2 && random()>.42) pine(x,y+1,random()*(k===2?3:6)+1)
    }
  })
  ctx.fillStyle = dark?'#161c40':'#273653'
  for(const [u,v] of [[.407,.282],[.439,.23],[.466,.303]]){
    const x=u*width,y=v*height
    rect(x,y,2,1);rect(x+2,y+1,2,1);rect(x+4,y,2,1)
  }
  const bank = document.createElement('canvas')
  bank.width = width
  bank.height = height
  const foreground = bank.getContext('2d')!
  foreground.fillStyle = dark ? '#090f27' : '#122e51'
  for(let x=0;x<width;x++){
    const edge=Math.max(0,(x/width-.72)/.28,(.345-x/width)/.345)
    if(!edge) continue
    const y=Math.round(height*(1-.295*edge)+Math.sin(x*.13)+random())
    foreground.fillRect(x,y,1,height)
    if(random()<.34){
      const h=Math.round(edge*(random()**3*.41+.08)*height)+2
      foreground.fillRect(x,y-h,1,h+2)
      for(let j=3;j<h*.89;j++){
        const n=Math.floor(j*(.085+random()*.12))
        foreground.fillRect(x-n,y-h+j,2*n+1,1)
      }
    }
  }
  return { scene,bank,sun,horizon }
}

function draw(ctx:CanvasRenderingContext2D, frame:ReturnType<typeof landscape>, t:number, pointer:number, power:number) {
  const {scene,bank,sun,horizon} = frame
  const {width,height} = scene
  ctx.drawImage(scene,0,0)
  ctx.fillStyle='#fff8d2'
  for(let y=horizon;y<height;y++) {
    const depth = y-horizon
    const wave = Math.sin(depth*4+t*1.6)+Math.sin(depth*7-t*1.1)
    const shift = Math.round(wave*(1+depth*.2))
    const source = Math.max(0,Math.round(horizon-1-depth*1.55+wave))
    ctx.drawImage(scene,0,source,width,1,shift,y,width,1)
    ctx.globalAlpha=.4
    const w = Math.floor(3+Math.abs(Math.sin(3.7*depth+t))*(height*.14))
    ctx.fillRect(sun+shift-Math.floor(w/2),y,w,1)
    if(power>.01) {
      ctx.globalAlpha = power*.5
      ctx.fillRect(Math.round(pointer*width+wave*depth*.6),y,w,1)
    }
    ctx.globalAlpha=1
  }
  ctx.drawImage(bank,0,0)
}

export function PixelWave({paused}: {paused:boolean}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const system = matchMedia('(prefers-color-scheme: dark)')
    const root = document.documentElement
    let frame: ReturnType<typeof landscape>
    let pointer = .5, power = 0, target = 0, raf = 0, last = 0
    let visible = true, dark = false
    function paint() {
      draw(ctx!,frame,time.current,pointer,power)
    }
    function tick(now:number) {
      raf = requestAnimationFrame(tick)
      if (now-last < 40) return
      time.current += Math.min(.08,(now-last)/1000)
      last = now
      power += (target-power)*.18
      paint()
    }
    function sync() {
      const choice = root.dataset.theme
      const night = choice === 'dark' || (choice !== 'light' && system.matches)
      if (!frame || night !== dark || frame.scene.width !== canvas.width || frame.scene.height !== canvas.height) {
        dark = night
        frame = landscape(canvas.width,canvas.height,dark)
      }
      if (paused || reduced.matches || document.hidden || !visible) {
        cancelAnimationFrame(raf)
        raf = 0
      } else if (!raf) raf = requestAnimationFrame(tick)
      paint()
    }
    function resize() {
      canvas.width = Math.max(1,Math.round(canvas.clientWidth/2))
      canvas.height = Math.max(1,Math.round(canvas.clientHeight/2))
      sync()
    }
    function move(event:PointerEvent) {
      if (event.pointerType === 'touch') return
      pointer = event.offsetX/canvas.clientWidth
      target = 1
    }
    function leave() { target = 0 }
    const size = new ResizeObserver(resize)
    const visibility = new IntersectionObserver(([entry])=>{visible = entry.isIntersecting;sync()})
    const theme = new MutationObserver(sync)
    resize()
    visibility.observe(canvas)
    size.observe(canvas)
    theme.observe(root,{attributeFilter:['data-theme']})
    reduced.addEventListener('change',sync)
    system.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    canvas.addEventListener('pointermove',move)
    canvas.addEventListener('pointerleave',leave)
    return () => {
      cancelAnimationFrame(raf)
      theme.disconnect()
      size.disconnect()
      visibility.disconnect()
      system.removeEventListener('change',sync)
      reduced.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
      canvas.removeEventListener('pointermove',move)
      canvas.removeEventListener('pointerleave',leave)
    }
  },[paused])
  return <canvas aria-hidden="true" ref={ref} />
}
