# Guiltbound — Technical Documentation

Comprehensive technical reference for **Guiltbound** (`https://jimadw.github.io/Guiltbound/`), a 100% static, offline-ready companion for **Blasphemous I** (*+ The Stir of Dawn & Wounds of Eventide*) and **Blasphemous II** (*+ Mea Culpa DLC*).

---

## 1. Architecture Overview

### Offline-First Static Design
Guiltbound is built with vanilla HTML5, CSS3, and ES5-compatible IIFE JavaScript modules. It has **zero external runtime dependencies**:
- No bundlers, transpilers, frameworks, or package managers are required.
- No external fonts, CDN stylesheets, or runtime `fetch()`/`XHR` requests are used (avoiding CORS restrictions when launched directly via `file://`).
- All datasets are pre-bundled as classic `<script>` globals, and all 200 image assets are stored locally under `./assets/`.

### Global Namespaces
All runtime code attaches cleanly to three global objects on `window`:
1. **`window.GUILTBOUND_DATA`** — Static entity catalogs for `b1` and `b2` (`data/b1-bundle.js`, `data/b2-bundle.js`).
2. **`window.APP_DATA`** — Curated boss guides, tag tactics, progression stages, B1 synergies, B2 Altarpiece Resonances, map regions/pins, and Companion Worlds metadata (`data/app-data.js`).
3. **`window.GBApp`** — Application runtime namespace:
   - `GBApp.State` — Dual-game reactive pub/sub store and actions (`js/state.js`)
   - `GBApp.CustomSelect` — Accessible custom dark dropdown component (`js/state.js`)
   - `GBApp.renderArt(item, size)` — Artwork renderer with `onerror` inline SVG fallback (`js/state.js`)
   - `GBApp.getGameData(game)`, `GBApp.getAppData(game)`, `GBApp.getAllCatalogItems(game)`, `GBApp.findItemById(game, id)` — Data access helpers (`js/state.js`)
   - `GBApp.TacticsEngine` — Hybrid boss advisor engine (`js/engine-tactics.js`)
   - `GBApp.EvaluatorEngine` — Dual-game build evaluator, Resonance detector, and boss matchup scorer (`js/engine-evaluator.js`)
   - `GBApp.Views` — `{ Archive, Bosses, Evaluator, Map }` view modules (`js/view-*.js`)

### Multi-Game State Isolation (`b1` vs `b2`)
The central store (`GBApp.State`) holds a top-level `activeGame` (`'b1'` or `'b2'`) and `activeMode` (`'archive' | 'bosses' | 'evaluator' | 'map'`), while isolating all feature state under two completely separate branches: `state.b1` and `state.b2`. Switching between **`[ I | II ]`** swaps the active data slice and immediately re-renders the current view without losing filters, boss selections, loadouts, or map zoom/pins in the other game.

### Script Loading Order (`index.html`)
Scripts are loaded synchronously at the end of `<body>` in strict dependency order:

| Order | File | Provides / Depends On |
| :---: | :--- | :--- |
| 1 | `./data/b1-bundle.js` | Populates `window.GUILTBOUND_DATA.b1` |
| 2 | `./data/b2-bundle.js` | Populates `window.GUILTBOUND_DATA.b2` |
| 3 | `./data/app-data.js` | Populates `window.APP_DATA` (`otherWorlds`, `b1`, `b2`) |
| 4 | `./js/state.js` | Initializes `window.GBApp`, `State`, `CustomSelect`, `renderArt`, catalog helpers |
| 5 | `./js/engine-tactics.js` | Registers `GBApp.TacticsEngine` (uses `GUILTBOUND_DATA` & `APP_DATA`) |
| 6 | `./js/engine-evaluator.js` | Registers `GBApp.EvaluatorEngine` (uses `GUILTBOUND_DATA` & `APP_DATA`) |
| 7 | `./js/view-archive.js` | Registers `GBApp.Views.Archive` |
| 8 | `./js/view-bosses.js` | Registers `GBApp.Views.Bosses` |
| 9 | `./js/view-evaluator.js` | Registers `GBApp.Views.Evaluator` |
| 10 | `./js/view-map.js` | Registers `GBApp.Views.Map` |
| 11 | `./js/main.js` | Mounts all 4 views on `DOMContentLoaded`, binds global shell listeners, subscribes `renderApp` to `GBApp.State` |

