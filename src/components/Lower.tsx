"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Database, FileSearch, GitFork, Leaf, ListTree, ScanLine, SlidersHorizontal, Terminal, Workflow } from "lucide-react";
import { Logo, GitHub } from "@/components/Brand";
import { site } from "@/config/site";
import "./lower.css";

const stages = [
  { name: "Understand", icon: ScanLine, detail: "Analyze the task, constraints and acceptance criteria.", example: "Fix the CSV export. Keep the API unchanged." },
  { name: "Inspect", icon: SlidersHorizontal, detail: "Check available quota and supported usage information.", example: "Quota unavailable. Use the user’s task limit." },
  { name: "Plan", icon: ListTree, detail: "Determine which tasks require AI and which can run locally.", example: "Inspect the formatter. Run CSV tests locally." },
  { name: "Orchestrate", icon: GitFork, detail: "Coordinate agents according to dependencies and available resources.", example: "Split formatter edits from test fixture work." },
  { name: "Optimize", icon: FileSearch, detail: "Reduce repeated context, redundant operations and retries.", example: "Share one failing row with both agents." },
  { name: "Verify", icon: Check, detail: "Run tests and compare measurable outcomes.", example: "Export passes. API signature unchanged." },
];

const coords = [[66,48],[196,48],[326,48],[326,160],[196,160],[66,160]];
const offsets = [632,502,372,260,130,0];

// Keep examples fully rendered until the animation module is available.
function useTimeline() {
  const container = useRef<HTMLDivElement>(null);
  const [engine, setEngine] = useState<typeof import("gsap").gsap>();
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let mounted = true;
    let visible = false;
    const update = () => {
      if (!visible || motion.matches) {
        setEngine(undefined);
        return;
      }
      import("gsap").then(({gsap}) => {
        if (mounted && visible && !motion.matches) setEngine(() => gsap);
      }).catch(() => { /* The static SVG and text remain usable. */ });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, {rootMargin: "120px"});
    observer.observe(container.current!);
    motion.addEventListener("change", update);
    return () => {
      mounted = false;
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);
  return {container, engine};
}

