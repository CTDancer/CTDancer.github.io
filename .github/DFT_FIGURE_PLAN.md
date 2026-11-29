# Part III — Figure Plan v2

`Can Electron Density Describe an Entire Molecule?`

All seven figures use the existing Scientific Figure Component for true LaTeX outlines, semantic colors, static SVGs, captions and accessible controls. No generated scientific data or arbitrary orbital shapes are used. The one-electron and Hubbard dimer quantities are exact for the stated lattice models, not quantitative continuum-molecule calculations.

| Article section | Figure | Model, composition, interaction |
|---|---|---|
| 1 | same-density | Two eigenvectors of H0, signed amplitudes, equal population bars, energies -t and +t. Static. |
| 2 | inverse-mapping | Exact q=-d/sqrt(d²+4), d=Delta/t, and inverse; curve, site energy levels and populations synchronized. Slider d=-6…6, initial -1.5. |
| 3 | constrained-search | Internal energy at fixed q and relative phases, lower envelope F(q), and total energy after adding d q/2. Slider d=-3…3, initial 1.5. |
| 4 | hubbard-dimer | Exact two-electron symmetric Hubbard dimer, joint probabilities and equal marginals, exact energy and frozen-orbital bound, double occupation. Slider U/t=0…12, initial 4. |
| 5 | scf-loop | Conceptual KS cycle plus computed toy feedback: d_s=1.5+4q_in, q_out=-d_s/sqrt(d_s²+4), q_next=(1-eta)q_in+eta q_out. From q=0.8, compare eta=1 and 0.25. Residual plotted logarithmically. Static final frame and a 15-frame nonlooping GIF; these are algorithm iterations, not physical time, and not an ab initio calculation. |
| 6 | hydrogen-cancellation | Exact hydrogen 1s Hartree potential and its negative, nuclear and effective potential, cancellation of energies ±5/16 hartree. Plot the nuclear term only at r>=0.2 bohr. Static. |
| 7 | fractional-charge | Exact piecewise-linear ensemble energy through illustrative relative integer energies 0.9, 0, -0.3; illustrative convex error -0.3 alpha(1-alpha) at fixed endpoints. Ensemble probability bar. Static; not a real molecule or specific approximate functional. |

Colors: blue for states/orbitals, green for density/results, purple for coupling/coherence/correlation, rose for external perturbation or signed negative amplitude, ochre for energy. No decorative equation boxes. Mathematical models, plotting parameters, and checks are in `assets/js/qm-dft-visualizations.js`. Regenerate SVGs with `NODE_PATH="$PWD/.github/figure-tools/node_modules" node assets/js/qm-dft-visualizations.js --write` after installing the pinned renderer. Generate the GIF using `NODE_PATH="$PWD/.github/figure-tools/node_modules" python .github/scripts/render_dft_scf_gif.py` (Pillow and CairoSVG required).
