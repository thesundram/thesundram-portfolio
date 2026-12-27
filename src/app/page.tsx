'use client'

import dynamic from 'next/dynamic'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Experience from '../components/Experience'
import Portfolio from '../components/Portfolio'
import Skills from '../components/Skills'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const GitHubStats = dynamic(() => import('../components/GitHubStats'), { ssr: false })
const AskAI = dynamic(() => import('../components/AskAI'), { ssr: false })

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-black dark:text-zinc-50">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Portfolio />
        <Skills />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
      <AskAI />
    </div>
  )
}