---

## 2. File & Directory Reference

### Root Files
| File | Purpose |
| :--- | :--- |
| `index.html` | Semantic HTML5 shell: sticky `.site-header` (brand, desktop/mobile `[I \| II]` switcher, segmented mode tabs, `Cvstodia` Companion Worlds dropdown, mobile drawer), 4 `<section class="view-panel">` view hosts, dynamic scope footer, toast container, and ordered script tags. |
| `favicon.svg` | Custom inline-styled SVG icon depicting the Penitent One's capirote and thorn crown. |
| `LICENSE` | MIT License (Copyright 2026 Antoniadis Dimitrios). |
| `README.md` | GitHub-facing overview, feature highlights, offline instructions, and Companion Worlds table. |
| `DOCUMENTATION.md` | Technical architecture, schemas, engine internals, and maintenance guide (this file). |

### Stylesheets (`./css/`)
| File | Purpose |
| :--- | :--- |
| `css/tokens.css` | CSS custom properties (`:root` Catholic Gothic / Penance palette, semantic status colors, hairline borders, radii, font stacks, layout dimensions), base resets, custom dark scrollbars, custom checkbox/radio/search-cancel controls, hidden number spinners, `.pixel-art` crisp rendering, and `.sr-only`. |
| `css/layout.css` | Sticky navbar (`.site-header`), `[I \| II]` switcher pills, desktop segmented tabs, editorial `Cvstodia` dropdown menu, mobile controls & slide-down drawer, 4 responsive split grids (`.split-archive`, `.split-bosses`, `.split-evaluator`, `.split-map`), footer, toast positioning, and tablet/portrait/landscape media queries. |
| `css/components.css` | Component-level styling: editorial hairline surfaces, `GBApp.CustomSelect` dark dropdowns, buttons & badges, `.entity-art` frames, Archive master-detail cards, Boss Advisor sheets & stage toggles, Evaluator knot steppers / weapon cards / 4-pair Altarpiece grid / live report panel, and Interactive Map toolbar, pins, DLC inset, and sidebar. |

### Data Bundles (`./data/`)
| File | Contents & Verified Counts |
| :--- | :--- |
| `data/b1-bundle.js` | `GUILTBOUND_DATA.b1`: `meta`, **23** areas, **18** bosses (8 DLC), **39** rosary beads (7 DLC), **17** prayers (3 DLC), **11** Mea Culpa hearts (2 DLC), **7** relics — **92 total catalog entries**. |
| `data/b2-bundle.js` | `GUILTBOUND_DATA.b2`: `meta`, **23** areas, **14** bosses (4 DLC), **4** sacred weapons (1 DLC), **37** Altarpiece figures (1 DLC), **25** rosary beads, **20** prayers (9 Quick Verses + 11 Chants; 1 DLC) — **100 total catalog entries**. |
| `data/app-data.js` | `APP_DATA`: `otherWorlds` (3 live companion links); `b1` (3 stages, **12** curated boss guides, **8** tag tactics, **7** synergy/warning rules, **22** map regions, **52** map pins); `b2` (3 stages, **12** curated boss guides, **3** tag tactics, **21** named Altarpiece Resonances, **23** map regions, **58** map pins). |

