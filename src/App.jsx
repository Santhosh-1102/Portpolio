import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import About from './components/About'
import ArchitectureSection from './components/ArchitectureSection'
import Projects from './components/Projects'
import SkillsExperience from './components/SkillsExperience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StudioCursor from './components/StudioCursor'
import CommandPalette from './components/CommandPalette'
import SmoothScroll from './components/SmoothScroll'
import WaypointRail from './components/WaypointRail'
import { StudioBackdropCanvas } from './glass'

const SECTION_IDS = ['hero', 'about', 'architecture', 'projects', 'experience', 'contact']

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme-v3')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage errors
  }
  return 'dark'
}

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio-theme-v3', theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-38% 0px -48% 0px' },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <SmoothScroll>
      <div className="relative min-h-[100svh] bg-t-page text-t-primary overflow-x-clip transition-colors duration-300">
        <StudioBackdropCanvas theme={theme} />
        <StudioCursor />
        <WaypointRail activeSection={activeSection} />

        <div className="relative z-10">
          <Navbar
            activeSection={activeSection}
            onOpenPalette={() => setPaletteOpen(true)}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
          <main>
            <Hero />
            <TechMarquee />
            <About />
            <ArchitectureSection />
            <Projects />
            <SkillsExperience />
            <Contact />
          </main>
          <Footer />
        </div>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>
    </SmoothScroll>
  )
}
