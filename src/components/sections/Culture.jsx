import { useState, useRef, useEffect } from 'react'
import { alphabetLineage, cedarReferences, dishes } from '../../data/culture'

function useInView(threshold = 0.1) {
  const ref = useRef()
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

function RotatingCedar() {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let angle = 0
    let raf

    function draw() {
      const w = canvas.width, h = canvas.height
      ctx.clearRect(0, 0, w, h)
      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.rotate(angle)

      // Draw a stylized cedar
      const gold = '#C9A84C', darkGold = '#8A6F2E'

      // Trunk
      ctx.fillStyle = darkGold
      ctx.fillRect(-6, 10, 12, 60)

      // Layers of branches (3 tiers)
      const tiers = [
        { y: 10, width: 120, height: 28 },
        { y: -18, width: 90, height: 26 },
        { y: -42, width: 65, height: 24 },
        { y: -62, width: 40, height: 22 },
      ]

      tiers.forEach((tier, i) => {
        const alpha = 1 - i * 0.1
        ctx.fillStyle = `rgba(201, 168, 76, ${alpha * 0.8})`
        ctx.beginPath()
        ctx.moveTo(-tier.width / 2, tier.y + tier.height / 2)
        ctx.lineTo(0, tier.y - tier.height / 2)
        ctx.lineTo(tier.width / 2, tier.y + tier.height / 2)
        ctx.closePath()
        ctx.fill()
      })

      ctx.restore()
      angle += 0.005
      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas ref={canvasRef} width={180} height={200} style={{ display: 'block', margin: '0 auto' }} />
  )
}

export default function Culture() {
  const [ref, inView] = useInView(0.08)
  const [activeTab, setActiveTab] = useState('alphabet')

  return (
    <section id="culture" ref={ref} style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(to bottom, #08080a, #080808)',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '4rem',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <p style={{ color: '#C9A84C', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
            What Survived 5,000 Years
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE6', marginBottom: '1.25rem' }}>
            Cultural Continuity
          </h2>
          <p style={{ color: '#A09890', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            From the alphabet that shaped all of human literacy, to food eaten unchanged
            for three millennia — Lebanon's cultural DNA runs deep.
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: '0.5rem', flexWrap: 'wrap',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.2s',
        }}>
          {[
            { id: 'alphabet', label: 'The Alphabet Legacy' },
            { id: 'cedar', label: 'Cedar of Lebanon' },
            { id: 'food', label: 'Ancient Food Traditions' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '0.75rem 1.5rem',
              background: 'none', border: 'none', cursor: 'pointer',
              color: activeTab === tab.id ? '#C9A84C' : '#A09890',
              borderBottom: `2px solid ${activeTab === tab.id ? '#C9A84C' : 'transparent'}`,
              fontFamily: 'Inter', fontSize: '0.85rem', marginBottom: '-1px',
              transition: 'color 0.2s, border-color 0.2s',
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ALPHABET TAB */}
        {activeTab === 'alphabet' && (
          <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem', marginBottom: '3rem',
            }}>
              <div style={{
                background: 'linear-gradient(135deg, rgba(201,168,76,0.08), rgba(107,45,139,0.05))',
                border: '1px solid rgba(201,168,76,0.15)',
                borderRadius: '16px', padding: '2.5rem',
              }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#F0EDE6', marginBottom: '1rem' }}>
                  The Greatest Gift to Humanity
                </h3>
                <p style={{ color: '#A09890', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                  The Phoenician alphabet — 22 letters carved on Lebanese stone around 1050 BCE —
                  is the direct ancestor of every alphabetic writing system used today.
                </p>
                <p style={{ color: '#A09890', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                  The Greeks adopted it around 800 BCE, adding vowel letters to create the
                  first true alphabet. Latin came from Greek. English comes from Latin.
                </p>
                <div style={{
                  background: 'rgba(201,168,76,0.07)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  borderRadius: '8px', padding: '1rem',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.1rem', color: '#C9A84C',
                  fontStyle: 'italic',
                }}>
                  "Every time you read English, you're using a Lebanese invention."
                </div>
              </div>

              <div>
                <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.5rem', fontFamily: 'JetBrains Mono' }}>
                  The Chain: Phoenician → Greek → Latin → You
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {alphabetLineage.slice(0, 8).map((item, i) => (
                    <div key={item.letter} style={{
                      display: 'flex', gap: '1rem', alignItems: 'center',
                      background: '#141414', border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '8px', padding: '0.75rem 1rem',
                      opacity: inView ? 1 : 0,
                      transform: inView ? 'translateX(0)' : 'translateX(20px)',
                      transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`,
                    }}>
                      <span style={{ fontSize: '1.3rem', color: '#E8C96A', width: '1.8rem', textAlign: 'center', fontFamily: 'serif' }}>{item.phoenician}</span>
                      <span style={{ color: '#555' }}>→</span>
                      <span style={{ fontSize: '1.1rem', color: '#9B4DBB', width: '1.5rem', textAlign: 'center' }}>{item.greek}</span>
                      <span style={{ color: '#555' }}>→</span>
                      <span style={{ fontSize: '1.1rem', color: '#F0EDE6', fontWeight: 700, width: '1.5rem', textAlign: 'center' }}>{item.latin}</span>
                      <div style={{ flex: 1, paddingLeft: '0.5rem' }}>
                        <p style={{ fontSize: '0.78rem', color: '#C8C5BE' }}>{item.phoenicianName}</p>
                        <p style={{ fontSize: '0.7rem', color: '#666' }}>{item.meaning}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Lineage flow */}
            <div style={{
              textAlign: 'center', padding: '2rem',
              background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '12px',
            }}>
              <p style={{ color: '#555', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.25rem', fontFamily: 'JetBrains Mono' }}>
                Full Lineage
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
                {[
                  { script: '𐤀𐤁𐤂', label: 'Phoenician\n~1050 BCE', color: '#C9A84C' },
                  { script: '→', label: '' },
                  { script: 'ΑΒΓ', label: 'Greek\n~800 BCE', color: '#9B4DBB' },
                  { script: '→', label: '' },
                  { script: 'ABC', label: 'Latin\n~700 BCE', color: '#7EB5C8' },
                  { script: '→', label: '' },
                  { script: 'ABC', label: 'English\nToday', color: '#F0EDE6', bold: true },
                ].map((item, i) => (
                  <div key={i} style={{ textAlign: 'center' }}>
                    {item.label ? (
                      <>
                        <div style={{
                          fontSize: '1.8rem', color: item.color,
                          fontWeight: item.bold ? 700 : 400,
                          fontFamily: 'serif',
                          marginBottom: '0.4rem',
                        }}>{item.script}</div>
                        <p style={{ fontSize: '0.7rem', color: '#555', whiteSpace: 'pre-line', lineHeight: 1.4 }}>{item.label}</p>
                      </>
                    ) : (
                      <div style={{ fontSize: '1.4rem', color: '#444', padding: '0 0.5rem' }}>{item.script}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CEDAR TAB */}
        {activeTab === 'cedar' && (
          <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center' }}>
              <div>
                <RotatingCedar />
                <p style={{ textAlign: 'center', color: '#555', fontSize: '0.72rem', marginTop: '1rem', fontFamily: 'JetBrains Mono' }}>
                  Cedrus libani — Lebanon's eternal symbol
                </p>
              </div>
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#F0EDE6', marginBottom: '1rem' }}>
                  Symbol for 5,000 Years
                </h3>
                <p style={{ color: '#A09890', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  The Lebanese cedar (Cedrus libani) was Lebanon's symbol thousands of years before
                  the Arab conquest. It appears in the Epic of Gilgamesh (~2100 BCE), in Egyptian
                  royal records from Sneferu (~2600 BCE), and 70+ times in the Hebrew Bible.
                </p>
                <p style={{ color: '#A09890', lineHeight: 1.8, marginBottom: '2rem' }}>
                  The Cedars of God (Arz el-Rab) near Bcharre include trees that are 3,000 years old —
                  alive during the Phoenician Golden Age. In 1943, independent Lebanon placed the cedar
                  on its flag — connecting the modern state to ancient identity.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cedarReferences.map((ref, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: '1rem',
                      borderLeft: '2px solid rgba(201,168,76,0.3)',
                      paddingLeft: '1rem',
                      opacity: inView ? 1 : 0,
                      transition: `opacity 0.6s ease ${i * 0.08}s`,
                    }}>
                      <div>
                        <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#C9A84C', marginBottom: '0.2rem' }}>{ref.year} — {ref.source}</p>
                        <p style={{ color: '#C8C5BE', fontSize: '0.82rem', fontStyle: 'italic', lineHeight: 1.5 }}>"{ref.text}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FOOD TAB */}
        {activeTab === 'food' && (
          <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
            <div style={{
              background: 'rgba(201,168,76,0.04)',
              border: '1px solid rgba(201,168,76,0.12)',
              borderRadius: '12px', padding: '1.5rem', marginBottom: '2.5rem',
            }}>
              <p style={{ color: '#A09890', lineHeight: 1.8 }}>
                Lebanese cuisine is not "Arab food." It is <strong style={{ color: '#C9A84C' }}>Levantine food</strong> —
                a 3,000-year-old culinary tradition that Arabs adopted and helped spread when they arrived in the 7th century CE.
                Many of these dishes predate Islam by over a millennium.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {dishes.map((dish, i) => (
                <div key={dish.name} style={{
                  background: '#141414', border: '1px solid rgba(201,168,76,0.1)',
                  borderRadius: '12px', padding: '1.5rem',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#F0EDE6' }}>{dish.name}</h4>
                      <p style={{ color: '#C9A84C', fontSize: '0.9rem' }}>{dish.arabicName}</p>
                    </div>
                  </div>
                  <div style={{
                    display: 'inline-block', marginBottom: '0.75rem',
                    padding: '0.2rem 0.6rem',
                    background: 'rgba(107,45,139,0.1)',
                    border: '1px solid rgba(107,45,139,0.2)',
                    borderRadius: '4px', fontSize: '0.7rem',
                    color: '#9B4DBB', fontFamily: 'JetBrains Mono',
                  }}>
                    {dish.origin}
                  </div>
                  <p style={{ color: '#A09890', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>{dish.description}</p>
                  <p style={{ color: '#C9A84C', fontSize: '0.78rem', fontStyle: 'italic' }}>⚑ {dish.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
