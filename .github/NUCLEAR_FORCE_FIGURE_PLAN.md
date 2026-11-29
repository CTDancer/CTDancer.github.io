# Part VI — Figure Plan v2

**How Do Electrons Move Atomic Nuclei?**

All nine figures use the existing Scientific Figure Component, true LaTeX vector labels and the series' semantic palette. Blue denotes electronic state or occupations, green density/force/results, purple induced response, ochre energy and external fields, rose repulsion or negative curvature, and gray reference guides. Key equations use color rather than boxes. The diagrams are explicitly identified as analytical toy models or conceptual illustrations, not ab initio calculations.

| Section | Figure | Mathematical basis and layout |
|---|---|---|
| 1 | energy-force | Morse potential and its negative derivative on a shared separation axis; equilibrium and signs of force. Static. |
| 2 | hellmann-feynman | Unit-state circle for a real 2D illustration; cancellation of the state-derivative terms for a normalized eigenstate. General complex states require only vanishing real part. Static. |
| 3 | density-force | Selected electron-density elements, inverse-square distance weights and opposing equal contributions, plus nuclear repulsion. Static schematic, not a net molecular force. |
| 4 | force-paths | Direct nuclear force and density-mediated force, with Lehmann factors V_m0, b_Am and excitation gap. Static. |
| 5 | mixed-response | Two mixed derivatives of the total molecular energy, and separately of the electronic energy functional. Signs and conventions kept distinct. Static. |
| 6 | coupled-model | Exact ground-state two-site model t=1, g=1.4, k=1.2, d=1. Compare old and minimized geometry, occupations, energy, restoring/electronic/total force. Field slider [-1,1], default 0.6. GIF is a parameter sweep, not time. |
| 6 | relaxation | Weak-field harmonic formula alpha_relaxed = alpha_el + B²/K, with alpha_el=0.25 and B=-0.35. Effective K slider [0.25,2], default 0.71; not the original bare k. Stable branch only. |
| 7 | landscape | U=(x²−1)²/4+y²/2, arrows proportional to negative gradient, paths y=0 and y=h(1−x²), identical endpoints, different maxima. h in [0,1.2]. Only the stationary saddle is a transition-state candidate. |
| 8 | nuclear-motion | Classical harmonic oscillation for reduced masses in ratio 1:2, equal stiffness and initial displacement, time in periods of the lighter oscillator. Kinetic/potential energies exchange, total conserved. Slider [0,3], forward playback stops at endpoint. GIF finite and nonlooping. |

Reproduction: install pinned MathJax with `npm install --prefix .github/figure-tools --ignore-scripts --no-audit --no-fund`, then run `NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-nuclear-force-visualizations.js --write`. Omit --write to verify existing SVGs against their generated versions. Run `NODE_PATH="$PWD/.github/figure-tools/node_modules" python .github/scripts/render_nuclear_force_gifs.py` with CairoSVG and Pillow to regenerate GIFs. Analytic derivative, reciprocity, equilibrium, curvature and energy-conservation checks are in the JS model. Browser regression checks use the full pinned SVG MathJax bundle and verify all 199 source formulas, four interactive figures and forward-only physical-time playback.
