# Amit Kumar — Developer Portfolio

A dark-themed, recruiter-focused developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, and **Framer Motion**.

## Architecture

```text
portfolio/
├── public/
│   └── images/               # Project preview SVGs (replace with real PNG/WebP screenshots)
├── src/
│   ├── app/
│   │   ├── globals.css       # Dark navy palette, glassmorphism utilities, reduced-motion rules
│   │   ├── layout.tsx        # Inter + JetBrains Mono fonts, SEO metadata, JSON-LD Person schema
│   │   └── page.tsx          # Composed landing page
│   ├── components/
│   │   ├── sections/         # Navbar, Hero, About, TechStack, Strengths, Projects, Experience, Analytics, Contact, Footer
│   │   └── ui/               # Reusable GlassCard, SectionHeading, TechBadge, StatusPill, MotionWrapper
│   └── data/
│       └── portfolio.ts      # Centralized typed data source for easy customization
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## Local Setup

```bash
cd portfolio
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customization Guide

All personal links, project cards, skills, and experience highlights live in `src/data/portfolio.ts`:

1. **Social & Portfolio Links:** Update `PROFILE.links` (`linkedin`, `portfolio`, `email`, `github`).
2. **Featured Projects:** Replace the template items in `FEATURED_PROJECTS` with your live project titles, problem statements, stack tags, `liveUrl`, `repoUrl`, and real screenshots inside `public/images/` (set `isTemplate: false` when populated).
3. **Experience History:** Update `EXPERIENCE_HIGHLIGHTS` with your verified organization names and tenures.
4. **SEO / Canonical Domain:** Add `metadataBase` in `src/app/layout.tsx` once your custom domain is live.

## Production Deployment

### Option 1: Vercel (Recommended)
1. Push this repository (or move `portfolio/` into its own repository).
2. Import the repository in Vercel.
3. If deploying directly from this repository, set **Root Directory** to `portfolio`.
4. Build command: `npm run build` · Output directory: `.next`.

### Option 2: AWS EC2 + Nginx
1. Build the production bundle:
   ```bash
   cd portfolio
   npm ci
   npm run build
   npm run start
   ```
2. Run Next.js with a process manager (e.g., `pm2 start npm --name portfolio -- start`) on port `3000`.
3. Proxy traffic via Nginx with SSL enabled:
   ```nginx
   server {
       listen 80;
       server_name your-portfolio-domain.com;

       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
