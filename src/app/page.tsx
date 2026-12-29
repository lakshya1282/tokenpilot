import {ArrowUpRight,Plus} from 'lucide-react'
import {site} from '@/config/site'
import {getRepo} from '@/config/github'
import Hero from '@/components/Hero'
import {GitHub} from '@/components/Brand'
import Comparison from '@/components/Comparison'
import Lower,{FinalCTA} from '@/components/Lower'
import {Installation,Environments} from '@/components/Install'
import './home.css'

const faq=[
 ['What is TokenPilot?', 'An instruction-driven skill that helps a coding agent decide what context to read, when to delegate and which checks can run locally.'],
 ['How does TokenPilot reduce token consumption?', 'It asks agents to share findings, retrieve only relevant files and summarize local test results. That can reduce repeated model calls and long inputs.'],
 ['Does it require an API key?', 'The skill itself needs no additional key. Your coding agent still uses its usual account, subscription or API credentials.'],
 ['Does it work with my existing AI subscription?', 'If your agent supports project skills, you can use its existing account. The provider sets usage limits and decides what quota information is visible.'],
 ['Can it guarantee 80% token savings?', 'No. The examples here are simulations. Compare similar tasks with the same model and acceptance tests to measure your own results.'],
 ['Does it modify my source code?', 'Installing a skill adds files to the skill directory. When you request implementation work, your coding agent can edit source files within the permissions you grant it.'],
 ['Can it control other running AI sessions?', 'No. Its instructions apply to the session using it. It cannot independently stop in-flight requests or enforce account-wide limits.'],
 ['How do I install it?', <>Follow the <a href="/docs#installation">installation guide</a> for your environment. Check repository availability and review the skill files before enabling it.</>],
 ['Is TokenPilot free?', 'TokenPilot is designed for open-source distribution. Check the repository license for usage terms. Your model provider may still charge for usage.'],
 ['How can I contribute?', <>When the repository is public, check <a data-repo href={site.repoUrl+'/issues'}>open issues</a>, describe a reproducible problem or propose a focused change with tests.</>]
] as const
export default async function Home(){
 const repo=await getRepo()
 return <main>
 <Hero ready={repo.installable}/>
 <Comparison/><Lower/><Environments/><Installation/>
 <section className="section"><div className="wrap community">
 <div className="eyebrow">Open source</div><h2>Built for developers.<br/>Open to everyone.</h2>
 <div className="stats">{Object.entries({Stars:repo.stars,Forks:repo.forks,Contributors:repo.contributors,'Latest release':repo.release}).map(([key,value])=><div key={key}>{key}<strong>{value??'—'}</strong></div>)}</div>
 {!repo.available&&<p>Repository unavailable. GitHub statistics will appear when the project is public and reachable.</p>}
 <div className="actions"><a className="btn secondary" data-repo href={site.repoUrl}><GitHub/>View source</a>
 <a className="btn" data-repo href={site.repoUrl+'/issues'}>Contribute on GitHub <ArrowUpRight size={17}/></a></div>
 </div></section>
 <section className="section"><div className="wrap faq">
 <div><div className="eyebrow">FAQ</div><h2>Frequently asked questions.</h2></div>
 <div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}</div>
 </div></section>
 <FinalCTA/>
 </main>
}
