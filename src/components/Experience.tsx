'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { RESUME } from '../lib/resume-data'

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-zinc-200 py-14 dark:border-zinc-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            02 / Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            Work History
          </h2>
        </div>

        <div className="relative space-y-6">
          {/* Vertical hairline */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-3 bottom-3 hidden w-px bg-zinc-200 dark:bg-zinc-800 md:block"
          />

          {RESUME.experience.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="relative md:pl-12"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute left-[7px] top-7 hidden h-2.5 w-2.5 rounded-full border-2 md:block ${
                  index === 0
                    ? 'border-zinc-950 bg-zinc-950 dark:border-white dark:bg-white'
                    : 'border-zinc-400 bg-white dark:border-zinc-600 dark:bg-black'
                }`}
              />

              <div className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700 sm:p-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white sm:text-xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      <span>{exp.company}</span>
                      {exp.website && (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-zinc-950 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-white dark:hover:decoration-white"
                        >
                          {exp.website.replace(/^https?:\/\//, '')}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                    <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {exp.period}
                    </span>
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {exp.type}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:mt-5 sm:text-sm">
                  {exp.highlights.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5 sm:gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4 dark:border-zinc-900">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
