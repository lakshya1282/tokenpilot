import localFont from 'next/font/local'
import {site} from '@/config/site'
import {getRepo} from '@/config/github'
import {Logo} from '@/components/Brand'
import Header from '@/components/Header'
import Link from 'next/link'
import './globals.css'
const GeistSans=localFont({src:'../fonts/Geist-Variable.woff2',variable:'--font-geist-sans',weight:'100 900',display:'swap'})
const GeistMono=localFont({src:'../fonts/GeistMono-Variable.woff2',variable:'--font-geist-mono',weight:'100 900',display:'swap',preload:false})

const title = 'TokenPilot — Quota-aware orchestration for coding agents'
const description = 'Plan coding tasks, share context across agents and run checks locally to reduce unnecessary token consumption.'
export const metadata = {metadataBase:new URL(site.origin),title,description,openGraph:{title,description,siteName:site.name,type:'website'}}
export const revalidate = 1800
export default async function RootLayout({children}:{children:React.ReactNode}){
 const repo=await getRepo()
 return <html lang="en" data-scroll-behavior="smooth" className={GeistSans.variable+' '+GeistMono.variable}><body>
 <a className="skip" href="#main">Skip to content</a>
 <Header stars={repo.stars} available={repo.available}/>
 <div id="main">{children}</div>
 <footer className="wrap"><Link prefetch={false} className="brand" href="/"><Logo size={26}/>TokenPilot</Link>
 <nav aria-label="Footer"><Link prefetch={false} href="/docs">Documentation</Link>
 <a data-repo href={site.repoUrl}>GitHub</a><a data-repo href={site.repoUrl+'/issues'}>Issues</a>
 {repo.discussions&&<a href={site.repoUrl+'/discussions'}>Discussions</a>}
 <a data-repo href={site.repoUrl+'/releases'}>Releases</a>{repo.license&&<a href={repo.license}>License</a>}</nav>
 <span>© {new Date().getFullYear()} · Built by <a href={site.portfolio}>{site.author}</a></span></footer>
 </body></html>
}
