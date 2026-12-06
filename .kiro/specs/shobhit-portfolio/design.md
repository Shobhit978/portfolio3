# Design Document

## Overview

This document describes the technical architecture, component design, data model and implementation strategy for Shobhit Singh's personal developer portfolio. The design closely follows the open-source [dillionverma/portfolio](https://github.com/dillionverma/portfolio) reference — a Next.js 14 App Router project using Shadcn UI and Magic UI — adapted to Shobhit's personal data and an expanded Skills/Achievements layout.

The key architectural decision is to keep all personal data in one file (`src/data/resume.tsx`) and render every section from that single source of truth. UI components never contain hardcoded strings.

---

## Key Design Decisions

| Decision | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 App Router | Matches reference; best-in-class SSG + image optimization |
| Styling | Tailwind CSS + Shadcn UI | Reference uses it; minimal custom CSS needed |
| Animations | Magic UI `BlurFade` + Framer Motion | Reference components; `prefers-reduced-motion` handled inside `BlurFade` |
| Font | `next/font/google` → Geist Sans | Reference uses Geist; falls back to Inter |
| Theme | `next-themes` + Tailwind dark class | Instant FOUC-free toggle |
| Data layer | `src/data/resume.tsx` typed constant | Single edit point; type-safe |
| Skills display | Category groups with text badges | Resume has six distinct categories — flat list insufficient |
| Experience section | Conditionally hidden | No genuine entries in resume |
| Project images | Local files in `public/projects/` | No external CDN dependency; committed assets |
| Dock | Magic UI `Dock` + Framer Motion `useMotionValue` | Matches reference interaction |
| Package manager | npm (not pnpm) | User's README requirement |

---

## Architecture

```mermaid
flowchart TD
    A[Browser] -->|HTTP| B[Vercel Edge / CDN]
    B --> C[Next.js App Router]
    C --> D[app/layout.tsx\nfont · metadata · ThemeProvider]
    C --> E[app/page.tsx\nsection orchestration]
    E --> F[src/data/resume.tsx\nDATA constant]
    E --> G[components/magicui/\nBlurFade · Dock · AnimatedShinyText]
    E --> H[components/ui/\nAvatar · Badge · Button · Card · Tooltip]
    E --> I[components/section/\nHeroSection · AboutSection · EducationSection\nSkillsSection · ProjectsSection\nAchievementsSection · ContactSection]
    E --> J[components/Navbar.tsx\nFloating Dock]
    H --> K[Shadcn UI primitives]
    G --> L[Framer Motion]
```

The page is fully server-rendered HTML on first load. Framer Motion components are client components (`"use client"`). `BlurFade` uses `IntersectionObserver` internally and is wrapped in a client boundary.

---

## Folder Structure

```
kiro_portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout: font, metadata, ThemeProvider, Navbar
│   │   ├── page.tsx            # Main page: section composition
│   │   └── globals.css         # Tailwind base, CSS variables for light/dark
│   ├── components/
│   │   ├── magicui/
│   │   │   ├── blur-fade.tsx   # BlurFade animation wrapper
│   │   │   ├── blur-fade-text.tsx
│   │   │   └── dock.tsx        # Magic UI Dock with magnification
│   │   ├── ui/                 # Shadcn UI components (auto-generated)
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── tooltip.tsx
│   │   ├── section/
│   │   │   ├── hero-section.tsx
│   │   │   ├── about-section.tsx
│   │   │   ├── education-section.tsx
│   │   │   ├── skills-section.tsx
│   │   │   ├── projects-section.tsx
│   │   │   ├── achievements-section.tsx
│   │   │   └── contact-section.tsx
│   │   ├── icons.tsx           # SVG icon wrappers (GitHub, LinkedIn, Email)
│   │   └── theme-toggle.tsx    # Dark/Light toggle button
│   ├── data/
│   │   └── resume.tsx          # Centralized DATA constant
│   └── lib/
│       └── utils.ts            # cn() helper (clsx + tailwind-merge)
├── public/
│   ├── projects/
│   │   ├── paws.png            # PAWS dashboard screenshot
│   │   ├── foodbox.png         # Food Box screenshot
│   │   └── voting.png          # Voting system illustration
│   ├── me.jpg                  # Profile photo
│   ├── resume.pdf              # Downloadable resume
│   └── favicon.ico             # SS initials favicon
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Data Model (`src/data/resume.tsx`)

```typescript
export const DATA = {
  name: "Shobhit Singh",
  initials: "SS",
  url: "https://shobhit-portfolio.vercel.app",
  location: "Patna, Bihar, India",
  description: "MCA Student at NIT Patna | Aspiring Software Developer | Data Science & Machine Learning Enthusiast",
  summary: "...",          // About section paragraphs
  avatarUrl: "/me.jpg",
  navbar: NavItem[],       // Dock navigation items
  contact: ContactData,    // Email, phone, social links
  education: EducationEntry[],
  work: WorkEntry[],       // Empty array → section hidden
  skills: SkillCategory[], // Array of { category, items: string[] }
  projects: ProjectEntry[],
  achievements: AchievementEntry[],
} as const;
```

### Type Definitions

```typescript
interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
}

