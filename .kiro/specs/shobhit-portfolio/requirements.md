# Requirements Document

## Introduction

This document defines the requirements for Shobhit Singh's personal developer portfolio website. The portfolio is a production-ready, single-page Next.js application that closely follows the design and interaction quality of [portfolio-magicui.vercel.app](https://portfolio-magicui.vercel.app/). It presents Shobhit's academic background, technical skills, projects, achievements and contact information in a modern, minimalist format with smooth animations and full dark/light mode support. All personal data is sourced from the resume provided; no information is fabricated.

---

## Glossary

| Term | Definition |
|---|---|
| **Portfolio** | The single-page Next.js website being built |
| **Hero Section** | The topmost section of the page containing the name, subtitle, introduction and avatar |
| **About Section** | A short narrative paragraph describing Shobhit's background and goals |
| **Education Section** | A list of academic qualifications with institution name, degree, specialization and duration |
| **Skills Section** | Categorized display of technical skills shown as badge components |
| **Projects Section** | A grid of project cards, each containing media, description, tech stack and links |
| **Achievements Section** | A vertical timeline of sports, certifications and notable activities |
| **Dock** | The floating bottom-centre navigation bar using the Magic UI Dock component |
| **Contact Section** | The footer-area section with links to email, GitHub, LinkedIn and resume |
| **BlurFade** | A Magic UI animation component that fades and blurs elements in on scroll entry |
| **AnimatedShinyText** | A Magic UI component for shimmering badge labels |
| **data/resume.tsx** | The single centralized file holding all personal data consumed by UI components |
| **Dark Mode / Light Mode** | Theme variants toggled by next-themes; black-and-white palette in both modes |
| **MoSPI** | Ministry of Statistics and Programme Implementation, Government of India — source of PAWS project data |
| **PAWS** | Project Analytics & Warning System — Shobhit's flagship project |
| **Food Box** | Shobhit's online food ordering web application project |
| **Online Voting System** | Shobhit's in-progress digital voting platform project |
| **NIT Patna** | National Institute of Technology, Patna |
| **CCSU** | Chaudhary Charan Singh University |
| **KV Greater Noida** | Kendriya Vidyalaya Greater Noida |

---

## Requirements

### Requirement 1: Project Scaffolding and Technology Stack

**User Story:** As a developer maintaining the portfolio, I want the codebase to follow a clean, scalable Next.js App Router folder structure with TypeScript, Tailwind CSS, Shadcn UI and Magic UI so that future updates are straightforward.

#### Acceptance Criteria

1.1 THE Portfolio SHALL be initialized as a Next.js 14 (App Router) project with TypeScript, Tailwind CSS, Shadcn UI and Magic UI installed and configured.

1.2 THE Portfolio SHALL use Framer Motion for all entrance, hover and scroll-triggered animations.

1.3 THE Portfolio SHALL use Lucide React for iconography and next-themes for dark/light mode management.

1.4 THE Portfolio SHALL organize source files using the following top-level structure: `app/`, `components/`, `components/magicui/`, `components/ui/`, `data/resume.tsx`, `lib/`, `public/`, `public/projects/`.

1.5 THE Portfolio SHALL store all personal data (name, email, phone, links, education, skills, experience, projects, achievements) exclusively in `data/resume.tsx` so that UI components contain no hardcoded personal strings.

1.6 THE Portfolio SHALL include a `README.md` with installation steps (`npm install`, `npm run dev`), a customization guide and Vercel deployment instructions.

1.7 THE Portfolio SHALL compile without TypeScript errors and run without console errors or React hydration warnings.

---

### Requirement 2: Visual Design and Theme

**User Story:** As a visitor, I want a clean, premium, minimalist appearance with consistent dark and light modes so that the portfolio feels polished across all environments.

#### Acceptance Criteria

2.1 THE Portfolio SHALL present a black-and-white colour palette in both dark and light modes, using neutral Tailwind shades without decorative gradients or accent colours beyond the palette.

2.2 THE Portfolio SHALL apply the Geist or Inter font family globally via `next/font`.

2.3 THE Portfolio SHALL constrain all content to a centred container with a maximum width of 700–800 px and appropriate horizontal padding on smaller viewports.

2.4 THE Portfolio SHALL support smooth scroll behaviour across all in-page anchor links.

