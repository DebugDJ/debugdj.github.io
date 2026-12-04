/**
 * Darren Cooper Jr. — portfolio
 * ---------------------------------------------------------------------------
 * React 18 rendered with `htm` (JSX-like tagged templates) and loaded as native
 * ES modules through the import map in index.html. There is no build step:
 * edit this file, commit, and GitHub Pages serves it as-is.
 *
 * htm quick reference (if you know JSX, you know this):
 *   JSX  <Card title={t} />      htm  <${Card} title=${t} />
 *   JSX  <Card>…</Card>          htm  <${Card}>…<//>
 *   JSX  {items.map(...)}        htm  ${items.map(...)}
 *
 * File map
 *   1. Content     – every piece of copy lives here
 *   2. Hooks       – active section, scroll reveal, reduced motion
 *   3. Shared UI   – icons, tabs, section headings, links
 *   4. Sections    – Header, Hero, Work, Skills, Experience, Education, Contact, Footer
 *   5. App + mount
 */

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import htm from "htm";

const html = htm.bind(React.createElement);
const Fragment = React.Fragment;

/* ==========================================================================
   1. Content
   ========================================================================== */

const LINKS = {
  github: "https://github.com/debugdj",
  velora: "https://velora-canary.vercel.app/",
};

/*
 * The contact form opens the visitor's email app with a pre-filled draft (mailto:).
 * The address is stored in two pieces and only joined when someone presses Send, so
 * it never appears on the page and simple scrapers can't lift it from the source.
 * (Once the draft opens, the visitor's email app shows it in the "To:" line.)
 */
const CONTACT = {
  user: "dncrjr",
  domain: "gmail.com",
};

const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// "top" is the hero. It is observed so the nav indicator clears when you scroll back up.
const SECTION_IDS = ["top", ...NAV_ITEMS.map((item) => item.id)];

const HERO_FACTS = [
  { label: "Now", value: "B.S. Software Engineering, WGU (in progress)" },
  { label: "2022 – 2024", value: "AppleCare Tier 2 Advisor, Apple" },
  { label: "2021 – 2022", value: "TurboTax Product Support Expert, Intuit" },
];

const VIEWPORTS = [
  { id: "desktop", label: "Desktop", width: 1280, columns: 3, token: "lg:grid-cols-3" },
  { id: "tablet", label: "Tablet", width: 768, columns: 2, token: "md:grid-cols-2" },
  { id: "mobile", label: "Mobile", width: 390, columns: 1, token: "grid-cols-1" },
];

const CASE_STEPS = [
  { label: "Verify identity and account status", note: "verified" },
  { label: "Check MFA and trusted devices", note: "old phone still trusted" },
  { label: "Review recent account changes", note: "reset 2 days ago" },
  { label: "Remove stale device, sign in again", note: "session refreshed" },
  { label: "Confirm sync, document root cause", note: "notes filed" },
];

const PROJECT = {
  name: "Velora Canary",
  subtitle: "Luxe Body & Wellness Concierge",
  kicker: "Design + frontend development",
  url: LINKS.velora,
  displayUrl: "velora-canary.vercel.app",
  summary:
    "A responsive website for Luxe Body & Wellness, a recovery and wellness service in New Jersey. It explains clinical, daily-living, and post-surgery options in plain language, then guides each visitor to a clear next step.",
  built: [
    "A three-question guide that points visitors to the services they need",
    "A service catalog grouped by need, with expandable categories",
    "A four-stage recovery path showing where each service fits",
    "Intake and inquiry flows, plus account and portal UI foundations",
    "Responsive, accessible layouts from small phones to wide desktops",
  ],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
};

const SKILL_GROUPS = [
  {
    id: "frontend",
    label: "Frontend",
    accent: "blue",
    title: "Interfaces that hold up on every screen.",
    summary:
      "I build component-based UIs in React and Next.js, typed with TypeScript and styled with Tailwind. I start mobile-first and make sure everything works with a keyboard, not just a mouse.",
    proof: "Velora Canary and this portfolio",
    items: [
      { name: "React", note: "Components, hooks, and state that stays readable" },
      { name: "Next.js", note: "Routing, layouts, and deployment on Vercel" },
      { name: "TypeScript", note: "Typed props and data, so bugs surface early" },
      { name: "JavaScript", note: "Modern ES modules, DOM APIs, async code" },
      { name: "Tailwind CSS", note: "Utility-first styling with consistent tokens" },
      { name: "Responsive design", note: "Mobile-first layouts that adapt at every width" },
      { name: "Git", note: "Branches, clean commits, and GitHub workflows" },
      { name: "Supabase & Vercel", note: "Backend services and hosting behind Velora" },
    ],
  },
  {
    id: "support",
    label: "Support Systems",
    accent: "mint",
    title: "Three years solving real problems for real users.",
    summary:
      "At Apple and Intuit I owned cases from first contact to root cause, wrote documentation the next advisor could act on, and explained technical fixes in plain language.",
    proof: "AppleCare Tier 2 · TurboTax Product Support",
    items: [
      { name: "macOS", note: "System, account, and sync troubleshooting" },
      { name: "iOS & iPadOS", note: "Activation, iCloud, and Apple ID issues" },
      { name: "Windows", note: "Install, update, and compatibility problems" },
      { name: "SaaS support", note: "Login, licensing, and browser issues in TurboTax" },
      { name: "Salesforce", note: "Case documentation and customer history" },
      { name: "ServiceNow", note: "Ticketing and incident workflows" },
      { name: "Remote support", note: "Screen sharing and guided fixes with TeamViewer" },
      { name: "Microsoft 365, Teams & Slack", note: "Everyday collaboration and handoffs" },
      { name: "Root-cause analysis", note: "Finding why it broke, not just a workaround" },
      { name: "Knowledge base", note: "Updating internal articles after product changes" },
    ],
  },
  {
    id: "engineering",
    label: "Systems & Engineering",
    accent: "coral",
    title: "The systems thinking behind reliable software.",
    summary:
      "My AppleCare work built a practical debugging foundation. The Software Engineering track at WGU is strengthening the programming and systems knowledge behind the products I build.",
    proof: "B.S. Software Engineering (WGU) · AppleCare",
    items: [
      { name: "JavaScript", note: "Modern language features, browser APIs, and application logic" },
      { name: "Python", note: "Programming fundamentals through coursework" },
      { name: "Debugging", note: "Isolating symptoms, reproducing issues, and documenting findings" },
      { name: "TCP/IP", note: "How traffic moves, and where it gets stuck" },
      { name: "DNS & DHCP", note: "Name resolution and address-assignment problems" },
      { name: "Authentication", note: "Sign-in failures, sessions, and credentials" },
      { name: "MFA & account recovery", note: "Trusted devices, verification codes, and access restoration" },
      { name: "Wi-Fi diagnostics", note: "Separating device issues from network issues" },
    ],
  },
];

