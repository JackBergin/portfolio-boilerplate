---
name: Blueprint Portfolio Build
overview: Implement Jack Bergin's Gatsby portfolio from scratch using curated resume + LinkedIn content, styled with Blueprint Draft (dark default) and a paired Whiteprint light variant, following the boilerplate's types → data → styles → context → components → pages build order.
todos:
  - id: types-data
    content: Create src/types/index.ts and src/data/portfolio.ts with curated resume + LinkedIn content (~15 projects, 4 roles, skills, about/contact/404 copy)
    status: completed
  - id: design-system
    content: Implement Blueprint/Whiteprint tokens in global.css, update tailwind.config.js, add src/html.js fonts, wire gatsby-browser.js
    status: completed
  - id: theme-context
    content: Build ThemeContext with dark Blueprint default, Whiteprint toggle, SSR-safe localStorage persistence
    status: completed
  - id: core-components
    content: Build Layout, Hero, About, Experience, Skills, ProjectCard, ProjectGrid, FeaturedProjects with blueprint styling
    status: completed
  - id: pages-routing
    content: Create index.tsx, projects/professional.tsx, projects/personal.tsx, 404.tsx with Head exports and ThemeProvider shell
    status: completed
  - id: verify-build
    content: Run typecheck and build:gh-pages; validate filters, theme toggle, 404 fallback, and pathPrefix links
    status: completed
isProject: false
---

# Blueprint Draft Portfolio — Implementation Plan

## Goal

Build the full static portfolio outlined in [`src/README.md`](src/README.md): home page (Hero, About, Experience, Featured Projects, Skills), two filtered project listing pages, and a branded 404 — populated with **your real content** from the resume and LinkedIn, styled per [`context/styles/16-blueprint-draft.md`](context/styles/16-blueprint-draft.md).

**Scope decisions (confirmed):**
- **~12–15 curated projects** (not the full LinkedIn catalog)
- **Dual theme:** dark Blueprint (default) + light Whiteprint variant via existing `ThemeContext`

---

## Content model (what goes in `src/data/portfolio.ts`)

### Identity & contact

| Field | Source |
|---|---|
| Name, title, location | Resume header — Jack Bergin, Full Stack Software Engineer, Cambridge MA |
| Tagline | Resume summary distilled — e.g. *"Full-stack engineer · IoT & data platforms · robotics foundation"* |
| Blurb | Resume SUMMARY paragraph (trim to ~2 sentences for Hero) |
| Email | `jack.christopher.bergin@gmail.com` |
| LinkedIn | `https://www.linkedin.com/in/jackcbergin/` |
| GitHub | `https://github.com/jackbergin` (from resume site URL) |
| Resume URL | **Omit for v1** — no Hero resume CTA until a PDF is hosted in `static/` |

### Experience (`Role[]`) — 4 roles from resume

1. **Full Stack Software Engineer, IoT Systems** — Aquatic Labs, Jan 2026–Present
2. **Software Engineer** — Symbotic, Jun 2023–2026
3. **Robotics Engineer** — Symbotic, Oct 2022–Jun 2023
4. **Experience Engineer** — PTC, May 2020–Aug 2022 (internships + co-op)

Use resume bullets verbatim; assign accents via `cycleAccent(i)`.

### Skills (`SkillGroup[]`) — 5 groups from resume table

Languages · Frontend · Backend/Data · DevOps/Infra · AI Tools · Customer/Product (merge AI + Customer if needed to stay at 5–6 groups for layout balance).

Map accent slots to Blueprint palette:
- `a1` → cyan `#5FE0FF`
- `a2` → cyan2 `#2BB7E0`
- `a3` → mint `#7CF0C0`
- `a4` → amber `#FFC857`

### Curated projects (~15 total)

**Professional (`professionalProjects`) — 10 items**

