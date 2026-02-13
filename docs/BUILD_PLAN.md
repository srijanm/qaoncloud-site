# QAonCloud Website — Complete Build Plan & Claude Code Instructions

## Overview

Build a multi-page static marketing website for **QAonCloud**, an AI-accelerated QA testing services company. The design is based on the [Setrex Webflow SaaS Template](https://setrex-saas-template.webflow.io/) — dark theme, modern SaaS aesthetic, with smooth animations, marquees, and polished UI.

### Three Non-Negotiable Priorities

1. **BLAZING FAST** — Target 95+ Lighthouse performance score, sub-1s LCP, <100KB JS bundle
2. **MOBILE-FIRST RESPONSIVE** — Every component designed for 320px first, then scaled up with `md:` and `lg:` prefixes
3. **SETREX-FAITHFUL DESIGN** — Replicate the template's visual patterns, spatial rhythm, and atmospheric effects faithfully using CSS and Lucide icons (no Webflow asset dependencies)

---

## Tech Stack

| Layer | Choice | Why (Performance Reason) |
|-------|--------|--------------------------|
| Framework | **Next.js 14+ (App Router)** | `output: 'export'` = pre-rendered static HTML. Zero server runtime. |
| Styling | **Tailwind CSS 3** | Build-time CSS purging. Zero runtime. Final CSS <15KB gzipped. Mobile-first by default. |
| Animations | **Framer Motion** (`LazyMotion`) | Tree-shakeable. Use `LazyMotion` + `domAnimation` to cut bundle ~50%. Prefer CSS animations where possible. |
| Icons | **Lucide React** | Tree-shakeable — only ships icons actually imported. Replaces all Setrex SVG icon assets. |
| Fonts | **`next/font/google`** | Self-hosted at build time. No external Google Fonts requests. Automatic `font-display: swap`. Zero CLS. |
| Deployment | **Vercel** (from Git) | Edge CDN, Brotli, HTTP/2, immutable caching for hashed assets. |

### Project Init
```bash
npx create-next-app@latest qaoncloud-site --typescript --tailwind --eslint --app --src-dir
cd qaoncloud-site
npm install framer-motion lucide-react
```

### next.config.js
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
}
module.exports = nextConfig
```

---

## STEP 0: Font Identification (Do This First)

The Setrex template uses Google Fonts. Before writing any component code, identify the exact fonts:

```bash
# Fetch Setrex page source and look for font references
curl -sL -A "Mozilla/5.0" "https://setrex-saas-template.webflow.io/" > /tmp/setrex.html
grep -oiP '(font-family|@font-face|googleapis|typekit|woff)' /tmp/setrex.html | sort -u

# Check linked stylesheets
grep -oP 'href="[^"]*\.css[^"]*"' /tmp/setrex.html

# If CSS files found, fetch them and look for font-family
# Replace URL_HERE with actual CSS URLs found above
curl -sL "URL_HERE" | grep -oP 'font-family:[^;]+' | sort -u
```

**Fallback if fonts can't be extracted:** Use `DM Sans` (body) + `Plus Jakarta Sans` (headings). Both are popular in dark SaaS templates and visually close to Setrex.

### Font Loading (Performance-Optimized)
```tsx
// src/app/layout.tsx
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

// Apply to <body>:
<body className={`${dmSans.variable} ${plusJakarta.variable} font-body`}>
```

---

## Brand Identity

| Property | Value |
|----------|-------|
| Primary Color | `#00ACFF` |
| Background | `#0A0A0F` (near-black) |
| Surface/Card | `#111118` (dark elevated) |
| Card Border | `rgba(255,255,255,0.06)` |
| Text Primary | `#FFFFFF` |
| Text Secondary | `#A1A1AA` (muted gray) |
| Accent Gradient | `linear-gradient(135deg, #00ACFF, #0070CC)` |
| Accent Glow | `0 0 40px rgba(0,172,255,0.15)` |
| Logo | `/public/images/logo.png` (provided) |

### Tailwind Config
```js
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      brand: { DEFAULT: '#00ACFF', dark: '#0070CC' },
      surface: { DEFAULT: '#111118', dark: '#0A0A0F' },
      muted: '#A1A1AA',
    },
    fontFamily: {
      display: ['var(--font-display)', 'sans-serif'],
      body: ['var(--font-body)', 'sans-serif'],
    },
    maxWidth: {
      '7xl': '1280px',
    }
  }
}
```

