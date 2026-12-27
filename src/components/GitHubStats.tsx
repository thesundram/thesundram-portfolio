'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { GitHubCalendar } from 'react-github-calendar'
import { RESUME } from '../lib/resume-data'

export default function GitHubStats() {
  const [mounted, setMounted] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const [profile, setProfile] = useState<{ repos: string; followers: string }>({
    repos: '—',
    followers: '—',
  })

  useEffect(() => {
    setMounted(true)

    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'))
    }
    syncTheme()

    const observer = new MutationObserver(syncTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    fetch(`https://api.github.com/users/${RESUME.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return
        setProfile({
          repos: String(data.public_repos ?? '—'),
          followers: String(data.followers ?? '—'),
        })
      })
      .catch(() => {})

    return () => observer.disconnect()
  }, [])

  return (
    <section
      aria-label="GitHub activity"
      className="border-t border-zinc-200 bg-zinc-50/70 py-14 dark:border-zinc-900 dark:bg-zinc-950/55 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
              05 / Open Source
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              GitHub Activity
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
              <span className="font-mono font-semibold text-zinc-950 dark:text-white">
                {profile.repos}
              </span>
              <span>Repositories</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
              <span className="font-mono font-semibold text-zinc-950 dark:text-white">
                {profile.followers}
              </span>
              <span>Followers</span>
            </div>
            <a
              href={RESUME.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-900"
            >
              <Github className="h-3.5 w-3.5" />
              @{RESUME.githubUsername}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/60 sm:p-6">
          {mounted ? (
            <div className="flex min-w-max justify-start sm:justify-center">
              <GitHubCalendar
                username={RESUME.githubUsername}
                colorScheme={isDark ? 'dark' : 'light'}
                theme={{
                  light: ['#f4f4f5', '#d4d4d8', '#a1a1aa', '#52525b', '#09090b'],
                  dark: ['#18181b', '#3f3f46', '#71717a', '#d4d4d8', '#ffffff'],
                }}
                fontSize={12}
                blockSize={12}
                blockMargin={4}
                blockRadius={2}
              />
            </div>
          ) : (
            <div className="h-32 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-900" />
          )}
        </div>
        <p className="mt-2 text-right font-mono text-[10px] text-zinc-600 dark:text-zinc-400 sm:hidden">
          Swipe horizontally to view full year →
        </p>
      </div>
    </section>
  )
}