### Application Scripts (`./js/`)
| File | Purpose |
| :--- | :--- |
| `js/state.js` | Reactive store (`GBApp.State`), `localStorage` persistence (`guiltbound_state_v1`), cross-view navigation actions, `GBApp.CustomSelect` with single global keyboard/outside-click listener, and `GBApp.renderArt`. |
| `js/engine-tactics.js` | `GBApp.TacticsEngine.resolveStrategy(game, boss, stageKey)` — returns curated guide when present or generates a tag- and element-aware fallback strategy and stage-budgeted loadout. |
| `js/engine-evaluator.js` | `GBApp.EvaluatorEngine.evaluate(game, evState)` — computes core stats, build grade/score, archetype, B1 synergies / B2 Resonances & Wind Favours, warnings, upgrade suggestions, elemental profile, and boss matchups. |
| `js/view-archive.js` | **The Penance Archive** — featured highlights default view (14 curated highlights per game) + full-catalog search, region/DLC/category filters, quick-try chips, and sticky detail pane with cross-view actions. |
| `js/view-bosses.js` | **The Confessor** — searchable boss roster, hero card with elemental badges, Early/Mid/Late stage toggle, tactics breakdown, key attack counters, and 1-click *Load in Evaluator*. |
| `js/view-evaluator.js` | **Build Evaluator** — game-adaptive loadout sheet (B1 Knots/Heart/Prayer/Beads; B2 Weapon/Quick Verse/Chant/8-slot Altarpiece/5 Beads) paired with the live grading and Boss Matchup report panel. |
| `js/view-map.js` | **Cartography of Cvstodia** — percentage-positioned pin overlay on high-res offline map plates, zoom controls (`1.0×`–`2.4×`), smooth pin centering, B2 *Mea Culpa DLC* inset, layer toggles, and region directory. |
| `js/main.js` | Bootstraps views on `DOMContentLoaded`, renders `otherWorlds` into desktop & mobile menus, manages `[I \| II]` switching, mode tabs, drawer/dropdown dismissal (`Escape` + outside click), dynamic footer scope, and toast display. |

### Assets (`./assets/`) — 200 Total Local Image Files
| Path | Count | Breakdown |
| :--- | :---: | :--- |
| `assets/` | 2 | `map-b1.png` (`2800 × 1034`), `map-b2.jpg` (`2800 × 1576`) |
| `assets/b1/` | 98 | 44 `bead-*.png`, 18 `boss-*.png`, 11 `heart-*.png`, 17 `prayer-*.png`, 7 `relic-*.png`, 1 `prie-dieu.png` |
| `assets/b2/` | 100 | 27 `bead-*.png`, 13 `boss-*.png`, 36 `figure-*.png`, 19 `prayer-*.png`, 4 `weapon-*.png`, 1 `prie-dieu.png` |

> **Note on Fallbacks:** Any entry whose `image` is missing or fails to load automatically falls back via `GBApp.renderArt` to a category-specific inline SVG (`boss`, `weapon`/`heart`, `figure`, `prayer`, or default `bead`) without broken image icons.

---

## 3. Data Schemas

### 3.1 Catalog Datasets (`window.GUILTBOUND_DATA.b1` & `.b2`)

#### `meta` & `areas` (Both Games)
```js
meta: {
  game: 'b1' | 'b2',
  title: 'Blasphemous I' | 'Blasphemous II',
  subtitle: string,
  mapImage: './assets/map-b1.png' | './assets/map-b2.jpg',
  mapAspect: '2800 / 1034' | '2800 / 1576'
}
areas: [ { id: string, name: string, tier: string } ]
```

#### Bosses (`b1.bosses` [18] & `b2.bosses` [14])
| Field | Type | Description |
| :--- | :--- | :--- |
| `id`, `name` | `string` | Unique slug and display title. |
| `category` | `'boss'` | Discriminator used by Archive and cross-view actions. |
| `areaId`, `areaName`, `subArea` | `string` | Region slug (matches `areas[].id`), region display name, and chamber name. |
| `hp` | `number` | Boss health pool (used by TacticsEngine fallback difficulty & Evaluator defense penalties). |
| `tier` | `string` | Encounter tier (e.g. `'Story'`, `'Optional'`, `'Final'`, `'DLC'`). |
| `dlc` | `string \| null` | `null` for base game; `'Stir of Dawn'`, `'Wounds of Eventide'`, or `'Mea Culpa DLC'`. |
| `elementsDealt` | `string[]` | Elements inflicted by the boss (`Physical`, `Fire`, `Lightning`, `Toxic` [B1] / `Miasma` [B2], `Mystical`). |
| `weaknesses`, `resistances` | `string[]` | Elemental affinities evaluated during Boss Matchup scoring. |
| `tags` | `string[]` | Combat archetype tags (e.g. `parry-duel`, `aerial`, `bullet-hell`, `heavy-punish`, `ground-control`, `endurance`, `gimmick-weakspot`). |
| `attacks` | `string[]` | Signature attack names shown in Archive & fallback tactics. |
| `image`, `loreQuote`, `loreSource`, `summary` | `string` | Local asset path, lore excerpt, attribution, and tactical overview. |

