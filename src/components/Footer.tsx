'use client'

import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'
import { RESUME } from '../lib/resume-data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50/60 pt-10 pb-24 dark:border-zinc-900 dark:bg-zinc-950/50 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
            {RESUME.name}
          </span>
          <span className="text-xs text-zinc-600 dark:text-zinc-400">
            © {year} · {RESUME.city}
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400"
        >
          <a href="#about" className="transition-colors hover:text-zinc-950 dark:hover:text-white">
            About
          </a>
          <a href="#experience" className="transition-colors hover:text-zinc-950 dark:hover:text-white">
            Experience
          </a>
          <a href="#projects" className="transition-colors hover:text-zinc-950 dark:hover:text-white">
            Projects
          </a>
          <a href="#skills" className="transition-colors hover:text-zinc-950 dark:hover:text-white">
            Skills
          </a>
          <Link href="/cv" className="transition-colors hover:text-zinc-950 dark:hover:text-white">
            Resume
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={RESUME.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={RESUME.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={RESUME.emailHref}
            aria-label="Email"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
