# Guiltbound — Blasphemous 1 & 2 Companion

**Guiltbound** is a 100% static, offline-ready companion web application for **Blasphemous I** (*+ The Stir of Dawn & Wounds of Eventide*) and **Blasphemous II** (*+ Mea Culpa DLC*). Featuring instant **`[ I | II ]`** game switching with isolated per-game state, it combines a searchable lore and item codex, a stage-aware boss tactics advisor, a mechanics-accurate build evaluator with live Altarpiece Resonance detection, and interactive high-resolution maps of Cvstodia and Nueva Cvstodia.

**Live Demo:** [https://jimadw.github.io/Guiltbound/](https://jimadw.github.io/Guiltbound/)

---

## Key Features

- **Instant Dual-Game Switching (`[ I | II ]`)** — Toggle seamlessly between **Blasphemous I** and **Blasphemous II** from the sticky header on desktop or mobile. Each game maintains independent Archive filters, Boss Advisor selections, Build Evaluator loadouts, and Map viewport state.
- **The Penance Archive (192 Entries)** — Master-detail codex covering **92 Blasphemous I** entries (18 Bosses, 39 Rosary Beads, 17 Prayers, 11 Mea Culpa Hearts, 7 Relics) and **100 Blasphemous II** entries (14 Bosses, 4 Sacred Weapons, 37 Altarpiece Figures, 25 Rosary Beads, 9 Quick Verses, 11 Chants). Filter by keyword, region, DLC expansion, and category, then jump directly to *Plan Penance*, *Equip in Evaluator*, or *Locate on Map*.
- **The Confessor — Boss Advisor (32 Bosses)** — Tactical guides across all 18 Blasphemous I bosses and 14 Blasphemous II bosses, combining 24 hand-curated boss sheets with a tag-based fallback engine. Switch between **Early Game**, **Mid Game**, and **Late / DLC** stages for tailored combat tempo, parry vs. dodge advice, safe Bile Flask windows, key attack counters, and **1-click Load in Evaluator** loadouts.
- **Build Evaluator & Matchup Analyzer** — Game-accurate loadout builders with live **0–100 scoring**, **S–D grading**, 4 core stat bars (*Offense*, *Defense / Resistances*, *Fervour Economy*, *Versatility / Sustain*), elemental profile badges, anti-synergy warnings, and Strong / Moderate / Weak boss matchup lists:
  - **Blasphemous I:** Configure **2–8 Rosary Knots**, 1 **Mea Culpa Heart** (with trade-off tracking), and 1 **Prayer**, with cross-gear synergy and anti-synergy checks.
  - **Blasphemous II:** Equip 1 **Sacred Weapon** (*Veredicto*, *Sarmiento & Centella*, *Ruego Al Alba*, or *Mea Culpa*), **5 Rosary Beads**, **1 Quick Verse + 1 Chant**, and an **8-slot / 4-pair Altarpiece of Favours** with live detection across 21 named Resonances and 4 Wind Favours.
- **Cartography of Cvstodia (110 Interactive Pins)** — High-resolution local map plates for Cvstodia (`map-b1.png`) and Nueva Cvstodia (`map-b2.jpg`, including the *Mea Culpa DLC* sanctuaries inset) with toggleable layers (Bosses, Rosary Beads, Prayers, Hearts/Weapons/Figures, Shrines & Relics), regional directory, smooth zoom (`1.0×`–`2.4×`), and pan controls.
- **100% Offline & Zero External Dependencies** — No build tools, no CDNs, no runtime API requests, and full `localStorage` persistence for active game and loadouts.

---

## Offline & Local Usage

Guiltbound runs entirely from static files with zero build step.

### Option 1: Direct `file://` Launch (No Server Needed)
1. Download or clone the repository.
2. Double-click [`index.html`](./index.html) to open it directly in any modern browser.
3. All datasets (`./data/*.js`) and 200 local artwork/map files (`./assets/`) load natively offline.

### Option 2: Local HTTP Server
If you prefer serving over `http://localhost` (useful for consistent `localStorage` origin behavior across browsers):

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Project Structure

```text
.
├── index.html               # App shell, sticky navbar, [I | II] switcher & script bootstrap
├── favicon.svg              # Custom Penitent One capirote SVG icon
├── LICENSE                  # MIT License
├── README.md                # Project overview (this file)
├── DOCUMENTATION.md         # Full technical architecture, schemas & engine reference
├── css/
│   ├── tokens.css           # Catholic Gothic / Penance palette, typography & custom dark controls
│   ├── layout.css           # Sticky header, split master-detail grids & responsive/landscape rules
│   └── components.css       # Cards, custom dark select, Altarpiece pairs, report panel & map UI
├── data/
│   ├── b1-bundle.js         # Blasphemous I offline dataset (92 catalog entries, 23 areas)
│   ├── b2-bundle.js         # Blasphemous II offline dataset (100 catalog entries, 23 areas)
│   └── app-data.js          # Boss guides, tag tactics, synergies, 21 Resonances, maps & worlds
├── js/
│   ├── state.js             # Dual-game reactive store, localStorage persistence & CustomSelect
│   ├── engine-tactics.js    # Hybrid Boss Advisor engine (curated + tag-based fallback)
│   ├── engine-evaluator.js  # Dual-game Build Evaluator, Resonance detector & matchup scorer
│   ├── view-archive.js      # The Penance Archive master-detail view
│   ├── view-bosses.js       # The Confessor Boss Advisor view
│   ├── view-evaluator.js    # Build Evaluator & Matchup Breakdown view
│   ├── view-map.js          # Interactive Cartography of Cvstodia view
│   └── main.js              # App bootstrap, navigation, Companion Worlds menu & toast handling
└── assets/
    ├── map-b1.png           # High-resolution Cvstodia map plate (2800 × 1034)
    ├── map-b2.jpg           # High-resolution Nueva Cvstodia map plate (2800 × 1576)
    ├── b1/                  # 98 local pixel-art PNGs (beads, bosses, hearts, prayers, relics, shrine)
    └── b2/                  # 100 local pixel-art PNGs (beads, bosses, figures, prayers, weapons, shrine)
```

For full technical documentation—including exact data schemas, Build Evaluator scoring rules, Resonance detection, CSS token references, and maintenance guides—see **[DOCUMENTATION.md](./DOCUMENTATION.md)**.

---

## Companion Worlds

Guiltbound is part of a family of static, offline-ready Soulsborne & Metroidvania companions accessible directly from the navbar's **Cvstodia** world switcher:

| Companion | World / Game | Status | Live Link |
| :--- | :--- | :--- | :--- |
| **Gracebound** | Elden Ring | Live | [https://jimadw.github.io/Gracebound/](https://jimadw.github.io/Gracebound/) |
| **Soulbound** | Dark Souls Trilogy | Live | [https://jimadw.github.io/Soulbound/](https://jimadw.github.io/Soulbound/) |
| **Shellbound** | Hollow Knight | Live | [https://jimadw.github.io/Shellbound/](https://jimadw.github.io/Shellbound/) |
| **Guiltbound** | Blasphemous 1 & 2 | Live | [https://jimadw.github.io/Guiltbound/](https://jimadw.github.io/Guiltbound/) |

---

## License

Released under the [MIT License](./LICENSE). Blasphemous, Blasphemous II, and related lore/characters belong to The Game Kitchen and Team17.