#### Rosary Beads (`b1.rosaryBeads` [39] & `b2.rosaryBeads` [25])
```js
{
  id: string,
  name: string,
  category: 'bead',
  subType: string,         // e.g. 'Sustain', 'Fire Ward', 'Physical Defense', 'Fervour'
  areaId: string,
  areaName: string,
  dlc: string | null,
  powerTier: number,       // 1..5 weight used in Evaluator scoring
  statTags: string[],      // e.g. ['defense', 'sustain'], ['offense'], ['fervour'], ['farming']
  elements: string[],      // Elements granted offensively or warded defensively
  image: string,
  effect: string,
  loreQuote: string,
  loreSource: string,
  acquisition: string
}
```

#### Prayers (`b1.prayers` [17] & `b2.prayers` [20: 9 Quick Verses, 11 Chants])
Same base fields as Rosary Beads with:
- `category: 'prayer'`
- `fervourCost: number` — Fervour cost (checked in B1 suggestions when `>= 35` with low Fervour economy)
- `subType: string` — In B2, contains `'Quick Verse'` or `'Chant'` to route items into the two separate B2 Prayer slots.

#### Mea Culpa Hearts (`b1.hearts` [11])
Same base fields as Rosary Beads with:
- `category: 'heart'`
- `tradeOff: string` — Mandatory drawback displayed in crimson in the Archive detail card and Evaluator selector.

#### Relics (`b1.relics` [7])
Same base fields as Rosary Beads with:
- `category: 'relic'` — Traversal/exploration items. Displayed in Archive and Map; excluded from Build Evaluator combat slots.

#### Sacred Weapons (`b2.weapons` [4])
Same base fields as Rosary Beads with:
- `category: 'weapon'` — `ruego-al-alba`, `sarmiento-and-centella`, `veredicto`, and `mea-culpa` (*Mea Culpa DLC*).

#### Altarpiece Figures (`b2.figures` [37])
Same base fields as Rosary Beads (note: `acquisition` is optional) with:
- `category: 'figure'`
- `wind: 'gregal' | 'lebeche' | 'jaloque' | 'cierzo' | 'universal'` — Wind alignment used to detect Simple Wind Favours when two adjacent figures share a non-universal wind without forming a named Resonance.

---

### 3.2 App Data Schemas (`window.APP_DATA`)

#### `otherWorlds` (3 Entries)
```js
{ id: string, title: string, subtitle: string, url: string, live: boolean, badge: string }
```

#### Progression Stages (`b1.stages` & `b2.stages`)
- **B1:** `{ id, label, knotBudget, gearSummary }` — `early` (3 knots), `mid` (5 knots), `late` (8 knots).
- **B2:** `{ id, label, beadBudget, figureBudget, gearSummary }` — `early` (3 beads / 4 figures), `mid` (4 beads / 6 figures), `late` (5 beads / 8 figures).

#### Curated Boss Guides (`b1.bossGuides` [12] & `b2.bossGuides` [12])
```js
{
  difficulty: 'Low' | 'Moderate' | 'High' | 'Extreme',
  tempo: string,
  parryVsDodge: string,
  healingWindows: string,
  keyAttacks: [ { name: string, counter: string } ],
  stageLoadouts: {
    early: B1Loadout | B2Loadout,
    mid:   B1Loadout | B2Loadout,
    late:  B1Loadout | B2Loadout
  },
  stageNotes: { early: string, mid: string, late: string }
}
// B1Loadout: { heartId, beadIds: string[], prayerId }
// B2Loadout: { weaponId, beadIds: string[], quickVerseId, chantId, figureIds: (string|null)[8] }
```

#### Tag Tactics (`b1.tagTactics` [8] & `b2.tagTactics` [3])
```js
{
  tempoTip: string,
  parryTip: string,
  healTip: string,
  preferredWeapon?: string,  // B2 only
  preferredBeads: string[],
  counter: string
}
```

#### B1 Cross-Gear Synergies (`b1.synergies` [7])
```js
{
  id: string,
  name: string,
  type: 'synergy' | 'warning',
  condition: function (eqObj, itemsObj) { return boolean; },
  bonus: string
}
```
Includes 3 positive synergies (*Incense & Ink Cataclysm*, *Empty Vessel Resolve*, *Sanctified Flask Counter*) and 4 anti-synergy warnings (*Smoking Heart without Offensive Prayer*, *Heart of the Holy Purge + Flask Beads*, *Heart of Oils with Zero Defense*, *Dead Combat Slot: Weight of True Guilt*).

