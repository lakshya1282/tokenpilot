"use client";

import { useState, useEffect, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCode({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState("");
  useEffect(() => {
    if (!state) return;
    const id = setTimeout(() => setState(""), 2200);
    return () => clearTimeout(id);
  }, [state]);
  return (
    <button type="button" className="tp-copy" aria-label={`Copy ${label}`} onClick={async () => {
      try {
        await navigator.clipboard.writeText(value);
        setState("Copied");
      } catch {
        setState("Select text to copy");
      }
    }}>
      <span role="status">{state}</span>
      {state === "Copied" ? <Check size={15} /> : <Copy size={15} />}
    </button>
  );
}

export function Switcher({ label, options, children }: {
  label: string;
  options: string[];
  children: ReactNode[];
}) {
  const [current, choose] = useState(0);
  return (
    <div className="tp-switcher">
      <div className="tp-options" role="group" aria-label={label}>
        {options.map((name, i) =>
          <button key={name} type="button" onClick={() => choose(i)} aria-pressed={i === current}>{name}</button>
        )}
      </div>
      <div key={current} className="tp-panel">{children[current]}</div>
    </div>
  );
}
