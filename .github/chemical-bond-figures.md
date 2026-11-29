# Part II: reproducible chemical-bond figures

All figures use the existing ScientificFigure module and MathJax 3.2.1 SVG outlines. Regenerate and verify:

    npm install --prefix .github/figure-tools --ignore-scripts --no-audit --no-fund
    NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-bond-visualizations.js --write
    NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-bond-visualizations.js

The seven figures correspond to the seven original article placeholders. The three parameter sweeps use the standard shared slider/play/pause/reset implementation, with static SVG fallback, and represent model parameters rather than physical time.

1. Signed amplitudes and axial densities: normalized unmodified hydrogen 1s LCAO states, R=2.5 bohr.
2. H2+ energies: analytic integrals from Note A, with fixed exponent 1; shared separation slider and zoomed bonding well.
3. Sigma/pi symmetry: idealized s-like and p-like exponential functions, with peak-normalized signed amplitude per panel; shape comparison only.
4. Polarity: exact two-site projector, with dimensionless Delta/(2t) in [0,5].
5. Dissociation: normalized joint site probabilities at zero overlap, for the g^2 state and neutral singlet.
6. Bond properties: Morse well, De=1, Re=2, reduced mass=40, hbar=1, inverse-length parameter varied. Ground vibrational level from Morse formula; harmonic approximation also shown. Model units, not a molecular fit.
7. Reaction paths: explicitly schematic curves and reactive-center geometry, not a computed potential energy surface or trajectory.

The numerical self-tests check the fixed-1s minimum and depth, node, kinetic energy, antibonding branch, two-site projector, Morse curvature and bound vibrational level. CI checks source/HTML math integrity, all asset paths, all seven SVGs, generated image reproducibility, search indexing, and browser interactions. All model code lives in assets/js/qm-bond-visualizations.js.
