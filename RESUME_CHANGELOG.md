# Resume / CV changelog

`src/data/portfolio.js` is the **single source of truth** for the portfolio website and the printable `public/cv.html`.
The CV served at `public/Hong_Dyhengmesa_CV.pdf` is copied from `resumeMeta.source` (`src/assets/images/Hong_Dyhengmesa_resume.pdf`).
Dated snapshots of earlier CVs are kept in `resume-history/`.

## How to record a change

1. Edit `src/data/portfolio.js` (skills, projects, experience, education, contact, summary).
2. Bump `resumeMeta.version` and `resumeMeta.updated` at the top of the file.
3. If you have a new hand-made CV PDF, replace `src/assets/images/Hong_Dyhengmesa_resume.pdf` and save a dated copy in `resume-history/`.
4. Add an entry below describing what changed.
5. Run `npm run cv:build` to regenerate `public/cv.html`, publish `public/Hong_Dyhengmesa_CV.pdf`, and update `public/cv-manifest.json`.
6. Run `npm run cv:check` (and `npm run build`) before committing.

`npm run cv:check` fails when the served PDF no longer matches `resumeMeta.source`, when `public/cv.html`/manifest drift from `src/data/portfolio.js`, or when a component hardcodes a PDF link instead of using `personal.resume`. CI runs it on every push and pull request.

## History

### 1.2.2 — 2026-12-24

- Moved the deployed site URLs for NeaMeSocial (`https://nmsfrontend.vercel.app/login?redirect=/`) and Cambodian Nurse License System (`https://ccn.dev.camcyber.com/#/auth`) from `source` to `live` so their cards show "Live demo"; `source` now points to the GitHub profile. Served CV PDF unchanged.

### 1.2.1 — 2026-12-24

- Changed the site role from "Full-Stack Web Developer" / "Full-Stack Developer" to "Web Developer" (data, page title/meta, About and Skills copy, Hero stat, and printable `public/cv.html`) to match the served CV. The served PDF was unchanged.

### 1.2.0 — 2026-12-24

- Replaced the served CV with the redesigned hand-made PDF from `src/assets/images/Hong_Dyhengmesa_resume.pdf` (archived as `resume-history/2026-12-24-Hong_Dyhengmesa_resume-v2.pdf`); all Download CV / Resume links now serve it via `personal.resume`.
- `resumeMeta.source` now controls the served PDF: `npm run cv:build` copies it verbatim to `public/Hong_Dyhengmesa_CV.pdf` and `npm run cv:check` verifies the copy and PDF text against the portfolio data.
- Synced portfolio data to the new CV: removed Spring Boot from the profile/about text, set the internship period to `July 2026 – October 2026` with company `CNLS`, and removed `Networking` from the ClassroomCast stack.

### 1.1.3 — 2026-12-24

- Added the live demo link (`https://ecommerce-e-stores.netlify.app/`) for the E-Shop (e-store) project.

### 1.1.2 — 2026-12-24

- Changed the About section's school abbreviation from `ICE` to `ITC` (now uses `education[0].shortName` consistently with the Hero; removed the unused `shortDegree` field).

### 1.1.1 — 2026-12-24

- Removed the site-only `Conference Management System` (Spring Boot, Java, Apache Tomcat, MySQL) project from `src/data/portfolio.js`; the CV was unaffected because it had `includeInCV: false`.

### 1.1.0 — 2026-12-24

- Synced portfolio data with the updated CV (`resume-history/2026-12-24-Hong_Dyhengmesa_resume.pdf`).
- Technology sections aligned to the CV: Frontend (`Vue.js`, `Tailwind CSS`, `Pinia`), Backend (`NestJS`, `Node.js`, `Express.js`), Database (`PostgreSQL`, `MySQL`, `Sequelize ORM`), Tools (`Git`, `GitHub`, `Docker`, `Postman`). Removed older skills that were not in the updated CV (`Java`, `C/C++`, `Dart`, `SQL`, `Spring Boot`, `Flutter` from the skills list); `Spring Boot` remains in the summary text.
- Added CV project bullets and work experience bullets to `src/data/portfolio.js`; `includeInCV` marks which projects/experiences are printed on the CV (site-only projects are kept out to match the CV).
- Fixed the broken CV link (`Hong_Dyhengmesa_CV copy.pdf` had been deleted); all Download CV / Resume links now use `personal.resume`.
- Replaced the manually maintained PDF with a generated CV built from `src/data/portfolio.js`, plus a manifest, drift check (`npm run cv:check`), and GitHub Actions check.
- Removed hardcoded technology and school labels from `Hero.jsx` and `About.jsx` so the UI derives them from the same data.

### 1.0.0 — 2026-12-23

- Previous portfolio state (commit `043a482`), with `Hong_Dyhengmesa_CV copy.pdf` linked from the site and a broader skills list (`Java`, `JavaScript`, `C/C++`, `Dart`, `SQL`, `Vue.js`, `Node.js`, `Express.js`, `NestJS`, `Spring Boot`, `Flutter`, `PostgreSQL`, `MySQL`, `Git`, `GitHub`, `Docker`, `Postman`).