const EXPERIENCE = [
  {
    id: "apple",
    company: "Apple Inc.",
    title: "AppleCare Tier 2 Advisor",
    start: "2022-06",
    end: "2024-03",
    startLabel: "Jun 2022",
    endLabel: "Mar 2024",
    summary: "Promoted from Tier 1 based on technical performance and customer support excellence.",
    points: [
      "Diagnosed complex macOS, iOS, Apple ID, iCloud, MFA, activation, synchronization, and authentication issues.",
      "Owned cases from intake through resolution, performed root-cause analysis, and wrote detailed escalation documentation.",
      "Maintained 90%+ CSAT and 95%+ QA while meeting productivity and service-level expectations.",
    ],
    tags: ["macOS", "iOS", "Apple ID", "iCloud", "MFA", "Escalations"],
  },
  {
    id: "intuit",
    company: "Intuit",
    title: "TurboTax Product Support Expert",
    start: "2021-02",
    end: "2022-04",
    startLabel: "Feb 2021",
    endLabel: "Apr 2022",
    summary: "Remote support for customers using sensitive financial software on Windows and macOS.",
    points: [
      "Resolved installation, update, licensing, login, browser-compatibility, and application-functionality issues.",
      "Used remote support and screen sharing to explain technical steps in plain language.",
      "Documented cases in Salesforce and updated internal knowledge-base content after product changes.",
    ],
    tags: ["Windows", "macOS", "Salesforce", "Remote support", "Knowledge base"],
  },
];

const DISCIPLINES = {
  frontend: { label: "Frontend", accent: "blue", icon: "code", x: 72, y: 62 },
  support: { label: "Support", accent: "mint", icon: "lifebuoy", x: 288, y: 62 },
  engineering: { label: "Engineering", accent: "coral", icon: "code", x: 180, y: 196 },
};

const CONNECTIONS = [
  {
    id: "engineering-frontend",
    from: "engineering",
    to: "frontend",
    title: "Software foundations behind clean interfaces",
    text: "The Software Engineering track strengthens how I approach components, state, validation, and maintainable code.",
  },
  {
    id: "engineering-support",
    from: "engineering",
    to: "support",
    title: "Debugging from symptoms to systems",
    text: "Support taught me to isolate problems from real user symptoms. Engineering coursework gives that process a stronger technical foundation.",
  },
  {
    id: "support-frontend",
    from: "support",
    to: "frontend",
    title: "Designing for the moment people get stuck",
    text: "Support showed me where software loses people: vague errors, dead ends, no way back. I design those states up front.",
  },
];

/* ==========================================================================
   2. Hooks
   ========================================================================== */

function usePrefersReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

/** Returns the id of the section currently crossing the middle of the viewport. */
function useActiveSection(ids) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));

    // On tall screens the last section may never reach the middle, so mark it at the bottom.
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) setActiveId(ids[ids.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);

  return activeId;
}

/** Fades in elements marked with `data-reveal` the first time they scroll into view. */
function useScrollReveal(reducedMotion) {
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      root.classList.remove("can-reveal");
      return undefined;
    }

    root.classList.add("can-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.revealed = "true";
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reducedMotion]);
}

/* ==========================================================================
   3. Shared UI
   ========================================================================== */

