# Copilot Instructions

- This repository contains a small static hotel landing page and an unrelated Python exercise.
- `index.html`, `style.css`, and `script.js` form the web UI. `exam.py` is a standalone Python class definition and is not wired into the website.
- Treat the web project as a static site: no Node/npm build, no bundler, no server framework detected.
- For UI changes, edit `index.html` for markup, `style.css` for layout and theme, and `script.js` for interactive behavior.
- `script.js` currently manages:
  - modal open/close (`openModal` / `closeModal`)
  - closing modal by clicking outside
  - demo form submission with `preventDefault`, alert, reset
  - header padding change on scroll
- `style.css` uses CSS custom properties and a mobile-friendly grid layout for hero/features. Preserve the current design vocabulary: `.hero`, `.grid-features`, `.feature-card`, `.modal`, and `.btn-primary`.
- `index.html` is written in Spanish and uses native anchors for sections (`#features`, `#demo`, `#pricing`). Keep text labels consistent if you modify copy.
- There is no test suite or build command in this repo. Verify web changes by opening `index.html` in a browser; verify Python by running `python exam.py` or importing `Punto2D` in a separate script.
- External dependency: Google Fonts for `Inter` loaded in `index.html`.
- If asked to add functionality, avoid introducing frameworks that are not already present. Keep the implementation lightweight and inline with the current plain HTML/CSS/JS structure.

Please review these instructions and tell me if any section is unclear or missing important project context.