2.5 WHEN a user activates the dark/light toggle, THE Portfolio SHALL switch themes instantly without a flash of unstyled content.

2.6 THE Portfolio SHALL be fully responsive across desktop (≥1024 px), tablet (768–1023 px) and mobile (< 768 px) breakpoints with no horizontal overflow.

2.7 THE Portfolio SHALL include a custom `favicon.ico` using the initials "SS".

2.8 THE Portfolio SHALL include Open Graph and Twitter Card meta tags populated with Shobhit's name, a description, the site URL and a preview image.

---

### Requirement 3: Hero Section

**User Story:** As a visitor, I want a welcoming hero section with Shobhit's name, role, brief introduction and photo so that I immediately understand who he is.

#### Acceptance Criteria

3.1 THE Portfolio SHALL display the heading "Hi, I'm Shobhit 👋" with a subtle waving-hand CSS animation applied to the emoji.

3.2 THE Portfolio SHALL display the subtitle: "MCA Student at NIT Patna | Aspiring Software Developer | Data Science & Machine Learning Enthusiast".

3.3 THE Portfolio SHALL display the introduction paragraph: "I enjoy building technology that solves real-world problems. I'm passionate about software development, data science, machine learning and creating applications that make a meaningful impact."

3.4 THE Portfolio SHALL display Shobhit's profile photo as a circular avatar positioned to the right of the introduction text on desktop, and centred above the text on mobile.

3.5 WHEN the hero section enters the viewport on page load, THE Portfolio SHALL animate the heading, subtitle, introduction and avatar in using BlurFade with a staggered delay of approximately 0.04 s per element.

3.6 THE Portfolio SHALL include a row of social link icon buttons (GitHub, LinkedIn, Email) beneath the introduction text, each linking to the correct URL defined in `data/resume.tsx`.

---

### Requirement 4: About Section

**User Story:** As a visitor, I want a concise About section in plain English so that I understand Shobhit's background and goals without marketing language.

#### Acceptance Criteria

4.1 THE Portfolio SHALL render an About section with the section label "About" in a small badge above the content.

4.2 THE Portfolio SHALL display the following two paragraphs verbatim (line breaks normalized):

> "I am currently pursuing a Master of Computer Applications (MCA) in Data Science and Informatics at the National Institute of Technology, Patna. I have a background in Computer Science and a strong interest in software development, data analysis and artificial intelligence."
>
> "I enjoy learning new technologies and building practical projects that solve real-world problems. My goal is to create useful, reliable and accessible digital solutions while continuously improving my technical and problem-solving skills."

4.3 WHEN the About section enters the viewport, THE Portfolio SHALL animate its content in using BlurFade.

---

### Requirement 5: Education Section

**User Story:** As a visitor, I want to see Shobhit's academic background in a compact, scannable list so that I can quickly assess his qualifications.

#### Acceptance Criteria

5.1 THE Portfolio SHALL render an Education section containing four entries drawn exclusively from `data/resume.tsx`.

5.2 Each education entry SHALL display: institution logo or initials badge, institution name, degree title, field of study and year range right-aligned.

5.3 THE Portfolio SHALL display the following entries in order:
- NIT Patna — MCA (Data Science and Informatics) — 2025–2028
- CCSU — B.Sc. Computer Science — 2021–2024 — 61.1%
- Kendriya Vidyalaya Greater Noida — Senior Secondary (Class XII) — 2021 — 71%
- Kendriya Vidyalaya Greater Noida — Secondary (Class X) — 2019 — 70%

5.4 WHEN the Education section enters the viewport, THE Portfolio SHALL animate each entry in using BlurFade with a staggered delay.

---

### Requirement 6: Work Experience Section

**User Story:** As a visitor, I want to see genuine work experience; if none exists, the section should be hidden rather than showing fabricated content.

#### Acceptance Criteria

6.1 IF no genuine work experience entries exist in `data/resume.tsx`, THEN THE Portfolio SHALL not render an Experience section or any placeholder text implying work history.

6.2 WHERE experience entries are present in `data/resume.tsx`, THE Portfolio SHALL render each entry with: company logo, company name, job title, duration and an expandable description.

---

### Requirement 7: Technical Skills Section

**User Story:** As a visitor, I want to see Shobhit's technical skills organized by category with compact badges so that I can quickly identify his areas of expertise.

