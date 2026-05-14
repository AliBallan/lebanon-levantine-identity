import { useState, useRef, useEffect } from 'react'

function useInView(threshold = 0.2) {
  const ref = useRef()
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

const claims = [
  {
    id: 'genetic',
    icon: '🧬',
    label: 'Genetic Argument',
    headline: 'The DNA Doesn\'t Lie',
    summary: 'Lebanese people cluster genetically with ancient Canaanites, Cypriots, and Greeks — not with Arabian Peninsula Arabs.',
    key: '90–93% Canaanite ancestry',
    detail: `In 2017, a team led by Marc Haber at the Wellcome Sanger Institute sequenced the genomes of five Bronze Age Canaanites from Sidon (c. 1750 BCE) and compared them to modern Lebanese. The result: modern Lebanese derive 90–93% of their ancestry from these ancient Canaanites.

The remaining 7–10% is Bronze Age Eurasian steppe ancestry — not Arabian. The Arab conquest of 634 CE introduced an estimated 0–7% Arabian ancestry into the Lebanese gene pool.

In Principal Component Analysis (PCA), Lebanese cluster most closely with Cypriots, Greeks, and Sardinians — populations that share Neolithic Levantine farmer ancestry. Gulf Arab populations cluster in an entirely different region of genetic space.`,
    source: 'Haber et al. (2017). American Journal of Human Genetics, 101(2), 274–282.',
    color: '#C9A84C',
  },
  {
    id: 'linguistic',
    icon: '𐤀',
    label: 'Linguistic Argument',
    headline: 'The Language Changed. The People Didn\'t.',
    summary: 'Arabic replaced Aramaic over 200+ years after the 634 CE conquest — through administrative pressure, not mass migration.',
    key: '200–400 year Arabization',
    detail: `Before 634 CE, Lebanon spoke Aramaic — the language of the Bible's original New Testament context, still spoken in some Syrian villages today. Before that, Phoenician was spoken for ~1,500 years.

The Arab conquest in 634 CE was a military and administrative event. The conquering army numbered perhaps 20,000–40,000 men entering a population of millions. They brought their language as an administrative prestige language, not via mass migration.

Arabic replaced Aramaic gradually over 200–400 years through social and economic incentives. Mountain communities (Maronites) retained Aramaic into the 12th–13th century CE.

The Lebanese dialect today retains dozens of Aramaic and Phoenician substrate words — linguistic fossils of the pre-Arab identity.`,
    source: 'Versteegh, K. (2014). The Arabic Language. Edinburgh UP. | Haber et al. (2013). PLOS Genetics, 9(2).',
    color: '#9B4DBB',
  },
]

export default function TheClaim() {
  const [ref, inView] = useInView(0.15)
  const [activeModal, setActiveModal] = useState(null)

  return (
    <section id="claim" ref={ref} style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(to bottom, #080808 0%, #0d0a10 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(ellipse, rgba(107,45,139,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section header */}
        <div style={{
          textAlign: 'center', marginBottom: '5rem',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <p style={{
            color: '#C9A84C', fontSize: '0.7rem', letterSpacing: '0.3em',
            textTransform: 'uppercase', marginBottom: '1rem',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            The Core Argument
          </p>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#F0EDE6',
            marginBottom: '1.5rem',
            fontWeight: 600,
          }}>
            Two Arguments. One Conclusion.
          </h2>
          <p style={{ color: '#A09890', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            The Lebanese are genetically Canaanite/Levantine, and became Arabic-speaking through cultural
            adoption — not demographic replacement. These are not political claims; they are findings from
            peer-reviewed science.
          </p>
        </div>

        {/* Claim cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
        }}>
          {claims.map((claim, i) => (
            <div key={claim.id} style={{
              background: '#141414',
              border: `1px solid ${claim.color}22`,
              borderRadius: '16px',
              padding: '2.5rem',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(40px)',
              transition: `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s, border-color 0.3s`,
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = `${claim.color}55`}
              onMouseLeave={e => e.currentTarget.style.borderColor = `${claim.color}22`}
              onClick={() => setActiveModal(claim)}
            >
              {/* Top accent bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                background: `linear-gradient(90deg, ${claim.color}, transparent)`,
              }} />

              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '0.25rem 0.75rem',
                  border: `1px solid ${claim.color}40`,
                  borderRadius: '100px',
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: claim.color,
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: '1.5rem',
                }}>
                  {claim.label}
                </span>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.6rem',
                  color: '#F0EDE6',
                  marginBottom: '1rem',
                  lineHeight: 1.3,
                }}>
                  {claim.headline}
                </h3>
                <p style={{ color: '#A09890', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {claim.summary}
                </p>
              </div>

              <div style={{
                background: `${claim.color}10`,
                border: `1px solid ${claim.color}20`,
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1.5rem',
              }}>
                <p style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '1.4rem',
                  fontWeight: 600,
                  color: claim.color,
                  marginBottom: '0.25rem',
                }}>
                  {claim.key}
                </p>
                <p style={{ color: '#A09890', fontSize: '0.8rem' }}>Key finding — click to read full analysis</p>
              </div>

              <button style={{
                background: 'none', border: `1px solid ${claim.color}40`,
                color: claim.color, padding: '0.6rem 1.25rem',
                borderRadius: '6px', cursor: 'pointer',
                fontSize: '0.8rem', letterSpacing: '0.05em',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.target.style.background = `${claim.color}15`; e.target.style.borderColor = claim.color }}
                onMouseLeave={e => { e.target.style.background = 'none'; e.target.style.borderColor = `${claim.color}40` }}
              >
                Read Full Analysis →
              </button>
            </div>
          ))}
        </div>

        {/* Bottom synthesis */}
        <div style={{
          marginTop: '4rem',
          padding: '2.5rem',
          background: '#0d0d0d',
          border: '1px solid rgba(201,168,76,0.1)',
          borderRadius: '12px',
          textAlign: 'center',
          opacity: inView ? 1 : 0,
          transition: 'opacity 1s ease 0.5s',
        }}>
          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
            color: '#F0EDE6',
            lineHeight: 1.6,
            maxWidth: '800px',
            margin: '0 auto',
          }}>
            "The Arab conquest changed{' '}
            <em style={{ color: '#C9A84C' }}>what Lebanese people said</em>.
            Not{' '}
            <em style={{ color: '#9B4DBB' }}>who they were</em>."
          </p>
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.88)',
          backdropFilter: 'blur(12px)',
          zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '2rem',
        }} onClick={() => setActiveModal(null)}>
          <div style={{
            background: '#141414',
            border: `1px solid ${activeModal.color}30`,
            borderRadius: '16px',
            padding: '2.5rem',
            maxWidth: '700px',
            width: '100%',
            maxHeight: '80vh',
            overflowY: 'auto',
            position: 'relative',
          }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setActiveModal(null)} style={{
              position: 'absolute', top: '1.5rem', right: '1.5rem',
              background: 'none', border: 'none', color: '#A09890',
              cursor: 'pointer', fontSize: '1.25rem', padding: '4px',
            }} aria-label="Close modal">✕</button>

            <span style={{
              display: 'inline-block', padding: '0.25rem 0.75rem',
              border: `1px solid ${activeModal.color}40`,
              borderRadius: '100px', fontSize: '0.7rem',
              letterSpacing: '0.1em', textTransform: 'uppercase',
              color: activeModal.color, fontFamily: "'JetBrains Mono', monospace",
              marginBottom: '1.25rem',
            }}>{activeModal.label}</span>

            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.75rem', color: '#F0EDE6',
              marginBottom: '1.5rem',
            }}>{activeModal.headline}</h3>

            {activeModal.detail.split('\n\n').map((para, i) => (
              <p key={i} style={{ color: '#C8C5BE', lineHeight: 1.8, marginBottom: '1.25rem' }}>{para}</p>
            ))}

            <div style={{
              marginTop: '2rem', paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255,255,255,0.07)',
            }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem', color: '#A09890', lineHeight: 1.6,
              }}>
                📚 {activeModal.source}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
