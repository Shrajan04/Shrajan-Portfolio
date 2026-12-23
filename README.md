# Shrajan | Software Developer & AI Engineer

I build full-stack applications and AI systems that search documents, answer questions and analyse images. This portfolio brings together four projects, the problems behind them, and how I evaluated the results.

[GitHub](https://github.com/Shrajan04) · [LinkedIn](https://www.linkedin.com/in/shrajankotian/) · [Email](mailto:biruvashrajan@gmail.com)

## Featured projects

| Project | What it does |
| --- | --- |
| Enterprise Multimodal RAG Platform | Searches PDFs, Word documents, presentations and scans using keyword and vector retrieval. Answers include source citations. |
| Student Course Tracker (MERN) | Organises coursework, sends deadline reminders and visualises grades in an interactive GPA dashboard. |
| Microplastic Detection (YOLOv8) | Classifies, counts and estimates the size of microplastics in microscope images. |
| Banking Fraud Workflow Testing | Uses Selenium to check banking workflows and unit tests to verify application logic. |

Select **View Details** on the site to explore each project's design, technology stack and results. The interface illustrations use sample content. The repository contains the portfolio itself.

## How the site works

I built the site with **React 19, Vite 7, JavaScript, CSS and Canvas 2D**. It runs as a static site with no backend or API keys.

- A five-second intro assembles the S monogram from particles. Select **Skip intro** or press **Esc** to go straight to the portfolio.
- The portrait uses simulated depth. Move your pointer over it or touch it to scatter the particles. Smaller screens render half as many points.
- The hero and About Me text animate in sequence. The site respects the device's reduced-motion preference.
- Section links such as `#Projects` open directly. Refreshing the page returns to the hero.

## Run locally

Use Node.js 22.12 or later and npm. From the folder containing `package.json`, run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. On subsequent runs, use `npm run dev`. Press **Ctrl+C** to stop the server.

### Preview the production build

```sh
npm run build
npm run preview
```

Vite writes the production files to `dist/`. Rebuild after making changes to refresh the production preview.

## Update the portfolio

| Change | Files |
| --- | --- |
| Hero copy, navigation and contact links | [main.jsx](src/main.jsx) |
| Biography and skill categories | [About.jsx](src/About.jsx) and [skills.json](src/skills.json) |
| Project descriptions and results | [projects.json](src/projects.json) |
| Project cards, dialogs and illustrations | [Work.jsx](src/Work.jsx) and [Illustrations.jsx](src/Illustrations.jsx) |
| Intro, monogram and typewriter | [Intro.jsx](src/Intro.jsx), [logo.svg](src/logo.svg) and [Typewriter.jsx](src/Typewriter.jsx) |
| Portrait rendering and interactions | [Art.jsx](src/Art.jsx) and [portrait.bin](public/portrait.bin) |
| Layout, colours and animation styles | [style.css](src/style.css), [hero.css](src/hero.css) and [intro.css](src/intro.css) |
| Page title and metadata | [index.html](index.html) |

Keep the illustrations in the same order as the entries in `projects.json`. Each project uses its position in the list to select its illustration.

The [skill icons](public/skills.svg) include marks from [SVG Logos](https://icon-sets.iconify.design/logos/) and [Simple Icons](https://icon-sets.iconify.design/simple-icons/), distributed under CC0. Brand marks belong to their respective owners. The icon mapping is in `src/main.jsx`.

## Deploy to Vercel

1. Import the Git repository and choose the directory containing `package.json` and `vercel.json` as the project root.
2. Select the Vite preset. Use `npm ci` for installation, `npm run build` for the build and `dist` for the output directory.
3. Deploy without environment variables. Check the intro, mobile navigation, project dialogs and email copy button on the HTTPS preview.

## Public data and security

The contact links and [portrait data](public/portrait.bin) are publicly accessible. The portrait file contains enough information to render a recognisable face. Keep credentials and original photos out of the repository.

[Vercel configuration](vercel.json) defines the site's security headers. The [Vite configuration](vite.config.js) applies the same headers to the local production preview. If you deploy elsewhere, configure equivalent headers on that host.
