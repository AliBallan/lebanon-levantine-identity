import { useState, useEffect } from 'react'

const navItems = [
  { href: '#claim', label: 'The Claim' },
  { href: '#genetics', label: 'Genetics' },
  { href: '#linguistics', label: 'Language' },
  { href: '#map', label: 'Map' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#culture', label: 'Culture' },
  { href: '#identity', label: 'Identity' },
  { href: '#sources', label: 'Sources' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: '0 2rem',
      height: '64px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.1)' : '1px solid transparent',
      transition: 'all 0.4s ease',
    }}>
      <a href="#" style={{
        fontFamily: "'Playfair Display', serif",
        color: '#C9A84C',
        fontSize: '1.1rem',
        fontWeight: 600,
        textDecoration: 'none',
        letterSpacing: '0.05em',
      }}>
        𐤋𐤁𐤍𐤍 Lebanon
      </a>

      {/* Desktop nav */}
      <div style={{ display: 'flex', gap: '1.75rem' }} className="hidden-mobile">
        {navItems.map(item => (
          <a key={item.href} href={item.href} style={{
            color: '#A09890',
            textDecoration: 'none',
            fontSize: '0.8rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = '#C9A84C'}
            onMouseLeave={e => e.target.style.color = '#A09890'}
          >{item.label}</a>
        ))}
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'none', flexDirection: 'column', gap: '5px',
          padding: '8px',
        }}
        className="mobile-menu-btn"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: 24, height: 2,
            background: '#C9A84C',
            transition: 'transform 0.3s',
          }} />
        ))}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '64px', left: 0, right: 0,
          background: 'rgba(8,8,8,0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(201,168,76,0.15)',
          padding: '1rem',
        }}>
          {navItems.map(item => (
            <a key={item.href} href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block', padding: '0.75rem 1rem',
                color: '#A09890', textDecoration: 'none',
                fontSize: '0.875rem', letterSpacing: '0.05em',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}>
              {item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
