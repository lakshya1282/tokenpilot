'use client'
import {useEffect,useRef,useState} from 'react'
import {Menu,X,ArrowUpRight,Star} from 'lucide-react'
import {usePathname} from 'next/navigation'
import {useAnimate} from 'motion/react-mini'
import Link from 'next/link'
import {Logo,GitHub} from './Brand'
import {site} from '@/config/site'

const links=[['Overview','/'],['How it works','/#how-it-works'],['Features','/#features'],['Documentation','/docs']]
export default function Header({stars,available}:{stars?:number,available:boolean}){
 const path=usePathname()
 const [,animate]=useAnimate()
 const previous=useRef(path)
 useEffect(()=>{
   if(previous.current!==path && !matchMedia('(prefers-reduced-motion: reduce)').matches){
     animate('#main',{opacity:[.5,1]},{duration:.24})
   }
   previous.current=path
 },[path,animate])
 const [active,setActive]=useState(0),[menu,setMenu]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const menuBtn=useRef<HTMLButtonElement>(null)
 const [target,setTarget]=useState(site.repoUrl)
 useEffect(()=>{
  function update(){
   const above=(id:string)=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<180
   setActive(path==='/docs'?3:above('features')?2:above('how-it-works')?1:0)
  }
  function click(e:MouseEvent){
   const el=e.target as Element
   if(!el.closest('.menuBtn')) setMenu(false)
   const anchor=el.closest('a')
   if(!available && anchor?.href.startsWith(site.repoUrl)&&!dialog.current?.contains(anchor)&&!e.ctrlKey&&!e.metaKey){
     e.preventDefault();setTarget(anchor.href);dialog.current?.showModal()
   }
  }
  function key(e:KeyboardEvent){if(e.key==='Escape'&&menu){setMenu(false);menuBtn.current?.focus()}}
  update()
  window.addEventListener('scroll',update,{passive:true})
  document.addEventListener('click',click,true)
  document.addEventListener('keydown',key)
  return ()=>{window.removeEventListener('scroll',update);document.removeEventListener('click',click,true);document.removeEventListener('keydown',key)}
 },[path,available,menu])
 return <><header className="topbar wrap">
 <Link prefetch={false} className="brand" href="/"><Logo/>TokenPilot</Link>
 <div className="topActions">
 <a data-repo href={site.repoUrl} aria-label="TokenPilot on GitHub" className="ghLink"><GitHub size={20}/>{stars!=null&&<><Star size={14}/>{stars.toLocaleString('en-US')}</>}</a>
 <Link prefetch={false} className="btn primary" href="/docs#installation">Install TokenPilot <ArrowUpRight size={16}/></Link>
 <button className="menuBtn" ref={menuBtn} aria-label="Toggle navigation" aria-controls="primaryNav" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
 <nav id="primaryNav" className={menu?'opened':''} aria-label="Main">
 {links.map(([label,url],i)=><Link prefetch={false} key={url} href={url} aria-current={active===i?'location':undefined}>{label}</Link>)}
 <a className="mobileRepo" href={site.repoUrl} data-repo>GitHub {stars!=null&&' · '+stars.toLocaleString('en-US')+' stars'}</a>
 </nav></header>
 <dialog className="repoDialog" ref={dialog} aria-labelledby="repoTitle">
 <button aria-label="Close" onClick={()=>dialog.current?.close()}><X size={20}/></button><GitHub size={29}/>
 <h2 id="repoTitle">Repository unavailable</h2>
 <p>We couldn’t verify {site.owner}/{site.repository} on GitHub. It may be private or unpublished. Installation examples are previews until the skill files are available.</p>
 <a href={target} className="btn secondary" onClick={()=>dialog.current?.close()}>Check GitHub <ArrowUpRight size={16}/></a>
 </dialog></>
}
