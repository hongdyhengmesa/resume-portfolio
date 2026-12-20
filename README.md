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
2. **Resume:** the CV lives at `src/assets/images/Hong_Dyhengmesa_CV copy.pdf` and is linked from the hero, navbar, contact section, and footer. All CV links open in a new browser tab.
3. **Images:** place local images in `src/assets/images/` and import them, or use URLs in `src/data/portfolio.js`.
4. **Colors & theme:** update the CSS variables at the top of `src/styles/global.css`.
5. **Sections:** add or remove sections in `src/App.jsx` and create matching components under `src/components/sections/`.

## Notes

- Frontend only (no backend).
- Built with plain React + CSS for a lightweight, easy-to-maintain setup.
- Responsive and designed with a clean, modern UI.
