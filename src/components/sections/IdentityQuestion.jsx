import { useState, useRef, useEffect } from 'react'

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

const perspectives = {
  linguistic: {
    label: 'Linguistic Definition',
    question: 'Are Lebanese people Arab?',
    answer: 'YES — by the linguistic definition',
    color: '#7EB5C8',
    explanation: 'If "Arab" means "Arabic-speaking people," then Lebanese are unambiguously Arab. Arabic has been the spoken language of Lebanon since roughly 900–1000 CE. Lebanese Arabic is a Semitic language in the Arabic branch. Lebanese participate in Arab culture, literature, and media.',
    nuance: 'This is the most common modern definition of "Arab" — a cultural and linguistic identity, not a genetic one. By this standard, Lebanese, Syrians, Egyptians, and Iraqis are all Arab.',
    scholars: ['Versteegh, K. (2014). The Arabic Language.', 'Ajami, F. (1978). Foreign Affairs, 57(2).'],
  },
  genetic: {
    label: 'Genetic Definition',
    question: 'Are Lebanese people Arab?',
    answer: 'NO — by the genetic definition',
    color: '#C9A84C',
    explanation: 'If "Arab" means "descended from the Arabian Peninsula\'s original population," then Lebanese are not Arab. The Arab conquest introduced at most 7% Arabian ancestry into Lebanon. Lebanese people cluster genetically with Cypriots, Greeks, and Sardinians — not with Gulf Arab populations.',
    nuance: 'Genetically, "Lebanese" and "Saudi" are as different from each other as Northern Europeans are from Southern Europeans, despite speaking the same language.',
    scholars: ['Haber et al. (2013). PLOS Genetics, 9(2).', 'Haber et al. (2017). AJHG, 101(2).'],
  },
  cultural: {
    label: 'Cultural Definition',
    question: 'Are Lebanese people Arab?',
    answer: 'PARTIALLY — Lebanon carries both identities',
    color: '#9B4DBB',
    explanation: 'Lebanese culture is layered. On top: Arabic language, Islamic and Arab cultural influences since 634 CE. Underneath: 7,000 years of Phoenician/Canaanite/Levantine civilization — the alphabet, the cedar, the cuisine, the mountain communities that never fully Arabized.',
    nuance: 'The Maronite, Druze, and Greek Orthodox communities maintained distinctly pre-Arab cultural identities throughout the Islamic period. The Lebanese civil war was partly about which layer should define Lebanese national identity.',
    scholars: ['Salibi, K. (1988). A House of Many Mansions.', 'Kaufman, A. (2004). Reviving Phoenicia.'],
  },
}

const scholarQuotes = [
  {
    quote: 'Lebanon is not a nation in the usual sense but a collection of communities that have been brought together by geography and history. The Phoenician idea is not a fantasy — it is a real strand of Lebanese historical consciousness.',
    author: 'Kamal Salibi',
    work: 'A House of Many Mansions (1988)',
    color: '#C9A84C',
  },
  {
    quote: 'The continuity between ancient Canaanites and modern Lebanese is remarkable. Despite the many conquests — Assyrian, Babylonian, Persian, Greek, Roman, Arab, Crusader, Ottoman — the genetic profile of the Lebanese population has remained largely stable.',
    author: 'Marc Haber et al.',
    work: 'American Journal of Human Genetics (2017)',
    color: '#9B4DBB',
  },
  {
    quote: 'Arab identity is not purely ethnic. It is primarily a cultural and linguistic construct. Populations that became Arabic-speaking through the Islamic conquests are considered Arab, regardless of their biological ancestry.',
    author: 'Kees Versteegh',
    work: 'The Arabic Language (2014)',
    color: '#7EB5C8',
  },
]

