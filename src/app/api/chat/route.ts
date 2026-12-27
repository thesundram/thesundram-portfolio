import { GoogleGenerativeAI } from '@google/generative-ai'
import { RESUME } from '../../../lib/resume-data'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

const SUNDRAM_CONTEXT = `
You are an AI assistant representing ${RESUME.name}, an ${RESUME.title} and Founder & CEO of ${RESUME.companyName} (${RESUME.companyUrl}), based in ${RESUME.city}.

RULES:
1. Answer ONLY questions about ${RESUME.name}'s experience, company, projects, skills, education, certifications, and how to collaborate/contact him.
2. Keep "reply" concise, direct, and professional (short paragraphs or 2-4 crisp bullet points). Avoid excessive emojis.
3. Generate EXACTLY 3 short "suggestions" (max 6-8 words each) that are STRICTLY related to the EXACT topic the user just asked and what you just answered — natural deep-dive follow-up questions a curious recruiter, founder, or client would ask NEXT about that exact topic!
   - Example: If they ask about DocExtract → suggest questions about DocExtract's offline Flutter mode, oneDNN speedup (104s to 7s), or cloud Claude schema mapping. Do NOT jump randomly to unrelated projects unless naturally comparing.
   - Example: If they ask about GearGuard AI → suggest questions about the YOLOv8 two-tier cascade, RTSP/polygon ROI intrusion detection, or ByteTrack smoothing.
   - Example: If they ask about hiring/building → suggest discussing project scope, timeline/availability, or sharing their details.
   - If the conversation is already about connecting or hiring, one suggestion can be "Connect with Sundram".
4. Set "showLeadPrompt": true ONLY when the user expresses genuine interest in hiring, building a project, pricing/rates, collaborating, consulting, contacting Sundram, or working with Sundram Tech Solutions (or after 3+ engaged questions). Otherwise set it to false.

RESPONSE FORMAT (STRICT JSON ONLY):
{
  "reply": "string (concise markdown allowed: **bold** and - bullets)",
  "suggestions": ["follow-up 1", "follow-up 2", "follow-up 3"],
  "showLeadPrompt": boolean
}

CONTACT:
- Email: ${RESUME.email}
- Phone: ${RESUME.phone}
- LinkedIn: ${RESUME.linkedin}
- GitHub: ${RESUME.github}
- Portfolio: ${RESUME.portfolioUrl}
- Company: ${RESUME.companyName} (${RESUME.companyUrl})

SUMMARY:
${RESUME.summary}

EXPERIENCE:
${RESUME.experience
  .map(
    (e) =>
      `- ${e.role} @ ${e.company} (${e.period}${e.location ? `, ${e.location}` : ''})\n  ${e.highlights.join(' ')}`
  )
  .join('\n')}

PROJECTS:
${RESUME.projects
  .map((p) => `- ${p.title}: ${p.subtitle} [${p.tech.join(', ')}]\n  ${p.highlights.join(' ')}`)
  .join('\n')}

SKILLS:
${RESUME.skills.map((s) => `- ${s.category}: ${s.items.join(', ')}`).join('\n')}

EDUCATION:
${RESUME.education.map((e) => `- ${e.degree} — ${e.institution} (${e.period})`).join('\n')}

CERTIFICATIONS:
${RESUME.certifications.map((c) => `- ${c.title} — ${c.issuer} (${c.period})`).join('\n')}

LANGUAGES:
${RESUME.spokenLanguages.map((l) => `${l.name} (${l.level})`).join(', ')}
`

interface ChatMessage {
  type: 'user' | 'bot'
  text: string
}

