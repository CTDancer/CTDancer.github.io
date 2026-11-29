# Part V — Figure Plan v2

**Why Do Molecules Respond Differently to Electric Fields?**

All figures reuse the website Scientific Figure Component (MathJax 3.2.1 SVG outlines, original analytical models, semantic palette, static fallback and shared interaction controls). Use fixed axes during parameter sweeps; never present these comparisons of ground states as real-time dynamics. No boxed equation emphasis.

| Section | Figure | Visual argument and exact model |
|---|---|---|
| 1 | anisotropy | Unit field direction 0–90 degrees; diagonal 2D tensor (4,1); field and induced dipole vectors in their own normalized units. The ellipse is the locus of induced dipoles, not a molecular shape. |
| 2 | torsion | End-on projection of p orbitals for 0, 45, 90 degrees; positive/negative amplitudes and relative axes. Cosine hopping is an illustrative approximation, not orbital overlap itself. |
| 2 | coupling-response | Exact one-electron susceptibility 4t²/(Δ²+4t²)^(3/2); reference curves Δ/E*=0 and 1.2, selectable middle curve (initial 0.6). t/E* slider 0.1–1.5; bias slider 0–1.5. Show gap and squared transition density and maxima within plotted range. GIF sweeps t at Δ/E*=0.6, excluding the degenerate point. |
| 3 | hydrogenic | Exact radial probabilities 4Z³r² exp(-2Zr), Z=1,2,3; α=4.5/Z⁴ a.u.; label most probable radius. Not a universal molecular protonation trend. |
| 4 | hubbard-response | Exact two-electron symmetric Hubbard model; fixed marginals n_A=n_B=1, singlet and double-occupation weights, bare and exact susceptibility and accessible charge excitation gap. U/t slider 0–12. |
| 5 | feedback | Algebraic feedback with δv_ext, δv_KS, χ_s, δn and induced potential Kδn; K=v_c+f_xc. Not a physical time sequence. |
| 7 | screening | Stable scalar branch ak from -0.8 to 4; ratio 1/(1+ak), local quadratic energy ΔE=(a⁻¹+k)δq²/4+δΔ δq/2 at a=1/E*, δΔ=0.12 E*. GIF sweeps the same range. Pole excluded. |
| 8 | finite-field-response | Exact symmetric one-electron q(Δ) and central secant; analytic truncation error and assumed population-difference noise bound 10⁻⁶/(η/t). Not measured DFT numerical error. |

The two GIFs have 38 frames each. All math labels are true LaTeX outlines; colors follow the existing palette: blue for electronic states/reference, green for density/response, purple for transition amplitudes and feedback, ochre for energy/potential, rose for negative amplitude or enhancement warning. Each figure is a mathematical or explicitly labeled schematic illustration, not a molecular calculation.

Regenerate after installing the pinned MathJax package:

```
NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-molecule-response-visualizations.js --write
NODE_PATH="$PWD/.github/figure-tools/node_modules" python .github/scripts/render_molecule_response_gifs.py
```

The second command requires Pillow and CairoSVG. `check_molecule_response_browser.py` verifies the actual built page, math, five sliders across four interactive figures, play/pause/reset, four optional notes and mobile scrolling. The static generator verifies the analytic derivatives, susceptibility maxima, hydrogenic normalization, Hubbard limit and monotonicity, feedback residual, finite differences and valid SVG output.
