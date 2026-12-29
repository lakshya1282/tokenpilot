import {cache} from 'react'
import {site} from './site'

async function request(path = '') {
  try {
    const response = await fetch(`https://api.github.com/repos/${site.owner}/${site.repository}${path}`, {
      next: { revalidate: 1800 }, signal: AbortSignal.timeout(3500)
    })
    if(response.ok) return await response.json()
  } catch { /* A private repository, network failure or rate limit must leave pages usable. */ }
  return null
}

export const getRepo = cache(async () => {
  const repo = await request()
  const [release, contributors, tree] = repo ? await Promise.all([
    request('/releases/latest'), request('/contributors?per_page=100'),
    request('/git/trees/'+encodeURIComponent(repo.default_branch)+'?recursive=1')
  ]) : []
  const paths = new Set(tree?.tree?.map((node:{path:string})=>node.path))
  return {
    available: !!repo?.full_name,
    installable: ['SKILL.md','agents/openai.yaml','scripts/pilot.mjs'].every(file=>paths.has(file)),
    stars: repo?.stargazers_count as number|undefined, forks: repo?.forks_count as number|undefined,
    contributors: Array.isArray(contributors) ? (contributors.length===100 ? '100+' : contributors.length) : undefined,
    release: release?.tag_name as string|undefined, discussions: !!repo?.has_discussions,
    license: paths.has('LICENSE') ? site.repoUrl+'/blob/'+repo.default_branch+'/LICENSE' : null
  }
})
