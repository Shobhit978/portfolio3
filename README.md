# Shobhit Singh Portfolio

A single-page Next.js portfolio with education, skills, projects, achievements, and contact information.

## Run locally

Install Node.js 20.9 or newer and npm, then run:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npx tsc --noEmit` for static checks, then `npm run build` for a production build. Preview that build with `npm start`.

## Customize the portfolio

Edit [src/data/resume.tsx](src/data/resume.tsx) to update the introduction, education, skills, projects, achievements, and contact links. Project cards show source and live-site links when URLs are supplied.

The site uses Inter, configured in `src/app/layout.tsx`. Replace `public/me.png` to update the profile photo, the files in `public/projects/` to update the project previews, and `public/resume.pdf` to update the résumé. Project previews retain their aspect ratios within 16:9 frames. If an asset filename changes, update its reference in `src/data/resume.tsx`. Update the site URL and social metadata in `src/app/layout.tsx` and replace `public/og-image.png` if the site's name or branding changes.

## Deploy to Vercel

Push the repository to your Git provider, then import it as a project in Vercel. Keep the detected Next.js preset and deploy from the repository root. After adding your production domain, verify that the site URL, social preview, and resume link work on the deployed site.