function Process() {
  const [stage, setStage] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const {container, engine} = useTimeline();
  const previous = useRef(0);
  useEffect(() => {
    const from = previous.current;
    previous.current = stage;
    if (!engine) return;
    const context = engine.context(() => {
      engine.timeline()
        .fromTo(".tp-trace", {strokeDashoffset: offsets[from]}, {strokeDashoffset: offsets[stage], duration: .34, ease: "power2.out"})
        .fromTo(".tp-output span", {clipPath: "inset(0% 100% 0% 0%)"}, {clipPath: "inset(0% 0% 0% 0%)", duration: .55, ease: "steps(36)"}, .07);
    }, container);
    return () => context.revert();
  }, [engine, stage, container]);
  useEffect(() => {
    const steps = Array.from(list.current!.children);
    let frame = 0;
    const sync = () => {
      frame = 0;
      const focus = innerHeight * (innerWidth <= 760 ? 0.71 : 0.53);
      const bounds = list.current!.getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom < 0) return;
      const distances = steps.map(step => {
        const box = step.getBoundingClientRect();
        return Math.abs(box.top + box.height / 2 - focus);
      });
      setStage(distances.indexOf(Math.min(...distances)));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(sync); };
    sync();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <section id="how-it-works" className="section">
    <div className="wrap">
      <div className="eyebrow">How it works</div>
      <h2>Intelligence before execution.</h2>
      <div className="tp-flow">
        <div className="tp-console" ref={container}>
          <div className="tp-run"><span>Example run / CSV export</span><span>0{stage + 1} / 06</span></div>
          <svg viewBox="0 0 392 202" aria-hidden="true">
            <path d="M66 48H326V160H66" stroke="#393d43" strokeDasharray="3 4" fill="none"/>
            <path d="M66 48H326V160H66" stroke="var(--lime)" strokeDasharray="632" strokeDashoffset={offsets[stage]} fill="none" className="tp-trace"/>
            {stages.map(({icon: Icon, name}, i) => <g key={name} transform={`translate(${coords[i].join(" ")})`} color={stage >= i ? "var(--lime)" : "var(--muted)"}>
              <rect x="-24" y="-24" width="48" height="48" rx="12" fill={i === stage ? "#243317" : "#13161a"} stroke={i === stage ? "currentColor" : "#383c41"}/>
              <Icon size={21} strokeWidth={1.6} x="-10.5" y="-10.5"/>
              <text y="41" textAnchor="middle" fill="currentColor">{name}</text>
            </g>)}
          </svg>
          <div className="tp-output" aria-live="polite"><ChevronRight size={16}/><span key={stage}>{stages[stage].example}</span></div>
        </div>
        <div ref={list} className="tp-steps">
          {stages.map(({name, detail}, i) => <button key={name} onClick={() => setStage(i)} aria-pressed={stage === i}>
            <span>0{i+1}</span><span><strong>{name}</strong>{detail}</span>
          </button>)}
        </div>
      </div>
    </div>
  </section>;
}

const features = [
  ["Quota-Aware Planning", "Scale the plan to the remaining budget when usage data is available."],
  ["Intelligent Agent Allocation", "Bring in a specialist when a task can move forward independently."],
  ["Context Optimization", "Retrieve the relevant lines and leave unrelated files out of the prompt."],
  ["Local Execution", "Run checks locally and send just the relevant results back to the model."],
  ["Duplicate Work Prevention", "Share one set of findings so each agent can skip the same search."],
  ["Quality Verification", "Check both runs against the same requirements before comparing cost."],
];

function Example({ index, active }: { index: number; active: boolean }) {
  const lime = "var(--lime)";
  const dim = "#393e45";
  const ink = "#b2bac4";
  switch(index) {
    case 0:
      return <>
        {Array.from({length: 45}, (_, i) => <path key={i} transform={`rotate(${-100+i*200/44} 150 112)`} d="M150 15v16" stroke={i < (active ? 14 : 32) ? lime : dim} strokeWidth="4" style={{transitionDelay: (active ? 45-i : i)*6+"ms"}} />)}
        <text x="150" y="92" fontSize="30" fill="#f5f7fa">{active ? 31 : 71}%</text>
        <text x="150" y="113">remaining</text>
      </>;
    case 1:
      return <>
        <path d="M55 72H233M55 72H114Q124 72 124 62V34Q124 24 134 24H233M55 72H114Q124 72 124 82V110Q124 120 134 120H233" fill="none" stroke={dim} strokeWidth="1.5"/>
        <path d={active ? "M55 72H114Q124 72 124 82V110Q124 120 134 120H233" : "M55 72H233"} stroke={lime} className="tp-data" strokeDasharray="5 5" fill="none"/>
        <rect x="33" y="50" width="44" height="44" rx="10" stroke={dim} fill="#171b20"/><Workflow x="45" y="62" size={20} color={lime}/>
        {["Research", "Develop", "Test"].map((label,i) => <g key={label} transform={`translate(185 ${8+48*i})`}>
          <rect width="94" height="32" rx="7" fill="#13161a" stroke={active ? (i ? lime : dim) : (i===1 ? lime : dim)}/>
          <circle cx="14" cy="16" r="3" fill={i===1 || (active && i===2) ? lime : dim}/><text x="54" y="20">{label}</text>
        </g>)}
      </>;
    case 2:
      return <>
        {[0,1,2].map(i => <g key={i} style={{transform:`translate(${16+i*25}px, ${12+i*10}px)`, opacity: active && i<2 ? 0.12 : 1}}>
          <rect width="97" height="106" rx="7" fill="#13161a" stroke={dim}/>
          {[48,36,64,52,42,66,36].map((w,j) => <path key={j} d={`M${12+j%2*6} ${16+j*12}h${w}`} strokeWidth="4" stroke={i===2 && j>1 && j<5 ? lime : dim}/>)}
        </g>)}
        <path d="M163 72H211m-5-5 5 5-5 5" fill="none" stroke={ink} strokeDasharray="2 2"/>
        <g style={{transformOrigin:"254px 72px", transform:active?"scale(1.14)":"none"}}>
          <rect x="220" y="48" height="48" width="68" rx="7" stroke="#41592b" fill="#172112"/>
          <path d="M232 62h40M237 72h28M232 82h36" stroke={lime} strokeWidth="4"/>
        </g>
      </>;
    case 3:
      return <g textAnchor="start">
        <rect x="20" y="13" width="260" height="119" fill="#090b0d" stroke={dim} rx="9"/>
        <Terminal size={15} x="34" y="25" color={ink}/><text x="58" y="37">local</text>
        <path d="M20 48H280" stroke={dim}/>
        <text x="35" y="72" fill="#fff">$ npm test -- csv</text>
        <text x="35" y="94" className={active ? "tp-type" : ""} fill={lime}>{active ? "✓ 12 tests passed" : "› running csv.test.ts"}</text>
        <path d="M36 105v12" stroke={lime} strokeWidth="6"/>
      </g>;
    case 4:
      return <>
        {[36,150,264].map((x,i) => <g key={x}>
          <path d={`M150 45C150 77 ${x} 50 ${x} 100`} stroke={active ? lime : "#686f77"} strokeDasharray="3 4" fill="none" className="tp-data"/>
          <rect x={x-25} y="98" width="50" height="34" rx="8" stroke={dim} fill="#13161a"/>
          <text x={x} y="119" fill={active ? lime : ink}>{active ? "✓" : "A0"+(i+1)}</text>
        </g>)}
        <rect x="79" y="8" width="142" height="38" rx="8" stroke="#41592b" fill="#172112"/>
        <Database size={16} x="92" y="19" color={lime}/><text x="160" y="31" fill={lime}>Shared notes</text>
      </>;
    default:
      return <>
        <text x="180" y="22">Base</text><text x="252" y="22">Pilot</text>
        {["Exports CSV","Keeps API","Tests pass"].map((v,i) => <g key={v} transform={`translate(24 ${50+i*34})`}>
          <path d="M0 -16H252" stroke={dim}/><text x="0" y="5" textAnchor="start">{v}</text>
          {[156,228].map(x => <g key={x} style={{opacity:active?1:0.6,transitionDelay:i*90+"ms"}}>
            <circle cx={x} r="10" fill={active?"#243317":"#181c20"}/>
            <Check x={x-7} y="-7" size={14} color={x===228 || active ? lime : ink}/>
          </g>)}
        </g>)}
      </>;
  }
}

const outcomes = [
  ["71% left · Full review", "31% left · Focused review"],
  ["One active agent", "Two active agents"],
  ["Review files", "Keep selected lines"],
  ["Run tests", "12 tests passed"],
  ["Request context", "All agents synced"],
  ["Compare checks", "All criteria match"],
];

function Feature({ index }: { index: number }) {
  const [selected, select] = useState(false);
  const [hover, setHover] = useState(false);
  const active = selected || hover;
  return <article>
    <button className="tp-art" title={`Toggle ${features[index][0]} example`} aria-pressed={selected}
      onPointerEnter={event => setHover(event.pointerType === "mouse")} onPointerLeave={() => setHover(false)}
      onClick={() => { setHover(false); select(!selected); }}>
      <svg aria-hidden="true" viewBox="0 0 300 146" fill="#b2bac4" textAnchor="middle"><Example index={index} active={active}/></svg>
      <span><b className="sr-only">Toggle {features[index][0]} example. </b>{outcomes[index][Number(active)]} <ChevronRight size={13}/></span>
    </button>
    <h3>{features[index][0]}</h3>
    <p>{features[index][1]}</p>
  </article>;
}

const modes = [
  { title: "Eco mode", icon: Leaf, items: ["Single-agent execution", "Minimal context", "Local tools prioritized", "Designed for limited quota"] },
  { title: "Balanced mode", icon: Workflow, items: ["Selective delegation", "Dependency-aware execution", "Quality-conscious optimization", "Parallel execution where justified"] }
];

export default function Lower() {
  return <>
    <Process/>
    <section className="section" id="features">
      <div className="wrap">
        <div className="eyebrow">Features</div>
        <h2>Every token should have a purpose.</h2>
        <div className="tp-grid">{features.map(([name], i) => <Feature index={i} key={name}/>)}</div>
        <p className="tp-caption">Select an illustration to try an example. All values are simulated.</p>
      </div>
    </section>
    <section className="section" id="modes">
      <div className="wrap">
        <div className="eyebrow">Execution modes</div>
        <h2>Choose how your agents work.</h2>
        <div className="tp-modes">
          {modes.map(({title, icon: Icon, items}) => <article key={title}>
            <h3><Icon size={24} strokeWidth={1.6}/>{title}</h3>
            <ul>{items.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
          </article>)}
        </div>
        <div className="tp-roadmap">
          <h3>Roadmap <small>Planned</small></h3>
          <ul>{["Adaptive mode", "Performance mode", "Automatic historical usage prediction", "Live orchestration dashboard", "Hard budget enforcement"].map(v => <li key={v}>{v}</li>)}</ul>
        </div>
      </div>
    </section>
  </>;
}

function Converge() {
  return <div aria-hidden="true" className="tp-converge">
    <svg viewBox="0 0 900 180" fill="none">
      {[1,-1].map(side => <g key={side} transform={`translate(450 90) scale(${side} 1)`}>
        {[-70,-38,0,38,70].map((y,i) => {
          const d = `M${370-i%3*40} ${y}H215C148 ${y} 156 ${y*0.2} 74 ${y*0.2}H0`;
          return <g key={y}>
            <circle cx={370-i%3*40} cy={y} r="3" stroke="#69834c"/>
            <path d={d} stroke="#2c3c20"/>
            <path d={d} stroke="var(--lime)" strokeWidth="2" strokeLinecap="round" pathLength="100" strokeDasharray="1 99" style={{animationDelay:-i*0.8+"s"}}/>
          </g>;
        })}
      </g>)}
    </svg>
    <div><Logo size={44}/></div>
  </div>;
}

export function FinalCTA() {
  return <section className="section tp-final">
    <div className="wrap">
      <Converge/>
      <h2>Make every token count.</h2>
      <p>Give your coding agents a smarter way to work.</p>
      <div className="tp-actions">
        <Link prefetch={false} className="btn primary" href="/docs#installation">Install TokenPilot <ArrowUpRight size={17}/></Link>
        <a className="btn secondary" href={site.repoUrl} data-repo><GitHub size={18}/> Star on GitHub</a>
      </div>
    </div>
  </section>;
}
