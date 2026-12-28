import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resume | Sundram Pandey',
  description:
    'Printable resume of Sundram Pandey, AI Software Developer and Founder & CEO of Sundram Tech Solutions. Experience, production AI/ERP projects, skills, and education.',
  alternates: {
    canonical: '/cv',
  },
  openGraph: {
    title: 'Resume | Sundram Pandey',
    description:
      'AI Software Developer and Founder & CEO of Sundram Tech Solutions.',
    url: 'https://sundrampandey.vercel.app/cv',
  },
}

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return children
}
