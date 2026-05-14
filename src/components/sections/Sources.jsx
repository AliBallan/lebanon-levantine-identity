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

const sources = {
  genetics: [
    {
      id: 'G1',
      citation: 'Haber, M., Doumet-Serhal, C., Scheib, C., Xue, Y., et al. (2017). "Continuity and Admixture in the Last Five Millennia of Levantine History from Ancient Canaanite and Present-Day Lebanese Genome Sequences."',
      journal: 'American Journal of Human Genetics, 101(2), 274–282.',
      doi: '10.1016/j.ajhg.2017.06.013',
      url: 'https://www.cell.com/ajhg/fulltext/S0002-9297(17)30276-8',
      key: 'PRIMARY — 90–93% Canaanite ancestry in modern Lebanese',
      important: true,
    },
    {
      id: 'G2',
      citation: 'Haber, M., Platt, D.E., Badro, D.A., et al. (2013). "Genome-Wide Diversity in the Levant Reveals Recent Structuring by Culture."',
      journal: 'PLOS Genetics, 9(2), e1003316.',
      doi: '10.1371/journal.pgen.1003316',
      url: 'https://journals.plos.org/plosgenetics/article?id=10.1371/journal.pgen.1003316',
      key: 'Arab conquest genetic impact: 0–7% Arabian ancestry added to Lebanon',
    },
    {
      id: 'G3',
      citation: 'Zalloua, P.A., Xue, Y., Khalife, J., et al. (2008). "Y-Chromosomal Diversity in Lebanon Is Structured by Recent Historical Events."',
      journal: 'American Journal of Human Genetics, 82(4), 873–882.',
      doi: '10.1016/j.ajhg.2008.01.020',
      key: 'J2 ~29%, E1b1b ~19%, J1 ~17% in Lebanese Y-chromosomes',
    },
    {
      id: 'G4',
      citation: 'Zalloua, P.A., Platt, D.E., El Sibai, M., et al. (2008). "Identifying Genetic Traces of Historical Expansions: Phoenician Footprints in the Mediterranean."',
      journal: 'American Journal of Human Genetics, 83(5), 633–642.',
      doi: '10.1016/j.ajhg.2008.10.012',
      key: '~30% of Lebanese men carry Phoenician-traceable Y-chromosome lineages',
    },
    {
      id: 'G5',
      citation: 'Haber, M., Platt, D.E., Badro, D.A., et al. (2011). "Influences of History, Geography, and Religion on Genetic Structure: The Maronites in Lebanon."',
      journal: 'European Journal of Human Genetics, 19, 334–340.',
      doi: '10.1038/ejhg.2010.177',
      key: 'Maronites show strongest ancient Levantine signal; Druze are a genetic isolate',
    },
    {
      id: 'G6',
      citation: 'Lazaridis, I., Patterson, N., Mittnik, A., et al. (2014). "Ancient Human Genomes Suggest Three Ancestral Populations for Present-Day Europeans."',
      journal: 'Nature, 513, 409–413.',
      doi: '10.1038/nature13673',
      key: 'Levantine Neolithic ancestry explains Lebanese-Sardinian-Greek genetic similarity',
    },
    {
      id: 'G7',
      citation: 'Scott, E.M., et al. (2016). "Characterization of Greater Middle Eastern Genetic Variation for Enhanced Disease Gene Discovery."',
      journal: 'Nature Genetics, 48, 1071–1076.',
      doi: '10.1038/ng.3592',
      key: 'Lebanese cluster distinctly from Gulf Arabs in genome-wide analyses',
    },
  ],
  history: [
    {
      id: 'H1',
      citation: 'Aubet, M.E. (2001). The Phoenicians and the West: Politics, Colonies and Trade (2nd ed.).',
      journal: 'Cambridge University Press.',
      key: 'Comprehensive Phoenician history; Carthage founded c. 814 BCE',
    },
    {
      id: 'H2',
      citation: 'Salibi, K. (1988). A House of Many Mansions: The History of Lebanon Reconsidered.',
      journal: 'University of California Press.',
      key: 'Lebanon\'s contested identity history; Phoenicianism debate',
    },
    {
      id: 'H3',
      citation: 'Kennedy, H. (2007). The Great Arab Conquests: How the Spread of Islam Changed the World We Live In.',
      journal: 'Da Capo Press.',
      key: 'Arab conquest demographics — military, not demographic replacement',
    },
    {
      id: 'H4',
      citation: 'Kaufman, A. (2004). Reviving Phoenicia: The Search for Identity in Lebanon.',
      journal: 'I.B. Tauris.',
      key: 'Phoenicianism as Lebanese nationalist ideology — history and critique',
    },
    {
      id: 'H5',
      citation: 'Traboulsi, F. (2007). A History of Modern Lebanon.',
      journal: 'Pluto Press.',
      key: 'Modern Lebanese history: Mandate period, independence, civil war',
    },
    {
      id: 'H6',
      citation: 'Jidejian, N. (1968). Byblos Through the Ages.',
      journal: 'Dar el-Machreq, Beirut.',
      key: 'Byblos archaeological and historical survey — 7000 BCE to present',
    },
    {
      id: 'H7',
      citation: 'Moosa, M. (2005). The Maronites in History.',
      journal: 'Gorgias Press.',
      key: 'Maronite Church origins, history, and Lebanese identity',
    },
    {
      id: 'H8',
      citation: 'Betts, R.B. (1988). The Druze.',
      journal: 'Yale University Press.',
      key: 'Druze origins (c. 1017 CE), endogamy, Lebanese identity',
    },
    {
      id: 'H9',
      citation: 'Meiggs, R. (1982). Trees and Timber in the Ancient Mediterranean World.',
      journal: 'Oxford University Press.',
      key: 'Lebanese cedar in ancient records: Gilgamesh, Egypt, Bible',
    },
  ],
  linguistics: [
    {
      id: 'L1',
      citation: 'Versteegh, K. (2014). The Arabic Language (2nd ed.).',
      journal: 'Edinburgh University Press.',
      key: 'Arabic language spread: 200–400 year Arabization of Levant',
    },
    {
      id: 'L2',
      citation: 'Holes, C. (2004). Modern Arabic: Structures, Functions and Varieties.',
      journal: 'Georgetown University Press.',
      key: 'Lebanese Arabic Aramaic substrate features',
    },
    {
      id: 'L3',
      citation: 'Segert, S. (1976). A Grammar of Phoenician and Punic.',
      journal: 'C.H. Beck, Munich.',
      key: 'Phoenician language structure; Canaanite branch of Semitic',
    },
    {
      id: 'L4',
      citation: 'Daniels, P.T. & Bright, W. (eds.) (1996). The World\'s Writing Systems.',
      journal: 'Oxford University Press.',
      key: 'Phoenician alphabet origin and its global descendants',
    },
    {
      id: 'L5',
      citation: 'Sacks, D. (2003). Letter Perfect: The Marvelous History of Our Alphabet from A to Z.',
      journal: 'Broadway Books.',
      key: 'Popular account of Phoenician alphabet\'s spread through Greek to Latin to English',
    },
  ],
  archaeology: [
    {
      id: 'A1',
      citation: 'Dunand, M. (1937–1973). Fouilles de Byblos (5 vols.).',
      journal: 'Libraire d\'Amérique et d\'Orient, Paris.',
      key: 'Definitive excavation record of Byblos; Neolithic to Islamic',
    },
    {
      id: 'A2',
      citation: 'Doumet-Serhal, C. (2004). "Sidon: Twenty Preliminary Reports."',
      journal: 'Archaeology and History in Lebanon, 20.',
      key: 'Sidon excavations: site of the Canaanite genome study (Haber 2017)',
    },
    {
      id: 'A3',
      citation: 'Bikai, P.M. (1978). The Pottery of Tyre.',
      journal: 'Aris & Phillips, Warminster.',
      key: 'Foundational ceramic typology for Phoenician Iron Age material culture',
    },
    {
      id: 'A4',
      citation: 'Wiegand, T. (ed.) (1921–1925). Baalbek: Ergebnisse der Ausgrabungen 1898–1905 (3 vols.).',
      journal: 'de Gruyter, Berlin.',
      key: 'Baalbek temple complex excavation; trilithon stones documented',
    },
    {
      id: 'A5',
      citation: 'Chehab, M. (1975). "Fouilles d\'Anjar."',
      journal: 'Bulletin du Musée de Beyrouth, 28: 1–48.',
      key: 'Anjar Umayyad city excavation — only Umayyad city in Lebanon',
    },
  ],
}

