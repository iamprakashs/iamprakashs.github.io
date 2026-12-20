import { useEffect, useState } from 'react'
import { type Contribution, fallbackContributions, profile } from './data'

const EXCLUDED_OWNERS = new Set(['rezolved', 'prakash-rezolve'])

type SearchItem = {
  title: string
  state: string
  created_at: string
  repository_url: string
  pull_request?: { merged_at: string | null }
}

const cleanTitle = (title: string) => {
  const stripped = title
    .replace(/^(\s*\[[^\]]*\])+\s*/, '')
    .replace(/^\w+(\([^)]*\))?!?:\s*/, '')
    .trim()
  return stripped.charAt(0).toUpperCase() + stripped.slice(1)
}

export function useContributions(limit = 10) {
  const [items, setItems] = useState<Contribution[]>(fallbackContributions)

  useEffect(() => {
    const controller = new AbortController()
    const query = `author:${profile.github} type:pr -user:${profile.github}`
    const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=100&sort=created&order=desc`

    fetch(url, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then((response) => (response.ok ? (response.json() as Promise<{ items: SearchItem[] }>) : Promise.reject()))
      .then(({ items: results }) => {
        const byRepo = new Map<string, Contribution & { latest: string }>()
        for (const item of results) {
          const repo = item.repository_url.split('/repos/')[1]
          if (EXCLUDED_OWNERS.has(repo.split('/')[0].toLowerCase())) continue
          const merged = Boolean(item.pull_request?.merged_at)
          if (item.state !== 'open' && !merged) continue
          const fallback = fallbackContributions.find((c) => c.repo === repo)
          const entry = byRepo.get(repo) ?? {
            repo,
            title: fallback?.title ?? cleanTitle(item.title),
            url: `https://github.com/${repo}/pulls?q=author%3A${profile.github}`,
            merged: 0,
            open: 0,
            latest: item.created_at,
          }
          entry.merged += merged ? 1 : 0
          entry.open += merged ? 0 : 1
          if (item.created_at > entry.latest) entry.latest = item.created_at
          byRepo.set(repo, entry)
        }
        const sorted = [...byRepo.values()].sort(
          (a, b) => Number(b.merged > 0) - Number(a.merged > 0) || b.latest.localeCompare(a.latest),
        )
        if (sorted.length) setItems(sorted.slice(0, limit))
      })
      .catch(() => {})

    return () => controller.abort()
  }, [limit])

  return items
}
