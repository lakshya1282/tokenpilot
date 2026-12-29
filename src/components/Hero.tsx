'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {ArrowUpRight,ArrowRight,Check,Copy,Terminal,Search,CodeXml,FlaskConical,Layers,Workflow,MessageSquare,Pause,Play} from 'lucide-react'
import {Logo,GitHub} from './Brand'
import {site} from '@/config/site'
import './hero.css'

function Sparks(){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 if(matchMedia('(max-width:600px)').matches)return
 const ctx=canvas.current?.getContext('2d')
  if(!ctx)return
  let seed=98
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<560;i++){
    const a=rand()*6.283,r=90+rand()**2*420
    ctx.fillStyle='rgba(174,242,63,'+rand()*.68+')'
    ctx.fillRect(560+Math.cos(a)*r,364+Math.sin(a)*r*.64,rand()*3+1,2)
  }
 },[])
 return <canvas aria-hidden="true" ref={canvas} width="1120" height="800"/>
}
const routes=[
 'M280 56V145','M230 182H98','M330 182H462',
 'M280 225V302','M264 225V240Q264 257 247 257H105Q88 257 88 274V304',
 'M296 225V240Q296 257 313 257H455Q472 257 472 274V304',
 'M88 74V104Q88 118 102 118H192Q206 118 206 132V284Q206 298 192 298H119',
 'M472 74V104Q472 118 458 118H368Q354 118 354 132V284Q354 298 368 298H441'
]
function Circuit({optimized}:{optimized:boolean}){
 return <svg className="wires" viewBox="0 0 560 400" fill="none" aria-hidden="true">
 {[-1,1].map(side=><g key={side} transform={side===1?'':'translate(560 0) scale(-1 1)'}>
 {[0,1,2,3,4].map(i=><g key={i} stroke="#a3e635" opacity={optimized?.3-i*.046:.09} strokeWidth=".8">
 <path d={`M${295+i*7} 138 v-22 l${32-i*3} -${32-i*3}h${52+i*9}l21 -21h${26+i*9}`}/>
 <path d={`M327 ${199+i*7}h${43-i*6}l${32-i*3} ${32-i*3}h${98+i*10}l19 19`}/>
 <circle cx={426+i*13} cy={63+i*3} r="2"/><circle cx={519+i} cy={250+i*4} r="2"/>
 </g>)}</g>)}
 {routes.map((d,i)=>{
 const live=optimized?i<5:i===0||i>=3
 if(optimized&&i>5)return null
 return <g key={d} opacity={live?1:.27} style={{color:optimized&&live?'var(--lime)':'#9198a4'}}>
 <path d={d} stroke="currentColor" opacity=".75" strokeDasharray="2 4" strokeWidth="1.5"/>
 {live&&<path className="packet" d={d} stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" strokeDasharray="10 320" style={{animationDelay:-.39*i+'s'}}/>}
 </g>})}
 </svg>
}

function Demo(){
 const [on,set]=useState(true)
 const [paused,pause]=useState(false)
 const [tokens,update]=useState(35000)
 const value=useRef(35000)
 const demo=useRef<HTMLDivElement>(null)
 useEffect(()=>{
 const observer=new IntersectionObserver(([entry])=>demo.current?.classList.toggle('offscreen',!entry.isIntersecting))
 observer.observe(demo.current!)
 return ()=>observer.disconnect()
 },[])
 useEffect(()=>{
 const start=performance.now(),from=value.current,to=on?35000:100000
 if(from===to)return
 let frame=0
 function tick(now:number){
  const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-start)/560)
  update(value.current=Math.round(from+(to-from)*(1-(1-t)**3)))
  if(t<1) frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
 return ()=>cancelAnimationFrame(frame)
 },[on])
 return <div ref={demo} className={'demo '+(on?'optimized ':'standard ')+(paused?'paused':'')} role="group" aria-label="Interactive orchestration example">
 <div className="switcher"><button aria-pressed={!on} onClick={()=>set(false)}>Standard Orchestration</button><button aria-pressed={on} onClick={()=>set(true)}><Logo size={16}/>TokenPilot</button></div>
 <div className="diagram">
 <Sparks/><Circuit optimized={on}/>
 <div className="endpoint prompt"><MessageSquare/>Developer prompt</div>
 <div className="endpoint shared"><Layers/>Shared context</div>
 <div className="chip">{on?<><Logo size={46}/>TokenPilot</>:<><Workflow size={34}/>Standard</>}</div>
 <div className="endpoint local"><Terminal/>Local execution</div>
 {['Research','Development','Testing'].map((name,i)=>{
 const Icon=[Search,CodeXml,FlaskConical][i]
 const idle=on&&i===2
 return <div key={name} className={'endpoint agentNode '+(idle?'idle':'')} style={{left:[15.72,50,84.28][i]+'%'}}><Icon/><span>{name}<small>{idle?'Bypassed':'Agent'}</small></span>{idle?<i/>:<Check className="done" aria-label="Completed"/>}</div>
 })}
 </div>
 <div className="budget">
 <div>Token budget <strong>{tokens.toLocaleString('en-US')} <span>/ 100,000</span></strong>{on&&<b>−65%</b>}</div>
 <div className="track"><div style={{width:tokens/1000+'%'}}/></div>
 </div>
 <div className="simLabel">Illustrative simulation<button onClick={()=>pause(!paused)} aria-label={paused?'Play packet animation':'Pause packet animation'}>{paused?<Play size={12}/>:<Pause size={12}/>}</button></div>
 </div>
}

export default function Hero({ready}:{ready:boolean}){
 const cmd=ready?site.command:'git clone '+site.repoUrl+'.git'
 const [status,setStatus]=useState('')
 async function copy(){
 try{await navigator.clipboard.writeText(cmd);setStatus('Copied')}catch{setStatus('Select text to copy')}
 setTimeout(()=>setStatus(''),2000)
 }
 return <section className="hero" aria-labelledby="pitch"><div className="wrap heroGrid">
 <div className="pitch">
 <div className="badge"><span/>Open Source <em>•</em> Agent Optimization Skill</div>
 <h1 id="pitch">Build more.<br/>Spend <strong>fewer tokens.</strong></h1>
 <p>TokenPilot helps AI coding agents plan smarter, share context and eliminate unnecessary work while keeping your usage budget in mind.</p>
 <div className="actions"><Link prefetch={false} className="btn primary" href="/docs#installation" onPointerMove={e=>{const box=e.currentTarget.getBoundingClientRect();e.currentTarget.style.translate=(e.clientX-box.x-box.width/2)*.04+'px '+(e.clientY-box.y-box.height/2)*.08+'px'}} onPointerLeave={e=>e.currentTarget.style.translate=''}>Install TokenPilot <ArrowRight size={18}/></Link>
 <a data-repo href={site.repoUrl} className="btn secondary"><GitHub/> View on GitHub <ArrowUpRight size={15}/></a></div>
 <div className="quickCmd"><span>$</span><code>{cmd}</code><button onClick={copy} aria-label="Copy command">{status==='Copied'?<Check size={17}/>:<Copy size={17}/>}<span role="status">{status}</span></button></div>
 <div className="notes">{!ready&&<Link prefetch={false} href="/docs#installation">Preview only · Repository unavailable <ArrowUpRight size={13}/></Link>}Local-first · Lightweight · No additional API key required for the skill itself</div>
 </div><Demo/></div></section>
}