const ICON_PATHS = {
  arrowRight: html`<path d="M5 12h14M13 6l6 6-6 6" />`,
  arrowUpRight: html`<path d="M7 17 17 7M8 7h9v9" />`,
  arrowUp: html`<path d="M12 19V5M6 11l6-6 6 6" />`,
  check: html`<path d="m5 12.5 4.5 4.5L19 7.5" />`,
  chevron: html`<path d="m6 9 6 6 6-6" />`,
  menu: html`<path d="M4 7h16M4 12h16M4 17h16" />`,
  close: html`<path d="M6 6l12 12M18 6 6 18" />`,
  code: html`<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />`,
  lifebuoy: html`<g><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="m5.7 5.7 3.8 3.8M14.5 14.5l3.8 3.8M14.5 9.5l3.8-3.8M5.7 18.3l3.8-3.8" /></g>`,
  shield: html`<g><path d="M12 3 5 6v5.5c0 4.3 2.9 8 7 9.5 4.1-1.5 7-5.2 7-9.5V6l-7-3Z" /><path d="m9 12 2.2 2.2L15.5 10" /></g>`,
  lock: html`<g><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></g>`,
  mail: html`<g><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></g>`,
  alert: html`<g><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></g>`,
  replay: html`<g><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4.5h4.5" /></g>`,
};

const GITHUB_PATH =
  "M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z";

function Icon({ name, size = 16, className = "icon" }) {
  if (name === "github") {
    return html`
      <svg className=${className} width=${size} height=${size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d=${GITHUB_PATH} />
      </svg>`;
  }
  return html`
    <svg
      className=${className}
      width=${size}
      height=${size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      ${ICON_PATHS[name]}
    </svg>`;
}

function ExternalLink({ href, className, children }) {
  return html`
    <a href=${href} className=${className} target="_blank" rel="noopener noreferrer">
      ${children}<span className="sr-only"> (opens in a new tab)</span>
    </a>`;
}

/** Accessible tabs: arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
function TabList({ label, tabs, activeId, onChange, idPrefix, className = "" }) {
  const tabRefs = useRef({});

  const onKeyDown = (event) => {
    const index = tabs.findIndex((tab) => tab.id === activeId);
    const targets = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = tabs[(targets[event.key] + tabs.length) % tabs.length];
    onChange(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return html`
    <div role="tablist" aria-label=${label} className=${className} onKeyDown=${onKeyDown}>
      ${tabs.map(
        (tab) => html`
          <button
            key=${tab.id}
            ref=${(el) => (tabRefs.current[tab.id] = el)}
            type="button"
            role="tab"
            id=${`${idPrefix}-tab-${tab.id}`}
            className="tab"
            data-accent=${tab.accent}
            aria-selected=${tab.id === activeId}
            aria-controls=${`${idPrefix}-panel-${tab.id}`}
            tabIndex=${tab.id === activeId ? 0 : -1}
            onClick=${() => onChange(tab.id)}
          >
            ${tab.content}
          </button>
        `
      )}
    </div>`;
}

function SectionHeading({ index, label, title, titleId, intro, stacked = false }) {
  return html`
    <div className=${`section-head${stacked ? " section-head--stacked" : ""}`} data-reveal>
      <p className="section-label"><span className="section-index">${index}</span>${label}</p>
      <h2 id=${titleId} className="section-title">${title}</h2>
      ${intro ? html`<p className="section-intro">${intro}</p>` : null}
    </div>`;
}

/* ==========================================================================
   4. Sections
   ========================================================================== */

/* ---------- Header ---------- */

/** Name with a mint status-light mark. The header version adds your titles underneath. */
function Brand({ withRole = false }) {
  return html`
    <a className="brand" href="#top">
      <span className="brand-dot" aria-hidden="true"></span>
      <span className="brand-text">
        <span className="brand-name">Darren Cooper Jr.</span>
        ${withRole
          ? html`
              <${Fragment}>
                <span className="brand-role brand-role--full">Frontend Developer · Technical Support Specialist</span>
                <span className="brand-role brand-role--short">Frontend · Technical Support</span>
              <//>
            `
          : null}
      </span>
    </a>`;
}