---

## Setrex Asset Recreation Strategy

We replicate every Setrex visual element using CSS and Lucide icons — **zero external image dependencies** (maximizes speed).

### What Setrex Uses → What We Build

| Setrex Asset | Our Replacement | Method |
|---|---|---|
| Arrow.svg (CTA button arrow) | `ArrowRight` from Lucide | Animate `translateX(4px)` on hover via CSS `group-hover` |
| Arrow chevrons (FAQ) | `ChevronDown` from Lucide | Rotate `180deg` on open via CSS `rotate` transition |
| Carousel nav arrows | `ChevronLeft` / `ChevronRight` | Inside circular `border border-white/10` containers |
| tick-circle.svg (checkmarks) | `CheckCircle2` from Lucide | Brand blue color `text-brand` |
| Star.svg (ratings) | `Star` from Lucide | Filled, `text-amber-400` |
| Feature icons (6 SVGs) | Mapped Lucide icons (see below) | Inside `w-12 h-12 rounded-xl bg-brand/10` container |
| Client logos (Logo-1 to 5) | Gray placeholder SVGs | Simple text-based logos or abstract shapes at `opacity-40`, labeled `{/* PLACEHOLDER: Replace with real client logo */}` |
| Testimonial portraits | Initial-based avatar circles | `w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center text-brand font-semibold` |
| CTA background image | CSS radial gradients | See CSS patterns below |
| Shadow.avif (card shadow) | CSS `box-shadow` | `shadow-[0_8px_32px_rgba(0,0,0,0.4)]` |
| Hero video | None needed | Replace with CSS dot grid pattern + glow |
| Section background glows | CSS radial gradients | Positioned `::before` pseudo-elements |
| Team marquee photos | Not used | QAonCloud doesn't have this section |
| Blog images | Not used | No blog section |
| Pricing icons | Not used | No pricing section |

### Service Icon Mapping
| Service | Lucide Icon | Import |
|---|---|---|
| Functional Testing | `ClipboardCheck` | `import { ClipboardCheck } from 'lucide-react'` |
| Test Automation | `Zap` | `import { Zap } from 'lucide-react'` |
| Performance Testing | `Gauge` | `import { Gauge } from 'lucide-react'` |
| Security Testing | `ShieldCheck` | `import { ShieldCheck } from 'lucide-react'` |
| AI/ML QA | `Brain` | `import { Brain } from 'lucide-react'` |

### Industry Icon Mapping
| Concept | Icon |
|---|---|
| Compliance / Audit | `FileCheck` |
| Security | `Lock` |
| Speed | `Rocket` |
| Integration | `Puzzle` |
| Synthetic Data | `Database` |
| Healthcare | `HeartPulse` |
| CI/CD | `GitBranch` |
| Bug detection | `Bug` |

### CSS Background Patterns (Replaces All Setrex Decorative Images)

```css
/* globals.css — add these utility patterns */

/* Dot grid background (hero, section backgrounds) */
.bg-dot-grid {
  background-image: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Section glow behind headings */
.bg-section-glow {
  position: relative;
}
.bg-section-glow::before {
  content: '';
  position: absolute;
  top: 0; left: 50%;
  transform: translateX(-50%);
  width: 600px; height: 400px;
  background: radial-gradient(ellipse, rgba(0,172,255,0.08) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

/* CTA section atmospheric BG (replaces Cta Image 01.avif) */
.bg-cta-glow {
  background:
    radial-gradient(ellipse at 30% 50%, rgba(0,172,255,0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 70% 50%, rgba(0,172,255,0.06) 0%, transparent 50%);
}

/* Card hover glow */
.card-hover-glow {
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}
.card-hover-glow:hover {
  box-shadow: 0 0 30px rgba(0,172,255,0.08);
  border-color: rgba(0,172,255,0.15);
}
```

### File Structure
```
public/
├── images/
│   ├── logo.png                ← Provided
│   └── clients/                ← Placeholder client logos
│       ├── placeholder-1.svg   ← Simple gray abstract logos
│       ├── placeholder-2.svg
│       ├── placeholder-3.svg
│       ├── placeholder-4.svg
│       └── placeholder-5.svg
└── (nothing else — everything is CSS or Lucide icons)
```

---

## Performance Blueprint

