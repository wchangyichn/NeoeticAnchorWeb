function Navigation({ scrolled, mobileMenuOpen, onToggleMenu, onNavigate }) {
  const navItems = [
    { id: 'etymology', label: '词源' },
    { id: 'pillars', label: '锚定' },
    { id: 'manifesto', label: '宣言' },
    { id: 'work', label: '作品' }
  ]

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <button type="button" onClick={() => onNavigate('hero')} className="nav-logo">
            <span className="nav-logo-cn">空想锚</span>
            <span className="nav-logo-en">Neoetic</span>
          </button>
          
          <div className="nav-links">
            {navItems.map(item => (
              <button 
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)} 
                className="nav-link"
              >
                {item.label}
              </button>
            ))}
            <button type="button" onClick={() => onNavigate('contact')} className="nav-cta">
              开始创造
            </button>
          </div>
          
          <button 
            type="button" 
            className={`nav-mobile-toggle${mobileMenuOpen ? ' active' : ''}`}
            onClick={onToggleMenu}
            aria-label="Toggle menu" 
            aria-expanded={mobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      
      <div className={`mobile-menu${mobileMenuOpen ? ' active' : ''}`}>
        {navItems.map(item => (
          <button 
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)} 
            className="mobile-link"
          >
            {item.label} / {item.id.charAt(0).toUpperCase() + item.id.slice(1)}
          </button>
        ))}
        <button type="button" onClick={() => onNavigate('contact')} className="mobile-link mobile-cta">
          开始创造 / Begin
        </button>
      </div>
    </>
  )
}

export default Navigation