function Header({ activeId }) {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const trackRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Slide the underline beneath the active link.
  useLayoutEffect(() => {
    const update = () => {
      const label = trackRef.current?.querySelector(`a[href="#${activeId}"] .nav-text`);
      if (!label || !label.offsetWidth) {
        setIndicator((current) => ({ ...current, visible: false }));
        return;
      }
      setIndicator({ left: label.offsetLeft, width: label.offsetWidth, visible: true });
    };
    update();
    document.fonts?.ready.then(update);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeId]);

  // Close the mobile menu with Escape, or when the screen grows to desktop width.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const desktop = window.matchMedia("(min-width: 860px)");
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onResize = () => desktop.matches && setMenuOpen(false);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const renderLinks = (onNavigate) =>
    NAV_ITEMS.map(
      (item, index) => html`
        <li key=${item.id}>
          <a
            href=${`#${item.id}`}
            className="nav-link"
            aria-current=${activeId === item.id ? "true" : undefined}
            onClick=${onNavigate}
          >
            <span className="nav-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            <span className="nav-text">${item.label}</span>
          </a>
        </li>
      `
    );

  return html`
    <header className=${`site-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <${Brand} withRole />

        <nav className="site-nav" aria-label="Primary">
          <div className="nav-track" ref=${trackRef}>
            <ul className="nav-list">${renderLinks()}</ul>
            <span
              className="nav-indicator"
              aria-hidden="true"
              style=${{
                width: `${indicator.width}px`,
                transform: `translateX(${indicator.left}px)`,
                opacity: indicator.visible ? 1 : 0,
              }}
            ></span>
          </div>
        </nav>

        <${ExternalLink} href=${LINKS.github} className="icon-link">
          <${Icon} name="github" size=${18} />
          <span className="sr-only">GitHub profile</span>
        <//>

        <button
          ref=${menuButtonRef}
          type="button"
          className="menu-button"
          aria-expanded=${menuOpen}
          aria-controls="mobile-menu"
          onClick=${() => setMenuOpen((open) => !open)}
        >
          <${Icon} name=${menuOpen ? "close" : "menu"} size=${18} />
          <span className="menu-label">${menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden=${!menuOpen}>
        <nav className="shell" aria-label="Primary (mobile)">
          <ul>
            ${renderLinks(() => setMenuOpen(false))}
            <li>
              <${ExternalLink} href=${LINKS.github} className="nav-link nav-link--external">
                <${Icon} name="github" size=${16} /><span className="nav-text">GitHub</span>
              <//>
            </li>
          </ul>
        </nav>
      </div>
    </header>`;
}

/* ---------- Hero ---------- */

function Hero() {
  return html`
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            I build <span className="hero-accent">responsive</span> frontend experiences<span className="hero-title-soft">${" "}— and I know what users need when things break.</span>
          </h1>

          <p className="hero-lead">
            React, Next.js, and TypeScript on the frontend. Three years of technical support at Apple and Intuit behind it. I'm pursuing Software Engineering at WGU.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              See featured project <${Icon} name="arrowRight" className="icon icon-nudge" />
            </a>
            <a className="btn btn-secondary" href="#contact">Get in touch</a>
          </div>

          <dl className="hero-facts">
            ${HERO_FACTS.map(
              (fact) => html`
                <div key=${fact.label}>
                  <dt>${fact.label}</dt>
                  <dd>${fact.value}</dd>
                </div>
              `
            )}
          </dl>
        </div>

        <${HeroConsole} />
      </div>
    </section>`;
}

const CONSOLE_TABS = [
  { id: "build", label: "Build", icon: "code" },
  { id: "troubleshoot", label: "Troubleshoot", icon: "lifebuoy" },
];

function HeroConsole() {
  const [mode, setMode] = useState("build");
  const tabs = CONSOLE_TABS.map((tab) => ({
    id: tab.id,
    content: html`<${Fragment}><${Icon} name=${tab.icon} size=${15} />${tab.label}<//>`,
  }));

  return html`
    <div className="hero-visual">
      <div className="console">
        <div className="console-bar">
          <span className="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span className="console-title" aria-hidden="true">~/debugdj</span>
          <${TabList}
            label="Workspace mode"
            tabs=${tabs}
            activeId=${mode}
            onChange=${setMode}
            idPrefix="console"
            className="console-tabs"
          />
        </div>

        <div className="console-panels">
          <div
            role="tabpanel"
            id="console-panel-build"
            aria-labelledby="console-tab-build"
            className="console-panel"
            data-active=${mode === "build"}
          >
            <${BuildPanel} />
          </div>
          <div
            role="tabpanel"
            id="console-panel-troubleshoot"
            aria-labelledby="console-tab-troubleshoot"
            className="console-panel"
            data-active=${mode === "troubleshoot"}
          >
            <${TroubleshootPanel} active=${mode === "troubleshoot"} />
          </div>
        </div>
      </div>
      <p className="console-caption">Interactive: switch modes or change the preview width.</p>
    </div>`;
}

function BuildPanel() {
  const [viewportId, setViewportId] = useState("desktop");
  const viewport = VIEWPORTS.find((item) => item.id === viewportId);
  const mobileFirstOrder = [...VIEWPORTS].reverse();

  return html`
    <div className="build">
      <div className="build-toolbar">
        <span className="mono-label">Viewport</span>
        <div className="segmented" role="group" aria-label="Preview width">
          ${VIEWPORTS.map(
            (item) => html`
              <button
                key=${item.id}
                type="button"
                aria-pressed=${item.id === viewportId}
                onClick=${() => setViewportId(item.id)}
              >
                ${item.label}
              </button>
            `
          )}
        </div>
      </div>

      <div className="build-stage" aria-hidden="true">
        <div className="wf" data-viewport=${viewport.id}>
          <div className="wf-nav">
            <span className="wf-logo"></span>
            <span className="wf-links"><i></i><i></i><i></i><i className="wf-burger"></i></span>
          </div>
          <div className="wf-hero">
            <i className="wf-line wf-line--lg"></i>
            <i className="wf-line wf-line--md"></i>
            <i className="wf-btn"></i>
          </div>
          <div className="wf-grid">
            ${["blue", "mint", "coral"].map(
              (accent) => html`<div key=${accent} className="wf-card" data-accent=${accent}><i></i><i></i><i></i></div>`
            )}
          </div>
          <div className="wf-band"><i></i><i></i></div>
        </div>
      </div>

      <p className="build-meta" aria-live="polite">
        <span>${viewport.label} preview · ${viewport.width}px</span>
        <span>${viewport.columns} ${viewport.columns === 1 ? "column" : "columns"}</span>
      </p>

      <code className="build-code">
        <span className="tok-tag">${"<ul"}</span> <span className="tok-attr">className</span>=<span className="tok-str">"grid ${mobileFirstOrder.map(
          (item) => html`<span key=${item.id} className=${`tok-class${item.id === viewportId ? " is-active" : ""}`}>${item.token}</span>`
        )} gap-4"</span><span className="tok-tag">${">"}</span>
      </code>
    </div>`;
}

function TroubleshootPanel({ active }) {
  const reducedMotion = usePrefersReducedMotion();
  const total = CASE_STEPS.length;
  const [progress, setProgress] = useState(0);
  const [runId, setRunId] = useState(0);
  const lastRun = useRef(-1);

  // Step through the checklist the first time the panel opens, and on Replay.
  useEffect(() => {
    if (!active || lastRun.current === runId) return undefined;
    lastRun.current = runId;

    if (reducedMotion) {
      setProgress(total);
      return undefined;
    }

    let step = 0;
    setProgress(0);
    const timer = window.setInterval(() => {
      step += 1;
      setProgress(step);
      if (step >= total) window.clearInterval(timer);
    }, 650);

    return () => {
      window.clearInterval(timer);
      if (step < total) lastRun.current = -1; // finish the run next time the panel opens
    };
  }, [active, runId, reducedMotion, total]);

  const resolved = progress >= total;

  return html`
    <div className="case">
      <div className="case-head">
        <div>
          <p className="mono-label">Example case</p>
          <p className="case-title">Can't sign in on a new phone</p>
        </div>
        <span className="case-badge" data-state=${resolved ? "resolved" : "open"}>
          ${resolved ? "Resolved" : "Investigating"}
        </span>
      </div>

      <ol className="case-steps">
        ${CASE_STEPS.map((step, index) => {
          const state = index < progress ? "done" : index === progress ? "running" : "queued";
          const srState = { done: "Done:", running: "In progress:", queued: "Pending:" }[state];
          return html`
            <li key=${step.label} className="case-step" data-state=${state}>
              <span className="case-icon" aria-hidden="true">
                ${state === "done" ? html`<${Icon} name="check" size=${12} />` : null}
              </span>
              <span className="case-label"><span className="sr-only">${srState} </span>${step.label}</span>
              <span className="case-note">${state === "done" ? step.note : state === "running" ? "checking…" : ""}</span>
            </li>
          `;
        })}
      </ol>

      <div className="case-foot">
        <p className="case-status" role="status">
          ${resolved ? "Root cause found and documented." : "Working through the checklist…"}
        </p>
        <button type="button" className="text-btn" onClick=${() => setRunId((id) => id + 1)}>
          <${Icon} name="replay" size=${15} /> Replay
        </button>
      </div>
    </div>`;
}

/* ---------- Featured project ---------- */

function FeaturedProject() {
  return html`
    <section id="work" className="section section-work" aria-labelledby="work-title">
      <div className="shell">
        <${SectionHeading}
          index="01"
          label="Featured project"
          titleId="work-title"
          title="A real product, designed and built end to end."
          intro="Velora Canary is the clearest example of how I work: plain-language content, guided paths instead of dead ends, and layouts that hold up on any screen."
        />

        <article className="project" aria-labelledby="project-name">
          <figure className="project-figure" data-reveal>
            <div className="project-stage" aria-hidden="true">
              <${BrowserPreview} />
              <${PhonePreview} />
            </div>
            <figcaption className="sr-only">
              Illustration of the Velora Canary homepage on desktop and mobile, drawn in HTML and CSS.
            </figcaption>
          </figure>

          <div className="project-body" data-reveal>
            <p className="mono-label project-kicker">${PROJECT.kicker}</p>
            <h3 id="project-name" className="project-name">${PROJECT.name}</h3>
            <p className="project-sub">${PROJECT.subtitle}</p>
            <p className="project-desc">${PROJECT.summary}</p>

            <h4 className="mini-label">What I built</h4>
            <ul className="check-list">
              ${PROJECT.built.map((item) => html`<li key=${item}>${item}</li>`)}
            </ul>

            <h4 className="mini-label">Stack</h4>
            <ul className="tags">
              ${PROJECT.stack.map((item) => html`<li key=${item} className="tag">${item}</li>`)}
            </ul>

            <div className="project-actions">
              <${ExternalLink} href=${PROJECT.url} className="btn btn-primary">
                Visit live site <${Icon} name="arrowUpRight" className="icon icon-lift" />
              <//>
              <span className="project-url">${PROJECT.displayUrl}</span>
            </div>
          </div>
        </article>
      </div>
    </section>`;
}

const VELORA_SERVICES = [
  ["Nursing care and wellness", "Clinical options"],
  ["Daily living assistance", "Help at home"],
  ["Support after surgery", "Transport and supplies"],
];

/** Decorative, code-drawn recreation of the Velora homepage (desktop). */
function BrowserPreview() {
  return html`
    <div className="browser">
      <div className="browser-bar">
        <span className="window-dots window-dots--light"><i></i><i></i><i></i></span>
        <span className="browser-url"><${Icon} name="lock" size=${11} />${PROJECT.displayUrl}</span>
        <span className="browser-spacer"></span>
      </div>
      <div className="browser-view">
        <div className="vl">
          <div className="vl-nav">
            <span className="vl-logo">L</span>
            <span className="vl-brand"><b>Luxe Body</b><small>& Wellness</small></span>
            <span className="vl-links">
              <span>About</span><span>Services</span><span>Recovery path</span><span>How to begin</span><span>FAQ</span>
            </span>
            <span className="vl-btn vl-btn--ghost">General inquiry</span>
            <span className="vl-btn">New patient intake ↗</span>
          </div>
          <div className="vl-hero">
            <div className="vl-copy">
              <span className="vl-kicker">Luxe Body & Wellness · New Jersey</span>
              <span className="vl-title">Recovery care, and help with the details around it.</span>
              <span className="vl-text">
                Explore clinical and wellness services, daily living assistance, and help after surgery.
              </span>
              <span className="vl-actions">
                <span className="vl-btn">Explore services →</span>
                <span className="vl-btn vl-btn--ghost">Find your starting point</span>
              </span>
            </div>
            <div className="vl-art">
              <span className="vl-arch"><span className="vl-sun"></span></span>
              <span className="vl-card">
                <span className="vl-card-head">Services and support <em>NJ</em></span>
                ${VELORA_SERVICES.map(
                  ([title, sub]) => html`
                    <span key=${title} className="vl-row">
                      <span className="vl-row-icon"></span>
                      <span><b>${title}</b><small>${sub}</small></span>
                      <span className="vl-row-arrow">→</span>
                    </span>
                  `
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

/** Decorative, code-drawn recreation of the Velora homepage (mobile). */
function PhonePreview() {
  return html`
    <div className="phone">
      <div className="phone-screen">
        <div className="pv-status"><span className="pv-island"></span></div>
        <div className="pv-nav">
          <span className="pv-logo">L</span>
          <span className="pv-menu"></span>
        </div>
        <div className="pv-body">
          <span className="pv-kicker">Luxe Body & Wellness</span>
          <span className="pv-title">Recovery care, and help with the details around it.</span>
          <span className="pv-btn">Explore services →</span>
          <span className="pv-card">
            <span className="pv-card-head">Services and support</span>
            ${VELORA_SERVICES.slice(0, 2).map(
              ([title]) => html`<span key=${title} className="pv-row"><span className="pv-row-icon"></span>${title}</span>`
            )}
          </span>
        </div>
      </div>
    </div>`;
}

/* ---------- Skills ---------- */

function Skills() {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const tabs = SKILL_GROUPS.map((group) => ({
    id: group.id,
    accent: group.accent,
    content: html`
      <${Fragment}>
        <span className="tab-swatch" aria-hidden="true"></span>
        ${group.label}
        <span className="tab-count" aria-hidden="true">${group.items.length}</span>
      <//>`,
  }));

  return html`
    <section id="skills" className="section section-skills" aria-labelledby="skills-title">
      <div className="shell">
        <${SectionHeading}
          index="02"
          label="Skills"
          titleId="skills-title"
          title="Three toolkits, one way of working."
          intro="I build the interface, I know how it fails for real people, and I bring a software-engineering mindset to the systems underneath it. Pick an area to see the details."
        />

        <div className="skills" data-reveal>
          <${TabList}
            label="Skill areas"
            tabs=${tabs}
            activeId=${activeId}
            onChange=${setActiveId}
            idPrefix="skills"
            className="skills-tabs"
          />

          <div className="skills-panels">
            ${SKILL_GROUPS.map(
              (group) => html`
                <div
                  key=${group.id}
                  role="tabpanel"
                  id=${`skills-panel-${group.id}`}
                  aria-labelledby=${`skills-tab-${group.id}`}
                  className="skills-panel"
                  data-active=${group.id === activeId}
                  data-accent=${group.accent}
                  tabIndex=${group.id === activeId ? 0 : -1}
                >
                  <div className="skills-summary">
                    <h3>${group.title}</h3>
                    <p>${group.summary}</p>
                    <p className="skills-proof"><span>Where I've used it</span>${group.proof}</p>
                  </div>
                  <ul className="skill-grid">
                    ${group.items.map(
                      (item, index) => html`
                        <li key=${item.name} className="skill" style=${{ "--i": index }}>
                          <span className="skill-name">${item.name}</span>
                          <span className="skill-note">${item.note}</span>
                        </li>
                      `
                    )}
                  </ul>
                </div>
              `
            )}
          </div>
        </div>
      </div>
    </section>`;
}