| Project | Company | Featured? | Tags |
|---|---|---|---|
| Customer-Facing Sensor Data Platform & API | Aquatic Labs | yes | `Featured`, `Full Stack`, `IoT`, `Supabase` |
| Real-Time Sensor Dashboard + Redis Caching | Aquatic Labs | yes | `Featured`, `Performance`, `IoT` |
| TimescaleDB Hypertable Architecture | Aquatic Labs | yes | `Featured`, `Data`, `Postgres` |
| Agentic Debugging VSCode Extension + MCP | Aquatic Labs | yes | `Featured`, `TypeScript`, `AI Tools` |
| Embedded C++ Alkalinity Algorithm | Aquatic Labs | | `Embedded`, `C++`, `IoT` |
| Robot Resource Tracker & Predictive Bot Health | Symbotic | | `Dashboards`, `Analytics` |
| Bot Tracking Application (MERN + K8s) | Symbotic | | `Full Stack`, `Kubernetes` |
| Automated Test Framework (pytest + RabbitMQ) | Symbotic | | `Testing`, `Python`, `Automation` |
| Test Data Infrastructure (IBA + InfluxDB) | Symbotic | | `Data`, `Grafana`, `IoT` |
| System Performance Dashboarding (Snowflake/ELK) | Symbotic | | `Analytics`, `Data` |

**Personal (`personalProjects`) — 5 items**

| Project | Period | Featured? | Tags |
|---|---|---|---|
| Minerva — Financial Analytics Platform | Oct 2024 | | `Full Stack`, `Next.js`, `AI` |
| Lung Ultrasound AR Guidance System (MQP) | 2022 | | `Robotics`, `AR`, `Computer Vision` |
| Smart Thermostat BLE Mesh Network | 2018–2020 | | `IoT`, `Embedded`, `C++` |
| Low-Cost Marina Cleaner | 2018–2019 | | `Environmental`, `Prototyping` |
| Autonomous Mapping Robot (Unified Robotics IV) | 2021 | | `Robotics`, `SLAM`, `OpenCV` |

Bullets come from resume (Aquatic/Symbotic highlights) and LinkedIn project descriptions (personal/academic). No fabricated metrics or dates.

### About section highlights

Derive 3–4 stat cards from resume facts (not invented):
- **4+ years** professional software (Symbotic + Aquatic)
- **Robotics Engineering** degree, WPI, GPA 3.75
- **500→sensor scale** architecture work (TimescaleDB bullet)
- **20s→2s** dashboard load improvement (Redis bullet)

### 404 copy (blueprint-themed)

Export a `notFound` object — e.g. headline *"Coordinates not found on this draft."*, subtext about an unfiled sheet, CTA *"Return to index"*.

---

## Architecture (unchanged boilerplate flow)

```mermaid
flowchart TD
  types["src/types/index.ts"]
  data["src/data/portfolio.ts"]
  styles["src/styles/global.css"]
  html["src/html.js"]
  context["src/context/ThemeContext.tsx"]
  components["src/components/*.tsx"]
  pages["src/pages/*.tsx"]

  types --> data
  styles --> components
  html --> pages
  context --> pages
  data --> components
  components --> pages
```

Build in this order per [`src/README.md`](src/README.md).

---

## Phase 1 — Types & data foundation

### 1.1 [`src/types/index.ts`](src/types/index.ts)

Implement the contract from [`src/types/README.md`](src/types/README.md): `Accent`, `Project`, `Role`, `SkillGroup`. Optionally extend `about`/`contact` types inline in data or as exported interfaces if you want stricter typing.

### 1.2 [`src/data/portfolio.ts`](src/data/portfolio.ts)

Single source of typed content: `about`, `contact`, `experience`, `skills`, `professionalProjects`, `personalProjects`, `notFound`, plus helpers `cycleAccent` and `collectTags`.

---

## Phase 2 — Blueprint / Whiteprint design system

Replace the default **Bold & Playful Paper** tokens with Blueprint Draft. This touches build config — already scoped in your sign-off.

### 2.1 [`src/styles/global.css`](src/styles/global.css)

**Dark (Blueprint — default `:root`):**

```css
:root {
  --bg-rgb: 11 36 71;        /* #0B2447 */
  --panel-rgb: 14 44 87;     /* #0E2C57 */
  --card-rgb: 14 44 87;
  --ink-rgb: 234 242 255;    /* #EAF2FF */
  --line-rgb: 220 235 255;   /* grid at ~18% opacity */
  --a1-rgb: 95 224 255;      /* cyan */
  --a2-rgb: 43 183 224;      /* cyan2 */
  --a3-rgb: 124 240 192;     /* mint */
  --a4-rgb: 255 200 87;      /* amber */
  --radius: 2px;
  --grid: 22px;
}
```