### Target Metrics
| Metric | Target | How |
|---|---|---|
| Lighthouse Performance | 95+ | Static HTML, self-hosted fonts, minimal JS |
| LCP | <1.0s | Hero H1 is plain HTML — renders instantly, no blocking resources |
| CLS | 0 | Explicit dimensions on everything, `font-display: swap` with `size-adjust` |
| INP | <100ms | Minimal JS. Only interactive: mobile menu, FAQ accordion, counters |
| Total JS (gzipped) | <80KB | Next.js runtime + LazyMotion + tree-shaken Lucide |
| Total CSS (gzipped) | <15KB | Tailwind purged build |
| External requests | 0 on critical path | Fonts self-hosted, no CDN deps, no analytics at first load |
| Images | Near-zero | Only `logo.png` + placeholder SVGs. All decoration is CSS. |

### Implementation Rules
1. **Use `LazyMotion`** — reduces Framer Motion bundle ~50%:
```tsx
// src/app/layout.tsx
import { LazyMotion, domAnimation } from 'framer-motion'
<LazyMotion features={domAnimation} strict>
  {children}
</LazyMotion>
```
Use `m.div` instead of `motion.div` everywhere.

2. **CSS-first animations** — For hover effects, marquees, FAQ toggle, use pure CSS `transition` and `@keyframes`. Only use Framer Motion for scroll-triggered entrance reveals.

3. **Marquee: pure CSS** — No JS needed:
```css
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 30s linear infinite;
}
```

4. **AnimatedCounter: use Intersection Observer + CSS** — Only count up when visible. Use `useInView` from Framer Motion (lightweight) to trigger, then animate with `requestAnimationFrame`.

5. **Tree-shake Lucide** — Always import individually:
```tsx
// ✅ CORRECT
import { ArrowRight } from 'lucide-react'
// ❌ NEVER
import * as Icons from 'lucide-react'
```

6. **No heavy deps** — Do NOT add: analytics, chat widgets, Lottie, Three.js, GSAP, or any UI component library. Tailwind + hand-built components only.

7. **Preload logo**:
```tsx
// In layout.tsx <head>
<link rel="preload" href="/images/logo.png" as="image" />
```

### What NOT to Do
- ❌ Hero background video
- ❌ `next/image` with external URLs
- ❌ CSS-in-JS runtime libraries
- ❌ Google Fonts via `<link>` tag (use `next/font` instead)
- ❌ `useEffect` for scroll animations (use Framer Motion declarative API)
- ❌ Loading any analytics or third-party scripts in initial bundle
- ❌ Large PNG/JPG background images (use CSS gradients)

---

## Mobile-First Responsive Design

### Golden Rule
**Write all Tailwind classes for mobile first (no prefix). Add `md:` for tablets, `lg:` for desktops. Never the other way around.**

### Global Responsive Patterns
```html
<!-- Section container (used on EVERY section) -->
<section class="py-16 md:py-20 lg:py-28 px-4 md:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    <!-- content -->
  </div>
</section>

<!-- Section heading pattern -->
<div class="text-center max-w-3xl mx-auto mb-10 md:mb-14 lg:mb-16">
  <p class="text-sm md:text-base uppercase tracking-wider text-brand mb-3">Eyebrow</p>
  <h2 class="text-2xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 md:mb-6">Heading</h2>
  <p class="text-base md:text-lg text-muted">Subtitle</p>
</div>

<!-- Card grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">

<!-- Two buttons: stacked mobile, side-by-side desktop -->
<div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
```

### Component-Specific Responsive Specs

#### Navbar
```
MOBILE (<1024px):
┌──────────────────────────┐
│ [Logo]            [☰]    │  ← hamburger, 48px tap target
└──────────────────────────┘

TAP HAMBURGER → OVERLAY:
┌──────────────────────────┐
│ [Logo]            [✕]    │
│                          │
│  Why QAonCloud           │  ← py-4, text-lg, 48px min-height rows
│  How We Work             │
│  Industries         [▾]  │  ← tap expands children
│    FinTech               │
│    Healthtech            │
│    SaaS                  │
│  About Us                │
│                          │
│  ┌──────────────────┐    │
│  │ Talk to an Expert│    │  ← full-width CTA
│  └──────────────────┘    │
└──────────────────────────┘

DESKTOP (≥1024px):
┌────────────────────────────────────────────────────────────────────┐
│ [Logo]    Why QAonCloud  How We Work  Industries▾  About  [CTA]   │
└────────────────────────────────────────────────────────────────────┘
- Sticky top, `bg-surface-dark/80 backdrop-blur-lg` on scroll
- Industries: hover-triggered dropdown with fade-in animation
```