interface ContactData {
  email: string;
  tel: string;
  social: Record<string, SocialLink>;
}

interface SocialLink {
  name: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  navbar: boolean;
}

interface EducationEntry {
  school: string;
  href: string;
  degree: string;
  field: string;
  logoUrl: string;        // path to logo in /public, or empty string
  start: string;
  end: string;
  score?: string;         // CGPA or percentage, optional
}

interface WorkEntry {
  company: string;
  href: string;
  badges: string[];
  location: string;
  title: string;
  logoUrl: string;
  start: string;
  end: string;
  description: string;
}

interface SkillCategory {
  category: string;
  items: string[];
}

interface ProjectEntry {
  title: string;
  href: string;             // live URL or empty string
  dates: string;
  active: boolean;
  description: string;
  technologies: string[];
  links: ProjectLink[];
  image: string;            // path in /public/projects/
  video?: string;           // optional video URL
}

interface ProjectLink {
  type: "Website" | "Source";
  href: string;
  icon: React.ReactNode;
}

interface AchievementEntry {
  title: string;
  dates: string;
  location: string;
  description: string;
  icon?: string;            // emoji or image path
  links?: AchievementLink[];
}
```

---

## Components and Interfaces

See detailed component breakdowns in the section below.

## Data Models

See the typed interfaces and `DATA` constant shape defined in the **Data Model** section above and elaborated in **Components and Interfaces** below.

## Component Design

### `app/layout.tsx`

Responsibilities:
- Load Geist Sans via `next/font/google`
- Apply `suppressHydrationWarning` on `<html>` to prevent next-themes flicker
- Wrap children in `ThemeProvider` from `next-themes` with `attribute="class"` and `defaultTheme="system"`
- Render `<Navbar />` (floating dock) outside the main scroll container
- Export Next.js `Metadata` with title, description, OG and Twitter Card tags

### `app/page.tsx`

Renders sections in order, each wrapped in a semantic `<section id="...">` with a shared `max-w-2xl mx-auto` container class. Uses `BLUR_FADE_DELAY = 0.04` as the base stagger unit, incrementing the multiplier per section band (matching the reference exactly):

| Band | Delay multiplier range | Sections |
|---|---|---|
| 1–2 | ×1–×2 | Hero heading, Hero avatar |
| 3–4 | ×3–×4 | About heading, About body |
| 5–6 | ×5–×6 | Education heading, entries |
| 7–8 | ×7–×8 | Skills heading, skill groups |
| 9–10 | ×9–×10 | Projects heading, cards |
| 11–12 | ×11–×12 | Achievements heading, entries |
| 13–14 | ×13–×14 | Contact heading, links |

### `components/magicui/blur-fade.tsx`

Copied from the Magic UI open-source repository. Accepts `delay`, `duration`, `yOffset`, `blur`, `inView` props. Uses `useInView` from Framer Motion with `once: true`. Checks `window.matchMedia('(prefers-reduced-motion: reduce)')` and sets `duration = 0` and `blur = 0` when true.

### `components/magicui/dock.tsx`

Copied from the Magic UI open-source repository. Uses Framer Motion `useMotionValue` and `useSpring` to implement the macOS-style magnification effect. The dock renders as a fixed bottom-centre strip with `position: fixed; bottom: 1rem; left: 50%; transform: translateX(-50%)`. Each icon is wrapped in a `Tooltip` from Shadcn UI showing the label above on hover.

### `components/section/hero-section.tsx`

```
Client component (animation).

Layout (desktop): flex-row justify-between
  Left column:
    - BlurFadeText: "Hi, I'm Shobhit 👋"
        waving-hand: @keyframes wave applied to the emoji span
    - BlurFadeText: subtitle (description from DATA)
    - BlurFade: intro paragraph
    - BlurFade: social link row (GitHub, LinkedIn, Email icon buttons)
  Right column (order-1 md:order-2):
    - BlurFade: Avatar (circular, 96px mobile / 128px desktop)

