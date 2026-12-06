# Implementation Plan: Shobhit Singh Portfolio

## Overview

Ten task groups covering project scaffolding, global styles, centralized data, Magic UI components, shared UI components, all section components, page assembly, static assets, SEO/accessibility, and final verification. Each group depends on the previous, with data and infrastructure tasks (1–3) forming the foundation before any UI work begins.

## Tasks

- [x] 1. Initialize Next.js project and install all dependencies
  - [x] 1.1 Run `npx create-next-app@latest` with TypeScript, Tailwind CSS and App Router
    _Requirements: 1.1_
  - [x] 1.2 Install runtime dependencies: `framer-motion`, `next-themes`, `lucide-react`, `clsx`, `tailwind-merge`, `react-markdown`
    _Requirements: 1.2, 1.3_
  - [x] 1.3 Initialize Shadcn UI (`npx shadcn@latest init`) and add components: avatar, badge, button, card, tooltip, separator
    _Requirements: 1.1_
  - [x] 1.4 Create full folder skeleton: `src/app/`, `src/components/magicui/`, `src/components/ui/`, `src/components/section/`, `src/data/`, `src/lib/`, `public/projects/`
    _Requirements: 1.4_
  - [x] 1.5 Create `src/lib/utils.ts` exporting the `cn()` helper using clsx and tailwind-merge
    _Requirements: 1.4_

- [x] 2. Configure global styles, fonts and theme
  - [x] 2.1 Load Geist Sans via `next/font/google` in `app/layout.tsx` and apply the font variable to `<html>`
    _Requirements: 2.2_
  - [x] 2.2 Write `app/globals.css` with full Shadcn UI CSS variable set for `:root` and `.dark`; neutral palette only; `html { scroll-behavior: smooth; }` and `@keyframes wave`
    _Requirements: 2.1, 2.4_
  - [x] 2.3 Configure `tailwind.config.ts` with `darkMode: "class"` and CSS variable tokens
    _Requirements: 2.1, 2.5_
  - [x] 2.4 Wrap app in `ThemeProvider` from next-themes (`attribute="class"`, `defaultTheme="system"`, `enableSystem`) and add `suppressHydrationWarning` to `<html>`
    _Requirements: 2.5_
  - [x] 2.5 Add `overflow-x: hidden` to `body` in `globals.css` to prevent horizontal scroll
    _Requirements: 2.6_

- [x] 3. Create the centralized data file
  - [x] 3.1 Create `src/data/resume.tsx` with all TypeScript interfaces: NavItem, ContactData, SocialLink, EducationEntry, WorkEntry, SkillCategory, ProjectEntry, ProjectLink, AchievementEntry
    _Requirements: 1.5_
  - [x] 3.2 Populate `DATA` top-level fields: name, initials, url, location, description, summary, avatarUrl
    _Requirements: 3.1, 3.2, 3.3, 4.2_
  - [x] 3.3 Populate `DATA.contact` with email `shobhits.mca25@nitp.ac.in`, phone `+91-9289098196`, and social links for GitHub, LinkedIn and Email
    _Requirements: 11.2, 11.3_
  - [x] 3.4 Populate `DATA.education` with all four entries (NIT Patna MCA, CCSU B.Sc., KV XII, KV X) with correct years and scores
    _Requirements: 5.3_
  - [x] 3.5 Set `DATA.work` to an empty array
    _Requirements: 6.1_
  - [x] 3.6 Populate `DATA.skills` with six SkillCategory entries matching the resume exactly
    _Requirements: 7.2_
  - [x] 3.7 Populate `DATA.projects` with three entries (PAWS, Food Box, Online Voting System), each with correct description, technologies, image path and empty href where no URL exists
    _Requirements: 8.4_
  - [x] 3.8 Populate `DATA.achievements` with four entries (Gold Medal Handball, State Championship, Team Captain, Oracle Cert)
    _Requirements: 9.2_
  - [x] 3.9 Populate `DATA.navbar` with the eleven dock items array
    _Requirements: 10.2_

- [x] 4. Copy and configure Magic UI components
  - [x] 4.1 Create `src/components/magicui/blur-fade.tsx` using Framer Motion `useInView` with `once: true`; integrate `useReducedMotion()` to disable animation when `prefers-reduced-motion` is active
    _Requirements: 12.1, 12.3_
  - [x] 4.2 Create `src/components/magicui/blur-fade-text.tsx` for per-word staggered text reveal
    _Requirements: 12.1_
  - [x] 4.3 Create `src/components/magicui/dock.tsx` with Framer Motion `useMotionValue`, `useSpring`, `useTransform`; fixed bottom-centre; Shadcn Tooltip for labels; correct TypeScript types
    _Requirements: 10.1, 10.3_

- [x] 5. Create shared UI components
  - [x] 5.1 Create `src/components/icons.tsx` exporting SVG icon components for GitHub, LinkedIn and Email
    _Requirements: 3.6, 10.5_
  - [x] 5.2 Create `src/components/theme-toggle.tsx` as a client component using `useTheme` to render a Lucide Sun/Moon icon button
    _Requirements: 2.5, 10.2_