Implementation notes:
- Mobile menu: `fixed inset-0 z-50 bg-surface-dark` overlay
- Animate with CSS `transition-transform` (slide from right) — no Framer Motion needed
- Body scroll lock when menu is open: `document.body.style.overflow = 'hidden'`
- All nav links: `min-h-[48px]` for touch targets
- Close on route change (listen to `pathname`)

#### Hero
```
MOBILE:                              DESKTOP:
┌────────────────────┐               ┌─────────────────────────────────────┐
│   Eyebrow text     │               │           Eyebrow text              │
│                    │               │                                     │
│ Big heading wraps  │               │     Big heading up to 72px          │
│ across multiple    │               │     centered, max-w-4xl             │
│ lines at 30-36px   │               │                                     │
│                    │               │          Subtitle text               │
│ Subtitle text      │               │                                     │
│                    │               │  [Talk to Expert]  [See How We Work]│
│ ┌────────────────┐ │               │                                     │
│ │Talk to Expert  │ │               │    40%         60+         12+      │
│ └────────────────┘ │               │   faster     teams      years       │
│ ┌────────────────┐ │               └─────────────────────────────────────┘
│ │See How We Work │ │
│ └────────────────┘ │
│                    │
│  40%   60+   12+  │
│ faster teams  yrs │
└────────────────────┘
```

Key Tailwind classes:
```html
<h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold">
<div class="flex flex-col sm:flex-row gap-3 sm:gap-4">  <!-- buttons -->
<div class="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-16">  <!-- stats -->
```

#### Card Grids (Services, Pain Points, Solutions, Comparison)
```
MOBILE:              TABLET:                DESKTOP:
┌──────────────┐     ┌────────┐ ┌────────┐  ┌──────┐ ┌──────┐ ┌──────┐
│    Card 1    │     │ Card 1 │ │ Card 2 │  │Card 1│ │Card 2│ │Card 3│
├──────────────┤     ├────────┤ ├────────┤  ├──────┤ ├──────┤ ├──────┤
│    Card 2    │     │ Card 3 │ │ Card 4 │  │Card 4│ │Card 5│ │Card 6│
├──────────────┤     └────────┘ └────────┘  └──────┘ └──────┘ └──────┘
│    Card 3    │
└──────────────┘

class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8"
```

Card internals:
```html
<div class="p-5 md:p-6 lg:p-8 rounded-2xl bg-surface border border-white/[0.06] card-hover-glow">
  <div class="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-4">
    <Icon class="w-5 h-5 md:w-6 md:h-6 text-brand" />
  </div>
  <h3 class="text-lg md:text-xl font-display font-semibold text-white mb-2">Title</h3>
  <p class="text-sm md:text-base text-muted">Description</p>
</div>
```

#### Testimonials
```
MOBILE: Horizontal snap scroll
┌─[═══Card 1═══]─[═══Card 2═══]─[═══Card 3═══]─→ swipe

DESKTOP: Grid or constrained scroll with arrows
┌──────────┐ ┌──────────┐ ┌──────────┐
│ Card 1   │ │ Card 2   │ │ Card 3   │
└──────────┘ └──────────┘ └──────────┘
              [←]  [→]
```

```html
<div class="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide
            lg:grid lg:grid-cols-2 xl:grid-cols-3 lg:overflow-visible">
  <div class="snap-start shrink-0 w-[85vw] sm:w-[70vw] md:w-[45vw] lg:w-auto">
    <!-- testimonial card -->
  </div>
</div>
```

Hide scrollbar utility:
```css
/* globals.css */
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
.scrollbar-hide::-webkit-scrollbar { display: none; }
```

#### Logo Marquee
| Mobile | Desktop |
|---|---|
| Logo height: `h-6` | `h-8` to `h-10` |
| Gap: `gap-10` | `gap-16` |
| Speed: `20s` | `30s` |

```html
<div class="overflow-hidden">
  <div class="flex gap-10 md:gap-16 animate-marquee">
    <!-- logos duplicated 2x for seamless loop -->
  </div>
</div>
```

