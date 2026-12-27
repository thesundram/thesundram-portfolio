'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  FileText,
  Loader2,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { RESUME } from '../lib/resume-data'
import BrandMark from './BrandMark'

interface Message {
  id: number
  type: 'user' | 'bot'
  text: string
  suggestions?: string[]
}

const STARTER_PROMPTS = [
  'What AI systems has Sundram built?',
  'Tell me about DocExtract',
  'What is Sundram Tech Solutions?',
  'How can I hire or contact him?',
]

const INITIAL_MESSAGE: Message = {
  id: 1,
  type: 'bot',
  text: `Hi! I'm Sundram's AI assistant. Ask me about his work at Uttam Galva, Sundram Tech Solutions, projects like DocExtract or GearGuard AI, skills, or how to collaborate.`,
  suggestions: STARTER_PROMPTS,
}

function SuggestionIcon({ text }: { text: string }) {
  const q = text.toLowerCase()
  const cls = 'h-3 w-3 shrink-0 text-zinc-400 dark:text-zinc-500'
  if (/docextract|ocr|invoice/.test(q)) return <FileText className={cls} />
  if (/gearguard|vision|ppe/.test(q)) return <ShieldCheck className={cls} />
  if (/uttam ai|sql|analytics/.test(q)) return <Database className={cls} />
  if (/sundram tech|company|services/.test(q)) return <Building2 className={cls} />
  if (/hire|contact|connect|inquiry|send|build|available|interested/.test(q))
    return <Mail className={cls} />
  if (/skill|stack|tech|tool/.test(q)) return <Code2 className={cls} />
  if (/experience|uttam galva/.test(q)) return <Briefcase className={cls} />
  return <Sparkles className={cls} />
}

function renderFormattedText(text: string) {
  const lines = text.split('\n')

  return lines.map((line, lineIdx) => {
    const trimmed = line.trim()
    const isBullet = /^[-*•]\s+/.test(trimmed)
    const content = isBullet ? trimmed.replace(/^[-*•]\s+/, '') : line

    const parts = content.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g)
    const rendered = parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-zinc-950 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        )
      }
      if (/^https?:\/\//.test(part)) {
        return (
          <a
            key={idx}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-zinc-400 underline-offset-2 hover:text-zinc-950 dark:hover:text-white"
          >
            {part}
          </a>
        )
      }
      return <span key={idx}>{part}</span>
    })

    if (isBullet) {
      return (
        <div key={lineIdx} className="flex gap-2 pl-0.5">
          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
          <span>{rendered}</span>
        </div>
      )
    }

    if (!trimmed) {
      return <div key={lineIdx} className="h-1.5" />
    }

    return <p key={lineIdx}>{rendered}</p>
  })
}