- [x] 6. Build all section components
  - [x] 6.1 Create `src/components/section/hero-section.tsx`: flex layout with BlurFadeText heading (wave emoji), BlurFadeText subtitle, BlurFade intro paragraph, Shadcn Avatar, social link icon buttons
    _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
  - [x] 6.2 Create `src/components/section/about-section.tsx`: BlurFade heading and body via react-markdown from `DATA.summary`
    _Requirements: 4.1, 4.2, 4.3_
  - [x] 6.3 Create `src/components/section/education-section.tsx`: BlurFade heading; per-entry BlurFade with stagger; each row shows logo/badge, school name, degree, year range, hover ArrowUpRight
    _Requirements: 5.1, 5.2, 5.3, 5.4_
  - [x] 6.4 Create `src/components/section/skills-section.tsx`: BlurFade heading; per-category h3 and flex-wrap Badge row; hover lift transition on each badge
    _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_
  - [x] 6.5 Create `src/components/section/projects-section.tsx`: centred section badge, heading, subtitle; two-column responsive grid; ProjectCard with next/image zoom-on-hover, title, dates badge, description, tech badges, conditional link buttons
    _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8_
  - [x] 6.6 Create `src/components/section/achievements-section.tsx`: "Beyond Coding" badge, heading; vertical timeline with left-border line, dot nodes, BlurFade stagger per entry
    _Requirements: 9.1, 9.2, 9.3, 9.4_
  - [x] 6.7 Create `src/components/section/contact-section.tsx`: "Contact" badge, "Get in Touch" heading, description paragraph, four link buttons (Email, GitHub, LinkedIn, Resume PDF)
    _Requirements: 11.1, 11.2, 11.3, 11.4_

- [x] 7. Assemble the main page and layout
  - [x] 7.1 Write `app/page.tsx` composing all section components with `BLUR_FADE_DELAY = 0.04` and correct per-section delay multipliers
    _Requirements: 1.4, 2.3_
  - [x] 7.2 Write `app/layout.tsx` with font setup, ThemeProvider, Navbar import, `suppressHydrationWarning`, and exported metadata (title, description, OG, Twitter Card, icons)
    _Requirements: 2.2, 2.7, 2.8, 13.1, 13.2_
  - [x] 7.3 Create `src/components/Navbar.tsx` as the floating dock client component with all eleven items, each wrapped in Tooltip, theme toggle as last item
    _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [x] 8. Add static assets
  - [x] 8.1 Place profile photo at `public/me.jpg`
    _Requirements: 3.4_
  - [x] 8.2 Place project screenshots at `public/projects/paws.png`, `public/projects/foodbox.png`, `public/projects/voting.png`
    _Requirements: 8.3, 8.4_
  - [x] 8.3 Place resume PDF at `public/resume.pdf`
    _Requirements: 14.1, 14.2_
  - [x] 8.4 Generate `public/favicon.ico` with initials "SS" at 16×16 and 32×32
    _Requirements: 2.7_
  - [x] 8.5 Generate `public/og-image.png` (1200×630) for Open Graph preview (optional)
    _Requirements: 2.8, 13.2_

- [ ] 9. SEO, performance and accessibility checks
  - [-] 9.1 Verify all `next/image` usages have explicit width, height and non-empty alt props
    _Requirements: 13.3_
  - [-] 9.2 Confirm `loading="lazy"` on all images except the hero avatar
    _Requirements: 13.4_
  - [-] 9.3 Test keyboard navigation: Tab through dock items, Enter activates links, focus rings visible
    _Requirements: 10.4_
  - [ ] 9.4 Confirm `prefers-reduced-motion` disables BlurFade and dock spring animations using browser DevTools emulation
    _Requirements: 12.3_

- [ ] 10. Build verification and cleanup
  - [~] 10.1 Run `npx tsc --noEmit` and resolve all TypeScript errors
    _Requirements: 1.7_
  - [~] 10.2 Run `npm run build` and confirm zero build errors and zero hydration warnings in the browser console
    _Requirements: 1.7, 2.5_
  - [~] 10.3 Run `npm run dev`, open `localhost:3000`, verify every section renders correctly in both dark and light modes on desktop and mobile viewports
    _Requirements: 2.1, 2.5, 2.6_
  - [~] 10.4 Confirm no horizontal scrollbar at any viewport width
    _Requirements: 13.5_
  - [~] 10.5 Write `README.md` with installation steps, customization guide for `src/data/resume.tsx` and Vercel deployment instructions
    _Requirements: 1.6_

## Notes

- Task 8.5 (OG image) is optional (`*`); the portfolio is fully functional without it.
- Tasks 8.1–8.3 require Shobhit to place his actual files; the implementation task creates the correct path and `next/image` references so only the file drop is needed.
- All section components are independent once tasks 3 and 4 are complete, so tasks 6.1–6.7 can be built in parallel.
- The Experience section is intentionally omitted from task 6 because `DATA.work` is empty and the component is not needed.

---

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "1.5"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "2.4", "2.5", "3.1"] },
    { "id": 2, "tasks": ["3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "3.8", "3.9"] },
    { "id": 3, "tasks": ["4.1", "4.2", "4.3", "5.1", "5.2"] },
    { "id": 4, "tasks": ["6.1", "6.2", "6.3", "6.4", "6.5", "6.6", "6.7"] },
    { "id": 5, "tasks": ["7.1", "7.2", "7.3", "8.1", "8.2", "8.3", "8.4", "8.5"] },
    { "id": 6, "tasks": ["9.1", "9.2", "9.3", "9.4"] },
    { "id": 7, "tasks": ["10.1", "10.2", "10.3", "10.4", "10.5"] }
  ]
}
```