/* ---------- Experience ---------- */

function Experience() {
  const [openIds, setOpenIds] = useState(() => new Set([EXPERIENCE[0].id]));

  const toggle = (id) =>
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return html`
    <section id="experience" className="section band-paper" aria-labelledby="experience-title">
      <div className="shell">
        <${SectionHeading}
          index="03"
          label="Experience"
          titleId="experience-title"
          title="Support work that taught me how people really use software."
          intro="Before I built interfaces, I helped people get through them: on the phone, over screen share, and in case notes written for the next advisor."
        />

        <ol className="timeline">
          ${EXPERIENCE.map(
            (role) => html`
              <${ExperienceItem}
                key=${role.id}
                role=${role}
                isOpen=${openIds.has(role.id)}
                onToggle=${() => toggle(role.id)}
              />
            `
          )}
        </ol>
      </div>
    </section>`;
}

function ExperienceItem({ role, isOpen, onToggle }) {
  const buttonId = `${role.id}-toggle`;
  const panelId = `${role.id}-details`;

  return html`
    <li className=${`tl-item${isOpen ? " is-open" : ""}`} data-reveal>
      <p className="tl-dates">
        <time dateTime=${role.start}>${role.startLabel}</time> – <time dateTime=${role.end}>${role.endLabel}</time>
      </p>
      <span className="tl-marker" aria-hidden="true"></span>

      <div className="tl-body">
        <h3 className="tl-heading">
          <button
            id=${buttonId}
            type="button"
            className="tl-toggle"
            aria-expanded=${isOpen}
            aria-controls=${panelId}
            onClick=${onToggle}
          >
            <span className="tl-company">${role.company}</span>
            <span className="tl-role">${role.title}</span>
            <span className="tl-chevron" aria-hidden="true"><${Icon} name="chevron" size=${18} /></span>
          </button>
        </h3>
        <p className="tl-summary">${role.summary}</p>

        <div id=${panelId} className="tl-panel" role="region" aria-labelledby=${buttonId}>
          <div className="tl-panel-inner">
            <ul className="tl-points">
              ${role.points.map((point) => html`<li key=${point}>${point}</li>`)}
            </ul>
            <ul className="tags tl-tags" aria-label="Tools and topics">
              ${role.tags.map((tag) => html`<li key=${tag} className="tag">${tag}</li>`)}
            </ul>
          </div>
        </div>
      </div>
    </li>`;
}

