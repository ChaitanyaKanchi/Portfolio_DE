import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import GitHubActivity from '@/components/GitHubActivity'
import Contact from '@/components/Contact'
import Navigation from '@/components/Navigation'
import ScrollToTop from '@/components/ScrollToTop'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <GitHubActivity />
      <Contact />
      <ScrollToTop />
    </main>
  )
}
