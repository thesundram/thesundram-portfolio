'use client'

import Link from 'next/link'
import { ArrowLeft, Download, Github, Linkedin, Mail, Phone, Printer } from 'lucide-react'
import { RESUME } from '../../lib/resume-data'
import ThemeToggle from '../../components/ThemeToggle'

export default function CVPage() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50 print:bg-white print:text-black">
      {/* Top Toolbar (hidden in print) */}
      <header className="no-print sticky top-0 z-40 border-b border-zinc-200 bg-white/85 backdrop-blur-md dark:border-zinc-800 dark:bg-black/85">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Portfolio
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:bg-zinc-900 sm:gap-2 sm:px-3.5 sm:text-sm"
            >
              <Printer className="h-4 w-4" />
              <span className="hidden sm:inline">Print / Save PDF</span>
              <span className="sm:hidden">Print</span>
            </button>
            <a
              href="/images/Sundram_CV.pdf"
              download="Sundram_Pandey_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-2.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 sm:gap-2 sm:px-3.5 sm:text-sm"
            >
              <Download className="h-4 w-4" />
              <span>PDF</span>
            </a>
          </div>
        </div>
      </header>

      {/* Printable Resume Sheet */}
      <main className="mx-auto max-w-4xl px-3 py-6 sm:px-6 sm:py-10 print:max-w-none print:p-0">
        <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-10 md:p-12 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          {/* Header */}
          <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800 print:border-zinc-300">
            <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl print:text-black">
              {RESUME.name}
            </h1>
            <p className="mt-1 text-base font-medium text-zinc-600 dark:text-zinc-400 print:text-zinc-700">
              {RESUME.title}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700 sm:gap-x-5">
              <a href={RESUME.phoneHref} className="inline-flex items-center gap-1.5 break-all hover:text-zinc-950 dark:hover:text-white">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                {RESUME.phone}
              </a>
              <a href={RESUME.emailHref} className="inline-flex items-center gap-1.5 break-all hover:text-zinc-950 dark:hover:text-white">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                {RESUME.email}
              </a>
              <a href={RESUME.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 break-all hover:text-zinc-950 dark:hover:text-white">
                <Linkedin className="h-3.5 w-3.5 shrink-0" />
                linkedin.com/in/thesundram
              </a>
              <a href={RESUME.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 break-all hover:text-zinc-950 dark:hover:text-white">
                <Github className="h-3.5 w-3.5 shrink-0" />
                github.com/thesundram
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 print:text-zinc-800">
              {RESUME.summary}
            </p>
          </section>

          {/* Experience */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Experience
            </h2>
            <div className="mt-4 space-y-6">
              {RESUME.experience.map((exp) => (
                <div key={`${exp.company}-${exp.role}`}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-white print:text-black">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 print:text-zinc-700">
                        {exp.company}
                        {exp.location ? ` · ${exp.location}` : ''}
                        {exp.website && (
                          <>
                            {' · '}
                            <a
                              href={exp.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-zinc-300 underline-offset-2 hover:text-zinc-950 dark:decoration-zinc-700 dark:hover:text-white print:no-underline"
                            >
                              {exp.website.replace(/^https?:\/\//, '')}
                            </a>
                          </>
                        )}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-zinc-500">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 print:text-zinc-800">
                    {exp.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Skills
            </h2>
            <div className="mt-3 space-y-2 text-sm">
              {RESUME.skills.map((group) => (
                <p key={group.category} className="leading-relaxed text-zinc-700 dark:text-zinc-300 print:text-zinc-800">
                  <span className="font-semibold text-zinc-950 dark:text-white print:text-black">
                    {group.category}:
                  </span>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Projects
            </h2>
            <div className="mt-4 space-y-6">
              {RESUME.projects.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white print:text-black">
                      {project.title} <span className="font-normal text-zinc-600 dark:text-zinc-400 print:text-zinc-700">| {project.subtitle}</span>
                    </h3>
                  </div>
                  <p className="mt-1 font-mono text-xs text-zinc-500">
                    {project.tech.join(' · ')}
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 print:text-zinc-800">
                    {project.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <section>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Education
              </h2>
              <div className="mt-3 space-y-4">
                {RESUME.education.map((edu) => (
                  <div key={edu.degree}>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white print:text-black">
                      {edu.degree}
                      {edu.status ? ` (${edu.status})` : ''}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 print:text-zinc-700">
                      {edu.institution}
                    </p>
                    <p className="font-mono text-xs text-zinc-500">{edu.period}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  Certifications
                </h2>
                <div className="mt-3 space-y-2">
                  {RESUME.certifications.map((cert) => (
                    <div key={cert.title}>
                      <h3 className="text-sm font-semibold text-zinc-950 dark:text-white print:text-black">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 print:text-zinc-700">
                        {cert.issuer} · {cert.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  Languages
                </h2>
                <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300 print:text-zinc-800">
                  {RESUME.spokenLanguages.map((l) => `${l.name} (${l.level})`).join(', ')}
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>
    </div>
  )
}