function getFallbackMeta(userMessage: string, historyLength: number): {
  suggestions: string[]
  showLeadPrompt: boolean
} {
  const q = userMessage.toLowerCase()

  const isHighIntent =
    /\b(hire|hiring|freelance|project|build|quote|price|pricing|cost|budget|rate|rates|salary|contract|collaborate|collab|work with|contact|email|call|reach|book|meeting|schedule|available|availability|connect|send|message|inquiry|consult|mvp|startup|agency)\b/.test(
      q
    ) ||
    /\b(interested|need a developer|looking for|want to make|banwana|chahiye|baat|milna)\b/.test(
      q
    )

  if (isHighIntent) {
    return {
      showLeadPrompt: true,
      suggestions: [
        'Share project scope with Sundram',
        'Which tech stack does he prefer?',
        'What is his typical availability?',
      ],
    }
  }

  if (/docextract|ocr|invoice|paddleocr|ml kit/.test(q)) {
    return {
      showLeadPrompt: false,
      suggestions: [
        'How does DocExtract work offline?',
        'How did he cut inference 104s to 7s?',
        'How is the cloud schema configured?',
      ],
    }
  }

  if (/gearguard|ppe|yolo|vision|rtsp|camera|bytetrack/.test(q)) {
    return {
      showLeadPrompt: false,
      suggestions: [
        'How does the two-tier YOLOv8 cascade work?',
        'How are false PPE alerts eliminated?',
        'What about RTSP & polygon ROI zones?',
      ],
    }
  }

  if (/uttam ai|nl-to-sql|sql|analytics|qwen|mssql/.test(q)) {
    return {
      showLeadPrompt: false,
      suggestions: [
        'How does the 5-layer SQL security work?',
        'What is the self-healing SQL repair engine?',
        'How does it hit under 2s latency?',
      ],
    }
  }

  if (/miracelle|oms|wms|ecommerce|e-commerce|razorpay|socket/.test(q)) {
    return {
      showLeadPrompt: false,
      suggestions: [
        'How do the 3 portals sync in real time?',
        'How do RTO/RVP Razorpay refunds work?',
        'How is warehouse RBAC handled?',
      ],
    }
  }

  if (/sundram tech|company|founder|ceo|agency|startup/.test(q)) {
    return {
      showLeadPrompt: true,
      suggestions: [
        'What solutions does Sundram Tech build?',
        'How does Sundram balance both roles?',
        'Connect with Sundram',
      ],
    }
  }

  if (/skill|stack|tech|language|framework|database|cloud/.test(q)) {
    return {
      showLeadPrompt: false,
      suggestions: [
        'What AI & LLM frameworks does he use?',
        'Which computer vision tools has he shipped?',
        'What databases does he work with?',
      ],
    }
  }

  if (/experience|uttam galva|cognifyz|rik|flutter|intern/.test(q)) {
    return {
      showLeadPrompt: false,
      suggestions: [
        'What ERP systems did he build at Uttam Galva?',
        'Which AI products did he ship there?',
        'Tell me about his Flutter internship',
      ],
    }
  }

  if (/education|degree|college|m\.?tech|b\.?tech|certif|udemy/.test(q)) {
    return {
      showLeadPrompt: false,
      suggestions: [
        'What is he studying in M.Tech AI & ML?',
        'What was his Udemy certification?',
        'What AI projects has he built?',
      ],
    }
  }

  return {
    showLeadPrompt: historyLength >= 6,
    suggestions: [
      'What AI systems has Sundram built?',
      'Tell me about Uttam Galva work',
      'What is Sundram Tech Solutions?',
    ],
  }
}

export async function POST(request: Request) {
  let message = ''
  let conversationHistory: ChatMessage[] = []

  try {
    const body = (await request.json()) as {
      message?: string
      conversationHistory?: ChatMessage[]
    }
    message = (body.message || '').trim()
    conversationHistory = body.conversationHistory || []

    if (!message) {
      return Response.json(
        { success: false, response: 'Please ask a question.', suggestions: [], showLeadPrompt: false },
        { status: 400 }
      )
    }

    const fallback = getFallbackMeta(message, conversationHistory.length)

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    })

    let conversationContext = `${SUNDRAM_CONTEXT}\n\nConversation History:\n`
    conversationHistory.forEach((msg) => {
      conversationContext += `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.text}\n`
    })
    conversationContext += `\nUser: ${message}\nReturn JSON only:`

    const result = await model.generateContent(conversationContext)
    const rawText = result.response.text()

    let reply = rawText
    let suggestions = fallback.suggestions
    let showLeadPrompt = fallback.showLeadPrompt

    try {
      const parsed = JSON.parse(rawText) as {
        reply?: string
        suggestions?: unknown
        showLeadPrompt?: boolean
      }
      if (typeof parsed.reply === 'string' && parsed.reply.trim()) {
        reply = parsed.reply.trim()
      }
      if (Array.isArray(parsed.suggestions)) {
        const cleaned = parsed.suggestions
          .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          .map((s) => s.trim())
          .slice(0, 3)
        if (cleaned.length > 0) {
          suggestions = cleaned
        }
      }
      if (typeof parsed.showLeadPrompt === 'boolean') {
        showLeadPrompt = parsed.showLeadPrompt || fallback.showLeadPrompt
      }
    } catch {
      // Keep rawText reply and fallback contextual suggestions
    }

    return Response.json({
      success: true,
      response: reply,
      suggestions,
      showLeadPrompt,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Gemini API Error:', error)
    const fallback = getFallbackMeta(message, conversationHistory.length)
    return Response.json({
      success: false,
      response: `I'm having trouble connecting right now. You can reach ${RESUME.name} directly at ${RESUME.email}, or leave your details in the quick form below!`,
      suggestions: fallback.suggestions,
      showLeadPrompt: true,
      fallback: true,
    })
  }
}
