# Wajih Hassyaoui — Portfolio

Production-ready personal portfolio for Wajih Hassyaoui, Freelance Full-Stack Developer based in Tunisia.

**Stack:** Next.js 16 · TypeScript · Tailwind CSS v4 · Framer Motion · shadcn/ui patterns

---

## Quick Start

```bash
# 1. Copy env template
cp .env.example .env.local

# 2. Install deps
npm install

# 3. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

See [`.env.example`](./.env.example) for all variables. Two are required for full functionality:

| Variable | Purpose |
|---|---|
| `GITHUB_TOKEN` | Raises GitHub API limit from 60 → 5 000 req/hr. Without it the GitHub section still works but may hit limits. |
| `RESEND_API_KEY` | Enables the contact form to send real emails via [Resend](https://resend.com). Without it, submissions are logged to the console only. |
| `CONTACT_EMAIL` | Address that receives contact form submissions. |
| `FROM_EMAIL` | Sender address (must be verified in Resend). |
| `NEXT_PUBLIC_SITE_URL` | Full production URL — used for Open Graph and sitemap. |

---

## Customisation

### Personal info
Edit [`data/personal.ts`](./data/personal.ts) — name, bio, email, LinkedIn URL, CV path, metrics.

### Experience
Edit [`data/experience.ts`](./data/experience.ts). Replace every `TODO_*` placeholder with real values.

### Projects
Edit [`data/projects.ts`](./data/projects.ts). Fill in `liveUrl`, `description`, and `technologies` for the remaining placeholder projects (WorkHub Sofia and CNSS Avantage).

Add screenshots to `/public/projects/<id>.png` and update the `image` field.

### Skills
Edit [`data/skills.ts`](./data/skills.ts) — add/remove/reorder technologies, adjust levels.

### Education & certifications
Edit [`data/education.ts`](./data/education.ts) — add graduation year, institution URL, and certifications.

### CV / résumé
Place the PDF at `/public/cv-wajih-hassyaoui.pdf`. The navbar "CV" button and footer link point there automatically.

### Profile photo
Place a square photo at `/public/profile.jpg`, then replace the monogram placeholder in [`components/sections/hero.tsx`](./components/sections/hero.tsx):

```tsx
// Replace the <div> placeholder with:
import Image from "next/image";
<Image
  src="/profile.jpg"
  alt="Wajih Hassyaoui"
  width={176}
  height={176}
  className="w-full h-full object-cover"
  priority
/>
```

### Accent colour
Change `--accent` in [`app/globals.css`](./app/globals.css). Use a darker shade for `:root` (light mode, e.g. `#0891b2`) and a brighter shade inside `.dark` (e.g. `#22d3ee`).

### Contact email via Resend
1. Sign up at [resend.com](https://resend.com) (free tier: 3 000 emails/month).
2. Verify your sending domain.
3. Set `RESEND_API_KEY`, `CONTACT_EMAIL`, and `FROM_EMAIL` in `.env.local`.
4. In [`app/actions/contact.ts`](./app/actions/contact.ts) uncomment the Resend block and install the package:
   ```bash
   npm install resend
   ```

---

## Project Structure

```
├── app/
│   ├── actions/contact.ts     # Server action — form validation & email
│   ├── globals.css            # Design system — CSS vars, dark mode, patterns
│   ├── layout.tsx             # Root layout — metadata, JSON-LD, ThemeProvider
│   ├── page.tsx               # Entry page — imports all sections
│   ├── not-found.tsx          # Custom 404
│   ├── sitemap.ts             # Auto-generated sitemap
│   └── robots.ts              # Robots.txt
├── components/
│   ├── layout/
│   │   ├── navbar.tsx         # Floating Tubelight navbar
│   │   ├── footer.tsx         # Footer with nav & socials
│   │   └── scroll-progress.tsx # Scroll bar + back-to-top
│   ├── providers/
│   │   └── theme-provider.tsx # next-themes wrapper
│   ├── sections/
│   │   ├── hero.tsx           # Full-viewport hero with spotlight
│   │   ├── about.tsx          # Bio, chips, metrics, bento grid
│   │   ├── experience.tsx     # Animated timeline
│   │   ├── projects.tsx       # Featured + filterable project grid
│   │   ├── skills.tsx         # Categorised skills with dot levels
│   │   ├── github-section.tsx # Server Component — live GitHub data
│   │   ├── leadership.tsx     # Education, leadership, certifications
│   │   └── contact.tsx        # Contact form with Zod validation
│   └── ui/
│       ├── animated-text.tsx  # CyclingText, RevealText, Typewriter
│       ├── availability-badge.tsx
│       ├── bento-grid.tsx
│       ├── icons.tsx          # Brand SVG icons (GitHub, LinkedIn)
│       ├── section-header.tsx
│       └── tech-badge.tsx
├── data/                      # Centralised typed data — edit these
│   ├── personal.ts
│   ├── experience.ts
│   ├── projects.ts
│   ├── skills.ts
│   ├── education.ts
│   └── navigation.ts
├── lib/
│   ├── utils.ts               # cn() helper
│   └── github.ts              # GitHub API fetch with caching & error states
└── .env.example
```

---

## Deployment (Vercel)

```bash
# Install Vercel CLI once
npm i -g vercel

# Deploy
vercel --prod
```

Set the same env vars from `.env.example` in your Vercel project dashboard under **Settings → Environment Variables**.

The home page uses ISR with a 1-hour revalidation (`revalidate: 3600`) for the GitHub section. All other content is static.

---

## TODO Content Checklist

Search the codebase for `TODO` to find every placeholder:

- [ ] `data/personal.ts` — real email, LinkedIn URL, metrics (team size), CV PDF
- [ ] `data/experience.ts` — CST start date, location, real achievements
- [ ] `data/projects.ts` — WorkHub Sofia and CNSS descriptions + live URLs
- [ ] `data/education.ts` — ISTIC graduation year, certifications
- [ ] `/public/profile.jpg` — profile photo
- [ ] `/public/cv-wajih-hassyaoui.pdf` — résumé PDF
- [ ] `/public/projects/*.png` — project screenshots
- [ ] `/public/og-image.png` — Open Graph image (1200×630)
- [ ] `/public/favicon-16x16.png`, `/public/apple-touch-icon.png` — favicons
- [ ] `app/actions/contact.ts` — uncomment Resend block after installing package

---

## Design Decisions

| Choice | Rationale |
|---|---|
| Default to dark theme | Developer audience prefers dark; always available via toggle |
| Cyan accent | Distinctive without purple-gradient cliché; accessible in both modes |
| No progress bars for skills | Meaningless percentages mislead; dot levels (Expert/Proficient/Familiar) are honest |
| ISR for GitHub section | Live data without blocking SSG build; degrades gracefully if API is unavailable |
| Server Action for contact | No separate API route needed; Zod validates on both client and server |
| Honeypot spam protection | Simple, zero-friction for real users; effective against basic bots |
