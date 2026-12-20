# Dairy Farm Management Toolkit (`kukaf-tools`)

Zero-build, offline-ready static web application built with pure **HTML5, CSS3, and Vanilla ES6+ JavaScript** for GitHub Pages (`https://kukaf.com/kukaf-tools/`).

## Files
- `index.html` — Semantic 8-module single-page application integrated with the unified `kukaf.com` header and footer.
- `styles.css` — Mobile-first, high-contrast barn-friendly styles extending `../assets/css/style.css`, plus print-friendly CSS for wall mixing recipes and conversion tables.
- `app.js` — Modular live calculation engine, input validation, status badges, copy/print actions, and `localStorage` persistence.

## Modules Included
1. **Metric & Unit Conversion Tables** (interactive converter + printable wall table)
2. **Milk Production & Feed Efficiency** (ECM, 4% FCM, FE, concentrate vs. forage milk split)
3. **Nutrition, Forage Quality & Ration** (4 DMI estimators, forage/concentrate balance & as-fed mixer converter, DDM/TDN/NE<sub>L</sub>/DP/Silage ME, 10-sample PSPS CV calculator, bunker silo density & porosity, grazing wedge demand)
4. **Water Intake** (Murphy et al. 1983 FWI + calf 2:1 / 4:1 water-to-feed ratio checker)
5. **Heat Stress & Cooling** (THI with threshold alerts + feed-lane soaker nozzle calculator)
6. **Cow Comfort, Lameness & Footbath** (CCI, SSI, lameness incidence rate, printable footbath wall mixing recipe)
7. **Reproduction & Herd Monitoring** (IR, P/AI, 21-day PR, 100/200/300-day in-calf rates)
8. **Parlor Throughput & Calf Cold-Weather** (cows/hr + extra ME/NE energy adjustment)

## GitHub Pages Deployment
1. Commit `index.html`, `styles.css`, `app.js`, and `README.md` to the `main` branch of `kukaf-home`.
2. GitHub Pages serves the toolkit automatically at **`https://kukaf.com/kukaf-tools/`**.
3. No build step, Node/npm, or external API keys are required. Inputs persist locally in the browser via `localStorage`.
