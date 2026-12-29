---
name: token-pilot
description: Optimize coding tasks under token or subscription limits. Use for TokenPilot, Eco mode, quota-aware agent orchestration, reducing repeated context, or comparing coding runs for savings while preserving test quality.
---

# TokenPilot

Complete the requested work and retain all acceptance checks. For plan-only requests, stop after the proposed workflow. Keep overhead proportional to the change.

## Establish the budget

- Identify the task, acceptance checks, active provider, explicit reserve and any baseline. Interpret “use 20% of normal” as a target of baseline × 0.20. Keep subscription percentages, session tokens, context capacity and money separate.
- For Antigravity use the installed CLI's `agy usage --json` when available. Read only the active group's remaining limits and reset times. For other hosts use their reported counters. Never inspect credentials, change billing settings or infer tokens from quota. Treat missing, ambiguous or stale counters as unknown.
- Run `node <skill-dir>/scripts/pilot.mjs plan 35 10` with the lowest applicable remaining percentage and requested reserve (default 0). Use ? for unknown remaining. With multiple windows apply the strictest decision. For count-based limits compare in matching units directly. If Node is unavailable, use the same rules below.
- At or below the reserve, pause additional paid work. If an explicit hard cap cannot be enforced, disclose that before starting metered steps and ask whether a soft target is acceptable. A skill cannot interrupt in-flight calls or control other sessions. With unknown usage and no hard limit, proceed in Eco mode.
- With 15 percentage points or less above reserve use Eco. Otherwise default to Balanced. Honor user requests for stricter economy. Recheck before expensive stages, delegation and retries when counters are available. If the likely next step exceeds headroom, save a concise checkpoint and pause. Avoid repeated polling.

## Execute

1. Identify the smallest relevant code path with local search, manifests and existing tests. Read targeted sections. Keep one compact working summary of decisions, file paths, changes and open failures. Refresh changed sections only. Research unresolved questions once.
2. In Eco use one agent. In Balanced keep one by default. Delegate only when permitted and independent work justifies duplicate context. Give each worker a distinct scope, required evidence and a small context excerpt. Avoid nested delegation. Parallelize independent local checks when useful.
3. Implement the smallest complete change. Run applicable local tests, lint and build. Filter verbose logs to failures and counts while preserving exit codes. Read additional details when needed. If the same failure repeats, change the diagnosis before retrying. Review the diff against acceptance criteria. Never omit verification to meet a target.
4. Report outcome, checks and remaining gaps first. Include measured usage or “unknown” briefly. Report quota movement in percentage points only for matching windows without resets. Flag concurrent activity. Never attribute account-wide movement solely to this task.

## Compare runs

Use provider-reported task totals including all workers and orchestration, with identical accounting for cached and reasoning tokens. Avoid counting cumulative snapshots twice. Require matching starting code, task, model, cache conditions and acceptance checks. Do not spend quota rerunning a baseline unless requested. Run `node <skill-dir>/scripts/pilot.mjs compare BASELINE ACTUAL pass` only when both runs pass the same checks. Supply fail or unknown otherwise. Treat one pair as one observation. Without comparable data report savings as unverified.
