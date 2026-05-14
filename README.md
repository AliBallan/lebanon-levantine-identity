# The Levantine Identity: Lebanon's Pre-Arab Roots

[![Live Site](https://img.shields.io/badge/Live%20Site-Visit-C9A84C?style=flat-square&logo=vercel)](https://lebanon-levantine-identity.vercel.app)
[![Research](https://img.shields.io/badge/Research-Peer%20Reviewed-9B4DBB?style=flat-square)](./CITATIONS.txt)
[![License](https://img.shields.io/badge/License-MIT-555?style=flat-square)](./LICENSE)

---

This project has been sitting in my head for years.

I grew up with this tension — the dissonance between what I was told about Lebanese identity and what the historical record, and increasingly modern genetics, was suggesting. The conventional framing places Lebanon firmly within the "Arab world," full stop. But when I started reading the actual science — the population genetics papers, the ancient DNA studies, the linguistic archaeology — a much more layered picture emerged.

Lebanese people are, genetically speaking, primarily the descendants of the ancient Canaanites. The people who built Byblos 7,000 years ago. The people who gave humanity the alphabet. The people whose DNA was confirmed, in a 2017 study published in the *American Journal of Human Genetics*, to be 90–93% continuous with modern Lebanese. The Arab conquest of 634 CE was a real event with real cultural consequences — but genetically, demographically, it barely left a mark.

This site is my attempt to put all of that into one place, in a form that's accessible, honest, and visually compelling. It's not a political statement. It's not about denying anyone's identity. It's about adding depth to a story that gets oversimplified constantly. Lebanon is Arab in the same way that Mexico is Spanish — linguistically yes, genetically not really, and the distinction matters if you care about actual history.

---

## What This Site Covers

**The Genetics** — Interactive visualizations of peer-reviewed population genetics data. Donut charts comparing Lebanese ancestry composition to Saudis, Greeks, Cypriots, and Sardinians. A PCA scatter plot showing exactly where Lebanese people cluster in genetic space (spoiler: it's not near the Gulf). Haplogroup bars comparing Lebanese and Arabian Y-chromosome distributions. A genetic continuity timeline tracing 5,700 years.

**The Linguistics** — How Arabic replaced Aramaic over 200–400 years after 634 CE. Not through mass migration, but through administrative and social pressure. And the linguistic fossils — Phoenician and Aramaic words hiding in plain sight inside Lebanese Arabic dialect.

**The 3D Lebanon Map** — An interactive three-dimensional terrain model of Lebanon with nine clickable historical cities: Byblos, Sidon, Tyre, Beirut, Baalbek, the Qadisha Valley, Deir el-Qamar, Tripoli, and Anjar. Each city has a full historical profile, founding date, and the rulers who passed through it over 7,000+ years.

**The Timeline** — A horizontally scrollable timeline spanning 7000 BCE to the present. Thirteen eras, each with genetic notes, key events, and an expandable deep dive.

**The Cultural Continuity** — What 5,000 years of civilization actually looks like: the Phoenician alphabet that underlies every letter you're reading right now, the cedar tree that was Lebanon's symbol millennia before the Arab conquest, and food traditions that trace back to the Bronze Age.

**The Identity Question** — A balanced, nuanced look at the three definitions of "Arab" and where Lebanon fits in each. With scholar quotes from both sides.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| 3D / WebGL | Three.js + React Three Fiber + Drei |
| Animations | Framer Motion + GSAP |
| Data Visualization | D3.js (custom SVG charts) |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Maps | Custom Three.js terrain renderer |
| Fonts | Playfair Display · Inter · JetBrains Mono |
| Deployment | Vercel |

### Design System

- **Background:** `#080808` (near-black)
- **Primary accent:** `#C9A84C` (Phoenician gold)
- **Secondary accent:** `#6B2D8B` (Tyrian purple — the actual color of the Phoenician dye industry)
- **Text:** `#F0EDE6` (warm white, like aged papyrus)
- **Data palette:** gold, purple, terracotta, sea-blue

---

## Running Locally

```bash
# Clone the repository
git clone https://github.com/aliballan/lebanon-levantine-identity.git
cd lebanon-levantine-identity

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

**Requirements:** Node.js 18+ recommended.

---

## Data & Research

All genetic data presented on this site derives from peer-reviewed publications. The primary source is:

> Haber, M., et al. (2017). "Continuity and Admixture in the Last Five Millennia of Levantine History from Ancient Canaanite and Present-Day Lebanese Genome Sequences." *American Journal of Human Genetics*, 101(2), 274–282. [DOI: 10.1016/j.ajhg.2017.06.013](https://doi.org/10.1016/j.ajhg.2017.06.013)

See [`CITATIONS.txt`](./CITATIONS.txt) for the full bibliography across genetics, history, linguistics, and archaeology.

---

## Academic Credits

This site could not exist without the work of:

- **Dr. Marc Haber** (Wellcome Sanger Institute) — Canaanite genome continuity study
- **Dr. Pierre Zalloua** (Lebanese American University) — Y-chromosome diversity and Phoenician genetic traces
- **Dr. Chris Tyler-Smith** (Wellcome Sanger Institute) — Population genetics of the Levant
- **Claude Doumet-Serhal** (British Museum / Sidon Excavations) — Excavation of the Sidon skeletons

And the historians: Kamal Salibi, Asher Kaufman, Maria Eugenia Aubet, Fawwaz Traboulsi.

---

## Project Structure

```
src/
├── components/
│   ├── sections/       # Nine main page sections
│   └── ui/             # Navbar, LoadingFallback
├── data/               # All research data (genetics, cities, timeline, culture)
└── index.css           # Design tokens and global styles
CITATIONS.txt           # Full academic bibliography
```

---

## License

MIT — use it, adapt it, cite the underlying research properly.

---

*"The language changed. The people remained."*