export default function AskAI() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  // Inline lead capture state
  const [showLeadCard, setShowLeadCard] = useState(false)
  const [leadDismissed, setLeadDismissed] = useState(false)
  const [leadSubmitted, setLeadSubmitted] = useState(false)
  const [leadSending, setLeadSending] = useState(false)
  const [leadForm, setLeadForm] = useState({ name: '', email: '', note: '' })

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading, showLeadCard, leadSubmitted])

  useEffect(() => {
    if (!isOpen) return
    const timer = setTimeout(() => inputRef.current?.focus(), 120)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const openLeadCapture = (prefillNote?: string) => {
    if (leadSubmitted) return
    if (prefillNote && !leadForm.note.trim()) {
      setLeadForm((prev) => ({ ...prev, note: prefillNote }))
    }
    setLeadDismissed(false)
    setShowLeadCard(true)
  }

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim()
    if (!trimmed || isLoading) return

    // Direct shortcut if visitor taps a "Connect / Send inquiry" chip
    if (/^(connect with sundram|send a project inquiry)$/i.test(trimmed)) {
      const userMsg: Message = { id: Date.now(), type: 'user', text: trimmed }
      setMessages((prev) => [
        ...prev,
        userMsg,
        {
          id: Date.now() + 1,
          type: 'bot',
          text: leadSubmitted
            ? `You've already sent your details! ${RESUME.name} will reply to your email shortly.`
            : `Great! Share your name, email, and a quick note below — I'll send it straight to ${RESUME.name}'s inbox (and you'll get an instant confirmation email).`,
          suggestions: ['Tell me about DocExtract', 'View his core tech stack'],
        },
      ])
      setInput('')
      if (!leadSubmitted) openLeadCapture()
      return
    }

    const userMsg: Message = {
      id: Date.now(),
      type: 'user',
      text: trimmed,
    }

    const updatedHistory = [...messages, userMsg]
    setMessages(updatedHistory)
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          conversationHistory: updatedHistory.slice(-8).map((m) => ({
            type: m.type,
            text: m.text,
          })),
        }),
      })

      const data = await response.json()
      const botMsg: Message = {
        id: Date.now() + 1,
        type: 'bot',
        text:
          data.response ||
          `Sorry, I couldn't respond right now. You can reach ${RESUME.name} directly at ${RESUME.email}.`,
        suggestions: Array.isArray(data.suggestions) ? data.suggestions : [],
      }
      setMessages((prev) => [...prev, botMsg])

      if (data.showLeadPrompt && !leadSubmitted && !leadDismissed) {
        if (!leadForm.note.trim()) {
          setLeadForm((prev) => ({ ...prev, note: trimmed }))
        }
        setShowLeadCard(true)
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: 'bot',
          text: `Connection issue. Feel free to leave your email below or reach ${RESUME.name} directly at ${RESUME.email}.`,
          suggestions: ['Connect with Sundram'],
        },
      ])
      if (!leadSubmitted && !leadDismissed) {
        openLeadCapture(trimmed)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const name = leadForm.name.trim()
    const email = leadForm.email.trim()
    const note = leadForm.note.trim()

    if (!name) {
      toast.error('Please enter your name')
      return
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address')
      return
    }

    const recentContext = messages
      .filter((m) => m.type === 'user')
      .slice(-4)
      .map((m) => `• ${m.text}`)
      .join('\n')

    const fullMessage = [
      note || 'Interested in connecting / discussing a project.',
      recentContext ? `\nChat Topics:\n${recentContext}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    setLeadSending(true)
    try {
      const response = await fetch('/api/send-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject: 'Lead from Portfolio AI Assistant',
          message: fullMessage,
        }),
      })
      const data = await response.json()

      if (data.success) {
        setLeadSubmitted(true)
        setShowLeadCard(false)
        toast.success('Sent to Sundram! Check your inbox for confirmation.')
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 2,
            type: 'bot',
            text: `Thanks, **${name}**! I've emailed your details to ${RESUME.name} and sent a confirmation to **${email}**. He typically replies within 24 hours.`,
            suggestions: ['Tell me about DocExtract', 'Tell me about GearGuard AI'],
          },
        ])
      } else {
        toast.error(data.error || 'Could not send details right now.')
      }
    } catch {
      toast.error('Something went wrong. Please email directly.')
    } finally {
      setLeadSending(false)
    }
  }

  const handleCopy = async (msg: Message) => {
    try {
      await navigator.clipboard.writeText(msg.text)
      setCopiedId(msg.id)
      setTimeout(() => setCopiedId(null), 1500)
    } catch {}
  }

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE])
    setInput('')
    setShowLeadCard(false)
    setLeadDismissed(false)
    setLeadSubmitted(false)
    setLeadForm({ name: '', email: '', note: '' })
  }

  const latestBotIndex = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].type === 'bot') return i
    }
    return -1
  })()

  return (
    <>
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Ask AI about Sundram Pandey"
            className="fixed bottom-20 right-4 z-[60] flex h-[540px] max-h-[calc(100dvh-6rem)] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
                  <BrandMark className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold leading-tight text-zinc-950 dark:text-white">
                    <span>Ask AI</span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium text-emerald-600 dark:text-emerald-400">
                      <span className="h-1 w-1 rounded-full bg-emerald-500" />
                      Online
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    Sundram&apos;s portfolio assistant
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {!leadSubmitted && (
                  <button
                    type="button"
                    onClick={() => openLeadCapture()}
                    aria-label="Contact Sundram"
                    title="Send inquiry to Sundram"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </button>
                )}
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset conversation"
                    title="Reset chat"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-4 py-4">
              {messages.map((msg, index) => (
                <div key={msg.id} className="space-y-2">
                  <div
                    className={`flex items-start gap-2 ${
                      msg.type === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.type === 'bot' && (
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-800"
                      >
                        <BrandMark className="h-4 w-4" />
                      </span>
                    )}

                    <div className="flex max-w-[84%] flex-col">
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          msg.type === 'user'
                            ? 'rounded-tr-sm bg-zinc-950 text-white dark:bg-white dark:text-black'
                            : 'rounded-tl-sm border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-black dark:text-zinc-300'
                        }`}
                      >
                        <div className="space-y-1">{renderFormattedText(msg.text)}</div>
                      </div>

                      {msg.type === 'bot' && msg.id !== 1 && (
                        <div className="mt-1 flex items-center gap-3 px-1">
                          <button
                            type="button"
                            onClick={() => handleCopy(msg)}
                            aria-label="Copy reply"
                            className="inline-flex items-center gap-1 text-[10px] text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="h-3 w-3" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" /> Copy
                              </>
                            )}
                          </button>
                          {!leadSubmitted && !showLeadCard && (
                            <button
                              type="button"
                              onClick={() => openLeadCapture()}
                              className="inline-flex items-center gap-1 text-[10px] text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                            >
                              <Mail className="h-3 w-3" /> Connect
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {msg.type === 'user' && (
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-black"
                      >
                        <User className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>

                  {/* Suggestion chips under latest bot reply */}
                  {msg.type === 'bot' &&
                    index === latestBotIndex &&
                    !isLoading &&
                    msg.suggestions &&
                    msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pl-8">
                        {msg.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => sendMessage(suggestion)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 dark:hover:text-white"
                          >
                            <SuggestionIcon text={suggestion} />
                            <span>{suggestion}</span>
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              ))}

              {/* Smart Inline Lead Capture Card */}
              <AnimatePresence>
                {showLeadCard && !leadSubmitted && (
                  <motion.form
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleLeadSubmit}
                    className="ml-8 space-y-2.5 rounded-xl border border-zinc-300 bg-zinc-50 p-3.5 dark:border-zinc-700 dark:bg-zinc-900/70"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-zinc-950 text-white dark:bg-white dark:text-black">
                          <Mail className="h-3 w-3" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                            Connect with Sundram
                          </div>
                          <div className="text-[10px] text-zinc-600 dark:text-zinc-400">
                            Sent straight to his inbox
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowLeadCard(false)
                          setLeadDismissed(true)
                        }}
                        aria-label="Dismiss contact card"
                        className="rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="relative">
                        <User className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          value={leadForm.name}
                          onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                          className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-8 pr-3 text-base text-zinc-950 placeholder-zinc-400 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-black dark:text-white dark:placeholder-zinc-600 dark:focus:border-white sm:text-xs"
                        />
                      </div>

                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={leadForm.email}
                          onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                          className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-8 pr-3 text-base text-zinc-950 placeholder-zinc-400 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-black dark:text-white dark:placeholder-zinc-600 dark:focus:border-white sm:text-xs"
                        />
                      </div>

                      <textarea
                        rows={2}
                        placeholder="Quick note (project, role, timeline...)"
                        value={leadForm.note}
                        onChange={(e) => setLeadForm({ ...leadForm, note: e.target.value })}
                        className="w-full resize-none rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-base text-zinc-950 placeholder-zinc-400 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-black dark:text-white dark:placeholder-zinc-600 dark:focus:border-white sm:text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={leadSending}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    >
                      {leadSending ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          Send to Sundram
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Submitted confirmation badge */}
              {leadSubmitted && (
                <div className="ml-8 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Inquiry emailed to Sundram
                </div>
              )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-800"
                  >
                    <BrandMark className="h-4 w-4" />
                  </span>
                  <div className="inline-flex items-center gap-1 rounded-2xl rounded-tl-sm border border-zinc-200 bg-zinc-50 px-3.5 py-3 dark:border-zinc-800 dark:bg-black">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage()
              }}
              className="flex items-center gap-2 border-t border-zinc-200 p-3 dark:border-zinc-800"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or hiring..."
                disabled={isLoading}
                className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-base text-zinc-950 placeholder-zinc-400 transition-colors focus:border-zinc-950 focus:outline-none disabled:opacity-60 dark:border-zinc-800 dark:bg-black dark:text-white dark:placeholder-zinc-600 dark:focus:border-white sm:text-xs"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        className="fixed bottom-5 right-4 z-[60] inline-flex h-11 items-center gap-2 rounded-full border border-zinc-200 bg-zinc-950 px-4 text-xs font-medium text-white shadow-lg transition-transform hover:scale-105 active:scale-95 dark:border-zinc-800 dark:bg-white dark:text-black sm:right-6"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Ask AI</span>
          </>
        )}
      </button>
    </>
  )
}
