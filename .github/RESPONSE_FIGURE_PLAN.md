# Part IV — Figure Plan v2

*How Do Electric Fields Reshape Electronic Structure?*

Use the existing Scientific Figure Component, true MathJax SVG paths, the site palette, shared axes within comparisons, concise English captions, static fallbacks, and accessible parameter sweeps. No boxed formula emphasis. All models are analytical teaching models, not real-molecule simulations. The only schematic numerical example is the explicitly illustrative three-excited-state coupling panel.

| Section | Figure | Specification |
|---|---|---|
| 1 | field-and-potential | Uniform positive field; spatial field arrow right, electron force left. Shared horizontal coordinate for phi/E = -x and v/(eE) = x, gauge chosen at x=0. Static. |
| 2 | two-site-response | Exact two-site occupations, linear tangents, current site energies and occupation bars. Slider u/t from -4 to 4, initial 0.2; small-perturbation region indicated. |
| 3 | state-mixing | Illustrative reference energy ladder; gaps 1,2,3; V_m0 = 0.12,0,-0.24 in the same energy unit; coefficients -0.12,0,0.08. Static signed basis coefficients, not occupation probabilities or transitions. |
| 4 | transition-density | Analytic normalized harmonic oscillator psi0 and psi1 with identical amplitude axes, product T1 with opposite signed lobes. Integral zero. Static. |
| 5 | spatial-coupling | Compare odd x/2 and even x^2/4 potential-energy perturbations, products with T1, analytic integrals 1/(2sqrt(2)) and zero. Only the coupling to state 1 is shown; even potentials can couple other states. Static. |
| 5 | nonlocal-response-kernel | Additional visualization after the continuous kernel discussion. Sum the first 12 excited harmonic-oscillator eigenstates (finite Lehmann approximation, not the exact infinite sum). Fixed signed color scale; x is observation coordinate, x' input coordinate. Apply a Gaussian potential -0.10 exp[-(x'-center)^2/(2*0.42^2)], integrate on [-8,8] via trapezoidal quadrature; show gain and loss across space. Slider center -2 to 2, initial -1. No interpretation as a particle path. |
| 5–6 | response-matrix | Matrix in units of 1/(4t); explicit action on (-u,0) and (u,u), conservation and null direction. Static. |
| 7 | oscillator-polarization | Exact normalized n_f(x)=n_0(x+f), exact density difference and linear approximation -2fxn_0(x). Display induced dipole f and energy change -f^2/2. Slider f from -1 to 1, initial 0.35. A 40-frame GIF sweeps -0.8 to 0.8 and back. Different static Hamiltonians, not physical time evolution. |

Regenerate static SVGs from the repository root with `NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-response-visualizations.js --write`. Omit `--write` for byte-for-byte regeneration and model tests. Regenerate the GIF with `NODE_PATH="$PWD/.github/figure-tools/node_modules" python .github/scripts/render_response_gif.py` (CairoSVG and Pillow required).
