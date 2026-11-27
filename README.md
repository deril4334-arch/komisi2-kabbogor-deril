# DPRD Secretariat — Commission II Portal

A responsive, bilingual (`EN` / `ID`) landing page website for the **DPRD Secretariat — Commission II** (Economy, Regional Finance, BUMD, Trade, MSMEs, Tourism, Food Security, and Manpower).

## Files

- `index.html` — Semantic landing page markup, SVG civic crest, and accessible modal/form structure.
- `styles.css` — Civic editorial design system (warm stone canvas, deep legislative navy, republic gold accents, responsive grid).
- `data.js` — Centralized bilingual content (`EN` and `ID`): leadership roster, partner regional agencies (OPD), agenda items, fiscal oversight data, and PPID documents.
- `app.js` — Interactive controller for language switching, sector spotlight tabs, agenda filtering & live search, fiscal year switcher, detail modals, and aspiration ticket tracking.

## Quick Local Preview

From this folder, start a static HTTP server with Python:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Customization

Update `data.js` to replace placeholder names, regional agency names (`OPD`), office address, and budget figures with your specific provincial, regency, or municipal DPRD Commission II details.