export default function IdentityQuestion() {
  const [ref, inView] = useInView(0.1)
  const [activePerspective, setActivePerspective] = useState('cultural')
  const perspective = perspectives[activePerspective]

  return (
    <section id="identity" ref={ref} style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(to bottom, #080808, #060608)',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '4rem',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <p style={{ color: '#9B4DBB', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
            Nuanced & Balanced
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE6', marginBottom: '1.25rem' }}>
            The Identity Question
          </h2>
          <p style={{ color: '#A09890', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            This is not about denial. It's about depth. The answer to "are Lebanese people Arab?"
            depends entirely on how you define the word "Arab."
          </p>
        </div>

        {/* Toggle */}
        <div style={{
          display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap',
          marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.2s',
        }}>
          {Object.entries(perspectives).map(([key, p]) => (
            <button key={key} onClick={() => setActivePerspective(key)} style={{
              padding: '0.6rem 1.5rem',
              border: `1px solid ${activePerspective === key ? p.color : 'rgba(255,255,255,0.1)'}`,
              background: activePerspective === key ? `${p.color}15` : 'transparent',
              color: activePerspective === key ? p.color : '#A09890',
              borderRadius: '100px', cursor: 'pointer',
              fontSize: '0.82rem', transition: 'all 0.25s',
            }}>
              {p.label}
            </button>
          ))}
        </div>

        {/* Perspective display */}
        <div style={{
          background: '#141414',
          border: `1px solid ${perspective.color}25`,
          borderRadius: '16px', padding: '2.5rem',
          marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.3s',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
            background: `linear-gradient(90deg, ${perspective.color}, transparent)`,
          }} />
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: '300px', height: '300px',
            background: `radial-gradient(ellipse, ${perspective.color}05, transparent)`,
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative' }}>
            <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: perspective.color, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {perspective.label}
            </p>
            <p style={{ color: '#666', fontSize: '1rem', marginBottom: '0.5rem' }}>
              {perspective.question}
            </p>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              color: perspective.color,
              marginBottom: '1.5rem',
            }}>
              {perspective.answer}
            </h3>

            <p style={{ color: '#C8C5BE', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              {perspective.explanation}
            </p>

            <div style={{
              background: `${perspective.color}08`,
              border: `1px solid ${perspective.color}20`,
              borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem',
            }}>
              <p style={{ color: '#A09890', fontSize: '0.875rem', lineHeight: 1.7, fontStyle: 'italic' }}>
                {perspective.nuance}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {perspective.scholars.map(s => (
                <span key={s} style={{
                  padding: '0.25rem 0.75rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '100px',
                  fontSize: '0.72rem', color: '#666',
                  fontFamily: 'JetBrains Mono',
                }}>📚 {s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Scholar quotes */}
        <div style={{
          marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.4s',
        }}>
          <p style={{ color: '#555', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.5rem', fontFamily: 'JetBrains Mono' }}>
            Scholarly Perspectives
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {scholarQuotes.map((q, i) => (
              <div key={i} style={{
                background: '#141414', border: `1px solid ${q.color}15`,
                borderRadius: '12px', padding: '1.75rem',
                opacity: inView ? 1 : 0,
                transition: `opacity 0.7s ease ${i * 0.15}s`,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: `${q.color}15`, border: `1px solid ${q.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem', fontSize: '1rem', color: q.color,
                }}>
                  "
                </div>
                <p style={{ color: '#C8C5BE', lineHeight: 1.7, fontSize: '0.875rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                  {q.quote}
                </p>
                <p style={{ color: q.color, fontSize: '0.82rem', fontWeight: 600 }}>{q.author}</p>
                <p style={{ color: '#555', fontSize: '0.72rem', fontFamily: 'JetBrains Mono' }}>{q.work}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final statement */}
        <div style={{
          textAlign: 'center', padding: '3rem 2rem',
          background: 'linear-gradient(135deg, rgba(201,168,76,0.04), rgba(107,45,139,0.04))',
          border: '1px solid rgba(201,168,76,0.1)',
          borderRadius: '16px',
          opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.6s',
        }}>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
            color: '#F0EDE6', lineHeight: 1.5,
            maxWidth: '750px', margin: '0 auto 1.5rem',
          }}>
            "This is not about denial — it's about depth."
          </h3>
          <p style={{ color: '#A09890', lineHeight: 1.8, maxWidth: '650px', margin: '0 auto' }}>
            Acknowledging Lebanese Canaanite/Levantine ancestry does not erase the real Arab cultural
            and linguistic identity that developed over 1,400 years. It simply adds the deeper layer
            beneath it — one that stretches back 7,000 years and is written in the DNA.
          </p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#7EB5C8', marginBottom: '0.3rem' }}>
                Linguistically
              </p>
              <p style={{ color: '#A09890', fontSize: '0.82rem' }}>Arab (since ~900 CE)</p>
            </div>
            <div style={{ color: '#555', fontSize: '1.2rem', alignSelf: 'center' }}>+</div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#C9A84C', marginBottom: '0.3rem' }}>
                Genetically
              </p>
              <p style={{ color: '#A09890', fontSize: '0.82rem' }}>Canaanite/Levantine (since 7000 BCE)</p>
            </div>
            <div style={{ color: '#555', fontSize: '1.2rem', alignSelf: 'center' }}>=</div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: '#9B4DBB', marginBottom: '0.3rem' }}>
                Lebanese
              </p>
              <p style={{ color: '#A09890', fontSize: '0.82rem' }}>A unique, layered identity</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