#### B2 Altarpiece Resonances (`b2.altarpieceResonances` [21])
```js
{
  id: string,
  name: string,
  figures: [string, string],   // Order-independent pair of figure IDs
  weaponAffinity: 'any' | 'veredicto' | 'sarmiento-and-centella' | 'ruego-al-alba',
  elements: string[],
  requiresParry: boolean,
  bonus: string
}
```

#### Interactive Map Data (`mapRegions` & `mapPins`)
```js
mapRegions: [ { id: string, name: string } ]
mapPins: [ { id: string, name: string, kind: 'boss' | 'bead' | 'prayer' | 'gear' | 'shrine', regionId: string, x: number, y: number, subArea?: string, summary?: string } ]
```
- **B1:** 22 regions, 52 pins (`18` boss, `13` bead, `8` prayer, `6` gear/hearts, `7` shrine/relics).
- **B2:** 23 regions, 58 pins (`14` boss, `15` gear/weapons & figures, `12` bead, `10` prayer, `7` shrine).

---

## 4. Core Engines & State Management

### 4.1 Build Evaluator Engine (`GBApp.EvaluatorEngine`)

Both games output a normalized evaluation report containing `score` (`0–99`), `grade`, `archetype`, `coreStats` (`offense`, `defense`, `fervour`, `versatility`, each clamped to `8–99`), `detectedResonances`, `activeSynergies`, `warnings`, `suggestions`, `elementalMatchups`, and `bossMatchups`.

#### Grading Thresholds
| Score | Grade |
| :---: | :---: |
| `>= 88` | **S** |
| `75–87` | **A** |
| `60–74` | **B** |
| `42–59` | **C** |
| `< 42` (or empty loadout = `0`) | **D** |

#### Blasphemous I Evaluation (`evaluateB1`)
- **Base stats:** `offense: 30`, `defense: 28`, `fervour: 24`, `versatility: 26`; `atkEls.Physical = 2`, `defEls.Physical = 1`.
- **Mea Culpa Heart:** Applies exact per-heart bonuses and penalties (e.g., *Apodictic Heart* boosts offense/defense/parry/versatility; *Heart of Oils* grants `+24` offense but `-22` defense and flags `fragilePenalty`; *Heart of the Holy Purge* flags `noFlaskPenalty` and increments `farmingCount`).
- **Prayer & Rosary Beads:** Adds stat contributions scaled by `powerTier` (`>= 5` gets higher weights) and categorizes `elements` into `defEls` when `subType` includes `'Ward'` or `'Defense'`, otherwise `atkEls`. Items tagged `'farming'` (and *Weight of True Guilt* without *Apodictic Heart*) increment `farmingCount` and emit a combat warning.
- **Synergies & Warnings:** Runs all 7 `APP_DATA.b1.synergies` predicates (active synergies add `+7 offense`, `+6 versatility`) plus dynamic checks for *Drop of Coagulated Ink* paired with a non-offensive Prayer.
- **Score Formula:**
  `18 + round(fillRatio * 24) + round(avgCoreStats * 0.44) + min(12, activeSynergies * 6) + round(avgTier * 2) - warnings * 10 - farmingCount * 6` (minus `-8` if missing Heart, `-8` if missing Prayer, and `-4` per empty Rosary Knot), clamped to `12–99` (`0` if completely empty).