#### FAQ Accordion
```
MOBILE: Full-width, px-4          DESKTOP: Centered, max-w-3xl
┌──────────────────────────┐      ┌──────────────────────────────────┐
│ Question text?        [▾]│      │     Question text?           [▾] │
├──────────────────────────┤      ├──────────────────────────────────┤
│ Answer text wraps fully  │      │  Answer text with comfortable    │
│ across small screen.     │      │  line length for readability.    │
└──────────────────────────┘      └──────────────────────────────────┘
```

- Touch targets: entire row is tappable, `min-h-[56px]`
- Animation: `max-height` transition (CSS, not Framer Motion) + chevron `rotate-180`
- Padding: `px-4 py-4 md:px-6 md:py-5`

#### Process Timeline (How We Work)
```
MOBILE: Vertical, left-aligned line
│
├── ● Week 1-2: Discovery
│   What we do: ...
│   What you do: ...
│   What you get: ...
│
├── ● Week 2-4: Ramp
│   ...
│
├── ● Week 4+: Delivery
│   ...

DESKTOP: Vertical with side-by-side content
┌──────────────────────────────────────────────────┐
│  ┌──────────┐                                    │
│  │ WEEK 1-2 │  Discovery & Setup                 │
│  └──────────┘                                    │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐   │
│  │ What we do │ │What you do │ │What you get│   │
│  │            │ │            │ │            │   │
│  └────────────┘ └────────────┘ └────────────┘   │
│                                                  │
│  ┌──────────┐                                    │
│  │ WEEK 2-4 │  Ramp & Validate                   │
│  └──────────┘                                    │
│  ...                                             │
└──────────────────────────────────────────────────┘
```

Sub-sections within each phase: `grid grid-cols-1 md:grid-cols-3 gap-4`

#### CTA Section
```
MOBILE:                           DESKTOP:
┌────────────────────┐            ┌──────────────────────────────────────┐
│                    │            │                                      │
│  Ready to ship     │            │      Ready to ship faster?           │
│  faster?           │            │                                      │
│                    │            │  It takes just 30 mins...            │
│  It takes just 30  │            │                                      │
│  mins...           │            │  [Talk to Expert]  [See Pricing]     │
│                    │            │                                      │
│ ┌────────────────┐ │            │  Most teams start with...            │
│ │Talk to Expert  │ │            │                                      │
│ └────────────────┘ │            └──────────────────────────────────────┘
│ ┌────────────────┐ │
│ │See Pricing     │ │
│ └────────────────┘ │
│                    │
│ Most teams start.. │
└────────────────────┘
```

#### Footer
```
MOBILE: Single column stack       DESKTOP: 4-column grid
┌────────────────────┐            ┌──────┬──────────┬──────────┬────────┐
│ [Logo]             │            │Logo  │Quick Link│Utility   │Contact │
│ Tagline            │            │Tag   │Home      │Privacy   │Address │
│                    │            │      │Why       │Terms     │Phone   │
│ Quick Links        │            │      │How       │          │        │
│ Home               │            │      │About     │          │        │
│ Why QAonCloud      │            │      │Industries│          │        │
│ How We Work        │            │      │          │          │        │
│ ...                │            │      │          │          │        │
│                    │            │      │          │          │        │
│ © 2025 QAonCloud   │            │      │          │          │        │
└────────────────────┘            └──────┴──────────┴──────────┴────────┘

class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6"
```

#### Industry Page Pain/Solution Cards
```
MOBILE: 1-col stacked    TABLET: Still 1-col    DESKTOP: 3-col
(these are content-heavy cards, so give them room on tablet too)

class="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6"
```

### Responsive Touch Targets
- All clickable elements: minimum `44px × 44px` (WCAG 2.1 AA)
- Nav links in mobile menu: `min-h-[48px] py-3`
- FAQ rows: `min-h-[56px]`
- Buttons: `h-12 px-6` minimum on mobile, `h-14 px-8` on desktop