**Light (Whiteprint — `.light` class on `<html>`):**

Use a **custom `.light` class** (not Tailwind's inverted `.dark` semantics):
- **`:root` (no class)** = Blueprint tokens (dark blue ground) — correct SSR default with zero flash
- **`.light` on `<html>`** = Whiteprint tokens (off-white `#F4F8FF` ground, dark ink, faint blue grid, same cyan accents)
- `ThemeContext.isDark === true` → remove `.light` (Blueprint); `isDark === false` → add `.light` (Whiteprint)
- Prefer CSS variable swap via `.light` over `dark:` Tailwind variants

**Component classes** (adapt from style doc §5, replacing paper-theme shadows):

| Class | Blueprint behavior |
|---|---|
| `.grid-bg` | 22px grid overlay on `body` or main wrapper |
| `.card` | `bg-panel`, 1px cyan border, 2px radius, **corner tick pseudo-elements** |
| `.chip` / `.chip--btn` / `.chip--active` | Outlined mono uppercase pills; active = faint cyan fill |
| `.btn` / `.btn--ghost` | Transparent + cyan border; hover `rgba(cyan, .12)` fill |
| `.nav-link` / `.nav-link--active` | Mono uppercase; active = cyan underline or border-bottom |
| `.kicker` | IBM Plex Mono, uppercase, cyan, `letter-spacing: 1.5px` |
| `.font-display` | IBM Plex Sans 600/700 |
| `.rise` | Subtle fade-up; respect `prefers-reduced-motion` |

**Explicitly remove** from the default theme: hard offset shadows (`--shadow`, `.lift` shadow jumps), large border radii, warm paper fills.

### 2.2 [`tailwind.config.js`](tailwind.config.js)

- Point `fontFamily.display/body/mono` to IBM Plex Sans / IBM Plex Mono
- Replace `boxShadow.hard*` with none or a minimal cyan glow if needed
- Set `borderRadius.card` → `2px`, remove `chunk: 36px`
- Add optional `line` color token for grid utilities

### 2.3 [`src/html.js`](src/html.js)

Load Google Fonts per style doc:

```html
IBM Plex Sans (400,600,700) + IBM Plex Mono (400,500,600)
```

Set `lang="en"` (already handled by `gatsby-plugin-html-attributes`).

### 2.4 [`gatsby-browser.js`](gatsby-browser.js)

Uncomment/add: `import "./src/styles/global.css"`.

### 2.5 [`src/context/ThemeContext.tsx`](src/context/ThemeContext.tsx)

Per [`src/context/README.md`](src/context/README.md):
- Default **`isDark: true`** (Blueprint) on first visit
- Toggle swaps `document.documentElement.classList` between dark Blueprint and light Whiteprint
- Persist to `localStorage`; guard SSR with `typeof window !== 'undefined'`
- Header toggle label: mono annotation like `MODE: BLUEPRINT` / `MODE: WHITEPRINT`

---

## Phase 3 — Components

All components import from `data/portfolio.ts`; no hard-coded copy. Apply Blueprint recipes consistently.

| Component | Key Blueprint treatments |
|---|---|
| [`Layout.tsx`](src/components/Layout.tsx) | Sticky header with grid-bg; mono nav labels; footer contact as ghost buttons; theme toggle |
| [`Hero.tsx`](src/components/Hero.tsx) | Mono kicker (drawing number style, e.g. `DWG-001 / PORTFOLIO`); large Plex Sans name; primary CTA to `/projects/professional` only (no resume button v1) |
| [`About.tsx`](src/components/About.tsx) | Row of outlined stat cards with corner ticks |
| [`Experience.tsx`](src/components/Experience.tsx) | Vertical timeline with thin cyan dividers; mono period labels; accent bullet markers |
| [`Skills.tsx`](src/components/Skills.tsx) | Skill groups as `.card` sections; items as `.chip`s |
| [`ProjectCard.tsx`](src/components/ProjectCard.tsx) | Outlined card, expand/collapse for bullets, optional external link button; featured cards get stronger cyan border (not shadow) |
| [`ProjectGrid.tsx`](src/components/ProjectGrid.tsx) | Filter bar from `collectTags`; responsive 1→2→3 columns |
| [`FeaturedProjects.tsx`](src/components/FeaturedProjects.tsx) | Home section: 4 featured professional projects + link to full work page |

**Layout shell:** wrap page content in an element with `.grid-bg` so the drafting grid is visible site-wide.

---

## Phase 4 — Pages & routing

| File | Route | Composition |
|---|---|---|
| [`src/pages/index.tsx`](src/pages/index.tsx) | `/` | `ThemeProvider` → `Layout` → Hero, About, Experience, FeaturedProjects, Skills |
| [`src/pages/projects/professional.tsx`](src/pages/projects/professional.tsx) | `/projects/professional` | Intro + `ProjectGrid(professionalProjects, filterable)` |
| [`src/pages/projects/personal.tsx`](src/pages/projects/personal.tsx) | `/projects/personal` | Intro + `ProjectGrid(personalProjects, filterable)` |
| [`src/pages/404.tsx`](src/pages/404.tsx) | fallback | Blueprint-themed copy from `notFound` data; `<Link to="/">` CTA |

Each page exports `Head: HeadFC` with title/description. Home title: *"Jack Bergin — Full Stack Software Engineer"*.

Existing [`gatsby-config.ts`](gatsby-config.ts) and [`gatsby-node.ts`](gatsby-node.ts) need no changes for this feature — `pathPrefix=/portfolio` and 404.html copy are already wired.

---

## Phase 5 — Verification & deploy

1. `npm run typecheck` — strict TS pass
2. `npm run build:gh-pages` — confirm SSR-safe theme context (no `window` at module scope)
3. `npm run serve:gh-pages` — spot-check:
   - Home sections render with grid + corner ticks
   - Project filters work on both listing pages
   - Theme toggle swaps Blueprint ↔ Whiteprint without flash (optional: inline script in `html.js` to set class before paint)
   - Fake path shows custom 404
4. User runs `npm run develop` for interactive review (per project convention, agent does not start dev server)

---

## File creation checklist

| Path | Action |
|---|---|
| `src/types/index.ts` | Create |
| `src/data/portfolio.ts` | Create |
| `src/styles/global.css` | Create |
| `src/html.js` | Create |
| `src/context/ThemeContext.tsx` | Create |
| `src/components/Layout.tsx` | Create |
| `src/components/Hero.tsx` | Create |
| `src/components/About.tsx` | Create |
| `src/components/Experience.tsx` | Create |
| `src/components/Skills.tsx` | Create |
| `src/components/ProjectCard.tsx` | Create |
| `src/components/ProjectGrid.tsx` | Create |
| `src/components/FeaturedProjects.tsx` | Create |
| `src/pages/index.tsx` | Create |
| `src/pages/404.tsx` | Create |
| `src/pages/projects/professional.tsx` | Create |
| `src/pages/projects/personal.tsx` | Create |
| `tailwind.config.js` | Update tokens/fonts |
| `gatsby-browser.js` | Enable CSS import |

**~19 files touched** — architectural change scoped to styling system + full site scaffold.

---

## Risks & mitigations

| Risk | Mitigation |
|---|---|
| Theme flash on load | Optional sync script in `html.js` reads `localStorage` before React hydrates |
| Blueprint aesthetic vs boilerplate README examples | Style doc overrides paper-theme examples; component README class names stay, CSS definitions change |
| LinkedIn login wall for full profile | Resume is primary; LinkedIn used only for project bullets already visible in export |
| Phone number on public site | Omit from rendered contact (email + LinkedIn + GitHub only); keep in resume PDF if hosted separately |
| Resume CTA with no PDF | Omit resume button for v1; Hero links to work projects only |
| Theme class naming vs Tailwind `.dark` | Blueprint on `:root`, Whiteprint on `.light`; avoid inverted Tailwind dark-mode semantics |

---

## Suggested implementation milestones

Execute in three PR-sized chunks if you prefer incremental review:

1. **Foundation** — types, data, styles, html.js, ThemeContext, Layout + Hero + index page (visible first render)
2. **Home complete** — About, Experience, Skills, FeaturedProjects
3. **Projects + 404** — ProjectCard/Grid, both listing pages, 404, final typecheck + build
