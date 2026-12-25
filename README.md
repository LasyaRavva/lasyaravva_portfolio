# Lasya Ravva — Personal Portfolio

An editorial, motion-driven full-stack developer portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed around a custom dual-palette (`Nocturne` dark & `Atelier` light) with interactive case-study modals, keyboard command palette navigation (`Ctrl+K` / `⌘K`), an interactive full-stack architecture diagram, and direct FormSubmit email delivery.

---

## Features

- **Dual-Theme Design System:** Custom Nocturne (`#0D0C0B`) and Atelier (`#F3EDE2`) themes paired with Terracotta Copper (`#E06A43`), Celadon Sage (`#7BB09A`), and Champagne Gold (`#DFB976`) tokens in `src/index.css`.
- **Signature Motion & Tactile Feedback:** Split-curtain preloader (`AtelierPreloader`), pointer-reactive canvas aura (`SilkAuraCanvas`), magnetic cursor/buttons, scroll-velocity marquee, and optional Web Audio API micro-sounds (`src/utils/sound.ts`).
- **Interactive Case Studies & Navigation:** Hover video previews, Prev/Next keyboard-navigable project modal (`CaseStudyModal`), `⌘K` quick command palette (`CommandPalette`), active scroll-spy navbar, and skill-to-project cross-links (`CraftStudio`).
- **Direct Inbox Contact Form:** Zero-backend email dispatch via FormSubmit AJAX (`ContactAtelier`) with loading, activation, honeypot anti-spam, and `mailto:` fallback states.

---

## Architecture

```mermaid
flowchart LR
  DATA["src/data/portfolio.ts<br/>(Typed Profile, Projects, Experience)"] --> APP["src/App.tsx<br/>(Scroll-Spy + Theme + Command Palette)"]
  APP --> HERO["Hero + SilkAuraCanvas + Preloader"]
  APP --> WORK["ProjectShowcase &rarr; CaseStudyModal"]
  APP --> STACK["CraftStudio + ArchitectureFlow"]
  APP --> EXP["JourneyTimeline"]
  APP --> CONTACT["ContactAtelier"]
  CONTACT -->|"POST JSON"| FS["FormSubmit AJAX Endpoint"]
  CONTACT -->|"Fallback"| MAIL["mailto: Client Handler"]
```

---

## Quick Start

### Prerequisites

- **Node.js** `>= 20.x` (verified on `v22.17.0`)
- **npm** `>= 10.x` (verified on `10.8.3`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/LasyaRavva/personal-portfolio.git

# 2. Enter the project directory
cd personal-portfolio

# 3. Install dependencies
npm install
```

---

## Usage

### Development & Production Scripts

```bash
# Start local Vite dev server (hot reload)
npm run dev

# Type-check with TypeScript and build production bundle into dist/
npm run build

# Preview the production dist/ build locally
npm run preview
```

### Minimal Customization Example (`src/data/portfolio.ts`)

All profile metadata, projects, internships, education, and skills live in a single typed module so you can update content without touching UI components:

```ts
import type { Project } from './portfolio';

export const NEW_PROJECT: Project = {
  id: 'my-app',
  index: '04',
  title: 'My Full-Stack App',
  subtitle: 'Short one-line outcome summary.',
  category: 'Web Applications',
  tagLabel: 'Web Applications · Full-Stack',
  projectType: 'Selected Project',
  year: '2026',
  overview: 'What the application solves and how it works.',
  contribution: 'Your specific engineering ownership.',
  goal: 'Core user or system problem.',
  includes: ['Authentication', 'REST API', 'PostgreSQL'],
  stack: ['React', 'Node.js', 'Express', 'PostgreSQL'],
  palette: {
    primary: '#7BB09A',
    secondary: '#DFB976',
    glow: 'rgba(123, 176, 154, 0.35)',
    surface: '#14201B',
  },
  metrics: [{ label: 'Architecture', value: 'Full-Stack' }],
  images: ['/projects/example-1.webp'],
  videoUrl: '/projects/example-preview.webm',
  liveUrl: 'https://example.vercel.app/',
  githubUrl: 'https://github.com/LasyaRavva/example',
};
```

---

## Configuration

- **Contact Email Endpoint:** Configured in `src/data/portfolio.ts` (`PROFILE.email`) and wired in `src/components/ContactAtelier.tsx` to `https://formsubmit.co/ajax/${PROFILE.email}`. No `.env` secrets are required; on first deployment, submit one test message and click the **Activate Form** link emailed by FormSubmit.
- **Deployment (`vercel.json`):** Preconfigured with SPA rewrites (`/(.*)` → `/index.html`) and immutable cache headers (`max-age=31536000, immutable`) for `/character-avatar.webp` and `/projects/*`.

```bash
# Deploy directly to Vercel
npx vercel --prod
```

---

## Project Structure

```text
personal-portfolio/
├── public/                 # Static assets (character-avatar.webp, favicon.svg, projects/)
├── src/
│   ├── components/         # UI sections, modals, canvas effects, and ArchitectureFlow
│   ├── data/portfolio.ts   # Typed portfolio content (profile, projects, experience, skills)
│   ├── utils/sound.ts      # Web Audio API tactile sound synthesizer
│   ├── App.tsx             # Root layout, theme state, scroll-spy, and modal state
│   └── index.css           # Dual-theme tokens and custom base styles
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## License

Distributed under the **MIT License**.