export default function Sources() {
  const [ref, inView] = useInView(0.05)
  const [activeCategory, setActiveCategory] = useState('genetics')

  const categories = [
    { id: 'genetics', label: 'Genetic Studies', count: sources.genetics.length },
    { id: 'history', label: 'History', count: sources.history.length },
    { id: 'linguistics', label: 'Linguistics', count: sources.linguistics.length },
    { id: 'archaeology', label: 'Archaeology', count: sources.archaeology.length },
  ]

  return (
    <section id="sources" ref={ref} style={{
      padding: '8rem 2rem 6rem',
      background: '#060608',
      borderTop: '1px solid rgba(201,168,76,0.08)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '4rem',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <p style={{ color: '#C9A84C', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
            Peer-Reviewed Sources
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE6', marginBottom: '1.25rem' }}>
            Sources & Methodology
          </h2>
          <p style={{ color: '#A09890', maxWidth: '650px', margin: '0 auto', lineHeight: 1.7 }}>
            This site presents peer-reviewed genetic data alongside historical consensus.
            Where scholarly debate exists, both sides are presented. No claim on this site
            is asserted without an academic source.
          </p>
        </div>

        {/* Methodology note */}
        <div style={{
          background: '#141414', border: '1px solid rgba(201,168,76,0.1)',
          borderRadius: '12px', padding: '1.75rem',
          marginBottom: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.2s',
        }}>
          <h3 style={{ color: '#C9A84C', fontSize: '0.9rem', marginBottom: '0.75rem', fontWeight: 600 }}>
            Methodology Note
          </h3>
          <p style={{ color: '#A09890', fontSize: '0.875rem', lineHeight: 1.8 }}>
            Genetic data is drawn from published, peer-reviewed studies in journals including
            American Journal of Human Genetics (Cell Press), PLOS Genetics, Nature, and
            Nature Genetics. Where data is presented visually, coordinates are illustrative
            of published clustering patterns with citations provided. Historical interpretations
            reflect scholarly consensus as of 2025. Where genuine academic disagreement exists
            (e.g., the political dimensions of Phoenicianism), multiple perspectives are presented.
          </p>
        </div>

        {/* Category tabs */}
        <div style={{
          display: 'flex', gap: '0.5rem', flexWrap: 'wrap',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '2.5rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.3s',
        }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
              padding: '0.75rem 1.25rem',
              background: 'none', border: 'none', cursor: 'pointer',
              color: activeCategory === cat.id ? '#C9A84C' : '#A09890',
              borderBottom: `2px solid ${activeCategory === cat.id ? '#C9A84C' : 'transparent'}`,
              fontFamily: 'Inter', fontSize: '0.85rem', marginBottom: '-1px',
              transition: 'color 0.2s, border-color 0.2s',
              display: 'flex', gap: '0.5rem', alignItems: 'center',
            }}>
              {cat.label}
              <span style={{
                background: activeCategory === cat.id ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.05)',
                color: activeCategory === cat.id ? '#C9A84C' : '#555',
                borderRadius: '100px', padding: '0.1rem 0.5rem',
                fontSize: '0.7rem', fontFamily: 'JetBrains Mono',
              }}>{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Source list */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: '1rem',
          opacity: inView ? 1 : 0, transition: 'opacity 0.8s ease 0.4s',
        }}>
          {sources[activeCategory].map((source, i) => (
            <div key={source.id} style={{
              background: source.important ? 'rgba(201,168,76,0.04)' : '#141414',
              border: `1px solid ${source.important ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.05)'}`,
              borderRadius: '10px', padding: '1.5rem',
              opacity: inView ? 1 : 0,
              transition: `opacity 0.6s ease ${i * 0.07}s`,
            }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{
                  fontFamily: 'JetBrains Mono', fontSize: '0.7rem',
                  color: source.important ? '#C9A84C' : '#555',
                  background: source.important ? 'rgba(201,168,76,0.1)' : 'rgba(255,255,255,0.04)',
                  padding: '0.15rem 0.5rem', borderRadius: '4px',
                  flexShrink: 0, marginTop: '2px',
                }}>
                  {source.id}
                </span>
                <div style={{ flex: 1 }}>
                  <p style={{ color: '#C8C5BE', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '0.4rem' }}>
                    {source.citation}
                  </p>
                  <p style={{ color: '#666', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '0.5rem' }}>
                    {source.journal}
                  </p>
                  {source.doi && (
                    <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#555', marginBottom: '0.4rem' }}>
                      DOI: {source.doi}
                    </p>
                  )}
                  {source.url && (
                    <a href={source.url} target="_blank" rel="noopener noreferrer" style={{
                      fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#C9A84C',
                      textDecoration: 'none', display: 'inline-block', marginBottom: '0.4rem',
                    }}>
                      ↗ Full text
                    </a>
                  )}
                  <p style={{ color: '#9B4DBB', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                    ⚑ {source.key}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: '5rem', textAlign: 'center',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '3rem',
          opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.8s',
        }}>
          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.4rem', color: '#C9A84C',
            marginBottom: '1rem', fontStyle: 'italic',
          }}>
            𐤋𐤁𐤍𐤍
          </p>
          <p style={{ color: '#555', fontSize: '0.82rem', lineHeight: 1.8, maxWidth: '500px', margin: '0 auto 1rem' }}>
            "Lebanon" — from the Phoenician root <em style={{ color: '#A09890' }}>lbn</em> (white) —
            referring to the snow-capped mountains that have defined this land for 9,000 years.
          </p>
          <p style={{ color: '#444', fontSize: '0.72rem', fontFamily: 'JetBrains Mono' }}>
            Built on peer-reviewed research · Full citations in CITATIONS.txt
          </p>
        </div>
      </div>
    </section>
  )
}
