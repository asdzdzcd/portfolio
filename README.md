# Amanpreet Singh Sardar — Portfolio

React + Vite + Tailwind CSS v4 + Three.js (React Three Fiber) + Motion.
Design: "Architect of the Cloud" (from the Google Stitch export).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Where to edit things

| What | File |
|---|---|
| All text: name, links, projects, skills, journey, resume lines for the search | `src/data/profile.js` |
| Colours, fonts, glass/glow styles (dark + light) | `src/index.css` |
| 3D hero (orbiting AWS service nodes) | `src/three/HeroScene.jsx` |
| 3D globe behind Contact | `src/three/ContactGlobe.jsx` |
| "Query the API" search logic (BM25, runs in the browser) | `src/lib/search.js` |
| Interactive project demos | `src/components/demos/` |
| Smart Roster case study page | `src/pages/SmartRosterCaseStudy.jsx` |
| Photo and resume PDF | `public/amanpreet.jpg`, `public/Amanpreet_Singh_Sardar_CV.pdf` |

Each project in `src/data/profile.js` can have a `code` (repo), `video`, `live` and `caseStudy`
link. A button only shows when its link is set.

The ClusterRadar demo runs the project's real detection rule, ported to `src/lib/clusters.js`.
If you change `detection.py` in that repo, update the port too.

## Deploy on AWS Amplify

Already set up in this repo:

- `amplify.yml` — build spec (Node 22, `npm ci`, `npm run build`, output `dist/`).
- `customHttp.yml` — security headers and long-term caching for hashed assets.
- `scripts/postbuild.mjs` — writes `dist/work/smart-roster/index.html` and `dist/404.html`
  so direct visits and refreshes work.

### Steps

1. Create an **empty** repo on GitHub (no README), e.g. `portfolio`.
2. Push this folder:

   ```bash
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```

3. AWS console → **AWS Amplify** → **Create new app** → **GitHub** → authorise → pick the
   repo and the `main` branch. Amplify reads `amplify.yml` automatically → **Save and deploy**.
4. In the app → **Hosting → Rewrites and redirects** → add this single-page-app rule
   (recommended, so any future routes also work on refresh):

   | Source address | Target address | Type |
   |---|---|---|
   | `</^[^.]+$\|\.(?!(css\|gif\|ico\|jpg\|jpeg\|js\|png\|txt\|svg\|woff\|woff2\|ttf\|map\|json\|pdf\|webp)$)([^.]+$)/>` | `/index.html` | 200 (Rewrite) |

5. Optional: **Hosting → Custom domains** to use your own domain. Then update the
   `og:image` tag in `index.html` to the full URL (e.g. `https://yourdomain.com/amanpreet.jpg`)
   so link previews on LinkedIn/WhatsApp show your photo.

Every `git push` to `main` redeploys automatically.
