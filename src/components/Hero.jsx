import { useEffect, useRef } from 'react'

function Hero({ onNavigate }) {
  const starsRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !starsRef.current) return

    const container = starsRef.current
    const starCount = 50

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div')
      star.className = `star${Math.random() > 0.85 ? ' accent' : ''}`
      star.style.left = `${Math.random() * 100}%`
      star.style.top = `${Math.random() * 100}%`
      star.style.animationDelay = `${Math.random() * 5}s`
      star.style.opacity = String(0.1 + Math.random() * 0.4)
      const size = 1 + Math.random() * 2
      star.style.width = `${size}px`
      star.style.height = `${size}px`
      container.appendChild(star)
    }

    return () => {
      container.innerHTML = ''
    }
  }, [])

  return (
    <section id="hero" className="section hero">
      <div className="hero-bg">
        <div className="stars-container" ref={starsRef}></div>
        <div className="echo-ring echo-ring-1"></div>
        <div className="echo-ring echo-ring-2"></div>
        <div className="echo-ring echo-ring-3"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-brand">
          <h1 className="hero-title">
            <span className="hero-title-cn">空想锚</span>
            <span className="hero-title-divider">/</span>
            <span className="hero-title-en">Neoetic Anchor</span>
          </h1>
        </div>
        
        <p className="hero-slogan-en">Anchor what outlives us.</p>
        <p className="hero-slogan-cn">锚定那些超越我们的东西。</p>
        
        <p className="hero-sub">
          <span className="hero-sub-cn">以思想、想象、创意与爱为锚</span>
          <span className="hero-sub-divider">·</span>
          <span className="hero-sub-en">Using thought, imagination, creation, and love as anchors</span>
        </p>
        
        <div className="hero-ctas">
          <button type="button" onClick={() => onNavigate('etymology')} className="btn btn-primary">
            进入星图
          </button>
          <button type="button" onClick={() => onNavigate('manifesto')} className="btn btn-secondary">
            阅读理念
          </button>
        </div>
      </div>
      
      <div className="hero-anchor-graphic" aria-hidden="true">
        <svg viewBox="0 0 120 200" className="anchor-svg">
          <title>Anchor with star map</title>
          <line x1="60" y1="20" x2="60" y2="160" className="anchor-shaft"/>
          <line x1="35" y1="50" x2="85" y2="50" className="anchor-crossbar"/>
          <path d="M 60 160 Q 30 140 20 180" className="anchor-fluke" fill="none"/>
          <path d="M 60 160 Q 90 140 100 180" className="anchor-fluke" fill="none"/>
          <circle cx="60" cy="20" r="12" className="anchor-ring"/>
          <circle cx="45" cy="35" r="2" className="star-dot star-pulse"/>
          <circle cx="78" cy="28" r="1.5" className="star-dot star-pulse-delay"/>
          <circle cx="90" cy="55" r="1" className="star-dot star-pulse-slow"/>
          <circle cx="30" cy="70" r="1.5" className="star-dot star-pulse"/>
          <line x1="45" y1="35" x2="60" y2="20" className="star-line"/>
          <line x1="78" y1="28" x2="60" y2="20" className="star-line"/>
        </svg>
      </div>
    </section>
  )
}

export default Hero