#### Blasphemous II Evaluation (`evaluateB2`)
- **Base stats:** `offense: 26`, `defense: 26`, `fervour: 24`, `versatility: 24`; `atkEls.Physical = 2`, `defEls.Physical = 1`.
- **Weapons:** Each weapon adds `+20` offense and `+2` to its `elements`. *Veredicto* sets `noParryPenalty = true`, `parryPower = 0`, `aerialReach += 2`, `fervour -= 4`. *Ruego Al Alba* and *Mea Culpa* grant `+2` `parryPower`.
- **Dual Prayers & 5 Rosary Beads:** Evaluates both 1 **Quick Verse** and 1 **Chant** (missing either triggers an *Incomplete Prayer Attunement* warning) plus up to 5 Rosary Beads. *Seguiriya* and *Tiento* set `invincibilityOrTimeStop = true`.
- **8-Slot / 4-Pair Altarpiece of Favours:**
  - Adjacent pairs `[0,1]`, `[2,3]`, `[4,5]`, `[6,7]` are matched order-independently against the 21 named entries in `APP_DATA.b2.altarpieceResonances`.
  - A named Resonance is **active** only if `weaponAffinity === 'any'` or matches the equipped weapon, AND `!(requiresParry && weapon.id === 'veredicto')`. Active Resonances grant `+6 offense`, `+6 versatility`, `+2` to their `elements`, and special bonuses (*Burning Faith* / *Liquid Faith* `+14 fervour`; *Alchemical Time* / *Slaughter* enable `invincibilityOrTimeStop`). Mismatched Resonances emit a warning.
  - If no named Resonance matches, pairs sharing a non-universal `wind` trigger a **Simple Wind Favour** (`gregal` → Veredicto, `lebeche` → Sarmiento & Centella, `jaloque` → Ruego Al Alba, `cierzo` → Any/+Elemental), granting `+4 offense` when weapon-aligned.
  - **Mea Culpa DLC Rule:** *Mea Culpa* has no weapon-specific Resonances. Slotting *The Liberated* triggers the *Reforged Sword of Guilt* synergy (`+8 offense`), while slotting weapon-specific Resonances for other weapons emits an advisory warning.
- **Score Formula:**
  `16 + round(fillRatio * 24) + round(avgCoreStats * 0.42) + min(16, activeResCount * 5) + activeSynergies * 4 - warnings * 8 - farmingCount * 5` (minus `-2` per empty bead slot out of 5, `-2` per empty figure slot out of 8), clamped to `12–99` (`0` if empty).

#### Elemental Profile & Boss Matchups (Shared)
- **Elemental Profile:** Evaluates `Physical`, `Fire`, `Lightning`, `Toxic` (B1) / `Miasma` (B2), `Mystical` using `score = off * 1.2 + def * 1.35 + (prayerHit ? 1 : 0)` (`>= 3.2` strong, `>= 1.5` moderate, else weak).
- **Boss Matchup Scoring (`scoreBossMatchups`):** Evaluates every boss in the active game across 4 weighted checks:
  1. Weakness exploitation (`+1.3` per matched weakness, capped at `+2.6`).
  2. Resistance penalty (`-1.0` if alternate weakness exists, `-2.3` otherwise when primary attack element `>= 2` is resisted).
  3. Non-physical elemental defense coverage (`+1.6` if all dealt non-physical elements are warded; `-1.4` if zero are warded on high-HP `>= 1400`, `DLC`, or `Final` bosses).
  4. Combat tag checks (`parry-duel`, `aerial` / `gimmick-weakspot`, `bullet-hell`, `endurance`).
  - Final tier: `score >= 1.5` → **Strong**, `score <= -1.0` → **Weak**, otherwise **Moderate**.

