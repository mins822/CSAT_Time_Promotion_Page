# 수능타임 (CSAT Time) — Promotional Website

GitHub Pages static promotional website for the **CSAT Time (`수능타임`, `com.mins822.csattime`)** Android application (`v1.1.35194`).

## Features Highlighted
- **Interactive ClothLift Analog Clock**: Real-time Canvas clock stage with drag-to-scrub hands, accurate ClothLift shadows, and Light / Dark / Sepia / Ambient palette switching.
- **37 Official CSAT Bell Cues**: Interactive timetable preview (`08:05` Period 1 Entry Prep to `17:45` Period 5 End) with Web Audio chime synthesis and full 37-bell catalog.
- **28-Seat Exam Hall Simulator**: Interactive `4 × 7` classroom grid simulating log-normal page turns and pencil/OMR activity across Korean, Math, English, and History.
- **Core App Modules**: Study & Progress Management (2015/2022 curriculum), Schedules & D-Day, Android 16/17 Live Update & Samsung Now Bar, Custom 3-Step Bell Builder, and Local `.json` / `.zip` Backup & Restore.
- **Bilingual (`한국어` / `English`)**: Instant in-place switching via the globe selector in the top-right corner.

## Project Structure
```text
.
├── .github/workflows/deploy-pages.yml
├── .nojekyll
├── assets/
│   └── icon.svg
├── privacy/
│   └── index.html
├── index.html
├── styles.css
├── i18n.js
├── app.js
└── README.md
```

## Local Preview
Run any static file server in this directory:
```powershell
python -m http.server 8080
```
Then open `http://localhost:8080`.

## Deploying to GitHub Pages
1. Push this directory to a GitHub repository (`main` branch).
2. In GitHub **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** (uses `.github/workflows/deploy-pages.yml`) or **Deploy from a branch** (`main` / `/ (root)`).
3. Your site will be live at `https://<username>.github.io/<repository>/`.