#### Acceptance Criteria

7.1 THE Portfolio SHALL render a Skills section with the section label "Skills".

7.2 THE Portfolio SHALL display skills grouped into the following categories exactly as listed, in the order given, using data from `data/resume.tsx`:

- **Programming Languages:** Java (OOP), C, JavaScript, Python
- **Web Development:** HTML, CSS, React.js, Bootstrap, Flask, Servlets, JDBC
- **Machine Learning:** NumPy, Pandas, Scikit-learn, Matplotlib, Seaborn, Random Forest
- **Databases:** MySQL, MongoDB, SQLite, Oracle SQL
- **Developer Tools:** Git, GitHub, VS Code, Eclipse, Postman, Jupyter Notebook
- **AI Assistants:** Claude Code, ChatGPT, Cursor AI

7.3 Each skill SHALL be rendered as a small rounded badge with a subtle border.

7.4 WHEN a visitor hovers over a skill badge, THE Portfolio SHALL apply a subtle lift or brightness transition.

7.5 WHEN the Skills section enters the viewport, THE Portfolio SHALL animate skill categories in using BlurFade with staggered delays.

---

### Requirement 8: Projects Section

**User Story:** As a visitor, I want to see Shobhit's projects displayed in a well-structured grid with real context about their purpose and impact so that I can evaluate his abilities.

#### Acceptance Criteria

8.1 THE Portfolio SHALL render a Projects section with:
- A centred section badge labelled "My Projects"
- The heading "Check out my latest work"
- The subtitle "I enjoy turning ideas into practical applications. Here are some of the projects I have built to solve real-world problems."

8.2 THE Portfolio SHALL display projects in a two-column responsive grid on desktop that collapses to a single column on mobile.

8.3 Each project card SHALL include: a screenshot or preview image, project name, development status or duration (where available), a description addressing the real-world problem, a list of technology badges, a GitHub source link button and a Live Website button (disabled/hidden when the URL is not available).

8.4 THE Portfolio SHALL display exactly three project cards sourced from `data/resume.tsx` in the following order:

**Card 1 — PAWS (Project Analytics & Warning System)**
- Preview: the PAWS dashboard screenshot provided
- Description must mention: 2,000+ real project records from MoSPI (Government of India); ML model comparing spending vs. work done to flag budget risk; 91% reported accuracy on the delay model; dashboard displaying extra costs and likely delays in months
- Tech stack: Python, Flask, React, scikit-learn, Bootstrap, MUI X Charts

**Card 2 — Food Box (Online Food Ordering System)**
- Preview: the Food Box screenshot provided
- Description must mention: browsable menu and order placement; Java-based user authentication and session management; responsive HTML/CSS/JS front end; MySQL database for users, orders and menus
- Tech stack: Java, JavaScript, HTML, CSS, MySQL

**Card 3 — Online Voting System (In Progress)**
- Preview: the voting illustration provided
- Description must mention: Java Servlets backend; JDBC for secure database connectivity; SQL transactions for data consistency; vote validation mechanism; in-progress status
- Tech stack: Java, JDBC, Oracle SQL, HTML, CSS

8.5 WHEN a visitor hovers over a project card, THE Portfolio SHALL apply a smooth border highlight and subtle scale or shadow transition.

8.6 IF a project has no live website URL, THEN THE Portfolio SHALL hide or visually disable the Live Website button for that card.

8.7 IF a project has no GitHub URL, THEN THE Portfolio SHALL hide or visually disable the GitHub button for that card.

8.8 WHEN the Projects section enters the viewport, THE Portfolio SHALL animate each card in using BlurFade with staggered delays.

---

### Requirement 9: Achievements and Activities Section

**User Story:** As a visitor, I want to see Shobhit's achievements beyond coding in a visual timeline so that I get a fuller picture of his character and accomplishments.

#### Acceptance Criteria

9.1 THE Portfolio SHALL render an Achievements section with:
- A section badge labelled "Beyond Coding"
- The heading "I like challenging myself"

9.2 THE Portfolio SHALL display the following entries as a vertical timeline, sourced from `data/resume.tsx`:
- Gold Medal — National Level Handball Championship (year not specified in resume; display without year or as "National Level")
- Senior State-Level Handball Championship — Participated twice
- Team Captain — Handball Team, National level, 2018
- Oracle Certified Foundations Associate (Java) — Oracle University — October 2023

