# AgriMix Planner

AgriMix Planner is a browser app for fertilizer formulation and safe tank-mix planning for:
- Foliar spray
- Soil fertigation / drip fertigation
- Hydroponics
- Liquid nutrient solution preparation

## What this build includes

- User authentication (local demo auth with register/login)
- Farmer mode and Expert mode UI
- 120+ complete chemical records with:
  - nutrient % (NPK + micro info)
  - solubility
  - spray max limits
  - purity (98–100% assumption)
  - categories for NPK, micronutrients, macronutrients, PGR, organic acids/biostimulants
- Manual mixing workflow: select chemicals → enter amount/water/purity → calculate
- Target NPK workflow: enter target ratio → app suggests integer chemical amounts
- Crop + acreage based recommendation with tank sizes (15/16/20 L)
- Compatibility warning engine (e.g., calcium+sulfate, calcium+phosphate, etc.)
- Agronomic safety engine (estimated EC, osmotic pressure, burn probability, safe salt load)
- Save/load formulations per user
- Chemical database list visible even if unused

## Run

Because it is a static app, open `index.html` directly in browser.

Optional local server:

```bash
python -m http.server 8080
```

Then open http://localhost:8080

## Architecture snapshot

- `index.html`: UI screens and workflows
- `styles.css`: farmer-friendly responsive styling
- `chemicals.js`: 120+ chemical database, crop profiles, compatibility rules
- `app.js`: auth, formula engine, safety engine, recommendation engine, persistence

## Important safety note

This app provides **decision support** and not a legal agronomic prescription.
Always run a jar test and a small field trial before full-scale use.
