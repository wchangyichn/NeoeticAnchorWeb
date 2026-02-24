import { useCallback, useEffect, useState } from 'react'
import CTA from './components/CTA'
import Etymology from './components/Etymology'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Navigation from './components/Navigation'
import Pillars from './components/Pillars'
import Work from './components/Work'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const navHeight = 72
      const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - navHeight
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      })
    }
    setMobileMenuOpen(false)
  }, [])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      document.querySelectorAll('.section').forEach((section) => {
        section.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.12, rootMargin: '-8% 0px' }
    )

    document.querySelectorAll('.section').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      return
    }

    let frame = 0

    const updateScrollMotion = () => {
      const scrollY = window.scrollY
      const heroElement = document.getElementById('hero')
      const heroHeight = heroElement ? heroElement.offsetHeight : window.innerHeight
      const heroProgressRaw = heroHeight > 0 ? scrollY / heroHeight : 0
      const heroProgress = Math.max(0, Math.min(1, heroProgressRaw))

      document.documentElement.style.setProperty('--scroll-y', `${scrollY.toFixed(2)}`)
      document.documentElement.style.setProperty('--hero-progress', `${heroProgress.toFixed(4)}`)

      frame = 0
    }

    const handleScrollMotion = () => {
      if (frame) {
        return
      }
      frame = window.requestAnimationFrame(updateScrollMotion)
    }

    updateScrollMotion()
    window.addEventListener('scroll', handleScrollMotion, { passive: true })
    window.addEventListener('resize', handleScrollMotion)

    return () => {
      window.removeEventListener('scroll', handleScrollMotion)
      window.removeEventListener('resize', handleScrollMotion)
      if (frame) {
        window.cancelAnimationFrame(frame)
      }
    }
  }, [])

  return (
    <div className="app">
      <Navigation
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        onNavigate={scrollToSection}
      />
      
      <main>
        <Hero onNavigate={scrollToSection} />
        <Etymology />
        <Pillars />
        <Manifesto />
        <Work />
        <CTA onNavigate={scrollToSection} />
      </main>
      
      <Footer />
    </div>
  )
}

export default App
