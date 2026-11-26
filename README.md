# Yuvan Shankar — Developer Portfolio

A clean, Apple-inspired personal portfolio website for **Yuvan Shankar**, a **Java Full Stack Developer** (`Web Developer · Graquant Private Limited`).

Built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion** with zero backend or database dependencies.

---

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React + inline SVG brand icons

---

## Project Structure

```text
public/
└── favicon.svg
src/
├── assets/         # Static SVG assets
├── components/     # Reusable UI components (Navbar, Button, SkillCard, ProjectCard, etc.)
├── data/           # Centralized portfolio content (portfolioData.js)
├── hooks/          # Custom React hooks (useTheme, useHashRoute)
├── sections/       # Page sections & lazy-loaded Project Case Study view
├── utils/          # URL validation and formatting helpers
├── App.jsx
├── index.css
└── main.jsx
```

---

## Customizing Content

All portfolio copy, personal details, social links, skills, experience, and project links live in one file:

- `src/data/portfolioData.js`

Update `socialLinks` (`github`, `linkedin`, `email`) and `projectsData` (`liveUrl`, `githubUrl`, `screenshotUrl`) before deploying.

---

## Getting Started

### Prerequisites

- Node.js 20+ and npm 10+

### Installation

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

### Production Build

Build the optimized static bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Deployment

This project builds to static files in `dist/` and can be deployed directly to any static host:

- **Vercel:** Connect the repository and deploy (`npm run build`, output directory `dist`).
- **Netlify:** Connect the repository (`npm run build`, publish directory `dist`).
- **GitHub Pages:** Build `dist/` and publish the contents of `dist/` (note: if hosting under a repository subpath like `/portfolio/`, set `base: '/portfolio/'` in `vite.config.js`).
# Portfolio
