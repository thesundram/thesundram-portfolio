'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, FileText, Lock, ShieldCheck, ShoppingBag, Sparkles, X } from 'lucide-react'
import { ProjectItem, RESUME } from '../lib/resume-data'

const FILTERS: Array<'All' | 'AI & Vision' | 'Full Stack'> = [
  'All',
  'AI & Vision',
  'Full Stack',
]

function ProjectPreview({ type }: { type: ProjectItem['diagramType'] }) {
  if (type === 'docextract') {
    return (
      <div className="relative flex min-h-[168px] w-full items-center justify-center overflow-hidden border-b border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-black sm:h-44 sm:p-5">
        <div className="grid w-full max-w-sm grid-cols-11 items-center gap-1.5 font-mono text-[9px] sm:gap-2 sm:text-[10px]">
          <div className="col-span-5 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between text-zinc-600 dark:text-zinc-400">
              <span>INVOICE.PDF</span>
              <FileText className="h-3 w-3" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-4/5 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-1.5 w-3/5 rounded border border-zinc-950/30 bg-zinc-300 dark:border-white/30 dark:bg-zinc-700" />
              <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-1.5 w-2/3 rounded border border-zinc-950/30 bg-zinc-300 dark:border-white/30 dark:bg-zinc-700" />
            </div>
          </div>
          <div className="col-span-1 text-center text-zinc-600 dark:text-zinc-400">→</div>
          <div className="col-span-5 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-1.5 text-[9px] font-semibold text-zinc-950 dark:text-white">
              {'{ json_output }'}
            </div>
            <div className="space-y-1 text-[9px] text-zinc-600 dark:text-zinc-400">
              <div className="truncate">gstin: &quot;27AA…&quot;</div>
              <div className="truncate">items: [6 rows]</div>
              <div className="truncate text-emerald-600 dark:text-emerald-400">conf: 96.0%</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'gearguard') {
    return (
      <div className="relative flex min-h-[168px] w-full items-center justify-center overflow-hidden border-b border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-black sm:h-44 sm:p-5">
        <div className="relative h-full w-full max-w-sm rounded-lg border border-zinc-200 bg-white p-3 font-mono text-[9px] dark:border-zinc-800 dark:bg-zinc-950 sm:text-[10px]">
          <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              RTSP · CAM-04
            </span>
            <span>&lt;150ms</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { label: 'HELMET', status: 'OK', ok: true },
              { label: 'VEST', status: 'OK', ok: true },
              { label: 'GLOVES', status: 'WARN', ok: false },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded border border-dashed border-zinc-300 px-2 py-2.5 text-center dark:border-zinc-700"
              >
                <div className="text-[9px] text-zinc-600 dark:text-zinc-400">{item.label}</div>
                <div
                  className={`mt-0.5 text-[10px] font-semibold ${
                    item.ok
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {item.status}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[9px] text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" /> YOLOv8 + ByteTrack
            </span>
            <span>ROI Active</span>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'uttamai') {
    return (
      <div className="relative flex min-h-[168px] w-full items-center justify-center overflow-hidden border-b border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-black sm:h-44 sm:p-5">
        <div className="w-full max-w-sm space-y-2 rounded-lg border border-zinc-200 bg-white p-3 font-mono text-[9px] dark:border-zinc-800 dark:bg-zinc-950 sm:text-[10px]">
          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
            <Sparkles className="h-3 w-3 shrink-0" />
            <span className="truncate">&quot;Show stock aging &gt; 60 days&quot;</span>
          </div>
          <div className="break-words rounded border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-[9px] text-zinc-700 dark:border-zinc-800 dark:bg-black dark:text-zinc-300">
            SELECT grade, SUM(wt) FROM coil_stock WHERE age &gt; 60 GROUP BY grade
          </div>
          <div className="flex items-end gap-1.5 pt-1">
            {[45, 70, 52, 88, 60, 40].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-zinc-900 dark:bg-zinc-200"
                style={{ height: `${Math.round(h * 0.34)}px`, opacity: 0.25 + i * 0.12 }}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-[168px] w-full items-center justify-center overflow-hidden border-b border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-black sm:h-44 sm:p-5">
      <div className="w-full max-w-sm rounded-lg border border-zinc-200 bg-white p-3 font-mono text-[9px] dark:border-zinc-800 dark:bg-zinc-950 sm:text-[10px]">
        <div className="mb-3 flex items-center justify-between text-zinc-600 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <ShoppingBag className="h-3 w-3" />
            MIRACELLE
          </span>
          <span>Socket.io Sync</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          {['STOREFRONT', 'OMS', 'WMS'].map((portal) => (
            <div
              key={portal}
              className="rounded border border-zinc-200 bg-zinc-50 px-2 py-2.5 dark:border-zinc-800 dark:bg-black"
            >
              <div className="text-[9px] font-semibold text-zinc-950 dark:text-white">
                {portal}
              </div>
              <div className="mt-1 inline-flex items-center gap-1 text-[8px] text-emerald-600 dark:text-emerald-400">
                <span className="h-1 w-1 rounded-full bg-emerald-500" />
                LIVE
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 text-center text-[9px] text-zinc-600 dark:text-zinc-400">
          MySQL · Barcode Dispatch · Razorpay RTO/RVP
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'AI & Vision' | 'Full Stack'>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  const filtered =
    activeFilter === 'All'
      ? RESUME.projects
      : RESUME.projects.filter((p) => p.category === activeFilter)

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-zinc-200 bg-zinc-50/70 py-14 dark:border-zinc-900 dark:bg-zinc-950/55 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end sm:gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
              03 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-black'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-600"
            >
              <ProjectPreview type={project.diagramType} />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400">
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary}
                </p>

                {/* Metrics Row */}
                <div className="mt-5 grid grid-cols-2 gap-2 border-y border-zinc-100 py-3.5 dark:border-zinc-900 sm:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-sm font-semibold text-zinc-950 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="text-[11px] text-zinc-600 dark:text-zinc-400">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 6 && (
                    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400">
                      +{project.tech.length - 6}
                    </span>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="mt-auto flex items-center justify-between pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-950 transition-colors hover:underline dark:text-white"
                  >
                    Read case study
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">{project.category}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 sm:max-h-[88vh] sm:rounded-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-zinc-200 bg-white/95 px-5 py-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95 sm:px-6 sm:py-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    {selectedProject.category} · {selectedProject.role}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{selectedProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-black sm:grid-cols-4">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-base font-bold text-zinc-950 dark:text-white">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-zinc-600 dark:text-zinc-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Engineering Highlights */}
                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Architecture & Impact
                </h4>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {selectedProject.highlights.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-black dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {selectedProject.accessNote && (
                  <p className="mt-6 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400">
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                    <span>{selectedProject.accessNote}</span>
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-black dark:text-white dark:hover:bg-zinc-900"
                  >
                    Request walkthrough
                  </a>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    >
                      Live Site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    >
                      View Code
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {!selectedProject.liveUrl && !selectedProject.githubUrl && (
                    <a
                      href={RESUME.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    >
                      View GitHub
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
