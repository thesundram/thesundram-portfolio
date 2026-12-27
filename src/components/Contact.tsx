'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { toast } from 'sonner'
import { RESUME } from '../lib/resume-data'

const INQUIRY_TYPES = [
  { id: 'Hiring / Role', label: 'Hiring' },
  { id: 'Project / AI Consulting', label: 'Project' },
  { id: 'Architecture Walkthrough', label: 'Walkthrough' },
  { id: 'General Inquiry', label: 'Other' },
] as const

export default function Contact() {
  const [inquiryType, setInquiryType] = useState<string>('Hiring / Role')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [copiedKey, setCopiedKey] = useState<'personal' | 'company' | null>(null)

  const handleCopy = async (value: string, key: 'personal' | 'company') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      toast.success('Email copied to clipboard')
      setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      toast.error('Could not copy email')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      toast.error('Please enter your name')
      return
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }
    if (!formData.message.trim()) {
      toast.error('Please write a brief message')
      return
    }

    const finalSubject = formData.subject.trim()
      ? `[${inquiryType}] ${formData.subject.trim()}`
      : inquiryType

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/send-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: finalSubject,
          message: formData.message.trim(),
        }),
      })
      const data = await response.json()

      if (data.success) {
        const recipientEmail = formData.email.trim()
        toast.success(data.message || 'Message sent! Check your inbox for confirmation.')
        setSentTo(recipientEmail)
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        toast.error(data.error || 'Failed to send message')
      }
    } catch {
      toast.error('Something went wrong. Please email me directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClasses =
    'w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-base text-zinc-950 placeholder-zinc-500 transition-colors focus:border-zinc-950 focus:outline-none dark:border-zinc-800 dark:bg-black dark:text-white dark:placeholder-zinc-500 dark:focus:border-white sm:text-sm'

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-zinc-200 py-14 dark:border-zinc-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct contact info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
              06 / Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Open to AI / Full-Stack engineering roles, freelance product builds, and consulting via Sundram Tech Solutions. Reach out directly or send a message.
            </p>

            {/* Availability / response note */}
            <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Usually replies within 24 hours
            </div>

            {/* Unified Direct Contact Card */}
            <div className="mt-7 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/40 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/60">
              {/* Personal Email */}
              <div className="flex items-center justify-between gap-3 p-4">
                <a href={RESUME.emailHref} className="group flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                      Roles &amp; General
                    </div>
                    <div className="truncate text-sm font-medium text-zinc-950 group-hover:underline dark:text-white">
                      {RESUME.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME.email, 'personal')}
                  aria-label="Copy personal email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  {copiedKey === 'personal' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Company Email */}
              <div className="flex items-center justify-between gap-3 p-4">
                <a href={RESUME.companyEmailHref} className="group flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                      Sundram Tech Solutions
                    </div>
                    <div className="truncate text-sm font-medium text-zinc-950 group-hover:underline dark:text-white">
                      {RESUME.companyEmail}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME.companyEmail, 'company')}
                  aria-label="Copy company email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  {copiedKey === 'company' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={RESUME.phoneHref}
                className="flex items-center gap-3 p-4 transition-colors hover:bg-zinc-100/60 dark:hover:bg-zinc-900/50"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Phone
                  </div>
                  <div className="text-sm font-medium text-zinc-950 dark:text-white">
                    {RESUME.phone}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-black dark:text-zinc-400">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Location
                  </div>
                  <div className="text-sm text-zinc-700 dark:text-zinc-300">
                    {RESUME.city} · Remote-first worldwide
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={RESUME.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={RESUME.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={RESUME.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <Building2 className="h-3.5 w-3.5" />
                sundramtech.com
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            {sentTo ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50/40 p-8 text-center dark:border-zinc-800 dark:bg-zinc-950/60">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-emerald-600 dark:border-zinc-800 dark:bg-black dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Message sent
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Thanks for reaching out. A confirmation copy has been sent to{' '}
                  <span className="font-medium text-zinc-950 dark:text-white">{sentTo}</span>.
                  I&apos;ll reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSentTo(null)}
                  className="mt-6 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-black dark:text-white dark:hover:bg-zinc-900"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-zinc-200 bg-zinc-50/40 p-5 dark:border-zinc-800 dark:bg-zinc-950/60 sm:p-8"
              >
                {/* Inquiry Type Selector */}
                <div>
                  <span className="mb-2 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    What is this about?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((item) => {
                      const active = inquiryType === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setInquiryType(item.id)}
                          aria-pressed={active}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-black'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-black dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Subject{' '}
                    <span className="font-normal text-zinc-600 dark:text-zinc-400">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Role title, project scope, or topic"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Share a quick overview of the role, project, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <div className="flex flex-col-reverse items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    You&apos;ll receive an email confirmation automatically.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-zinc-200 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
