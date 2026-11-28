# Quantum mechanics of molecules, v3 — figure sources

The article uses the existing Scientific Figure component with MathJax SVG paths and fixed semantic colors.

- New figures: assets/js/qm-v3-visualizations.js
- Reused analytical models: assets/js/qm-visualizations.js (Born–Oppenheimer, orbital interference, marginalization).
- Static SVGs: images/notes/quantum-mechanics-v3/ and images/notes/quantum-mechanics/.
- Recreate or verify the new SVGs from the repository root:
  - npm install --prefix .github/figure-tools --ignore-scripts --no-audit --no-fund
  - NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-v3-visualizations.js --write
  - Omit --write to verify the committed SVGs.
- The optional GIF is a 24-frame sweep of relative phase in 15-degree increments, with longer holds at 0 and 180 degrees. It is linked rather than automatically played. It depicts a parameter sweep, not a time-dependent physical simulation. Run the generator below with Python (CairoSVG and Pillow) and the same Node environment.

The supplied article's scientific prose, headings, table, optional mathematical notes, and references are preserved. The publication step adds front matter, figure includes and captions, and converts decorative boxed formulas to the site's color-only emphasis style.
