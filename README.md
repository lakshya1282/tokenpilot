# TokenPilot website

Next.js App Router serves the landing page at `/` and the documentation at `/docs`. The calculator, illustrations and search run locally. Shiki renders code blocks on the server. A GitHub account or API token is unnecessary.

## Run locally

Use Node.js 22 and npm. From the directory containing package.json, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run typecheck` and `npm run build` for validation, then `npm start` to serve the build. On Windows, Turbopack needs permission to create directory junctions inside .next.

## Deployment

Import this directory as a Next.js project in Vercel. Set NEXT_PUBLIC_SITE_URL to the canonical origin including https and rebuild. The site falls back to Vercel's production URL, then localhost. See src/config/site.ts and .env.example for optional overrides. The author profile defaults to GitHub.

## Publishing the skill

The supplied repository was unavailable during development. GitHub buttons open an availability notice with a direct link when the API cannot confirm a public repository. No activity figures are simulated. Public metadata is revalidated every 30 minutes. Unavailable values are displayed as dashes. Contributor counts are capped at 100+.

The command preview assumes a skill at the repository root. It remains a preview until the default branch exposes SKILL.md, agents/openai.yaml and scripts/pilot.mjs. File presence is a structural check only. Before launch, review those files, test the commands in a clean project, confirm host compatibility and license terms, and update the compatibility labels in src/components/Install.tsx. If the skill is published in a subdirectory, update the path checks and commands first.

The usage scenarios are illustrative. They do not read account quotas or execute any agent code.

