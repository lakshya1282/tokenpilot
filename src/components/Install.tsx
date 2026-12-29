import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderTree, Terminal, MessageSquare, Info } from "lucide-react";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { getRepo } from "@/config/github";
import { site } from "@/config/site";
import { CopyCode, Switcher } from "./InstallControls";
import "./install.css";

const highlighter = createHighlighterCore({
  engine: createJavaScriptRegexEngine(),
  langs: [import("@shikijs/langs/shellscript"), import("@shikijs/langs/powershell")],
  themes: [import("@shikijs/themes/github-dark")],
});

export async function Code({ value, label = "Example prompt", lang = "text" }: {
  value: string;
  label?: string;
  lang?: "shellscript" | "powershell" | "text";
}) {
  const html = (await highlighter).codeToHtml(value, { lang, theme: "github-dark" });
  const Icon = lang !== "text" ? Terminal : label.includes("layout") ? FolderTree : MessageSquare;
  return (
    <div className="tp-code">
      <div><Icon size={15} />{label}<CopyCode value={value} label={label} /></div>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

const environments = [
  ["Google Antigravity", "Experimental", "https://antigravity.google/docs/skills/"],
  ["Codex", "Experimental", "https://learn.chatgpt.com/docs/build-skills"],
  ["Claude Code", "Unverified", "https://code.claude.com/docs/en/skills"],
  ["Cursor", "Unverified", ""],
  ["Other compatible coding agents", "Check skill support", ""],
];

export function Environments({ compact = false }: { compact?: boolean }) {
  const content = <>
    <div className="tp-platforms">
      {environments.map(([name, status, url]) =>
        <div key={name}>
          {url ? <a href={url}>{name} <ArrowUpRight size={14} /></a> : <span>{name}</span>}
          <small data-preview={status === "Experimental"}>{status}</small>
        </div>
      )}
    </div>
    <p className="tp-caption">Antigravity and Codex document project skills in <code>.agents/skills</code>. No end-to-end TokenPilot integration has been verified. Planned integrations will appear on the roadmap when announced.</p>
  </>;
  return compact ? content : (
    <section id="environments" className="section"><div className="wrap">
      <div className="eyebrow">Supported environments</div>
      <h2>Bring TokenPilot into your workflow.</h2>
      {content}
    </div></section>
  );
}

const example = "Use TokenPilot in Eco mode. Implement and test this feature while minimizing unnecessary token consumption.";
const path = site.installPath;
const layout = path.split("/").map((dir, i) => "  ".repeat(i) + dir + "/").join("\n") + `
      SKILL.md
      agents/
        openai.yaml
      scripts/
        pilot.mjs`;

function Commands({ manual = false }: { manual?: boolean }) {
  const base = manual ? "" : site.command + "\n";
  return <Switcher label="Operating system" options={["macOS / Linux", "Windows PowerShell"]}>
    <Code label={manual ? "Verify files" : "Install and verify"} lang="shellscript"
      value={base + `ls ${path}/SKILL.md \\\n   ${path}/agents/openai.yaml \\\n   ${path}/scripts/pilot.mjs`} />
    <Code label={manual ? "Verify files" : "Install and verify"} lang="powershell"
      value={base + `Get-Item ${path}/SKILL.md,\n         ${path}/agents/openai.yaml,\n         ${path}/scripts/pilot.mjs`} />
  </Switcher>;
}

export async function Installation({ compact = false }: { compact?: boolean }) {
  const repo = await getRepo();
  const content = <div className="tp-install">
    <div className="tp-install-main">
      {!repo.installable && <div className="tp-warning">
        <Info size={17} /><span><strong>Installation preview.</strong> The repository layout is unconfirmed. Wait until the three files below are available at the <a data-repo href={site.repoUrl}>repository root</a> before using these commands.</span>
      </div>}
      <Switcher label="Installation method" options={["Antigravity", "Codex", "Manual Installation"]}>
        <div>
          <p>Open a terminal at the root of your Antigravity workspace. With Git installed, clone into an empty skill folder and check the three paths.</p>
          <Commands />
          <p>Review the instructions and scripts, then reopen the workspace and check the skills menu for TokenPilot.</p>
        </div>
        <div>
          <p>From the repository root in Codex, use Git to add a project skill. Start with an empty destination.</p>
          <Commands />
          <p>Inspect the files, then start a new Codex session in the project and look for TokenPilot in the skill picker.</p>
        </div>
        <div>
          <p>Choose <strong>Code → Download ZIP</strong> on <a data-repo href={site.repoUrl}>GitHub</a>. Inspect the archive and copy its skill files into <code>{path}</code> without the enclosing archive folder.</p>
          <Commands manual />
          <p>Reopen the project. If your agent uses another skill directory, check its documentation before moving the files.</p>
        </div>
      </Switcher>
    </div>
    <div className="tp-install-aside">
      <Code label={repo.installable ? "Project layout" : "Expected layout"} value={layout} />
      <Code value={example} />
    </div>
  </div>;
  return compact ? content : (
    <section id="install" className="section"><div className="wrap">
      <div className="eyebrow">Installation</div>
      <h2>Get started in minutes.</h2>
      {content}
      <Link prefetch={false} href="/docs#installation" className="tp-more">Read the full documentation <ArrowRight size={16} /></Link>
    </div></section>
  );
}
