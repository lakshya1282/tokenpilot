import Link from "next/link";
import { ArrowRight, Info, GitBranch, Terminal, CheckCheck } from "lucide-react";
import { Environments, Installation, Code } from "@/components/Install";
import { Logo } from "@/components/Brand";
import { site } from "@/config/site";
import { DocsNav } from "./DocsNav";
import "./docs.css";

const title = "TokenPilot documentation — Installation and usage";
const description = "Set up project skills, choose an execution mode, coordinate agents and measure token use.";
export const metadata = {title, description, openGraph: {title, description, type:"website", url:site.docsUrl}};

export default function Documentation() {
  return <DocsNav>
    <section id="introduction">
      <div className="eyebrow">Documentation / Getting started</div>
      <h1>Introduction</h1>
      <p className="tp-lead">TokenPilot is an instruction-driven skill that helps coding agents decide what to read, when to delegate and which checks to run locally.</p>
      <Flow />
      <p>Give your agent a task, a mode and a clear definition of done. TokenPilot asks it to plan around those constraints, reuse findings and check the result against your acceptance criteria.</p>
      <div className="tp-doc-note"><Info size={17} /><p><strong>Budgets are advisory.</strong> Your agent controls execution and its provider controls billing. TokenPilot can only use quota information that the host exposes or that you supply.</p></div>
    </section>
    <section id="installation">
      <h2>Installation</h2>
      <p>Choose a project and a supported skill location. The command-line examples require Git. For a project you intend to share, use the manual option to avoid nesting a Git checkout.</p>
      <Installation compact />
    </section>
    <section id="supported-environments">
      <h2>Supported Environments</h2>
      <p>Follow the vendor links to check skill discovery in your client. Directory support alone does not establish that delegation, local tools or quota reporting will work.</p>
      <Environments compact />
    </section>
    <section id="quick-start">
      <h2>Quick Start</h2>
      <ol>
        <li>Start a fresh conversation in the project where you installed the skill.</li>
        <li>Select TokenPilot in the skill picker. Confirm that the loaded instructions come from the expected folder.</li>
        <li>Try a narrow task first. Ask for the files inspected and checks performed.</li>
      </ol>
      <Code value="Use TokenPilot in Eco mode. Inspect the login form and explain how empty email addresses are handled. List the relevant files. Do not edit anything." />
    </section>
    <section id="execution-modes">
      <h2>Execution Modes</h2>
      <p>Choose a mode in the prompt. Both modes keep the original acceptance criteria.</p>
      <dl>
        <dt>Eco</dt><dd>One agent reads a small set of files and prioritizes local tools. Use it for a focused bug fix or when little quota remains.</dd>
        <dt>Balanced</dt><dd>The lead agent shares findings and delegates independent work when the expected benefit justifies another model call. Use it for a change that crosses components.</dd>
      </dl>
    </section>
    <section id="agent-orchestration">
      <h2>Agent Orchestration</h2>
      <p>For a checkout change, one agent can inspect the existing validation rules while another prepares test fixtures. Both need the same acceptance criteria. The final integration test must wait for the implementation.</p>
      <div className="tp-branch">
        <span>Task brief</span><div><span>Review rules</span><span>Prepare fixtures</span></div><span>Integrate<br />and test</span>
      </div>
      <p>If delegation is unavailable, ask the lead agent to perform these steps sequentially and carry forward a concise summary.</p>
    </section>
    <section id="token-optimization">
      <h2>Token Optimization</h2>
      <p>Start with filenames and targeted searches. Read the relevant definitions once, share the paths and decisions, and keep long logs local. Include failing assertions and enough surrounding output to diagnose errors. Recheck facts when files change.</p>
    </section>
    <section id="budget-calculator">
      <h2>Budget Calculator</h2>
      <p>Multiply tokens per task by tasks per day and working days per month. Multiply that baseline by your assumed reduction to estimate saved tokens. For example, a hypothetical 10% reduction on 50,000 tokens saves 5,000.</p>
      <p>Use a blended rate for a rough cost estimate. Different input, output and cache prices, or a subscription usage window, can produce a different result.</p>
      <Link prefetch={false} className="tp-more" href="/#calculator">Open the calculator <ArrowRight size={15} /></Link>
    </section>
    <section id="example-prompts">
      <h2>Example Prompts</h2>
      <Code label="Eco · Targeted change" value="Use TokenPilot in Eco mode. Fix the missing empty state in SearchResults. Reuse the existing component and run its tests locally. Report changed files and failures." />
      <Code label="Balanced · Cross-component change" value="Use TokenPilot in Balanced mode. Add pagination to the API and list view. Establish the response shape first, share it with both implementers and run the integration tests once both changes are ready." />
    </section>
    <section id="benchmarking">
      <h2>Benchmarking</h2>
      <ol>
        <li>Record the starting commit, model, tool permissions, cache state and acceptance tests.</li>
        <li>Run the same prompt in clean sessions with and without TokenPilot. Keep settings fixed and alternate the order across repeated trials.</li>
        <li>Record input, output and cached tokens across all agents, retries, elapsed time and test results. Mark missing data as unknown.</li>
        <li>Compare runs that pass the same checks. Report failures separately. For a nonzero baseline, divide the token difference by the baseline and multiply by 100.</li>
      </ol>
    </section>
    <section id="troubleshooting">
      <h2>Troubleshooting</h2>
      <dl>
        <dt>Git reports “repository not found”</dt><dd>Check the <a href={site.repoUrl} data-repo>repository</a> and your access. If the skill has not been published, wait for a confirmed release.</dd>
        <dt>The skill is missing</dt><dd>Check that <code>SKILL.md</code> sits immediately inside <code>{site.installPath}</code>. Remove any extra ZIP wrapper directory and restart the session.</dd>
        <dt>Quota is unavailable</dt><dd>Supply a conservative target and choose Eco. Ask for a checkpoint before delegating or retrying expensive work.</dd>
      </dl>
    </section>
    <section id="limitations">
      <h2>Limitations</h2>
      <p>TokenPilot cannot independently interrupt every in-flight model request, manage unrelated sessions or enforce a provider spending limit. It cannot guarantee exact token savings or subscription quota savings. A small task may cost more when planning overhead outweighs the work avoided.</p>
    </section>
    <section id="contributing">
      <h2>Contributing</h2>
      <p>When the repository is public, check its contribution guidelines and existing issues. Include the client version, mode, steps to reproduce and expected behavior. Remove private code and credentials from logs. For performance changes, include the baseline and test outcomes.</p>
      <a className="tp-more" data-repo href={site.repoUrl}>View source on GitHub <ArrowRight size={15} /></a>
    </section>
  </DocsNav>;
}

function Flow() {
  return <div className="tp-doc-flow" aria-label="Task, planning, execution and verification">
    <span><GitBranch size={21} />Task</span>
    <span><Logo size={24} />Plan</span>
    <span><Terminal size={21} />Execute</span>
    <span><CheckCheck size={21} />Verify</span>
  </div>;
}
