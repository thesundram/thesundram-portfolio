'use client'

import { motion } from 'framer-motion'
import { Award, GraduationCap, Languages } from 'lucide-react'
import { RESUME } from '../lib/resume-data'

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-zinc-200 bg-zinc-50/70 py-14 dark:border-zinc-900 dark:bg-zinc-950/55 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
              01 / About
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Engineer by craft, founder by mindset.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              <p>
                I&apos;m an <span className="font-medium text-zinc-950 dark:text-white">AI Software Developer</span> with 2+ years of experience shipping production systems end to end, from enterprise ERP and logistics platforms to e-commerce/OMS/WMS ecosystems, document intelligence, computer vision, and NL-to-SQL analytics.
              </p>
              <p>
                Alongside my full-time role, I am the{' '}
                <span className="font-medium text-zinc-950 dark:text-white">Founder &amp; CEO of Sundram Tech Solutions</span>, helping startups and growing businesses eliminate operational bottlenecks through modular architectures, secure backends, and practical AI automation.
              </p>
            </div>

            {/* Compact Focus Areas */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                { title: 'Architecture & Roadmaps', desc: 'Scale-resilient web, mobile, and API blueprints.' },
                { title: 'AI & Agent Workflows', desc: 'Custom LLMs, private RAG, and vision pipelines.' },
                { title: 'Systems & Security', desc: 'Clean-code audits, tuning, and safe data flows.' },
                { title: 'Delivery Leadership', desc: 'Agile sprints shipping zero-fluff production tech.' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-zinc-200 bg-white px-3.5 py-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Spoken languages + company email */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-zinc-200 pt-5 dark:border-zinc-900">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <Languages className="h-3.5 w-3.5" />
                Languages:
              </span>
              {RESUME.spokenLanguages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {lang.name}{' '}
                  <span className="text-zinc-600 dark:text-zinc-400">({lang.level})</span>
                </span>
              ))}
              <a
                href={RESUME.companyEmailHref}
                className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                {RESUME.companyEmail}
              </a>
            </div>
          </motion.div>

          {/* Education & Certification */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-6 lg:col-span-6"
          >
            {/* Education */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/60 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {RESUME.education.map((edu) => (
                  <div key={edu.degree} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                      <h3 className="text-sm font-semibold text-zinc-950 dark:text-white sm:text-base">
                        {edu.degree}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {edu.institution}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <span>{edu.location}</span>
                      {edu.status && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="rounded border border-zinc-300 px-1.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                            {edu.status}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/60 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                <Award className="h-4 w-4" />
                Certification
              </div>
              {RESUME.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white sm:text-base">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    {cert.period}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