Layout (mobile): flex-col, avatar centred above text.
```

Waving hand CSS:
```css
@keyframes wave {
  0%, 100% { transform: rotate(0deg); }
  25%       { transform: rotate(20deg); }
  75%       { transform: rotate(-10deg); }
}
.wave { display: inline-block; animation: wave 1.5s ease-in-out 1; }
```

### `components/section/skills-section.tsx`

Renders `DATA.skills` as an array of `SkillCategory`. Each category renders as:
```
<h3> category name </h3>
<div class="flex flex-wrap gap-1.5">
  {items.map(item => <Badge>item</Badge>)}
</div>
```

Each `<Badge>` uses Shadcn `Badge` with `variant="secondary"` plus a `hover:shadow-sm hover:-translate-y-0.5 transition-all` class for the lift effect.

### `components/section/projects-section.tsx`

Two-column grid: `grid grid-cols-1 md:grid-cols-2 gap-4`. Each `ProjectCard` is a `Card` with:
- `overflow-hidden rounded-xl border`
- Image container: `relative overflow-hidden` → `next/image` with `className="object-cover transition-transform duration-300 group-hover:scale-105"` for zoom-on-hover
- Card body: title, dates badge, description, tech stack badges, link buttons
- Buttons: shown only when `link.href` is non-empty; uses `Button variant="outline" size="sm"` with Lucide icon

### `components/section/achievements-section.tsx`

Vertical timeline using a left-border line:
```
<div class="relative ml-4 border-l border-border pl-6 space-y-8">
  {achievements.map(entry => (
    <div class="relative">
      <div class="absolute -left-[1.65rem] size-3 rounded-full bg-foreground border-2 border-background ring-2 ring-border" />
      <span class="text-xs text-muted-foreground">{entry.dates}</span>
      <h3 class="font-semibold">{entry.title}</h3>
      <p class="text-sm text-muted-foreground">{entry.description}</p>
    </div>
  ))}
</div>
```

### `components/Navbar.tsx` (Floating Dock)

Dock items array (derived from `DATA.navbar` + social links):

| Icon | Label | Action |
|---|---|---|
| `Home` | Home | `/#hero` anchor scroll |
| `User` | About | `/#about` |
| `Code2` | Skills | `/#skills` |
| `FolderGit2` | Projects | `/#projects` |
| `Trophy` | Achievements | `/#achievements` |
| `Mail` | Contact | `/#contact` |
| `FileText` | Resume | `href="/resume.pdf" target="_blank"` |
| `Github` | GitHub | `DATA.contact.social.GitHub.url` |
| `Linkedin` | LinkedIn | `DATA.contact.social.LinkedIn.url` |
| `Mail` | Email | `mailto:shobhits.mca25@nitp.ac.in` |
| `SunMoon` | Toggle | calls `setTheme` |

The dock uses a `Separator` between the navigation group and the external links group for visual clarity, matching the reference aesthetic.

---

## Theme System

`globals.css` defines CSS custom properties for both `:root` (light) and `.dark` (dark) using the Shadcn UI convention:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 3.9%;
  --muted: 0 0% 96.1%;
  --muted-foreground: 0 0% 45.1%;
  --border: 0 0% 89.8%;
  /* ... full Shadcn variable set */
}
.dark {
  --background: 0 0% 3.9%;
  --foreground: 0 0% 98%;
  /* ... */
}
```

No accent colours beyond neutral grays are introduced.

---

## Page Layout and Spacing

```
<body>
  <ThemeProvider>
    <main class="min-h-dvh flex flex-col gap-14 pb-24">
      <!-- pb-24 creates room for the fixed dock -->
      <section id="hero" class="mx-auto w-full max-w-2xl px-4" />
      <section id="about"       ... />
      <section id="education"   ... />
      <section id="skills"      ... />
      <section id="projects"    ... />
      <section id="achievements"... />
      <section id="contact"     ... />
    </main>
    <Navbar /> <!-- fixed bottom-centre -->
  </ThemeProvider>
