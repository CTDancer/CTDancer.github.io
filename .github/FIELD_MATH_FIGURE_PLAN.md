# Part VIII — Figure Plan v2

All 13 figures share ScientificFigure's MathJax 3.2.1 SVG outline renderer and semantic palette. Blue/rose encode signed potential or residual, purple encodes transforms and boundary weights, green encodes verified relations and field arrows where labelled. Every dynamic scale is fixed during its sweep. All images are mathematical visualizations or explicitly labelled schematics, not molecular simulations.

| Figure | Section | Model and layout | Controls / animation |
|---|---|---|---|
| 1 | Introduction | Exact three-dimensional Coulomb potential and field of four charges at ±x, ±y in scaled units; source-free ball slice, axial cuts and quadratic Taylor limit | Static |
| 2 | 2 | c+x²−y²; full spherical mean c=0.3, surface extrema and two radii | Static |
| 3 | 2 | C² quintic radial mask between 0.35 and 0.85; exact three-dimensional residual φ(w″+6w′/r) | Static |
| 4 | 3 | x, x²−y², x³−3xy² with analytic negative gradients; Hessian and zero trace | Static |
| 5 | 4 | Nine real modes through degree 2 on full longitude–latitude maps, individually normalized; degree-two regular and irregular radial factors | Static |
| 6 | 4 | Rotate quadratic and query together; scalar value, vector and tensor transform consistently | 0–360°; 36-frame GIF |
| 7 | 4 | Exact geometric series and derivative; potential and field error, fixed convergence radius | L=1–60, u=0–0.99; dual sliders |
| 8 | 5 | Contours of Re and Im ζ²; f=ζ+λζ², local equal-scale tangent vectors | λ=0–0.3; 40-frame GIF |
| 9 | 5 | Re x+iz squared and Re projected-plane coordinate squared; weighted sum, three orthogonal slices, trace-free Hessian | Second plane angle 0–180° |
| 10 | 6 | Exact surface and exterior volume densities for target x²−y², plus a 160-node spherical quadrature discretization and computed axial error | Static; source illustrations schematic |
| 11 | 6 | Unit-ball Poisson kernel per surface area, 30° spherical-cap integral, fixed log scale | r/b=0–0.9; 36-frame GIF |
| 12 | 6 | Degree attenuation (r/b)^ℓ and reciprocal amplification | Static |
| 13 | 7 | Analytic residual counterexample at finite collocation points versus harmonic quadratic; schematic function-space comparison | Static |

## Reproduce

From the repository root, after installing the pinned figure dependencies:

```sh
npm ci --prefix .github/figure-tools
NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-field-math-visualizations.js --write
NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-field-math-visualizations.js
NODE_PATH="$PWD/.github/figure-tools/node_modules" python3 .github/scripts/render_field_math_gifs.py
```

GIF regeneration additionally requires CairoSVG and Pillow. They are parameter sweeps, not physical-time simulations, and are linked rather than auto-played. The same JavaScript module generates the static SVGs and live figures. The mathematical self-tests cover Coulomb gradient and Laplacian, mask residual, full-sphere mean, scalar and vector rotation, exact truncation error, conformal tangent orthogonality, Whittaker trace, source quadrature, and Poisson normalization. The browser regression checks the 249 original TeX expressions, three details sections, 13 figures, six sliders, playback/reset and mobile overflow. Jekyll builds also check search, links, figure files and the reading order.