9.3 Each timeline entry SHALL display: an icon or badge, a title and a short description.

9.4 WHEN the Achievements section enters the viewport, THE Portfolio SHALL animate each entry in using BlurFade with staggered delays.

---

### Requirement 10: Floating Navigation Dock

**User Story:** As a visitor, I want a persistent floating navigation dock at the bottom of the screen so that I can jump to any section or open external links without scrolling back to the top.

#### Acceptance Criteria

10.1 THE Portfolio SHALL render a Magic UI Dock component fixed at the bottom centre of the viewport with appropriate bottom padding so it does not overlap page content.

10.2 THE Dock SHALL contain the following items in order: Home (anchor to hero), About, Skills, Projects, Achievements, Contact, Resume (download/view PDF), GitHub (external link), LinkedIn (external link), Email (mailto link), Dark/Light Mode toggle.

10.3 WHEN a visitor hovers over a dock icon, THE Dock SHALL apply the Magic UI magnification effect and display a tooltip label above the icon.

10.4 THE Dock SHALL function correctly on mobile, with icons scaled appropriately and touch interactions working as expected.

10.5 THE Dock items SHALL use Lucide React icons.

---

### Requirement 11: Contact Section

**User Story:** As a visitor or recruiter, I want a minimal contact section at the bottom of the page with direct links to reach Shobhit so that I can get in touch easily.

#### Acceptance Criteria

11.1 THE Portfolio SHALL render a Contact section with:
- A section badge labelled "Contact"
- The heading "Get in Touch"
- The description: "I'm always open to discussing new projects, internship opportunities, collaborations and technology. Feel free to reach out!"

11.2 THE Contact section SHALL display clickable link buttons for: Email (shobhits.mca25@nitp.ac.in), GitHub (github.com/Shobhit978), LinkedIn (linkedin.com/in/shobhit-singh-26b8b9296/) and Resume (downloadable PDF).

11.3 All contact URLs SHALL be sourced exclusively from `data/resume.tsx`.

11.4 WHEN the Contact section enters the viewport, THE Portfolio SHALL animate its content in using BlurFade.

---

### Requirement 12: Animations and Motion

**User Story:** As a visitor, I want animations that feel smooth and professional without being distracting, and I want them to respect my system accessibility preference.

#### Acceptance Criteria

12.1 THE Portfolio SHALL use BlurFade for all section-entry animations with consistent delay increments.

12.2 THE Portfolio SHALL use Framer Motion for hover animations on cards, badges and dock icons.

12.3 WHEN a visitor's operating system has `prefers-reduced-motion: reduce` set, THE Portfolio SHALL disable or minimise all motion effects.

12.4 All animations SHALL complete within 600 ms and feel natural on mid-range hardware.

12.5 THE Portfolio SHALL apply image zoom-on-hover to project card preview images using a CSS transform scale transition.

---

### Requirement 13: SEO and Performance

**User Story:** As someone sharing my portfolio link, I want it to have correct metadata and fast loading so that link previews look good and pages load quickly.

#### Acceptance Criteria

13.1 THE Portfolio SHALL define a `<title>` tag and `<meta name="description">` using Next.js Metadata API.

13.2 THE Portfolio SHALL define Open Graph tags: `og:title`, `og:description`, `og:url`, `og:image` and `og:type`.

13.3 THE Portfolio SHALL use `next/image` for all images with explicit `width`, `height` and `alt` attributes.

13.4 THE Portfolio SHALL lazy-load images below the fold.

13.5 THE Portfolio SHALL not produce any horizontal scrollbar on any viewport width.

13.6 THE Portfolio SHALL be deployable to Vercel with zero additional configuration beyond pushing the repository.

---

### Requirement 14: Resume Download

**User Story:** As a recruiter or collaborator, I want to download or view Shobhit's resume PDF directly from the portfolio so that I can review his qualifications offline.

#### Acceptance Criteria

14.1 THE Portfolio SHALL include a resume PDF file placed at `public/resume.pdf`.

14.2 WHEN a visitor clicks the Resume button in the Dock or the Contact section, THE Portfolio SHALL open or download the resume PDF.

14.3 THE Resume button SHALL use a Lucide React `FileText` or `Download` icon with a "Resume" tooltip.
