import { useState, useRef, useEffect } from 'react'
import { phoenicianWords, alphabetLineage } from '../../data/culture'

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

const langTimeline = [
  { year: '3200 BCE', lang: 'Proto-Canaanite', speakers: 'Canaanites of Byblos', color: '#8A6F2E' },
  { year: '1500 BCE', lang: 'Phoenician', speakers: 'Phoenician city-states', color: '#C9A84C' },
  { year: '700 BCE', lang: 'Phoenician + Aramaic', speakers: 'Levant (Aramaic spreading)', color: '#9B4DBB' },
  { year: '300 BCE', lang: 'Aramaic (dominant) + Greek (elite)', speakers: 'Seleucid Lebanon', color: '#7EB5C8' },
  { year: '100 CE', lang: 'Aramaic + Greek + Latin', speakers: 'Roman Beirut', color: '#CC7744' },
  { year: '634 CE', lang: 'Aramaic (spoken) + Arabic (admin)', speakers: 'Arab conquest begins', color: '#44AA88', highlight: true },
  { year: '900 CE', lang: 'Arabic (dominant) + Aramaic (mountains)', speakers: 'Gradual shift over 250 yrs', color: '#5C8A6E' },
  { year: '1200 CE', lang: 'Arabic (dominant) + Aramaic (isolated villages)', speakers: 'Late survival in mountains', color: '#6688AA' },
  { year: 'Today', lang: 'Lebanese Arabic dialect', speakers: 'With Aramaic/Phoenician substrate', color: '#E8C96A' },
]