</body>
```

Maximum content width: `max-w-2xl` = 672 px (Tailwind default), satisfying the 700–800 px requirement. Horizontal padding: `px-4` on mobile, expanding naturally on larger screens.

---

## SEO and Metadata (`app/layout.tsx`)

```typescript
export const metadata: Metadata = {
  title: "Shobhit Singh | MCA Student & Developer",
  description: "Personal portfolio of Shobhit Singh — MCA student at NIT Patna, aspiring software developer specializing in data science and machine learning.",
  openGraph: {
    title: "Shobhit Singh | Developer Portfolio",
    description: "MCA Student at NIT Patna | Aspiring Software Developer | Data Science & Machine Learning Enthusiast",
    url: "https://shobhit-portfolio.vercel.app",
    siteName: "Shobhit Singh Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shobhit Singh | Developer Portfolio",
    description: "MCA Student at NIT Patna | Aspiring Software Developer",
    images: ["/og-image.png"],
  },
  icons: { icon: "/favicon.ico" },
};
```

---

## Animation Strategy

All entrance animations use `BlurFade` with `once: true` so they fire only on the first viewport intersection and do not replay on scroll-up. The base delay is `BLUR_FADE_DELAY = 0.04 s`. Stagger within a list increments by `index * 0.05 s`.

| Component | Animation |
|---|---|
| Hero heading | `BlurFadeText` yOffset=8 |
| Hero avatar | `BlurFade` |
| Section headings | `BlurFade` |
| Education entries | `BlurFade` per item, staggered |
| Skill badges | `BlurFade` per category group |
| Project cards | `BlurFade` per card |
| Achievement entries | `BlurFade` per entry |
| Project image | CSS `scale(1.05)` on `group-hover` |
| Skill badges | CSS `translateY(-2px)` on hover |
| Dock icons | Framer Motion spring magnification |

**Reduced motion:** `BlurFade` checks `useReducedMotion()` from Framer Motion; if `true`, it renders children immediately with no animation.

---

## Error Handling

- Missing project image: `next/image` renders with a neutral background color fallback; `alt` text always present.
- Missing social URL: link buttons are not rendered when `href` is empty string.
- Missing work experience: `work` array is empty; `WorkSection` is guarded by `if (DATA.work.length === 0) return null`.
- Hydration: `suppressHydrationWarning` on `<html>` prevents next-themes dark-class flicker.
- TypeScript strict mode: all DATA fields typed; optional fields explicitly marked with `?`.

---

## Testing Strategy

This is a static portfolio without server-side state, authentication or data mutations, so the appropriate test strategy is:

- **Visual regression** (manual + Vercel preview deployments): verify layout on desktop, tablet and mobile viewports using browser DevTools.
- **Lighthouse audit** (via `vercel --prod` or Chrome DevTools): target Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100.
- **TypeScript compilation** (`tsc --noEmit`): zero errors is the pass condition; run as part of `npm run build`.
- **Linting** (`eslint`): Next.js default ESLint config catches common issues including missing `alt` attributes.
- **Build smoke test** (`npm run build && npm start`): confirms no runtime errors or hydration warnings in the production bundle.
- **Accessibility check**: keyboard-navigable dock (Tab + Enter), sufficient color contrast in both themes, all images have `alt` text.

Property-based testing does not apply to this feature — the behavior is UI rendering, static data display and navigation, which are better validated by visual and smoke tests.

---

## `next.config.ts`

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",   // optional: static export for Vercel
  images: {
    unoptimized: false,  // use Next.js image optimization
  },
};

export default nextConfig;
```

> Note: If `output: "export"` is used for a fully static deployment, `next/image` optimization requires a custom loader or `unoptimized: true`. For Vercel deployment (the target), leave `output` unset so Vercel's built-in image optimization works automatically.

---

## Dependencies

```json
{
  "dependencies": {
    "next": "14.2.x",
    "react": "18.x",
    "react-dom": "18.x",
    "framer-motion": "11.x",
    "next-themes": "0.3.x",
    "lucide-react": "0.400.x",
    "clsx": "2.x",
    "tailwind-merge": "2.x",
    "react-markdown": "9.x"
  },
  "devDependencies": {
    "typescript": "5.x",
    "tailwindcss": "3.x",
    "@types/react": "18.x",
    "@types/node": "20.x",
    "eslint": "8.x",
    "eslint-config-next": "14.x"
  }
}
```

Shadcn UI components are added via the CLI (`npx shadcn@latest add avatar badge button card tooltip separator`) and committed as source files under `components/ui/`. Magic UI components (`BlurFade`, `BlurFadeText`, `Dock`) are copied from the open-source reference and committed under `components/magicui/`.

---

## Deployment

1. Push repository to GitHub.
2. Import project in Vercel dashboard — zero additional configuration required.
3. Vercel auto-detects Next.js, runs `npm run build`, and deploys.
4. Set `NEXT_PUBLIC_SITE_URL` environment variable in Vercel to the production URL for OG metadata (optional; hardcoded fallback is acceptable for a personal portfolio).
