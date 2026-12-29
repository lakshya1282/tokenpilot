"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { Search, X, Pencil, CircleAlert, Menu, ChevronDown } from "lucide-react";
import { site } from "@/config/site";

const groups = [
  ["Getting Started", "Introduction", "Installation", "Supported Environments", "Quick Start"],
  ["Using TokenPilot", "Execution Modes", "Agent Orchestration", "Token Optimization", "Budget Calculator", "Example Prompts"],
  ["Resources", "Benchmarking", "Troubleshooting", "Limitations", "Contributing"],
];
const sections = groups.flatMap(([, ...titles]) => titles);
const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export function DocsNav({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("introduction");
  const [open, toggle] = useState(false);
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const index = useRef<Record<string, string>>({});
  const current = groups.find(([,...items]) => items.some(name => slug(name) === active)) ?? groups[0];

  useEffect(() => {
    const headings = sections.map(name => document.getElementById(slug(name))!);
    index.current = Object.fromEntries(headings.map(el => [el.id, el.textContent.toLowerCase()]));
    const sync = () => {
      let id = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > 175) break;
        id = heading.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = headings.at(-1)!.id;
      setActive(id);
    };
    function keys(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search.current?.focus();
      } else if (e.key === "Escape") {
        setQuery("");
        toggle(false);
        search.current?.blur();
      }
    }
    sync();
    window.addEventListener("scroll", sync, { passive:true });
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("keydown", keys);
    };
  }, []);

  const term = query.trim().toLowerCase();
  const matches = sections.filter(name => term.split(/\s+/).every(word =>
    name.toLowerCase().includes(word) || index.current[slug(name)]?.includes(word)
  ));
  function closeMenu() {
    toggle(false);
    setQuery("");
  }
  function link(name: string) {
    const id = slug(name);
    return <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={closeMenu}>{name}</a>;
  }

  return <main className="wrap tp-docs">
    <aside className="tp-doc-left">
      <div className="tp-doc-tools">
        <button className="tp-doc-menu" aria-expanded={open} onClick={() => { toggle(!open); setQuery(""); }}>
          <Menu size={16} /> Guide <ChevronDown size={14} />
        </button>
        <div className="tp-search">
          <Search size={15} />
          <input ref={search} value={query} onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && term && matches.length) {
                window.location.hash = slug(matches[0]);
                closeMenu();
                search.current?.blur();
              }
            }}
            placeholder="Search docs" aria-label="Search documentation" type="text" />
          {query ? <button aria-label="Clear search" onClick={() => setQuery("")}><X size={15} /></button> : <kbd>⌘ K</kbd>}
        </div>
      </div>
      <nav aria-label="Documentation" data-open={open || !!term}>
        {term ? <><p role="status">{matches.length ? `${matches.length} results` : "No matching sections"}</p>{matches.map(link)}</> :
          groups.map(([label, ...items]) => <div key={label}><p>{label}</p>{items.map(link)}</div>)}
        <Resources />
      </nav>
    </aside>
    <article className="tp-guide">{children}</article>
    <aside className="tp-doc-right">
      <nav aria-label="On this page"><p>On this page</p>{current.slice(1).map(link)}</nav>
      <Resources />
    </aside>
  </main>;
}

function Resources() {
  return <div className="tp-doc-resources">
    <a data-repo href={site.repoUrl + "/edit/HEAD/SKILL.md"}><Pencil size={14} /> Edit on GitHub</a>
    <a data-repo href={site.repoUrl + "/issues/new"}><CircleAlert size={14} /> Report an issue</a>
  </div>;
}
