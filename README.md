# Portfolio — Dhruvi Patel

A personal portfolio website built with Next.js 15, Three.js, and Framer Motion.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm run start
```

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout: fonts, providers, global chrome
│   ├── page.tsx            # Main page: assembles all sections
│   └── globals.css         # Design tokens, resets, global styles
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Glass morphism nav with hide-on-scroll
│   │   └── Footer.tsx      # Footer with contact CTA
│   │
│   ├── providers/
│   │   ├── MotionProvider.tsx  # Context for motion on/off toggle
│   │   └── LenisProvider.tsx   # Smooth scroll setup
│   │
│   ├── sections/
│   │   ├── Hero.tsx        # Full-screen hero with Three.js scene
│   │   ├── About.tsx       # Bio + principles widget
│   │   ├── Projects.tsx    # Featured project list
│   │   ├── Skills.tsx      # Accordion expertise section
│   │   ├── Blog.tsx        # Article/writing section
│   │   └── Contact.tsx     # CTA + social links
│   │
│   ├── ui/
│   │   ├── SectionLabel.tsx    # "01 / SECTION" eyebrow component
│   │   ├── RevealText.tsx      # Line-mask scroll reveal animation
│   │   ├── ScrollProgress.tsx  # Fixed top progress bar
│   │   ├── LiveDot.tsx         # Pulsing availability dot
│   │   └── MotionToggle.tsx    # Accessibility motion toggle button
│   │
│   └── three/
│       ├── HeroScene.tsx       # Lazy-loaded Three.js wrapper
│       └── ParticleScene.tsx   # R3F particle sphere with mouse interaction
│
├── lib/
│   ├── data.ts             # YOUR CONTENT: edit this file
│   └── constants.ts        # Design tokens in JS (colors, easings, etc.)
│
└── public/
    └── images/
        └── projects/       # Add your project screenshots here
```

## Customising Your Content

**All your personal content lives in `lib/data.ts`:**

- `siteConfig` — your name, tagline, email, social links
- `projects` — your 3 featured projects
- `skills` — your 3 skill categories
- `blogPosts` — your articles

**Adding project images:**

Place images in `public/images/projects/` as `.webp` files, then update the `image` field in each project in `lib/data.ts`.

## Tech Stack

| Library | Purpose |
|---|---|
| Next.js 15 | Framework (App Router, Turbopack) |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Scroll animations, reveal effects |
| Three.js + R3F | WebGL particle sphere in hero |
| Lenis | Smooth inertial scrolling |
| Lucide React | Icons |
# Portfolio