### Responsive Typography Scale
| Element | Mobile | Tablet (`md:`) | Desktop (`lg:`) |
|---|---|---|---|
| H1 (hero) | `text-3xl` (30px) | `text-5xl` (48px) | `text-6xl` (60px) or `text-7xl` (72px) |
| H2 (section) | `text-2xl` (24px) | `text-4xl` (36px) | `text-5xl` (48px) |
| H3 (card title) | `text-lg` (18px) | `text-xl` (20px) | `text-xl` (20px) |
| Body | `text-base` (16px) | `text-base` (16px) | `text-lg` (18px) |
| Eyebrow | `text-xs` (12px) | `text-sm` (14px) | `text-sm` (14px) |
| Small/Caption | `text-sm` (14px) | `text-sm` (14px) | `text-sm` (14px) |

---

## Site Structure & Routing

```
src/
├── app/
│   ├── layout.tsx              ← Root layout (Navbar + Footer + LazyMotion wrapper)
│   ├── page.tsx                ← Homepage
│   ├── why/page.tsx            ← Why QAonCloud
│   ├── how-we-work/page.tsx    ← How We Work
│   ├── industries/
│   │   ├── fintech/page.tsx
│   │   ├── healthtech/page.tsx
│   │   └── saas/page.tsx
│   ├── about/page.tsx          ← About Us
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Footer.tsx
│   │   └── SectionContainer.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── Badge.tsx
│   │   └── FAQAccordion.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── LogoMarquee.tsx
│   │   ├── StatsCounter.tsx
│   │   ├── FeatureGrid.tsx
│   │   ├── TestimonialCarousel.tsx
│   │   ├── ComparisonSection.tsx
│   │   ├── ProcessTimeline.tsx
│   │   ├── CTASection.tsx
│   │   └── IndustryPageTemplate.tsx  ← Shared template for all 3 industry pages
│   └── animations/
│       ├── ScrollReveal.tsx
│       └── AnimatedCounter.tsx
└── data/
    ├── homepage.ts
    ├── why.ts
    ├── howWeWork.ts
    ├── about.ts
    └── industries/
        ├── fintech.ts
        ├── healthtech.ts
        └── saas.ts
```

### Navigation Structure
```
Logo [QAonCloud]  |  Why QAonCloud  |  How We Work  |  Industries ▾  |  About Us  |  [Talk to an Expert]
                                                       ├── FinTech
                                                       ├── Healthtech
                                                       └── SaaS
```

---

## Shared Components Spec

### Button
Two variants, matching Setrex's animated arrow style:
- **Primary:** `bg-brand text-white rounded-full h-12 px-6 md:h-14 md:px-8` + arrow slides right on hover
- **Secondary:** `border border-white/10 text-white rounded-full` + same hover
- Both use `group` + `group-hover:translate-x-1` on the arrow icon
- Full-width on mobile when used in hero/CTA: `w-full sm:w-auto`

### SectionHeading
Reusable: eyebrow text (optional) + H2 + subtitle (optional)
- Centered by default, left-aligned variant via prop
- Responsive font sizes per the typography scale above

### ScrollReveal
Wraps children, triggers fade-up on scroll:
```tsx
// Uses Framer Motion's m.div with useInView
// Props: delay (stagger index), direction ('up' | 'left' | 'right')
// Moves 20px and fades in. Duration 0.5s. Once only (not re-triggering).
```

### AnimatedCounter
Counts from 0 to target number when scrolled into view.
- Uses `requestAnimationFrame` for smooth 60fps counting
- Triggered by Intersection Observer (or Framer Motion `useInView`)
- Duration: ~1.5s with easeOut curve
- Displays suffix (%, +, etc.) passed as prop

### Marquee (CSS-only, no JS)
```tsx
// Double the children for seamless loop
// Apply CSS animation: translateX(0) → translateX(-50%)
// Pauses on hover (optional): animation-play-state: paused
// Responsive: different speeds via animation-duration
```

### FAQAccordion (CSS transitions, minimal JS)
- State managed with `useState` (which item is open)
- Animation: `max-height` + `opacity` CSS transition (not Framer Motion)
- Chevron rotates with CSS `transition-transform duration-300`
- Only one item open at a time

### CTASection
- Background: `.bg-cta-glow` CSS gradient (no image)
- Responsive buttons (stacked mobile, side-by-side desktop)
- Optional supporting text below CTA

### IndustryPageTemplate
Single component that renders an entire industry page from a data object:
```tsx
interface IndustryPageData {
  hero: { eyebrow: string; title: string; subtitle: string; ctaText: string }
  trustBar: { text: string; logos: Logo[] }
  problemSection: { title: string; intro: string; cards: PainCard[] }
  solutionSection: { title: string; intro: string; cards: SolutionCard[] }
  process: { steps: ProcessStep[] }
  socialProof: { testimonials: Testimonial[]; stat: string }
  faq: FAQItem[]
  cta: { title: string; subtitle: string; ctaText: string }
}
```

