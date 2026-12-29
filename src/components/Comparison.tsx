"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Check, Minus, RotateCcw } from "lucide-react";
import "./comparison.css";

const rows = [
  ["Repeated codebase analysis", "Shared project context"],
  ["Duplicate research", "Selective delegation"],
  ["Excessive context", "Focused file retrieval"],
  ["Unnecessary agent calls", "Local execution"],
  ["Repeated debugging loops", "Budget-aware planning"],
];
const examples = [100000, 250000, 500000];
const count = new Intl.NumberFormat("en-US", {maximumFractionDigits: 0});
const usd = new Intl.NumberFormat("en-US", {style:"currency", currency:"USD"});

function NumberDisplay({value, money = false}: {value:number; money?:boolean}) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef(value);
  const format = money ? usd : count;
  useEffect(() => {
    const from = last.current;
    if (from === value || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      last.current = value;
      return;
    }
    const start = performance.now();
    let frame = 0;
    function update(time: number) {
      const progress = Math.max(0, Math.min(1, (time - start) / 340));
      last.current = progress === 1 ? value : from + (value - from) * (1 - (1 - progress) ** 3);
      if (ref.current) ref.current.textContent = format.format(last.current);
      if (progress < 1) frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [value, format]);
  return <>
    <span ref={ref} aria-hidden="true">{format.format(value)}</span>
    <span className="sr-only">{format.format(value)}</span>
  </>;
}

function Bar({percent}: {percent: number}) {
  return <div aria-hidden className="tp-bar"><div style={{transform: `scaleX(${percent / 100})`}} /></div>;
}

const initial = ["100000", "10", "20", ""];
const fields = ["Average tokens per task", "Tasks per day", "Working days per month", "USD per million tokens (optional)"];
const maxima = [100000000, 10000, 31, 100000];

function Calculator() {
  const [values, setValues] = useState(initial);
  const [rate, setRate] = useState(65);
  const [tokens, tasks, days, cost] = values.map(Number);
  const total = tokens * tasks * days;
  const saved = Math.round(total * rate / 100);
  return <section className="section" id="calculator">
    <div className="wrap">
      <p className="eyebrow">Savings calculator</p>
      <h2>How much could you save?</h2>
      <div className="tp-split tp-calc">
        <div>
          <div className="tp-heading">
            <h3>Usage assumptions</h3>
            <button type="button" onClick={() => {setValues(initial);setRate(65);}}><RotateCcw size={14}/> Reset</button>
          </div>
          <div className="tp-inputs">
            {fields.map((label, i) => <label key={label}>{label}
              <input type="number" min="0" max={maxima[i]} inputMode={i === 3 ? "decimal" : "numeric"} step={i === 3 ? "any" : "1"}
                value={values[i]} placeholder={i === 3 ? "e.g. 3.50" : "0"} onChange={e => {
                  const raw = e.target.value;
                  const value = Math.min(maxima[i], Math.max(0, +raw));
                  const next = raw === "" ? "" : +raw === value && (i === 3 || Number.isInteger(value)) ? raw : String(Math.trunc(value));
                  setValues(prev => prev.map((old, index) => i === index ? next : old));
                }}/>
            </label>)}
          </div>
          <label className="tp-slider">
            <span>Assumed optimization <strong>{rate}%</strong></span>
            <input type="range" min={0} max={100} value={rate} aria-valuetext={rate+" percent"} onChange={e=>setRate(+e.target.value)}/>
          </label>
        </div>
        <div className="tp-estimates">
          <h3>Monthly estimate</h3>
          <div className="tp-metric">Standard tokens <b><NumberDisplay value={total}/></b></div>
          <Bar percent={total ? 100 : 0}/>
          <div className="tp-metric">Optimized tokens <b><NumberDisplay value={total-saved}/></b></div>
          <Bar percent={total ? 100-rate : 0}/>
          <div className="tp-saved" aria-live="polite" aria-atomic="true">
            <div>Tokens saved <b><NumberDisplay value={saved}/></b></div>
            <div>Cost savings <b>{values[3] ? <NumberDisplay value={saved * cost / 1e6} money/> : "—"}</b></div>
          </div>
        </div>
      </div>
      <p className="tp-note">Hypothetical estimates only. Subscription quotas may count usage differently. Enter a blended token price to estimate cost savings.</p>
    </div>
  </section>;
}

export default function Comparison() {
  const [sample, setSample] = useState(examples[0]);
  return <>
    <section className="section" id="comparison">
      <div className="wrap">
        <p className="eyebrow">The problem</p>
        <h2>Your agents are repeating themselves.</h2>
        <p className="tp-summary">Multiple agents often read the same files, repeat research and process unnecessary context. Every repetition consumes part of your available budget.</p>
        <div className="tp-compare-tools">
          <span><ArrowDownRight size={17}/>65% illustrative reduction</span>
          <div role="group" aria-label="Standard token consumption">
            {examples.map(v => <button type="button" key={v} aria-label={`${v/1000}k standard tokens`} aria-pressed={sample === v} onClick={()=>setSample(v)}>{v/1000}k</button>)}
          </div>
        </div>
        <div className="tp-split tp-compare" key={sample}>
          {["Conventional Orchestration","TokenPilot"].map((name,i) => {
            const Icon = i ? Check : Minus;
            return <div key={name}>
              <h3>{name}</h3>
              <div className="tp-token-count">{count.format(i ? sample * 0.35 : sample)} <span>tokens</span></div>
              <Bar percent={i ? 35 : 100}/>
              <ul>{rows.map(row => <li key={row[i]}><Icon size={16}/>{row[i]}</li>)}</ul>
            </div>;
          })}
        </div>
        <p className="tp-note">Simulated example. Actual savings depend on the task, model and execution environment.</p>
      </div>
    </section>
    <Calculator/>
  </>;
}
