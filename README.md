# Abhinav Kumar — Portfolio

> A modern, responsive developer portfolio built to present my work, skills, coding activity, and résumé in one thoughtful place.

[![Live site](https://img.shields.io/badge/Live%20site-Visit%20portfolio-111827?style=for-the-badge&logo=vercel&logoColor=white)](https://abhinav-port-folio.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)

## Live demo

**[abhinav-port-folio.vercel.app](https://abhinav-port-folio.vercel.app/)**

## What’s inside

- A polished, responsive single-page portfolio with smooth section navigation
- Light and dark themes
- Motion-powered entrance and scroll animations that respect reduced-motion preferences
- About, education, tech-stack, and featured-project sections
- Expandable project list with technology tags and source/demo links
- Live GitHub contribution and Codolio coding-activity heatmaps, with graceful loading and error states
- Contact modal with copy-to-clipboard, Gmail compose, and mail-client options
- An in-site résumé experience at [`/resume`](https://abhinav-port-folio.vercel.app/resume), with PDF download
- A lightweight visitor counter with fallback providers and local caching

## Built with

| Area | Technology |
| --- | --- |
| UI | React 19, TypeScript, CSS |
| Build tooling | Vite 8 |
| Animation | Motion |
| Icons | Lucide React |
| Hosting | Vercel |
| Activity data | GitHub Contributions API and Codolio API |

## Run locally

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

```bash
git clone https://github.com/Justsnav/PortFolio.git
cd PortFolio
npm install
npm run dev
```

Vite will print the local address—usually `http://localhost:5173`.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check the app and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Personalize the portfolio

Most portfolio content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- Profile details and social links
- Avatar, banner, and résumé paths
- Featured projects and their tech stacks
- Coding-platform links
- Tech-stack items and inspirational quotes

Place images and the résumé PDF in [`public/`](public/), then reference them with root-relative paths such as `/profile.jpg` or `/Abhinav_KS_Resume.pdf`. Vite copies public assets into the production build automatically.

## Project structure

```text
src/
├── components/
│   ├── heatmap/       # GitHub and Codolio activity visualizations
│   ├── layout/        # Navigation, footer, and reveal animation
│   ├── modals/        # Contact experience
│   └── sections/      # Portfolio page sections
├── data/
│   └── portfolio.ts   # Central content configuration
├── Portfolio.tsx      # Main portfolio composition
├── ResumePage.tsx     # Résumé route
└── main.tsx           # Application entry point
public/                # Images and downloadable résumé
```

## Deployment

The site is deployed on Vercel. The included [`vercel.json`](vercel.json) rewrites `/resume` to the Vite entry point so the résumé page works on direct visits and refreshes.

To deploy your own version, import the repository into Vercel. It detects Vite automatically; use `npm run build` as the build command and `dist` as the output directory.

## Contact

**Abhinav Kumar**

- [GitHub](https://github.com/Justsnav)
- [LinkedIn](https://www.linkedin.com/in/kumar-abhi-nav)
- [LeetCode](https://leetcode.com/u/rag_spark_40/)
- [Email](mailto:003abhinavkumar@gmail.com)

---

If this portfolio inspires you, feel free to explore the code or reach out. Thanks for visiting!