Each industry page file is just:
```tsx
import { IndustryPageTemplate } from '@/components/sections/IndustryPageTemplate'
import { fintechData } from '@/data/industries/fintech'
export default function FinTechPage() {
  return <IndustryPageTemplate data={fintechData} />
}
```

---

## Page-by-Page Section Blueprint

### PAGE 1: Homepage (`/`)

| # | Section | Setrex Equivalent | Key Components |
|---|---|---|---|
| 1 | **Hero** | Hero with video | H1 + subtitle + 2 buttons + 3 stat counters. BG: dot grid + glow. No video. |
| 2 | **Logo Marquee** | Partner logos scroll | "Trusted by global engineering teams" + CSS marquee of placeholder logos |
| 3 | **Problem Statement** | CEO quote section | "Your engineers aren't stalling releases. Your QA is." — text-heavy, large quote style |
| 4 | **AI + Human Approach** | Feature overview section | "AI keeps it lightning fast. Engineers keep it aligned." + 3 feature cards |
| 5 | **Process Overview** | Features grid | "How do we deliver 2X faster?" — 3 numbered steps |
| 6 | **Services Grid** | "Custom-designed modular products" 6-card grid | 5 service cards with Lucide icons |
| 7 | **Industry Cards** | N/A (custom) | 3 cards linking to `/industries/*` pages |
| 8 | **Testimonials** | "Client feedback in their words" carousel | 5 testimonials, horizontal scroll mobile / grid desktop |
| 9 | **Comparison** | N/A (custom) | "Why global teams prefer QAonCloud" — 4 comparison cards |
| 10 | **CTA** | Bottom CTA with bg images | "Ready to ship faster?" — CSS glow background |
| 11 | **Footer** | Footer | 4-column grid with nav links |

### PAGE 2: Why QAonCloud (`/why`)

| # | Section | Key Components |
|---|---|---|
| 1 | Hero | H1 + subtitle + CTA |
| 2 | Speed Proof | "Releases are 40% faster" + 3 stat cards + testimonial |
| 3 | Industry Expertise | 3 tabs/cards for FinTech, Healthtech, SaaS → link to full pages |
| 4 | Partnership | "We're not just a vendor" — text + testimonial |
| 5 | Track Record | 10+ years, 60+ businesses, 8-year longest partnership + logo bar |
| 6 | Comparison | Reuse `ComparisonSection` |
| 7 | Fit Check | "We're not everyone's cup of tea" honest messaging |
| 8 | CTA | "Book a 30-Min Call" + secondary "See how we work" |

### PAGE 3: How We Work (`/how-we-work`)

| # | Section | Key Components |
|---|---|---|
| 1 | Hero | H1 + subtitle |
| 2 | Approach | "Engineers make the calls. AI runs the tests." visual explainer |
| 3 | Process Timeline | 3 phases (Week 1-2, 2-4, 4+) with What we do / What you do / What you get |
| 4 | Integration | Communication + Tooling + Cadence — 3 sub-sections with tool icons |
| 5 | 30-Day Milestones | Day 7, Day 14, Day 30 checkmark lists |
| 6 | FAQ Accordion | 6 questions |
| 7 | CTA | "Book a Discovery Call" |

### PAGES 4-6: Industry Pages (`/industries/fintech`, `/healthtech`, `/saas`)

All use `IndustryPageTemplate` with different data:

| # | Section | Key Components |
|---|---|---|
| 1 | Hero | Industry-specific headline + CTA |
| 2 | Trust Bar | "Trusted by [industry] teams" + logo placeholders |
| 3 | Problem | 3 PainPointCards |
| 4 | Solution | 3 SolutionCards |
| 5 | Process | 3-step Discovery → Pilot → Scale |
| 6 | Social Proof | Case study card + testimonials + stat card |
| 7 | Comparison | Reuse `ComparisonSection` |
| 8 | FAQ Accordion | 6 industry-specific questions |
| 9 | CTA | Industry-specific CTA |

### PAGE 7: About Us (`/about`)

