import { useRef, useEffect, useState } from 'react'
import { timelineEras } from '../../data/timeline'

export default function Timeline() {
  const sectionRef = useRef()
  const trackRef = useRef()
  const [inView, setInView] = useState(false)
  const [activeEra, setActiveEra] = useState(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [expandedEra, setExpandedEra] = useState(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.05 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="timeline" ref={sectionRef} style={{
      padding: '8rem 0',
      background: 'linear-gradient(to bottom, #060608, #08080a)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center', marginBottom: '4rem', padding: '0 2rem',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}>
        <p style={{ color: '#C9A84C', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
          7000 BCE → Present
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE6', marginBottom: '1.25rem' }}>
          9,000 Years of Lebanese History
        </h2>
        <p style={{ color: '#A09890', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>
          Scroll through every era — from Neolithic settlements to modern Lebanon.
          Each period includes genetic notes showing who the people actually were.
        </p>
      </div>

      {/* Horizontal scrollable timeline */}
      <div style={{
        overflowX: 'auto',
        overflowY: 'hidden',
        paddingBottom: '1rem',
        cursor: 'grab',
        scrollbarColor: '#8A6F2E transparent',
        scrollbarWidth: 'thin',
      }}
        ref={trackRef}
        onMouseDown={e => {
          if (!trackRef.current) return
          const el = trackRef.current
          const startX = e.pageX - el.offsetLeft
          const scrollLeft = el.scrollLeft
          const onMove = ev => {
            const x = ev.pageX - el.offsetLeft
            el.scrollLeft = scrollLeft - (x - startX)
          }
          const onUp = () => {
            document.removeEventListener('mousemove', onMove)
            document.removeEventListener('mouseup', onUp)
            el.style.cursor = 'grab'
          }
          document.addEventListener('mousemove', onMove)
          document.addEventListener('mouseup', onUp)
          el.style.cursor = 'grabbing'
        }}
      >
        <div style={{
          display: 'flex', gap: '1.5rem',
          padding: '1rem 2rem 2rem',
          width: 'max-content',
        }}>
          {timelineEras.map((era, i) => (
            <div key={era.id} style={{
              width: '340px', flexShrink: 0,
              background: era.bgColor || '#141414',
              border: `1px solid ${activeEra === i ? era.accentColor : 'rgba(255,255,255,0.06)'}`,
              borderRadius: '16px',
              padding: '2rem',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(40px)',
              transition: `opacity 0.7s ease ${i * 0.05}s, transform 0.7s ease ${i * 0.05}s, border-color 0.3s`,
            }}
              onMouseEnter={() => setActiveEra(i)}
              onMouseLeave={() => setActiveEra(null)}
              onClick={() => setExpandedEra(expandedEra === i ? null : i)}
            >
              {/* Accent top border */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                background: `linear-gradient(90deg, ${era.accentColor}, transparent)`,
                opacity: activeEra === i ? 1 : 0.5,
                transition: 'opacity 0.3s',
              }} />

              {/* Background glow */}
              <div style={{
                position: 'absolute', top: '50%', right: '-20%',
                transform: 'translateY(-50%)',
                width: '200px', height: '200px',
                background: `radial-gradient(ellipse, ${era.accentColor}08, transparent)`,
                pointerEvents: 'none',
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Era badge */}
                <div style={{
                  display: 'inline-block',
                  padding: '0.2rem 0.6rem',
                  background: `${era.accentColor}15`,
                  border: `1px solid ${era.accentColor}30`,
                  borderRadius: '4px',
                  fontFamily: 'JetBrains Mono',
                  fontSize: '0.7rem', color: era.accentColor,
                  marginBottom: '1rem',
                }}>
                  {era.era}
                </div>

                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.3rem', color: '#F0EDE6',
                  marginBottom: '0.4rem',
                }}>
                  {era.title}
                </h3>
                <p style={{ color: era.accentColor, fontSize: '0.82rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                  {era.subtitle}
                </p>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginBottom: '1rem' }}>
                  <p style={{ color: '#555', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.4rem', fontFamily: 'JetBrains Mono' }}>
                    People
                  </p>
                  <p style={{ color: '#C8C5BE', fontSize: '0.82rem', marginBottom: '1rem' }}>{era.people}</p>

                  <p style={{ color: '#555', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.4rem', fontFamily: 'JetBrains Mono' }}>
                    Contribution
                  </p>
                  <p style={{ color: '#C8C5BE', fontSize: '0.82rem', marginBottom: '1rem' }}>{era.contribution}</p>
                </div>

                {/* Genetic note */}
                <div style={{
                  background: `${era.accentColor}08`,
                  border: `1px solid ${era.accentColor}20`,
                  borderRadius: '8px', padding: '0.75rem',
                  marginBottom: '1rem',
                }}>
                  <p style={{ color: '#555', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.3rem', fontFamily: 'JetBrains Mono' }}>
                    Genetic Note
                  </p>
                  <p style={{ color: era.accentColor, fontSize: '0.8rem', lineHeight: 1.5 }}>{era.geneticNote}</p>
                </div>

                {/* Events preview */}
                <div style={{ marginBottom: '0.75rem' }}>
                  {era.events.slice(0, expandedEra === i ? undefined : 2).map((ev, j) => (
                    <p key={j} style={{
                      color: '#A09890', fontSize: '0.78rem', marginBottom: '0.35rem',
                      paddingLeft: '0.75rem',
                      borderLeft: `2px solid ${era.accentColor}30`,
                      lineHeight: 1.5,
                    }}>{ev}</p>
                  ))}
                  {era.events.length > 2 && (
                    <p style={{ color: '#555', fontSize: '0.72rem', marginTop: '0.25rem', fontFamily: 'JetBrains Mono' }}>
                      {expandedEra === i ? '↑ Show less' : `+ ${era.events.length - 2} more events — click to expand`}
                    </p>
                  )}
                </div>

                {/* Deep dive */}
                {expandedEra === i && (
                  <div style={{
                    marginTop: '1rem', paddingTop: '1rem',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                  }}>
                    <p style={{ color: '#C8C5BE', fontSize: '0.82rem', lineHeight: 1.7 }}>{era.deepDive}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        textAlign: 'center', marginTop: '1rem', padding: '0 2rem',
        opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.5s',
      }}>
        <p style={{ color: '#555', fontSize: '0.72rem', fontFamily: 'JetBrains Mono' }}>
          ← Drag or scroll horizontally to move through time →
        </p>
      </div>

      {/* Summary banner */}
      <div style={{
        margin: '4rem 2rem 0',
        padding: '2rem',
        background: 'rgba(201,168,76,0.04)',
        border: '1px solid rgba(201,168,76,0.1)',
        borderRadius: '12px',
        textAlign: 'center',
        opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.7s',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
          {[
            { value: '7000 BCE', label: 'First settlement (Byblos)', color: '#8A6F2E' },
            { value: '13', label: 'Distinct historical eras', color: '#C9A84C' },
            { value: '7+', label: 'Foreign rulers/conquerors', color: '#9B4DBB' },
            { value: '93%', label: 'Canaanite DNA retained', color: '#5C8A6E' },
          ].map(item => (
            <div key={item.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '1.5rem', color: item.color, marginBottom: '0.25rem' }}>
                {item.value}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#A09890' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