/* ---------- Education & focus ---------- */

function Education() {
  return html`
    <section id="education" className="section band-paper band-paper--deep" aria-labelledby="education-title">
      <div className="shell edu">
        <${SectionHeading}
          index="04"
          label="Education & current focus"
          titleId="education-title"
          title="Studying software engineering, and applying it in every project."
          intro="My degree connects the frontend work I build today with the technical support experience I bring from real customer problems."
        />

        <div className="edu-grid">
          <article className="degree" data-reveal>
            <p className="degree-status"><span className="status-dot" aria-hidden="true"></span>In progress</p>
            <h3 className="degree-title">B.S. Software Engineering</h3>
            <p className="degree-school">Western Governors University</p>
            <p className="degree-meta">Millcreek, UT</p>
            <div className="degree-focus">
              <p className="mini-label">Current focus</p>
              <p>
                Strengthening programming and software-development foundations while building responsive, production-style frontend projects.
              </p>
            </div>
          </article>

          <div className="diagram-card" data-reveal>
            <p className="mono-label diagram-label">How it connects</p>
            <${ConnectionDiagram} />
          </div>
        </div>

        <ul className="connect-list" data-reveal>
          ${CONNECTIONS.map(
            (connection) => html`
              <li key=${connection.id} className="connect-item" data-edge=${connection.id}>
                <p className="connect-path">
                  <span data-accent=${DISCIPLINES[connection.from].accent}>${DISCIPLINES[connection.from].label}</span>
                  <${Icon} name="arrowRight" size=${14} />
                  <span data-accent=${DISCIPLINES[connection.to].accent}>${DISCIPLINES[connection.to].label}</span>
                </p>
                <h3>${connection.title}</h3>
                <p>${connection.text}</p>
              </li>
            `
          )}
        </ul>
      </div>
    </section>`;
}

