# debugdj.github.io

Personal portfolio of **Darren Cooper Jr.**: Frontend Developer, Technical Support Specialist, and Cybersecurity student.

**Live site:** https://debugdj.github.io/

A one-page React site that presents my frontend work alongside three years of technical support experience at Apple and Intuit. It is a static site hosted on GitHub Pages and runs without a build step.

---

## Contents

- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Design system](#design-system)
- [Accessibility](#accessibility)
- [Editing content](#editing-content)
- [Running locally](#running-locally)
- [Deployment](#deployment)
- [Commit history](#commit-history)
- [Credits](#credits)

---

## Tech stack

| Layer | Choice | Notes |
| --- | --- | --- |
| UI | React 18.3.1 | Loaded from esm.sh as native ES modules |
| Templates | htm 3.1.1 | JSX-like tagged templates, so no compile step is needed |
| Module loading | Import map | Maps `react`, `react-dom/client`, and `htm` to pinned CDN URLs |
| Styling | Plain CSS | Custom properties (design tokens), container queries, `:has()` |
| Fonts | Geist, Geist Mono | Google Fonts |
| Hosting | GitHub Pages | Served from the root of `main` |

There is no `package.json`, bundler, or transpiler. The browser runs `app.js` directly.

## Project structure

```
.
├── index.html   Document shell: meta tags, favicon, import map, no-JS fallback
├── styles.css   Design tokens and all styles, in 13 numbered sections
├── app.js       Content data, hooks, and React components
└── README.md
```

### `app.js` layout

1. **Content.** Every piece of copy lives in plain data objects (`NAV_ITEMS`, `PROJECT`, `SKILL_GROUPS`, `EXPERIENCE`, `CONNECTIONS`, and so on), separate from the components.
2. **Hooks.** `useActiveSection`, `useScrollReveal`, `usePrefersReducedMotion`, `useScrolled`.
3. **Shared UI.** `Icon`, `ExternalLink`, `TabList` (accessible tabs), `SectionHeading`.
4. **Sections.** `Header`, `Hero`, `FeaturedProject`, `Skills`, `Experience`, `Education`, `Contact`, `Footer`.
5. **App and mount.**

### `styles.css` layout

Tokens → base → utilities → header → hero and console → sections → featured project and previews → skills → experience timeline → education → contact → footer → motion.

## How it works

### No-build React

`index.html` declares an import map, and `app.js` is loaded with `<script type="module">`:

```html
<script type="importmap">
  {
    "imports": {
      "react": "https://esm.sh/react@18.3.1",
      "react-dom/client": "https://esm.sh/react-dom@18.3.1/client",
      "htm": "https://esm.sh/htm@3.1.1"
    }
  }
</script>
```

Components are written with `htm`, which reads almost exactly like JSX:

| JSX | htm |
| --- | --- |
| `<Card title={t} />` | `` html`<${Card} title=${t} />` `` |
| `<Card>…</Card>` | `` html`<${Card}>…<//>` `` |
| `{items.map(...)}` | `${items.map(...)}` |

An earlier version compiled JSX in the browser with Babel Standalone (about 3 MB). Switching to `htm` removed that download and the runtime compile step.

### Key components

| Component | What it does | Implementation notes |
| --- | --- | --- |
| `Header` | Sticky navigation with an underline that slides to the current section | `IntersectionObserver` watches each section; the indicator is positioned by measuring the active link |
| `HeroConsole` | Interactive **Build / Troubleshoot** panel | Build mode resizes a wireframe and highlights the matching Tailwind class; Troubleshoot mode steps through an example support case |
| `FeaturedProject` | Velora Canary case study | Browser and phone previews are drawn entirely in HTML/CSS and scale with container query units (`cqw`) |
| `Skills` | Three tabbed skill groups | WAI-ARIA tabs pattern with arrow, Home, and End keys; panels share one grid cell so switching never shifts the layout |
| `Experience` | Expandable timeline | Smooth height animation using `grid-template-rows: 0fr → 1fr`, with no height measuring |
| `Education` | Degree and "how it connects" diagram | SVG diagram; hovering a card highlights its line using CSS `:has()` |
| `Contact` | Validated contact form | Inline errors, `aria-invalid` and `aria-describedby`, and focus moves to the first invalid field |

### Contact form and email privacy

The form opens the visitor's email app with a pre-filled draft (`mailto:`). The address is never rendered on the page: it is stored in two parts in `CONTACT` and only joined when someone presses **Send**, which keeps it out of the DOM and away from simple scrapers.

## Design system

| Token | Value | Used for |
| --- | --- | --- |
| Navy | `#0a1222` and scale | Main background and surfaces |
| Paper | `#f4f1ea` | Experience and Education band |
| Electric blue | `#2563ff` / `#88aaff` | Primary actions; the Frontend accent |
| Mint | `#7fd3b3` | Brand dot; the Support accent |
| Coral | `#f0937e` | Errors; the Security accent |

Each discipline keeps the same color everywhere: tabs, the diagram, and connection labels. All text color pairs meet WCAG AA contrast (4.5:1 or higher).

## Accessibility

- Semantic landmarks, a logical heading order, and a skip link
- Keyboard support throughout: tabs use arrow keys, timeline items are real buttons with `aria-expanded`
- Visible focus states on every interactive element
- `prefers-reduced-motion` turns off scroll reveals, entrance animations, and the auto-playing troubleshoot demo
- Decorative previews are hidden from screen readers and have a text description instead
- Responsive layouts tested from 320px to 1280px wide

## Editing content

Almost everything you'd want to change is data at the top of `app.js` (section 1). For example, adding a skill:

```js
{ name: "Vue", note: "Component-based UIs with the Composition API" },
```

Colors, spacing, and fonts are CSS custom properties at the top of `styles.css`.

## Running locally

ES modules don't load from `file://`, so serve the folder over HTTP:

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Deployment

GitHub Pages serves the root of `main`. Push to `main` and the site rebuilds in about a minute. Hard-refresh (Cmd+Shift+R) to bypass the browser cache.

## Commit history

| Commit | Date | Summary | Technical details |
| --- | --- | --- | --- |
| `c0288fb` | 2026-07-24 | Initial static portfolio | Plain HTML/CSS page: hero, AppleCare and TurboTax experience, a four-area technical toolkit, and education |
| `cd59db1` | 2026-07-24 | Redesign portfolio with React | Moved rendering into `app.js` with React; visual resume layout, interactive skill modules, animated skill bars, responsive styles |
| `ad6b1dc` | 2026-07-24 | Split into components | Added `Header`, an expandable `Experience` accordion (`useState`), and a `Skills` grid |
| `b28db86` | 2026-07-24 | Add contact form | New `Contact` component with a submitted / thank-you state |
| `55b1b38` | 2026-07-25 | Reconstructed contact form | Switched submission to a pre-filled `mailto:` draft |
| `6c51e2e` | 2026-09-25 | Expand development experience | Added a web development section; clarified the cybersecurity focus |
| `4756056` | 2026-09-25 | Merge PR #1 | Merged the development-experience update |
| `1cd175a` | 2026-11-08 | Showcase frontend project | Added Velora Canary as the featured project; updated headline and metadata for frontend roles |
| `9e440e7` | 2026-11-29 | Interactive one-page redesign | Rebuilt as a component-based React page with `htm` and no build step. Added sticky nav with an active-section indicator, Build/Troubleshoot hero console, CSS-drawn Velora previews, tabbed skills, expandable timeline, education diagram, a validated contact form with the address kept off the page, reduced-motion support, and layouts down to 320px |
| — | 2026-12-01 | Add README | This document |

## Credits

Portfolio by **Darren Cooper Jr.** Content, career history, and the Velora Canary project are my own work.

**AI assistance.** For the November 2026 redesign I used Claude (Anthropic) as an AI coding assistant. I set the requirements and design direction (sections, color palette, accessibility goals, and the no-build constraint for GitHub Pages), supplied the content, and directed each round of changes. Claude helped implement the components and styles, debug layout issues, and run QA across screen sizes and keyboard use. I reviewed the results and made the final calls, including the brand mark, the hero layout, and how the contact email is handled.

Velora Canary preview artwork is a CSS recreation of my own project, [velora-canary.vercel.app](https://velora-canary.vercel.app/).
