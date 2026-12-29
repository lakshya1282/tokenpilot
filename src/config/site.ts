const owner = process.env.NEXT_PUBLIC_GITHUB_OWNER || "lakshya1282";
const repository = process.env.NEXT_PUBLIC_GITHUB_REPO || "token-pilot";
const repoUrl = `https://github.com/${owner}/${repository}`;
const installPath = ".agents/skills/token-pilot";

export const site = {
  name: "TokenPilot", owner, repository, repoUrl,
  docsUrl: "/docs", author: "Lakshya Parmar",
  portfolio: process.env.NEXT_PUBLIC_AUTHOR_PORTFOLIO || `https://github.com/${owner}`,
  releaseUrl: repoUrl + "/releases/latest", installPath,
  command: `git clone ${repoUrl}.git ${installPath}`,
  origin: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000"),
};