function ConnectionDiagram() {
  return html`
    <svg className="diagram" viewBox="0 0 360 260" role="img" aria-labelledby="diagram-title">
      <title id="diagram-title">Frontend development, technical support, and software engineering each connect to the other two.</title>
      ${CONNECTIONS.map((connection) => {
        const a = DISCIPLINES[connection.from];
        const b = DISCIPLINES[connection.to];
        return html`<line key=${connection.id} className="edge" data-edge=${connection.id} x1=${a.x} y1=${a.y} x2=${b.x} y2=${b.y} />`;
      })}
      ${Object.entries(DISCIPLINES).map(
        ([id, node]) => html`
          <g key=${id} className="node" data-accent=${node.accent} transform=${`translate(${node.x} ${node.y})`}>
            <circle r="32" />
            <svg
              x="-12"
              y="-12"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="node-icon"
            >
              ${ICON_PATHS[node.icon]}
            </svg>
            <text y="54" textAnchor="middle">${node.label}</text>
          </g>
        `
      )}
    </svg>`;
}

/* ---------- Contact ---------- */

const FIELD_NAMES = ["name", "email", "message"];
const MESSAGE_MIN = 20;
const MESSAGE_MAX = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY_FORM = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Your name should be at least 2 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "That email address looks incomplete. Check for typos.";

  if (!message) errors.message = "Please include a short message.";
  else if (message.length < MESSAGE_MIN) errors.message = `Add a little more detail (at least ${MESSAGE_MIN} characters).`;
  else if (message.length > MESSAGE_MAX) errors.message = `Please keep it under ${MESSAGE_MAX} characters.`;

  return errors;
}

const STATUS_COPY = {
  invalid: { tone: "error", title: "A few fields need attention.", text: "Fix the highlighted fields and try again." },
  sending: { tone: "info", title: "Opening your email app…" },
  sent: {
    tone: "success",
    title: "Your email app should now have a draft ready.",
    text: "Review it and hit send. If nothing opened, your device may not have an email app set up. You can also reach me through GitHub.",
  },
};