function FlipCard({ item, inView, delay }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      style={{
        height: '120px', perspective: '800px', cursor: 'pointer',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
      onClick={() => setFlipped(f => !f)}
    >
      <div style={{
        width: '100%', height: '100%',
        position: 'relative', transformStyle: 'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)',
        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {/* Front */}
        <div style={{
          position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
          background: '#141414', border: '1px solid rgba(201,168,76,0.15)',
          borderRadius: '10px', padding: '1rem',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#C9A84C', marginBottom: '0.25rem' }}>
            {item.dialect}
          </p>
          <p style={{ fontSize: '0.82rem', color: '#A09890' }}>{item.arabicWord} — {item.meaning}</p>
          <p style={{ fontSize: '0.68rem', color: '#555', marginTop: '0.3rem' }}>Click to reveal origin</p>
        </div>
        {/* Back */}
        <div style={{
          position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          background: 'rgba(107,45,139,0.15)', border: '1px solid rgba(107,45,139,0.3)',
          borderRadius: '10px', padding: '1rem',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#9B4DBB', marginBottom: '0.3rem', textTransform: 'uppercase' }}>
            Origin
          </p>
          <p style={{ color: '#F0EDE6', fontSize: '0.875rem', fontWeight: 600 }}>{item.root}</p>
          <p style={{ color: '#A09890', fontSize: '0.8rem', marginTop: '0.25rem' }}>{item.meaning}</p>
        </div>
      </div>
    </div>
  )
}

export default function Linguistics() {
  const [ref, inView] = useInView(0.08)
  const [activeTab, setActiveTab] = useState('timeline')

  return (
    <section id="linguistics" ref={ref} style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(to bottom, #080808, #09080d)',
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
          <p style={{ color: '#9B4DBB', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
            Linguistic Evidence
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE6', marginBottom: '1.25rem' }}>
            The Language Story
          </h2>
          <p style={{ color: '#A09890', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            Arabic replaced Aramaic as Lebanon's spoken language — but that replacement took 200–400 years
            and left linguistic fossils proving a deeper, older identity.
          </p>
        </div>

        {/* Big statement */}
        <div style={{
          textAlign: 'center', marginBottom: '4rem', padding: '2.5rem',
          background: '#0d0d0d', border: '1px solid rgba(107,45,139,0.15)',
          borderRadius: '16px',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.2s',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {[
              { label: 'Language before Arab conquest', value: 'Aramaic', since: 'Spoken since ~700 BCE', color: '#C9A84C' },
              { label: 'Language before Aramaic', value: 'Phoenician', since: 'Spoken 1500–700 BCE', color: '#9B4DBB' },
              { label: 'Time to Arabize Lebanon', value: '200–400 yrs', since: 'Not immediate demographic replacement', color: '#7EB5C8' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: '#555', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {item.label}
                </p>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: item.color, marginBottom: '0.25rem' }}>
                  {item.value}
                </p>
                <p style={{ fontSize: '0.78rem', color: '#A09890' }}>{item.since}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: '0.5rem', flexWrap: 'wrap',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.3s',
        }}>
          {[
            { id: 'timeline', label: 'Language Timeline' },
            { id: 'words', label: 'Surviving Words' },
            { id: 'alphabet', label: 'Alphabet Legacy' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '0.75rem 1.5rem',
              background: 'none', border: 'none', cursor: 'pointer',
              color: activeTab === tab.id ? '#9B4DBB' : '#A09890',
              borderBottom: `2px solid ${activeTab === tab.id ? '#9B4DBB' : 'transparent'}`,
              fontFamily: 'Inter', fontSize: '0.85rem', marginBottom: '-1px',
              transition: 'color 0.2s, border-color 0.2s',
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* TIMELINE TAB */}
        {activeTab === 'timeline' && (
          <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}>
            <div style={{ position: 'relative', paddingLeft: '2rem' }}>
              {/* Vertical line */}
              <div style={{
                position: 'absolute', left: '7px', top: 0, bottom: 0,
                width: '2px',
                background: 'linear-gradient(to bottom, #C9A84C, #9B4DBB, #44AA88)',
              }} />

              {langTimeline.map((point, i) => (
                <div key={i} style={{
                  display: 'flex', gap: '1.5rem', marginBottom: '2rem',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`,
                }}>
                  {/* Dot */}
                  <div style={{
                    position: 'absolute', left: 0,
                    width: 16, height: 16, borderRadius: '50%',
                    background: point.highlight ? '#E8C96A' : point.color,
                    border: point.highlight ? '2px solid #E8C96A' : '2px solid #080808',
                    boxShadow: point.highlight ? '0 0 12px rgba(232,201,106,0.6)' : 'none',
                    marginTop: '2px',
                  }} />

                  <div style={{
                    flex: 1,
                    background: point.highlight ? 'rgba(232,201,106,0.05)' : '#141414',
                    border: `1px solid ${point.highlight ? 'rgba(232,201,106,0.2)' : 'rgba(255,255,255,0.05)'}`,
                    borderRadius: '10px', padding: '1rem 1.25rem',
                  }}>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.8rem', color: point.color }}>
                        {point.year}
                      </span>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#F0EDE6' }}>
                        {point.lang}
                      </span>
                    </div>
                    <p style={{ color: '#A09890', fontSize: '0.82rem' }}>{point.speakers}</p>
                    {point.highlight && (
                      <p style={{
                        color: '#E8C96A', fontSize: '0.78rem', marginTop: '0.5rem',
                        fontStyle: 'italic',
                      }}>
                        ← KEY MOMENT: The conquest began. Language would change over the next 200–400 years.
                        The population did not.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WORDS TAB */}
        {activeTab === 'words' && (
          <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}>
            <p style={{ color: '#A09890', lineHeight: 1.7, maxWidth: '650px', marginBottom: '2rem' }}>
              These words in the Lebanese dialect trace to Phoenician or Aramaic roots —
              not Classical Arabic. They are linguistic fossils of a pre-Arab identity, hiding in plain sight.
              Click each card to reveal its origin.
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '0.75rem',
            }}>
              {phoenicianWords.map((word, i) => (
                <FlipCard key={word.dialect} item={word} inView={inView} delay={i * 0.04} />
              ))}
            </div>
            <p style={{ color: '#555', fontSize: '0.75rem', marginTop: '1.5rem', fontFamily: 'JetBrains Mono' }}>
              Source: Taha (2000), Beirut linguistic studies; Holes (2004) Modern Arabic; Segert (1976) Phoenician Grammar.
            </p>
          </div>
        )}

        {/* ALPHABET TAB */}
        {activeTab === 'alphabet' && (
          <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}>
            <div style={{
              background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.15)',
              borderRadius: '12px', padding: '2rem', marginBottom: '2.5rem',
            }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#C9A84C', marginBottom: '1rem' }}>
                "Every time you read English, you're using a Lebanese invention."
              </h3>
              <p style={{ color: '#A09890', lineHeight: 1.7 }}>
                The Phoenician alphabet (~1050 BCE) had 22 letters. The Greeks adopted it around 800 BCE,
                adding vowel sounds to create the first true alphabet. Latin inherited from Greek.
                English inherits from Latin. Every letter below exists because of Lebanon.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
              {alphabetLineage.map((item, i) => (
                <div key={item.letter} style={{
                  background: '#141414', border: '1px solid rgba(201,168,76,0.1)',
                  borderRadius: '10px', padding: '1.25rem', textAlign: 'center',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s ease ${i * 0.05}s, transform 0.6s ease ${i * 0.05}s`,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '1.6rem', color: '#E8C96A', fontFamily: 'serif' }}>{item.phoenician}</span>
                    <span style={{ color: '#555' }}>→</span>
                    <span style={{ fontSize: '1.3rem', color: '#9B4DBB' }}>{item.greek}</span>
                    <span style={{ color: '#555' }}>→</span>
                    <span style={{ fontSize: '1.3rem', color: '#F0EDE6', fontWeight: 700 }}>{item.latin}</span>
                  </div>
                  <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#666' }}>{item.phoenicianName}</p>
                  <p style={{ fontSize: '0.75rem', color: '#A09890', marginTop: '0.25rem' }}>{item.meaning}</p>
                </div>
              ))}
            </div>
            <p style={{ color: '#555', fontSize: '0.75rem', marginTop: '1.5rem', fontFamily: 'JetBrains Mono' }}>
              Source: Daniels & Bright (1996) The World's Writing Systems. | Sacks (2003) Letter Perfect.
            </p>
          </div>
        )}

        {/* Bottom synthesis */}
        <div style={{
          marginTop: '5rem', padding: '2.5rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.6s',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div>
              <h4 style={{ color: '#C9A84C', marginBottom: '0.75rem', fontFamily: "'Playfair Display', serif" }}>
                What changed after 634 CE
              </h4>
              {['Spoken language (Aramaic → Arabic)', 'Administrative language', 'Some place names', 'Religion (for some communities)', 'Some cultural practices'].map(item => (
                <p key={item} style={{ color: '#A09890', fontSize: '0.875rem', marginBottom: '0.4rem', paddingLeft: '1rem', borderLeft: '2px solid rgba(201,168,76,0.3)' }}>
                  {item}
                </p>
              ))}
            </div>
            <div>
              <h4 style={{ color: '#9B4DBB', marginBottom: '0.75rem', fontFamily: "'Playfair Display', serif" }}>
                What didn't change
              </h4>
              {['Genetics (90–93% Canaanite)', 'Mountain communities', 'Maronite Christianity', 'Druze distinct identity', 'Food traditions', 'Folk music (Dabke)', 'Facial features'].map(item => (
                <p key={item} style={{ color: '#A09890', fontSize: '0.875rem', marginBottom: '0.4rem', paddingLeft: '1rem', borderLeft: '2px solid rgba(107,45,139,0.3)' }}>
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