### 4.2 Hybrid Boss Advisor Engine (`GBApp.TacticsEngine`)
`resolveStrategy(game, boss, stageKey)` resolves tactics in two tiers:
1. **Curated Path (`source: 'curated'`):** If `APP_DATA[game].bossGuides[boss.id]` exists (12 bosses in B1, 12 in B2), returns the authored difficulty, tempo, parry vs. dodge, healing windows, key attacks, and stage-specific loadout + notes.
2. **Generated Fallback (`source: 'generated'`):** For remaining bosses (6 in B1, 2 in B2), synthesizes tactics from `boss.tags` via `APP_DATA[game].tagTactics`, scales difficulty from `boss.hp` (B1: `>=1700` Extreme, `>=1100` High, `<=400` Low; B2: `>=3300` Extreme, `>=2300` High, `<=600` Low), injects elemental ward beads matching `boss.elementsDealt`, enforces stage slot budgets, and blocks late-game B1 items (Reliquaries, *Seashell*, *Quirce's Scorched Bead*, *Embers of a Broken Star*) during `early` stage.

### 4.3 Reactive State & `localStorage` Persistence (`GBApp.State`)
- **Storage Key:** `guiltbound_state_v1` (wrapped in `try/catch` for restricted `file://` environments).
- **Persisted Fields:** `activeGame`, plus per-game `bossId`, `stage`, and Evaluator loadout (`b1`: `knotCount`, `heartId`, `beadIds`, `prayerId`; `b2`: `weaponId`, `beadIds`, `quickVerseId`, `chantId`, `figureIds`).
- **Transient (Non-Persisted) Fields:** `activeMode` (starts at `'archive'`), `toast`, Archive filters/selection, Boss search query, Evaluator search/matchup tabs, and Map layers/zoom/active pin.
- **Default Initial State:**
  - `activeGame`: `'b1'`
  - **B1 Defaults:** Boss `ten-piedad` (`mid`), Evaluator `5` knots, `heart-of-the-virtuous-pain`, `debla-of-the-lights`, 5 beads (`knot-of-hair`, `silver-grape`, `pelican-effigy`, `drop-of-coagulated-ink`, `embers-of-a-broken-star`), Map region `albero` / pin `ten-piedad`.
  - **B2 Defaults:** Boss `orospina` (`mid`), Evaluator `ruego-al-alba`, 4 beads (`scratched-lead-sphere`, `bead-of-whimsical-essence`, `senior-embroiderers-thimble`, `broken-bell`), Quick Verse `seguiriya-to-the-memory-of-your-eyes`, Chant `jabera-to-the-poison-of-jealousy`, 6 figures (`the-punished-one`, `the-guide`, `the-ecstatic-novice`, `nacimiento`, `the-alchemist`, `the-partisan`), Map region `city` / pin `orospina`.
- **Cross-View Actions:** `planPenance(bossId)`, `equipInEvaluator(itemId)` (auto-expands B1 knots up to 8 if full, routes B2 prayers by `subType`), `loadBuildInEvaluator(...)`, `locateOnMap(entityId)` (enables the pin's layer and triggers smooth viewport centering), and `viewLore(entityId, category)`.

---

## 5. UI, Design System & Responsiveness

### Palette & Hairline Tokens (`css/tokens.css`)
Guiltbound uses a **Catholic Gothic / Penance** dark theme (`color-scheme: dark`, `accent-color: #c93434`):
- **Surfaces:** `--bg-void: #090707`, `--bg-ash: #120e0e`, `--bg-panel: #1a1414`, `--bg-elevated: #211919`, `--bg-hover: #231b1b`.
- **Typography Ink:** `--text-wax: #ebe4d8`, `--text-muted: #9e9386`, `--text-dim: #6d6359`.
- **Accents:** Crimson (`--accent-crimson: #a82424`, `--accent-crimson-bright: #c93434`) and Reliquary Gold (`--accent-gold: #c59b46`, `--accent-gold-bright: #e2be72`).
- **Semantic Status:** Strong (`#6ee7b7`), Moderate (`#fcd34d`), Weak (`#fca5a5`) with translucent backgrounds and hairline borders.
- **Hairline Borders:** `--border-hairline: rgba(197, 155, 70, 0.19)`, `--border-strong: rgba(197, 155, 70, 0.42)`, `--border-crimson: rgba(201, 52, 52, 0.44)`.
- **Typography:** Display serif (`Cinzel`, `Palatino Linotype`, `Book Antiqua`, Georgia), system sans-serif body, and monospace tabular numerals (`.font-mono-num`).

### Custom Dark Controls
- **`GBApp.CustomSelect`:** Replaces all native `<select>` elements with accessible ARIA `combobox`/`listbox` menus supporting `Escape`, `ArrowUp`/`ArrowDown`, and single-registry outside-click dismissal—eliminating native OS light/grey dropdown popups.
- **Form Controls:** Custom SVG-styled dark `checkbox`, `radio`, and `input[type="search"]` clear buttons; hidden native number spinners on the B1 Rosary Knot input; custom dark WebKit scrollbars.

### Navigation Shell, `[ I | II ]` Switcher & Companion Worlds
- **Sticky Header (`.site-header`):** `position: sticky; top: 0; z-index: 1000` with `backdrop-filter: blur(10px)` and `--nav-height: 62px` (`48px` in short landscape).
- **Game Switcher:** Rendered beside the brand on desktop (`.game-switcher-desktop`) and beside the active mode pill + hamburger button on mobile (`.game-switcher-mobile`) for 1-tap switching at every viewport size.
- **Companion Worlds (`| CVSTODIA v`):** Minimalist editorial dropdown populated dynamically from `APP_DATA.otherWorlds` in both the desktop header (`#worlds-menu-list`) and mobile drawer (`#mobile-worlds-list`).

### Responsive & Landscape Breakpoints (`css/layout.css`)
| Breakpoint | Layout Behavior |
| :--- | :--- |
| **Desktop (`>= 1024px`)** | Full 2-column split grids: Archive (`7fr / 5fr` with 2-col card index + sticky detail pane), Bosses (`250–320px / 1fr`), Evaluator (`1.32fr / 0.92fr`), Map (`1fr / 250–320px`). |
| **Tablet (`768px–1023px`)** | Hides `.brand-sub`, tightens tab padding, stacks Archive/Evaluator/Map into 1 column (Archive detail reordered above index via `order: -1`), keeps Bosses 2-column (`220–260px / 1fr`). |
| **Mobile Portrait (`<= 767px`)** | Swaps desktop nav for `.mobile-controls` (`[I \| II]` + active mode pill + 44×44px hamburger button + `#mobile-drawer`); stacks all 4 views to single-column with `min-width: 0` overflow guards. |
| **Mobile Landscape (`max-height: 500px` & `landscape`)** | Compacts `--nav-height` to `48px`, caps drawer/menu height to `60–65vh`, and restores side-by-side split layouts across Archive (`1.1fr / 0.9fr`), Bosses (`34% / 66%`), Evaluator (`56% / 44%`), and Map (`62% / 38%`). |

---

## 6. Maintenance & Deployment Guide

### Updating Data Entries Safely
1. **Adding an Item or Boss (`data/b1-bundle.js` or `data/b2-bundle.js`):**
   - Use a unique kebab-case `id`. Ensure `areaId` matches an existing entry in `areas[]`.
   - Set `category` strictly to one of `'boss' | 'bead' | 'prayer' | 'heart' | 'relic'` (B1) or `'boss' | 'weapon' | 'figure' | 'bead' | 'prayer'` (B2).
   - For B2 Prayers, include `'Quick Verse'` or `'Chant'` in `subType` so the Evaluator and `equipInEvaluator` route it to the correct slot.
   - Place the corresponding sprite in `./assets/b1/` or `./assets/b2/` using relative paths (`./assets/...`).
2. **Adding a Curated Boss Guide (`data/app-data.js`):**
   - Key the entry under `B1_BOSS_GUIDES[boss.id]` or `B2_BOSS_GUIDES[boss.id]`.
   - Verify every `heartId`, `prayerId`, `weaponId`, `quickVerseId`, `chantId`, `beadIds[]`, and `figureIds[]` references an existing catalog ID. Keep B2 `figureIds` at length `8` (pad unused slots with `null`).
3. **Adding a B2 Altarpiece Resonance (`data/app-data.js`):**
   - Append to `B2_RESONANCES` with exact figure IDs in `figures: [idA, idB]`, valid `weaponAffinity`, and `requiresParry` boolean.
4. **Adding Map Pins (`data/app-data.js`):**
   - Add to `B1_MAP_PINS` or `B2_MAP_PINS` with percentage coordinates `x` and `y` (`0–100`) and a matching `regionId` from `mapRegions`. Match `id` to the catalog entry's `id` to enable automatic *Plan Penance*, *Equip*, and *View Lore* actions from the map footer.

### Verification Checklist
- Open `index.html` directly via `file://` and via a local HTTP server to confirm zero console errors and zero broken asset paths.
- Test `[ I | II ]` switching across all 4 views, verify `localStorage` persistence after reload, and spot-check mobile portrait (`< 768px`) and landscape (`<= 500px` height) layouts.

### Deploying to GitHub Pages
Because Guiltbound is 100% static with relative `./` asset paths:
1. Push the repository root (`index.html`, `favicon.svg`, `css/`, `data/`, `js/`, `assets/`) to your GitHub repository (e.g. `main` branch).
2. In **Settings → Pages**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. GitHub Pages serves the site directly at `https://jimadw.github.io/Guiltbound/` with no build workflow required.
