import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import GlassMaterialLab from './components/GlassMaterialLab'
import About from './components/About'
import ArchitectureSection from './components/ArchitectureSection'
import Projects from './components/Projects'
import SkillsExperience from './components/SkillsExperience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StudioCursor from './components/StudioCursor'
import CommandPalette from './components/CommandPalette'
import BootSequence from './components/BootSequence'
import CyberHud from './components/CyberHud'
import SmoothScroll from './components/SmoothScroll'
import WaypointRail from './components/WaypointRail'
import { StudioBackdropCanvas } from './glass'

const SECTION_IDS = ['hero', 'materials', 'about', 'architecture', 'projects', 'experience', 'contact']

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme-v2')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage errors
  }
  return 'light'
}

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [bootDone, setBootDone] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio-theme-v2', theme)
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
      <div className="relative min-h-screen bg-t-page text-t-primary overflow-x-hidden transition-colors duration-300">
        {!bootDone && <BootSequence onComplete={() => setBootDone(true)} />}

        {/* Full-Screen WebGL 2.0 / GLSL ES 3.0 Photorealistic Architectural Glass Backdrop */}
        <StudioBackdropCanvas theme={theme} />

        {/* Fluid Glass Studio Cursor */}
        <StudioCursor />

        {/* Right Scroll Waypoint Rail */}
        <WaypointRail activeSection={activeSection} />

        {/* Content */}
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
            <GlassMaterialLab theme={theme} />
            <About />
            <ArchitectureSection />
            <Projects />
            <SkillsExperience />
            <Contact />
          </main>
          <Footer />
        </div>

        {/* Bottom-Left Optical Telemetry HUD */}
        <CyberHud activeSection={activeSection} />

        {/* Ctrl+K Developer Command Palette */}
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