| # | Section | Key Components |
|---|---|---|
| 1 | Hero | "We are QAonCloud" |
| 2 | Story | Full about text in an editorial layout |
| 3 | Values | Key pillars as icon cards (AI + Human, 40% Faster, Embed Into Workflow, Ownership) |
| 4 | CTA | "Ready to work with us?" |

---

## Implementation Order for Claude Code

### Phase 1: Foundation
```
1. Init Next.js project + install deps
2. Run font identification script against Setrex template
3. Configure tailwind.config.ts (brand colors, fonts, custom values)
4. Set up layout.tsx (fonts via next/font, LazyMotion wrapper, metadata)
5. Write globals.css (dark theme base, CSS utility patterns: dot grid, glow, marquee, scrollbar-hide)
6. Build Navbar (sticky, transparent→solid on scroll, dropdown, mobile hamburger overlay)
7. Build Footer (4-col grid, responsive)
8. Build Button component (primary/secondary, arrow animation, responsive sizing)
```

### Phase 2: Shared Components
```
9. SectionContainer + SectionHeading
10. ScrollReveal animation wrapper
11. AnimatedCounter
12. Marquee (CSS-only)
13. FeatureCard / PainPointCard / SolutionCard
14. TestimonialCard + carousel container
15. FAQAccordion
16. ProcessTimeline / ProcessStep
17. ComparisonSection
18. CTASection
19. IndustryPageTemplate
```

### Phase 3: Pages
```
20. Homepage — tests all components, most complex
21. How We Work — tests timeline, FAQ
22. Why QAonCloud — tests comparison, content-heavy layout
23. FinTech page — first use of IndustryPageTemplate
24. Healthtech — swap content
25. SaaS — swap content
26. About Us — simplest page
```

### Phase 4: Polish
```
27. Add ScrollReveal to all sections across all pages
28. Test every page at 320px, 375px, 768px, 1024px, 1280px, 1536px
29. Add SEO metadata to all pages (generateMetadata)
30. Run Lighthouse audit — fix anything below 95
31. Test all nav links, mobile menu, FAQ toggles
32. Verify CLS=0 (no layout shifts on any page)
```

---

## Content Data Structure

All page content lives in `src/data/` as typed TypeScript objects. Pages import data and pass to components. This means **content changes never require touching component code**.

```typescript
// Example: src/data/industries/fintech.ts
import type { IndustryPageData } from '@/types'

export const fintechData: IndustryPageData = {
  hero: {
    eyebrow: 'FINTECH',
    title: 'AI-accelerated QA for FinTech.',
    subtitle: 'Compliance-ready and right on the money.',
    description: 'With QAonCloud, you\'ll ship 40% faster...',
    ctaText: 'Talk to a FinTech QA Expert',
    ctaLink: '/contact',
  },
  // ... rest of content
}
```

---

## Placeholder Strategy

For items marked `[PLACEHOLDER]` in the content docs:

1. **Client logos:** Create 5 simple gray SVG shapes in `public/images/clients/`. Wrap in a comment: `{/* PLACEHOLDER: Replace with real client logos */}`
2. **Testimonial photos:** Render initial-based avatar circles (e.g., "RJ" for Robert Johnson)
3. **Case study cards:** Render with placeholder content + `{/* PLACEHOLDER: Replace with real case study */}`
4. **CTA links:** All point to `#contact` or a placeholder Calendly URL. Single place to update later.

---

## Claude Code Prompting Strategy

### Start with:
> "Build the QAonCloud website following the attached build plan. Start with Phase 1: initialize the Next.js project, configure Tailwind with brand colors (#00ACFF primary, #0A0A0F background, #111118 surface), identify and set up fonts from the Setrex template, and build the Navbar, Footer, and Button components. Design must match the Setrex Webflow template's dark theme aesthetic. Everything must be mobile-first responsive and performance-optimized for 95+ Lighthouse score."

### Then page by page:
> "Now build the Homepage. Here's the section order: [paste from plan]. Here's the content: [paste homepage content]. Follow the responsive specs in the build plan. Use CSS animations for marquee, Framer Motion ScrollReveal for entrance animations, and AnimatedCounter for the stats."

### After all pages:
> "Run a full responsive audit: check every page at 320px, 375px, 768px, 1024px, and 1280px. Fix any overflow, text truncation, or layout breaks. Then run Lighthouse and fix anything below 95 performance."

---

*This document is the single source of truth for the QAonCloud website build.*