function buildMailto({ name, email, message }) {
  const address = `${CONTACT.user}@${CONTACT.domain}`;
  const subject = `Portfolio message from ${name.trim()}`;
  const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Field({ name, label, as = "input", value, error, touched, hint, aside, onChange, onBlur, ...inputProps }) {
  const id = `contact-${name}`;
  const showError = Boolean(touched && error);
  const isValid = Boolean(touched && !error);
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = showError ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const Control = as;

  return html`
    <div className=${`field${showError ? " has-error" : ""}${isValid ? " is-valid" : ""}`}>
      <label htmlFor=${id}>${label}</label>
      <${Control}
        id=${id}
        name=${name}
        className="input"
        value=${value}
        onChange=${onChange}
        onBlur=${onBlur}
        required
        aria-invalid=${showError}
        aria-describedby=${describedBy}
        ...${inputProps}
      />
      ${hint || aside
        ? html`<div className="field-meta"><span id=${hintId}>${hint}</span>${aside}</div>`
        : null}
      ${showError
        ? html`<p id=${errorId} className="field-error"><${Icon} name="alert" size=${15} />${error}</p>`
        : null}
    </div>`;
}

function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | invalid | sending | sent
  const errors = validate(values);
  const messageLength = values.message.trim().length;

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (status !== "sending") setStatus("idle");
  };

  const onBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (status === "sending") return;

    setTouched({ name: true, email: true, message: true });
    const firstInvalid = FIELD_NAMES.find((name) => errors[name]);
    if (firstInvalid) {
      setStatus("invalid");
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("sending");
    window.location.href = buildMailto(values);
    window.setTimeout(() => setStatus("sent"), 700);
  };

  const statusCopy = STATUS_COPY[status];

  const fieldProps = (name) => ({ name, value: values[name], error: errors[name], touched: touched[name], onChange, onBlur });

  return html`
    <section id="contact" className="section section-contact" aria-labelledby="contact-title">
      <div className="shell contact-grid">
        <div className="contact-aside">
          <${SectionHeading}
            stacked
            index="05"
            label="Contact"
            titleId="contact-title"
            title="Have a frontend or support role in mind?"
            intro="Send a note and I'll get back to you. I'm interested in frontend development, technical support, and roles that combine both."
          />

          <div className="contact-links" data-reveal>
            <${ExternalLink} href=${LINKS.github} className="btn btn-secondary">
              <${Icon} name="github" size=${18} />View my GitHub<${Icon} name="arrowUpRight" className="icon icon-lift" />
            <//>
          </div>
        </div>

        <form className="form-card" noValidate onSubmit=${onSubmit} aria-describedby="form-note" data-reveal>
          <p id="form-note" className="form-note">All fields are required. Sending opens your email app with your message filled in.</p>

          <div className="field-row">
            <${Field} ...${fieldProps("name")} label="Name" type="text" autoComplete="name" />
            <${Field} ...${fieldProps("email")} label="Email" type="email" inputMode="email" autoComplete="email" spellCheck="false" />
          </div>

          <${Field}
            ...${fieldProps("message")}
            as="textarea"
            label="Message"
            rows="6"
            maxLength=${MESSAGE_MAX}
            hint=${`At least ${MESSAGE_MIN} characters.`}
            aside=${html`<span className=${`counter${messageLength > MESSAGE_MAX - 100 ? " is-near" : ""}`} aria-hidden="true">${messageLength} / ${MESSAGE_MAX}</span>`}
          />

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" aria-disabled=${status === "sending"}>
              ${status === "sending"
                ? html`<${Fragment}><span className="spinner" aria-hidden="true"></span>Opening…<//>`
                : html`<${Fragment}>Send message <${Icon} name="arrowRight" className="icon icon-nudge" /><//>`}
            </button>
          </div>

          <div className="form-status-region" role="status" aria-live="polite">
            ${statusCopy
              ? html`
                  <div className="form-status" data-tone=${statusCopy.tone}>
                    <${Icon} name=${statusCopy.tone === "success" ? "check" : statusCopy.tone === "error" ? "alert" : "mail"} size=${18} />
                    <div>
                      <p className="form-status-title">${statusCopy.title}</p>
                      ${statusCopy.text ? html`<p>${statusCopy.text}</p>` : null}
                    </div>
                  </div>
                `
              : null}
          </div>
        </form>
      </div>
    </section>`;
}

/* ---------- Footer ---------- */

function Footer() {
  const year = new Date().getFullYear();

  return html`
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div>
            <${Brand} />
            <p className="footer-tagline">Frontend Developer and Technical Support Specialist. Software Engineering student at WGU.</p>
          </div>

          <nav aria-label="Elsewhere">
            <ul className="footer-links">
              <li><${ExternalLink} href=${LINKS.github}><${Icon} name="github" />GitHub<//></li>
              <li><${ExternalLink} href=${LINKS.velora}><${Icon} name="arrowUpRight" />Velora Canary (live)<//></li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© ${year} Darren Cooper Jr.</p>
          <p>Built with React and htm. No build step, hosted on GitHub Pages.</p>
          <a className="back-top" href="#top">Back to top <${Icon} name="arrowUp" size=${14} /></a>
        </div>
      </div>
    </footer>`;
}

/* ==========================================================================
   5. App + mount
   ========================================================================== */

function App() {
  const activeId = useActiveSection(SECTION_IDS);
  const reducedMotion = usePrefersReducedMotion();
  useScrollReveal(reducedMotion);

  // The page renders after load, so honour a #hash in the URL once content exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return html`
    <${Fragment}>
      <a className="skip-link" href="#main">Skip to content</a>
      <${Header} activeId=${activeId} />
      <main id="main">
        <${Hero} />
        <${FeaturedProject} />
        <${Skills} />
        <${Experience} />
        <${Education} />
        <${Contact} />
      </main>
      <${Footer} />
    <//>`;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
