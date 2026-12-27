'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { RESUME } from '../lib/resume-data'
import LatentField from './LatentField'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-20"
    >
      {/* Interactive Latent Field + subtle top spotlight */}
      <LatentField />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(0,0,0,0.045),transparent_72%)] dark:bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(255,255,255,0.07),transparent_72%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Intro */}
          <div className="lg:col-span-7">
            {/* Availability & location */}
            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-800 dark:bg-zinc-950">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {RESUME.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5" />
                {RESUME.city}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl">
              {RESUME.name}
            </h1>

            <p className="mt-3 font-display text-xl font-medium text-zinc-600 dark:text-zinc-400 sm:text-2xl">
              {RESUME.title}
            </p>

            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
              <span>Founder &amp; CEO at</span>
              <a
                href={RESUME.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-950 dark:text-white dark:decoration-zinc-700 dark:hover:decoration-white"
              >
                {RESUME.companyName}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {RESUME.tagline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 sm:px-5"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-black dark:text-white dark:hover:bg-zinc-900 sm:px-5"
              >
                View Resume
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white sm:px-4"
              >
                Get in touch
              </a>
            </div>

            {/* Social / Quick links */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-5 dark:border-zinc-900 sm:mt-10 sm:pt-6">
              <a
                href={RESUME.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={RESUME.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={RESUME.emailHref}
                aria-label="Send email"
                className="inline-flex max-w-full items-center gap-2 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{RESUME.email}</span>
              </a>
              <a
                href={RESUME.phoneHref}
                aria-label="Call phone number"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                {RESUME.phone}
              </a>
            </div>
          </div>

          {/* Right: Clean Studio Portrait */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:ml-auto lg:max-w-[380px]">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-black shadow-sm dark:border-zinc-800">
              <div className="relative aspect-square w-full overflow-hidden bg-black">
                <Image
                  src="/images/hero.webp"
                  alt="Sundram Pandey, AI Software Developer"
                  width={450}
                  height={450}
                  sizes="(max-width: 640px) 100vw, 380px"
                  priority
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
                {/* Soft edge vignette melts photo backdrop into the card frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_80%_at_50%_40%,transparent_52%,rgba(0,0,0,0.72)_96%,#000_100%)]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-zinc-200 bg-white px-3.5 py-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 sm:px-4">
                <span className="truncate font-medium text-zinc-950 dark:text-zinc-200">Uttam Galva Innovative Solutions</span>
                <span className="shrink-0 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">AI Software Dev</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Snapshot Stats */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 sm:mt-16 sm:grid-cols-4">
          {RESUME.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-50 px-4 py-5 text-center dark:bg-zinc-950 sm:px-6 sm:py-6"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
