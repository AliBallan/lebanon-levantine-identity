import { useState, useRef, useEffect } from 'react'
import { ancestryData, pcaData, haplogroups, continuityTimeline } from '../../data/genetics'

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

function AnimatedNumber({ value, suffix = '%', duration = 1500, inView }) {
  const [displayed, setDisplayed] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayed(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value, duration])
  return <span>{displayed}{suffix}</span>
}

function DonutChart({ data, size = 200, label, inView }) {
  const [hovered, setHovered] = useState(null)
  const cx = size / 2, cy = size / 2
  const outerR = size * 0.42, innerR = size * 0.26
  const total = data.reduce((s, d) => s + d.value, 0)

  let cumAngle = -Math.PI / 2
  const slices = data.map(d => {
    const angle = (d.value / total) * 2 * Math.PI
    const start = cumAngle
    cumAngle += angle
    const x1 = cx + outerR * Math.cos(start), y1 = cy + outerR * Math.sin(start)
    const x2 = cx + outerR * Math.cos(start + angle), y2 = cy + outerR * Math.sin(start + angle)
    const ix1 = cx + innerR * Math.cos(start + angle), iy1 = cy + innerR * Math.sin(start + angle)
    const ix2 = cx + innerR * Math.cos(start), iy2 = cy + innerR * Math.sin(start)
    const large = angle > Math.PI ? 1 : 0
    const path = `M ${x1} ${y1} A ${outerR} ${outerR} 0 ${large} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerR} ${innerR} 0 ${large} 0 ${ix2} ${iy2} Z`
    return { ...d, path, midAngle: start + angle / 2 }
  })

  const activeSlice = hovered !== null ? slices[hovered] : null

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <svg width={size} height={size} style={{ overflow: 'visible' }}>
        {slices.map((slice, i) => (
          <path
            key={i}
            d={slice.path}
            fill={slice.color}
            opacity={hovered === null ? 0.85 : hovered === i ? 1 : 0.4}
            style={{
              cursor: 'pointer',
              transform: hovered === i ? `translate(${Math.cos(slice.midAngle) * 4}px, ${Math.sin(slice.midAngle) * 4}px)` : 'none',
              transition: 'opacity 0.2s, transform 0.2s',
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
        <text x={cx} y={cy - 8} textAnchor="middle" fill="#F0EDE6" fontSize="10" fontFamily="JetBrains Mono, monospace">
          {label}
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="#A09890" fontSize="8">
          ancestry
        </text>
      </svg>
      {activeSlice && (
        <div style={{
          position: 'absolute', bottom: `${size + 8}px`, left: '50%',
          transform: 'translateX(-50%)',
          background: '#1e1e1e', border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: '8px', padding: '0.75rem', width: '220px',
          fontSize: '0.78rem', zIndex: 10, pointerEvents: 'none',
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        }}>
          <p style={{ color: activeSlice.color, fontWeight: 600, marginBottom: '0.3rem' }}>
            {activeSlice.label}: {activeSlice.value}%
          </p>
          <p style={{ color: '#A09890', lineHeight: 1.5 }}>{activeSlice.description}</p>
        </div>
      )}
    </div>
  )
}

function PCAPlot({ inView }) {
  const [visiblePops, setVisiblePops] = useState(new Set([
    'Lebanese', 'Cypriot', 'Greek', 'Sardinian', 'Ancient Canaanite', 'Saudi', 'Egyptian'
  ]))
  const [tooltip, setTooltip] = useState(null)
  const size = 380

  const populations = [...new Set(pcaData.map(d => d.population))]
  const popColors = {}
  pcaData.forEach(d => { popColors[d.population] = d.color })

  // Transform data to canvas coords
  const xRange = [-0.9, 0.6], yRange = [-0.4, 0.7]
  const toX = v => ((v - xRange[0]) / (xRange[1] - xRange[0])) * (size - 60) + 30
  const toY = v => size - 30 - ((v - yRange[0]) / (yRange[1] - yRange[0])) * (size - 60)

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {populations.map(pop => (
          <button key={pop} onClick={() => {
            setVisiblePops(prev => {
              const next = new Set(prev)
              if (next.has(pop)) next.delete(pop); else next.add(pop)
              return next
            })
          }} style={{
            padding: '0.3rem 0.75rem',
            borderRadius: '100px',
            border: `1px solid ${popColors[pop]}`,
            background: visiblePops.has(pop) ? `${popColors[pop]}25` : 'transparent',
            color: visiblePops.has(pop) ? popColors[pop] : '#555',
            cursor: 'pointer', fontSize: '0.75rem',
            transition: 'all 0.2s',
          }}>
            {pop}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative', display: 'inline-block', width: '100%', maxWidth: size }}>
        <svg width="100%" viewBox={`0 0 ${size} ${size}`} style={{
          background: '#0d0d0d', borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.05)',
        }}>
          {/* Grid lines */}
          {[-0.6, -0.3, 0, 0.3].map(v => (
            <line key={v} x1={toX(v)} y1={30} x2={toX(v)} y2={size - 30}
              stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          ))}
          {[-0.2, 0, 0.2, 0.4, 0.6].map(v => (
            <line key={v} x1={30} y1={toY(v)} x2={size - 30} y2={toY(v)}
              stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          ))}

          {/* Axis labels */}
          <text x={size / 2} y={size - 5} textAnchor="middle" fill="#555" fontSize="9" fontFamily="JetBrains Mono">PC1 (Arabian ←→ European)</text>
          <text x={12} y={size / 2} textAnchor="middle" fill="#555" fontSize="9" fontFamily="JetBrains Mono"
            transform={`rotate(-90, 12, ${size / 2})`}>PC2</text>

          {/* Group ellipses */}
          {inView && visiblePops.has('Lebanese') && (
            <ellipse cx={toX(-0.4)} cy={toY(0.2)} rx={22} ry={15}
              fill="rgba(201,168,76,0.06)" stroke="rgba(201,168,76,0.3)" strokeWidth="1" strokeDasharray="4 3" />
          )}
          {inView && visiblePops.has('Ancient Canaanite') && (
            <ellipse cx={toX(-0.38)} cy={toY(0.22)} rx={10} ry={8}
              fill="rgba(232,201,106,0.08)" stroke="rgba(232,201,106,0.5)" strokeWidth="1.5" strokeDasharray="2 2" />
          )}

          {/* Data points */}
          {pcaData.filter(d => visiblePops.has(d.population)).map((d, i) => (
            <circle key={i}
              cx={toX(d.x)} cy={toY(d.y)} r={d.size / 2.5}
              fill={d.color}
              opacity={0.75}
              style={{ cursor: 'pointer', transition: 'r 0.1s' }}
              onMouseEnter={e => {
                e.target.setAttribute('r', d.size / 1.5)
                setTooltip({ population: d.population, color: d.color, x: e.clientX, y: e.clientY })
              }}
              onMouseLeave={e => {
                e.target.setAttribute('r', d.size / 2.5)
                setTooltip(null)
              }}
            />
          ))}

          {/* Annotation arrows */}
          {inView && (
            <>
              <text x={toX(-0.4)} y={toY(0.2) - 25} textAnchor="middle" fill="#C9A84C" fontSize="8" fontFamily="JetBrains Mono">
                Lebanese
              </text>
              <text x={toX(0.25)} y={toY(0.35) - 18} textAnchor="middle" fill="#CC4444" fontSize="8" fontFamily="JetBrains Mono">
                Gulf Arabs
              </text>
            </>
          )}
        </svg>

        {tooltip && (
          <div style={{
            position: 'fixed', top: tooltip.y - 40, left: tooltip.x + 12,
            background: '#1e1e1e', border: `1px solid ${tooltip.color}40`,
            borderRadius: '6px', padding: '0.4rem 0.75rem',
            fontSize: '0.78rem', color: tooltip.color, zIndex: 999,
            pointerEvents: 'none', whiteSpace: 'nowrap',
          }}>
            {tooltip.population}
          </div>
        )}
      </div>
      <p style={{ fontSize: '0.72rem', color: '#555', fontFamily: 'JetBrains Mono', marginTop: '0.5rem' }}>
        Toggle populations · Dashed ring = Lebanese/Canaanite overlap
      </p>
    </div>
  )
}

function HaplogroupBars({ data, inView }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {data.map((h, i) => (
        <div key={h.name}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
            <span style={{ fontSize: '0.82rem', color: '#C8C5BE' }}>{h.name}</span>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.82rem', color: h.color }}>{h.pct}%</span>
          </div>
          <div style={{ height: '8px', background: '#1e1e1e', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: '4px',
              background: `linear-gradient(90deg, ${h.color}, ${h.color}88)`,
              width: inView ? `${h.pct}%` : '0%',
              transition: `width 0.8s ease ${i * 0.08}s`,
            }} />
          </div>
          <p style={{ fontSize: '0.72rem', color: '#666', marginTop: '0.2rem' }}>{h.note}</p>
        </div>
      ))}
    </div>
  )
}

export default function Genetics() {
  const [ref, inView] = useInView(0.05)
  const [activeTab, setActiveTab] = useState('ancestry')
  const [selectedPop, setSelectedPop] = useState('lebanese')

  const tabs = [
    { id: 'ancestry', label: 'Ancestry Breakdown' },
    { id: 'pca', label: 'PCA Plot' },
    { id: 'haplogroups', label: 'Y-Chromosome' },
    { id: 'continuity', label: 'Genetic Continuity' },
  ]

  const populations = [
    { id: 'lebanese', label: 'Lebanese' },
    { id: 'saudi', label: 'Saudi' },
    { id: 'cypriot', label: 'Cypriot' },
    { id: 'greek', label: 'Greek' },
    { id: 'sardinian', label: 'Sardinian' },
  ]

  return (
    <section id="genetics" ref={ref} style={{
      padding: '8rem 2rem',
      background: '#080808',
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
            Peer-Reviewed Science
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE6', marginBottom: '1.25rem' }}>
            The Genetics Dashboard
          </h2>
          <p style={{ color: '#A09890', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>
            Interactive visualizations built from peer-reviewed genetic data.
            All statistics sourced from published studies — hover for citations.
          </p>
        </div>

        {/* Key stats row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem', marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.2s',
        }}>
          {[
            { stat: 93, label: 'Canaanite Ancestry', suffix: '%', note: 'In modern Lebanese', color: '#C9A84C' },
            { stat: 5000, label: 'Years of Continuity', suffix: '+', note: 'Genetic record', color: '#9B4DBB' },
            { stat: 7, label: 'Arab Conquest Impact', suffix: '%', note: 'Max Arabian ancestry', color: '#5C8A6E' },
            { stat: 30, label: 'Phoenician Y-lines', suffix: '%', note: 'In Lebanese men', color: '#7EB5C8' },
          ].map((item, i) => (
            <div key={i} style={{
              background: '#141414', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '12px', padding: '1.5rem', textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '2rem', fontWeight: 600, color: item.color, marginBottom: '0.5rem' }}>
                <AnimatedNumber value={item.stat} suffix={item.suffix} inView={inView} />
              </div>
              <p style={{ color: '#F0EDE6', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.25rem' }}>{item.label}</p>
              <p style={{ color: '#666', fontSize: '0.72rem' }}>{item.note}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: '0.5rem', flexWrap: 'wrap',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.3s',
        }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '0.75rem 1.5rem',
              background: 'none', border: 'none', cursor: 'pointer',
              color: activeTab === tab.id ? '#C9A84C' : '#A09890',
              borderBottom: `2px solid ${activeTab === tab.id ? '#C9A84C' : 'transparent'}`,
              fontFamily: 'Inter', fontSize: '0.85rem',
              marginBottom: '-1px',
              transition: 'color 0.2s, border-color 0.2s',
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}>

          {/* ANCESTRY TAB */}
          {activeTab === 'ancestry' && (
            <div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
                {populations.map(pop => (
                  <button key={pop.id} onClick={() => setSelectedPop(pop.id)} style={{
                    padding: '0.4rem 1rem',
                    borderRadius: '100px',
                    border: `1px solid ${selectedPop === pop.id ? '#C9A84C' : 'rgba(255,255,255,0.1)'}`,
                    background: selectedPop === pop.id ? 'rgba(201,168,76,0.1)' : 'transparent',
                    color: selectedPop === pop.id ? '#C9A84C' : '#A09890',
                    cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s',
                  }}>
                    {pop.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '3rem', alignItems: 'start' }}>
                <div style={{ textAlign: 'center' }}>
                  <DonutChart
                    data={ancestryData[selectedPop]}
                    size={220}
                    label={populations.find(p => p.id === selectedPop)?.label}
                    inView={inView}
                  />
                  <p style={{ fontSize: '0.72rem', color: '#666', marginTop: '0.75rem', fontFamily: 'JetBrains Mono' }}>
                    Hover segments for details
                  </p>
                </div>

                <div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#F0EDE6', fontSize: '1.3rem', marginBottom: '1.25rem' }}>
                    {populations.find(p => p.id === selectedPop)?.label} Genetic Composition
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {ancestryData[selectedPop].map((d, i) => (
                      <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{
                          width: 12, height: 12, borderRadius: '50%',
                          background: d.color, flexShrink: 0,
                        }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#C8C5BE', fontSize: '0.875rem' }}>{d.label}</span>
                            <span style={{ color: d.color, fontFamily: 'JetBrains Mono', fontSize: '0.875rem' }}>{d.value}%</span>
                          </div>
                          <div style={{ height: '4px', background: '#1e1e1e', borderRadius: '2px', marginTop: '4px' }}>
                            <div style={{
                              height: '100%', borderRadius: '2px',
                              background: d.color,
                              width: inView ? `${d.value}%` : '0%',
                              transition: `width 0.8s ease ${i * 0.1}s`,
                            }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedPop === 'lebanese' && (
                    <div style={{
                      marginTop: '2rem', padding: '1.25rem',
                      background: 'rgba(201,168,76,0.05)',
                      border: '1px solid rgba(201,168,76,0.15)',
                      borderRadius: '8px',
                    }}>
                      <p style={{ color: '#C9A84C', fontSize: '0.8rem', marginBottom: '0.5rem', fontWeight: 600 }}>
                        Key Finding — Haber et al. 2017
                      </p>
                      <p style={{ color: '#A09890', fontSize: '0.82rem', lineHeight: 1.6 }}>
                        When Canaanite Bronze Age skeletons from Sidon (~1750 BCE) were compared to modern Lebanese,
                        90–93% of Lebanese ancestry was found to derive from these ancient Canaanites.
                        The Arab conquest of 634 CE contributed at most 7% additional ancestry.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PCA TAB */}
          {activeTab === 'pca' && (
            <div>
              <p style={{ color: '#A09890', marginBottom: '1.5rem', lineHeight: 1.7, maxWidth: '600px' }}>
                Principal Component Analysis (PCA) shows genetic relationships between populations.
                Lebanese cluster near Cypriots and Greeks — far from Gulf Arab populations —
                despite sharing the Arabic language.
              </p>
              <PCAPlot inView={inView} />
              <div style={{
                marginTop: '1.5rem', padding: '1rem 1.25rem',
                background: 'rgba(107,45,139,0.07)',
                border: '1px solid rgba(107,45,139,0.2)',
                borderRadius: '8px', maxWidth: '600px',
              }}>
                <p style={{ fontSize: '0.82rem', color: '#A09890', lineHeight: 1.6 }}>
                  <span style={{ color: '#9B4DBB', fontWeight: 600 }}>Source:</span> Based on data from
                  Haber et al. (2013) PLOS Genetics and Haber et al. (2017) AJHG.
                  PCA coordinates are illustrative of published clustering patterns.
                </p>
              </div>
            </div>
          )}

          {/* HAPLOGROUPS TAB */}
          {activeTab === 'haplogroups' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
              <div>
                <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#F0EDE6', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  Lebanon
                </h4>
                <p style={{ color: '#666', fontSize: '0.8rem', marginBottom: '1.5rem', fontFamily: 'JetBrains Mono' }}>
                  Y-chromosome haplogroup frequencies
                </p>
                <HaplogroupBars data={haplogroups.lebanon} inView={inView} />
                <p style={{ color: '#C9A84C', fontSize: '0.8rem', marginTop: '1.5rem', lineHeight: 1.6 }}>
                  J2 dominance = Neolithic Levantine/Canaanite ancestry.
                  E1b1b shared with Greeks and Sardinians.
                </p>
              </div>
              <div>
                <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#F0EDE6', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  Saudi Arabia
                </h4>
                <p style={{ color: '#666', fontSize: '0.8rem', marginBottom: '1.5rem', fontFamily: 'JetBrains Mono' }}>
                  Y-chromosome haplogroup frequencies
                </p>
                <HaplogroupBars data={haplogroups.saudiArabia} inView={inView} />
                <p style={{ color: '#CC4444', fontSize: '0.8rem', marginTop: '1.5rem', lineHeight: 1.6 }}>
                  J1 dominance = Arabian Peninsula ancestry.
                  Fundamentally different Y-chromosome profile from Lebanon.
                </p>
              </div>
            </div>
          )}

          {/* CONTINUITY TAB */}
          {activeTab === 'continuity' && (
            <div>
              <p style={{ color: '#A09890', marginBottom: '2.5rem', lineHeight: 1.7, maxWidth: '650px' }}>
                Tracking Lebanese genetic continuity through 5,700 years of history —
                conquests, language changes, and political transformations.
                The DNA barely moved.
              </p>
              <div style={{ position: 'relative' }}>
                {continuityTimeline.map((point, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
                    <div style={{ flexShrink: 0, textAlign: 'right', width: '80px' }}>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.78rem', color: '#666' }}>
                        {point.era}
                      </span>
                    </div>
                    <div style={{
                      position: 'relative', flexShrink: 0,
                      width: 12, height: 12, borderRadius: '50%',
                      background: '#C9A84C',
                      boxShadow: '0 0 8px rgba(201,168,76,0.4)',
                      marginTop: '2px',
                    }} />
                    <div style={{ flex: 1, display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                      <div style={{ flex: 1 }}>
                        <p style={{ color: '#F0EDE6', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>
                          {point.label}
                        </p>
                        <p style={{ color: '#A09890', fontSize: '0.8rem' }}>{point.note}</p>
                      </div>
                      <div style={{ flexShrink: 0, textAlign: 'right', minWidth: '70px' }}>
                        <div style={{ fontFamily: 'JetBrains Mono', fontSize: '1.2rem', color: '#C9A84C' }}>
                          {point.pct}%
                        </div>
                        <div style={{ height: '4px', background: '#1e1e1e', borderRadius: '2px', marginTop: '4px', width: '70px' }}>
                          <div style={{
                            height: '100%', borderRadius: '2px',
                            background: 'linear-gradient(90deg, #C9A84C, #9B4DBB)',
                            width: inView ? `${point.pct}%` : '0%',
                            transition: `width 0.8s ease ${i * 0.1}s`,
                          }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{
                marginTop: '2.5rem', padding: '1.5rem',
                background: 'rgba(201,168,76,0.04)',
                border: '1px solid rgba(201,168,76,0.15)',
                borderRadius: '10px',
              }}>
                <p style={{ color: '#C9A84C', fontSize: '0.875rem', lineHeight: 1.7, fontStyle: 'italic' }}>
                  "Despite numerous conquests, religious conversions, and language shifts over the past 4,000 years,
                  Lebanese people today are essentially the same people who built the cities of Sidon and Tyre."
                </p>
                <p style={{ color: '#666', fontSize: '0.75rem', marginTop: '0.75rem', fontFamily: 'JetBrains Mono' }}>
                  — Paraphrased from Haber et al. (2017), AJHG 101(2)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
