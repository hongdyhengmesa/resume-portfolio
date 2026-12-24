# Portfolio (React + Vite)

A clean, modern personal portfolio built with **React** and **Vite** (frontend only).

## Getting started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# build for production
npm run build

# preview the production build
npm run preview
```

## Folder structure

```text
portfolio-v2/
├── public/
│   └── favicon.svg                 # Site icon
├── src/
│   ├── assets/
│   │   └── images/                 # Local images (profile photo, project screenshots, etc.)
│   ├── components/
│   │   ├── common/                 # Reusable UI pieces (e.g. ProjectCard)
│   │   │   ├── ProjectCard.jsx
│   │   │   └── ProjectCard.css
│   │   ├── layout/                 # App shell components
│   │   │   ├── Navbar.jsx / .css
│   │   │   └── Footer.jsx / .css
│   │   └── sections/               # Page sections
│   │       ├── Hero.jsx / .css
│   │       ├── About.jsx / .css
│   │       ├── Skills.jsx / .css
│   │       ├── Projects.jsx / .css
│   │       ├── Experience.jsx / .css
│   │       └── Contact.jsx / .css
│   ├── data/
│   │   └── portfolio.js            # All portfolio content in one place (edit this first)
│   ├── hooks/                      # Custom React hooks (add as needed)
│   ├── styles/
│   │   └── global.css              # Design tokens, reset, and shared utilities
│   ├── App.jsx                     # Composes the page sections
│   └── main.jsx                    # React entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Customize it

1. **Personal info & content:** edit `src/data/portfolio.js` (name, role, bio, skills, projects, experience, education, socials).
2. **Resume:** the hand-made CV in `src/assets/images/Hong_Dyhengmesa_resume.pdf` (`resumeMeta.source`) is copied to `public/Hong_Dyhengmesa_CV.pdf` by `npm run cv:build`, while `public/cv.html` is generated from `src/data/portfolio.js`. It is linked from the hero, navbar, contact section, and footer via `personal.resume`. All CV links open in a new browser tab.
3. **Images:** place local images in `src/assets/images/` and reference them with `new URL('../assets/images/<file>', import.meta.url).href` in `src/data/portfolio.js`, or use URLs directly. Skill logos are bundled locally in `src/assets/images/skills/` and imported in `src/components/sections/Skills.jsx`.
4. **Colors & theme:** update the CSS variables at the top of `src/styles/global.css`.
5. **Sections:** add or remove sections in `src/App.jsx` and create matching components under `src/components/sections/`.

## Keeping your CV and portfolio in sync

`src/data/portfolio.js` is the single source of truth for the website and the printable `public/cv.html`, and `resumeMeta.source` points to the hand-made CV PDF served to visitors.

```bash
npm run cv:build   # regenerate public/cv.html, copy the source PDF to public/Hong_Dyhengmesa_CV.pdf, update public/cv-manifest.json
npm run cv:check   # fail if the PDF/HTML/manifest drifted from the source PDF or src/data/portfolio.js
npm run cv:html    # regenerate only the printable HTML
```

When you change a technology or job:

1. Edit `src/data/portfolio.js`, bump `resumeMeta.version` and `resumeMeta.updated`.
2. If you have a new hand-made CV PDF, replace `src/assets/images/Hong_Dyhengmesa_resume.pdf` and save a dated copy in `resume-history/`.
3. Add a dated entry to `RESUME_CHANGELOG.md`.
4. Run `npm run cv:build`, `npm run cv:check`, and `npm run build`.

`cv:check` also runs in GitHub Actions on every push and pull request. Don't edit `public/Hong_Dyhengmesa_CV.pdf` or `public/cv.html` directly — they are published/verified from the source PDF and data.

## Notes

- Frontend only (no backend).
- Built with plain React + CSS for a lightweight, easy-to-maintain setup.
- Responsive and designed with a clean, modern UI.
