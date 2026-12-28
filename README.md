# Sundram Pandey — Portfolio

Personal portfolio and printable resume of **Sundram Pandey**, **AI Software Developer** at Uttam Galva Innovative Solutions Pvt. Ltd. and **Founder & CEO** of [Sundram Tech Solutions](https://sundramtech.com).

**Live:** [sundrampandey.vercel.app](https://sundrampandey.vercel.app) · **Resume:** [/cv](https://sundrampandey.vercel.app/cv)

---

## Highlights

- **Minimal Monochrome Design** — Pure black (`#000`) dark mode and crisp white (`#fff`) light mode with `localStorage` persistence and zero-flash hydration.
- **Interactive Latent Field** — Custom DPR-sharp HTML5 `<canvas>` crosshair matrix in the Hero with magnetic cursor focus, autonomous inference-wave ripples, and click/tap pulses (`prefers-reduced-motion` aware, pauses when tab is hidden).
- **Single Source of Truth** — Experience, projects, skills, education, certifications, and links live in `src/lib/resume-data.ts` and power `/`, `/cv`, email templates, structured data, and the AI assistant.
- **Featured Project Case Studies** — Architectural previews, domain filtering (`All`, `AI & Vision`, `Full Stack`), key metrics, and a keyboard-accessible modal (`bottom-sheet` on mobile) for **DocExtract**, **GearGuard AI**, **Uttam AI**, and **Miracelle**.
- **AI Assistant (`Ask AI`)** — Lazy-loaded monochrome chat widget powered by Gemini 2.5 Flash with contextual follow-up suggestions (structured JSON) and smart inline lead capture.
- **Contact Pipeline** — Working contact form backed by Nodemailer (`smtp.gmail.com:465`) sending a formatted notification email to the owner and an auto-confirmation email to the sender.
- **SEO & Performance** — Self-hosted Google Fonts (`Outfit`, `Space Grotesk`), `robots.ts`, `sitemap.ts`, `Person` JSON-LD schema, canonical metadata, route-level `/cv` metadata, and custom geometric SVG/PNG/ICO brand icons.
- **Mobile Ready** — Responsive layout tuned for `320px+` screens, `100dvh` chat panel, `16px` mobile inputs to avoid iOS auto-zoom, and safe bottom footer clearance.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript |
| Styling | Tailwind CSS `3`, custom CSS print styles (`@media print` for A4 resume) |
| Motion & Icons | Framer Motion, Lucide React, Sonner |
| AI Assistant | Google Generative AI SDK (`gemini-2.5-flash`) |
| Email | Nodemailer (Gmail SMTP over SSL) |
| Data Viz | `react-github-calendar` (adaptive monochrome theme) |
| Deployment | Vercel |

---

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # Gemini AI assistant + contextual suggestions
│   │   └── send-contact/route.ts  # Admin notification + sender confirmation emails
│   ├── cv/
│   │   ├── layout.tsx             # /cv SEO metadata
│   │   └── page.tsx               # Printable A4 resume
│   ├── globals.css
│   ├── icon.svg                   # Custom geometric logo mark
│   ├── layout.tsx                 # Fonts, metadata, JSON-LD, theme init script
│   ├── page.tsx                   # Home page
│   ├── robots.ts                  # /robots.txt
│   └── sitemap.ts                 # /sitemap.xml
├── components/
│   ├── About.tsx
│   ├── AskAI.tsx
│   ├── BrandMark.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── GitHubStats.tsx
│   ├── Hero.tsx
│   ├── LatentField.tsx
│   ├── Navbar.tsx
│   ├── Portfolio.tsx
│   ├── Skills.tsx
│   └── ThemeToggle.tsx
└── lib/
    └── resume-data.ts             # Single source of truth for portfolio & CV content
```

---

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-gmail-app-password
GEMINI_API_KEY=your-gemini-api-key
```

> **Note:** For Gmail SMTP, enable 2-Step Verification and generate a 16-character App Password. Spaces are stripped automatically by `/api/send-contact`.

### 3. Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (and `/cv` for the printable resume).

### 4. Production build

```bash
pnpm run build
pnpm start
```

---

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add `EMAIL_USER`, `EMAIL_PASS`, and `GEMINI_API_KEY` under **Project Settings → Environment Variables**.
4. Deploy. `sitemap.xml` and `robots.txt` are generated automatically.

---

## Connect

- **Portfolio:** [sundrampandey.vercel.app](https://sundrampandey.vercel.app)
- **Company:** [sundramtech.com](https://sundramtech.com)
- **GitHub:** [github.com/thesundram](https://github.com/thesundram)
- **LinkedIn:** [linkedin.com/in/thesundram](https://linkedin.com/in/thesundram)
- **Email:** [thesundram29@gmail.com](mailto:thesundram29@gmail.com)
