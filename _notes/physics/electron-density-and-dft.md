---
title: "Can Electron Density Describe an Entire Molecule?"
category: Physics
learning_order: 3
date: 2026-11-29
tags: [Quantum Mechanics, Quantum Chemistry, Electron Density, Density Functional Theory]
summary: "From the Hohenberg–Kohn theorems to Kohn–Sham density functional theory"
figure_scripts:
  - /assets/js/qm-dft-visualizations.js
---

In [Part II](/notes/physics/quantum-mechanics-of-chemical-bonds/), we saw that two electrons can have the correct average population on each hydrogen atom and still be described incorrectly. A model of a stretched hydrogen molecule might predict one electron per atom on average, yet allow both electrons to occupy the same atom half of the time. The electron density alone does not directly tell us whether this happens.

Now consider one of the most widely used approaches in quantum chemistry: density functional theory (DFT). Its starting point is that we can describe the ground-state electronic structure of a molecule using just its electron density. How can this be possible if reducing a wavefunction to a density loses information?

The answer lies in a distinction between an arbitrary quantum state and a ground state of a physical Hamiltonian. Understanding that distinction takes us from a simple two-site model to the theoretical foundations of DFT, and finally to what happens inside a practical electronic structure calculation.

This article builds on [Part I](https://ctdancer.github.io/notes/physics/quantum-mechanics-of-molecules/) and [Part II](/notes/physics/quantum-mechanics-of-chemical-bonds/). We use atomic units (<span class="note-math-inline" data-tex="&#92;hbar&#61;m&#95;e&#61;e&#61;4&#92;pi&#92;varepsilon&#95;0&#61;1">&#92;hbar&#61;m&#95;e&#61;e&#61;4&#92;pi&#92;varepsilon&#95;0&#61;1</span>) and consider nonrelativistic electronic ground states at fixed nuclear positions unless otherwise stated.

## 1. What information does an electron density lose?

Recall our electron with two possible location states, <span class="note-math-inline" data-tex="&#124;A&#92;rangle">&#124;A&#92;rangle</span> and <span class="note-math-inline" data-tex="&#124;B&#92;rangle">&#124;B&#92;rangle</span>. For an orthonormal pair of states, the symmetric and antisymmetric combinations are

<div class="note-math-display" data-tex="&#124;&#43;&#92;rangle&#61;&#92;frac&#123;&#124;A&#92;rangle&#43;&#124;B&#92;rangle&#125;&#123;&#92;sqrt2&#125;&#44;&#92;qquad&#10;&#124;&#45;&#92;rangle&#61;&#92;frac&#123;&#124;A&#92;rangle&#45;&#124;B&#92;rangle&#125;&#123;&#92;sqrt2&#125;&#46;">&#124;&#43;&#92;rangle&#61;&#92;frac&#123;&#124;A&#92;rangle&#43;&#124;B&#92;rangle&#125;&#123;&#92;sqrt2&#125;&#44;&#92;qquad&#10;&#124;&#45;&#92;rangle&#61;&#92;frac&#123;&#124;A&#92;rangle&#45;&#124;B&#92;rangle&#125;&#123;&#92;sqrt2&#125;&#46;</div>

Both states give a probability of <span class="note-math-inline" data-tex="1&#47;2">1&#47;2</span> of finding the electron at either site. But for the Hamiltonian

<div class="note-math-display" data-tex="H&#95;0&#61;&#92;begin&#123;pmatrix&#125;0&#38;&#45;t&#92;&#92;&#45;t&#38;0&#92;end&#123;pmatrix&#125;&#44;&#92;qquad t&#62;0&#44;">H&#95;0&#61;&#92;begin&#123;pmatrix&#125;0&#38;&#45;t&#92;&#92;&#45;t&#38;0&#92;end&#123;pmatrix&#125;&#44;&#92;qquad t&#62;0&#44;</div>

their energies are <span class="note-math-inline" data-tex="&#45;t">&#45;t</span> and <span class="note-math-inline" data-tex="&#43;t">&#43;t</span>. The parameter <span class="note-math-inline" data-tex="t">t</span> is the coupling between the sites, measured in energy units. The different relative signs change the energy even though the site populations are identical.

{% include scientific-figure.html id="same-density" kind="same-density" src="/images/notes/electron-density-and-dft/same-density.svg" title="Figure 1. Same site populations, different states and energies." alt="Two orthogonal states have identical site populations but different relative phases and energies. The plus and minus signs label probability amplitudes, not charges." caption="Two orthogonal states of the same one-electron two-site Hamiltonian. The signed amplitudes have equal magnitudes; the green bars show identical site populations. The two energies differ by 2t. Signs denote amplitudes, not charge. The populations are discrete, not the continuous densities of overlapping atomic orbitals." %}

In a real molecule, the density is a continuous function rather than two numbers. For <span class="note-math-inline" data-tex="N">N</span> electrons, it is obtained by summing over the spin and integrating out the coordinates of all but one electron:

<div class="note-math-display" data-tex="n&#40;&#92;mathbf r&#41;&#61;N&#92;sum&#95;s&#92;int&#124;&#92;Psi&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;x&#95;2&#44;&#92;ldots&#44;x&#95;N&#41;&#124;&#94;2&#92;&#44;dx&#95;2&#92;cdots dx&#95;N&#46;">n&#40;&#92;mathbf r&#41;&#61;N&#92;sum&#95;s&#92;int&#124;&#92;Psi&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;x&#95;2&#44;&#92;ldots&#44;x&#95;N&#41;&#124;&#94;2&#92;&#44;dx&#95;2&#92;cdots dx&#95;N&#46;</div>

Here <span class="note-math-inline" data-tex="x&#95;i">x&#95;i</span> includes the position and spin of electron <span class="note-math-inline" data-tex="i">i</span>. The density gives the expected number of electrons per unit volume, so its integral is <span class="note-math-inline" data-tex="N">N</span>. It is much simpler than the wavefunction, which depends on the positions of all <span class="note-math-inline" data-tex="N">N</span> electrons together. The one-particle reduced density matrix (1-RDM) retains more information about quantum coherence; the pair density retains information about the joint distribution of two electrons.

Our two-site example compares site populations, not the full spatial densities of overlapping molecular orbitals. Nevertheless, even in continuous space, different wavefunctions can have the same squared amplitude and different spatial phases. In general, taking the density is not an invertible operation.

Notice something about the two-site Hamiltonian, however. Only <span class="note-math-inline" data-tex="&#124;&#43;&#92;rangle">&#124;&#43;&#92;rangle</span> is its ground state. The other state has a higher energy. What if, instead of considering all possible wavefunctions, we restrict ourselves to the lowest-energy states allowed by a particular class of Hamiltonians?

## 2. Can we work backward from a density to a potential?

In our two-site model, let the two sites have different potential energies. Write their difference as <span class="note-math-inline" data-tex="&#92;Delta&#61;v&#95;A&#45;v&#95;B">&#92;Delta&#61;v&#95;A&#45;v&#95;B</span> and choose their average as zero. The Hamiltonian becomes

<div class="note-math-display" data-tex="H&#40;&#92;Delta&#41;&#61;&#92;begin&#123;pmatrix&#125;&#92;Delta&#47;2&#38;&#45;t&#92;&#92;&#45;t&#38;&#45;&#92;Delta&#47;2&#92;end&#123;pmatrix&#125;&#46;">H&#40;&#92;Delta&#41;&#61;&#92;begin&#123;pmatrix&#125;&#92;Delta&#47;2&#38;&#45;t&#92;&#92;&#45;t&#38;&#45;&#92;Delta&#47;2&#92;end&#123;pmatrix&#125;&#46;</div>

For a positive <span class="note-math-inline" data-tex="&#92;Delta">&#92;Delta</span>, site A has the higher potential energy, so we expect its ground-state occupation to decrease. Diagonalizing this matrix gives the exact ground-state energy <span class="note-math-inline" data-tex="&#45;&#92;sqrt&#123;&#92;Delta&#94;2&#43;4t&#94;2&#125;&#47;2">&#45;&#92;sqrt&#123;&#92;Delta&#94;2&#43;4t&#94;2&#125;&#47;2</span> and occupation difference

<div class="note-math-display note-math-emphasis" data-tex="&#123;q&#92;equiv n&#95;A&#45;n&#95;B&#61;&#45;&#92;frac&#123;&#92;Delta&#125;&#123;&#92;sqrt&#123;&#92;Delta&#94;2&#43;4t&#94;2&#125;&#125;&#46;&#125;&#92;tag&#123;1&#125;">&#123;q&#92;equiv n&#95;A&#45;n&#95;B&#61;&#45;&#92;frac&#123;&#92;Delta&#125;&#123;&#92;sqrt&#123;&#92;Delta&#94;2&#43;4t&#94;2&#125;&#125;&#46;&#125;&#92;tag&#123;1&#125;</div>

Since <span class="note-math-inline" data-tex="n&#95;A&#43;n&#95;B&#61;1">n&#95;A&#43;n&#95;B&#61;1</span>, knowing <span class="note-math-inline" data-tex="q">q</span> tells us both site populations. Equation (1) is a strictly decreasing function of <span class="note-math-inline" data-tex="&#92;Delta">&#92;Delta</span> for any fixed <span class="note-math-inline" data-tex="t&#62;0">t&#62;0</span>. In particular, the symmetric density <span class="note-math-inline" data-tex="n&#95;A&#61;n&#95;B&#61;1&#47;2">n&#95;A&#61;n&#95;B&#61;1&#47;2</span> can only occur at <span class="note-math-inline" data-tex="&#92;Delta&#61;0">&#92;Delta&#61;0</span> in the ground state. We can even invert the equation:

<div class="note-math-display" data-tex="&#92;Delta&#61;&#45;&#92;frac&#123;2tq&#125;&#123;&#92;sqrt&#123;1&#45;q&#94;2&#125;&#125;&#44;&#92;qquad &#45;1&#60;q&#60;1&#46;">&#92;Delta&#61;&#45;&#92;frac&#123;2tq&#125;&#123;&#92;sqrt&#123;1&#45;q&#94;2&#125;&#125;&#44;&#92;qquad &#45;1&#60;q&#60;1&#46;</div>

{% include scientific-figure.html id="inverse-mapping" kind="inverse-mapping" src="/images/notes/electron-density-and-dft/inverse-mapping.svg" title="Figure 2. The exact ground-state density–potential map." alt="Ground-state population difference versus the site-energy difference, computed from Eq. (1). Each occupation difference picks out one potential difference for fixed coupling. The figure uses t as the energy unit." caption="Analytical one-electron model, with the coupling t fixed and the average site energy set to zero. Move the slider to change the potential difference and observe both populations. The map is strictly decreasing and invertible for finite potential differences. The initial state reproduces the 0.8/0.2 example in the text." interactive=true label="Site-energy difference Δ/t" progression="Parameter sweep, not physical time" %}

Suppose we measure populations of <span class="note-math-inline" data-tex="0&#46;8">0&#46;8</span> and <span class="note-math-inline" data-tex="0&#46;2">0&#46;2</span>. Then <span class="note-math-inline" data-tex="q&#61;0&#46;6">q&#61;0&#46;6</span>, which tells us that <span class="note-math-inline" data-tex="&#92;Delta&#61;&#45;1&#46;5t">&#92;Delta&#61;&#45;1&#46;5t</span>. We have recovered the Hamiltonian, up to its arbitrary energy zero, using only the density. Adding a constant to both site energies shifts all eigenvalues by the same amount but leaves the eigenstates unchanged, so the density cannot reveal that constant.

We have not recovered an arbitrary quantum state from its populations. We have recovered a potential by assuming that the populations belong to its ground state and that the coupling <span class="note-math-inline" data-tex="t">t</span> is already known. This restriction is the central idea of ground-state DFT.

### The Hohenberg–Kohn theorem

Does the same idea work for a molecule with many interacting electrons? For fixed electron number <span class="note-math-inline" data-tex="N">N</span> and fixed electron–electron interaction, consider the electronic Hamiltonian

<div class="note-math-display" data-tex="&#92;hat H&#91;v&#93;&#61;&#92;hat T&#43;&#92;hat W&#43;&#92;sum&#95;&#123;i&#61;1&#125;&#94;&#123;N&#125;v&#40;&#92;mathbf r&#95;i&#41;&#44;&#92;tag&#123;2&#125;">&#92;hat H&#91;v&#93;&#61;&#92;hat T&#43;&#92;hat W&#43;&#92;sum&#95;&#123;i&#61;1&#125;&#94;&#123;N&#125;v&#40;&#92;mathbf r&#95;i&#41;&#44;&#92;tag&#123;2&#125;</div>

where <span class="note-math-inline" data-tex="&#92;hat T">&#92;hat T</span> is electron kinetic energy, <span class="note-math-inline" data-tex="&#92;hat W&#61;&#92;sum&#95;&#123;i&#60;j&#125;1&#47;&#124;&#92;mathbf r&#95;i&#45;&#92;mathbf r&#95;j&#124;">&#92;hat W&#61;&#92;sum&#95;&#123;i&#60;j&#125;1&#47;&#124;&#92;mathbf r&#95;i&#45;&#92;mathbf r&#95;j&#124;</span> is electron repulsion, and <span class="note-math-inline" data-tex="v&#40;&#92;mathbf r&#41;">v&#40;&#92;mathbf r&#41;</span> is a local scalar potential energy acting on each electron. For a molecule in vacuum, <span class="note-math-inline" data-tex="v&#40;&#92;mathbf r&#41;&#61;&#45;&#92;sum&#95;A Z&#95;A&#47;&#124;&#92;mathbf r&#45;&#92;mathbf R&#95;A&#124;">v&#40;&#92;mathbf r&#41;&#61;&#45;&#92;sum&#95;A Z&#95;A&#47;&#124;&#92;mathbf r&#45;&#92;mathbf R&#95;A&#124;</span>. Here *external* means external to the electronic system, so even the attraction to the molecule's own nuclei belongs to <span class="note-math-inline" data-tex="v">v</span>.

In 1964, Pierre Hohenberg and Walter Kohn showed that, under the standard ground-state assumptions, the density determines the external potential up to an additive constant [1]. We will use the original nondegenerate ground-state setting, in which each Hamiltonian has a unique ground state up to an overall phase. More general versions treat degeneracy and the mathematical conditions on admissible potentials explicitly [2].

The proof is particularly elegant. Suppose two potentials <span class="note-math-inline" data-tex="v">v</span> and <span class="note-math-inline" data-tex="v&#39;">v&#39;</span> have distinct ground states <span class="note-math-inline" data-tex="&#92;Psi">&#92;Psi</span> and <span class="note-math-inline" data-tex="&#92;Psi&#39;">&#92;Psi&#39;</span>, but both ground states give exactly the same density <span class="note-math-inline" data-tex="n">n</span>. Denote their ground-state energies by <span class="note-math-inline" data-tex="E">E</span> and <span class="note-math-inline" data-tex="E&#39;">E&#39;</span>. The variational principle says that any normalized trial state has an energy no lower than the ground-state energy. Using <span class="note-math-inline" data-tex="&#92;Psi&#39;">&#92;Psi&#39;</span> as a trial state for <span class="note-math-inline" data-tex="&#92;hat H&#91;v&#93;">&#92;hat H&#91;v&#93;</span> therefore gives

<div class="note-math-display" data-tex="&#92;begin&#123;aligned&#125;&#10;E&#38;&#60;&#92;langle&#92;Psi&#39;&#124;&#92;hat H&#91;v&#93;&#124;&#92;Psi&#39;&#92;rangle&#92;&#92;&#10;&#38;&#61;E&#39;&#43;&#92;int&#91;v&#40;&#92;mathbf r&#41;&#45;v&#39;&#40;&#92;mathbf r&#41;&#93;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;&#10;&#92;end&#123;aligned&#125;">&#92;begin&#123;aligned&#125;&#10;E&#38;&#60;&#92;langle&#92;Psi&#39;&#124;&#92;hat H&#91;v&#93;&#124;&#92;Psi&#39;&#92;rangle&#92;&#92;&#10;&#38;&#61;E&#39;&#43;&#92;int&#91;v&#40;&#92;mathbf r&#41;&#45;v&#39;&#40;&#92;mathbf r&#41;&#93;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;&#10;&#92;end&#123;aligned&#125;</div>

The inequality is strict because <span class="note-math-inline" data-tex="&#92;Psi&#39;">&#92;Psi&#39;</span> is not the unique ground state of <span class="note-math-inline" data-tex="&#92;hat H&#91;v&#93;">&#92;hat H&#91;v&#93;</span>. The integral arises because the Hamiltonians differ only by a local one-electron potential, whose expectation is determined by the density. Interchanging the roles of the two systems gives

<div class="note-math-display" data-tex="E&#39;&#60;E&#43;&#92;int&#91;v&#39;&#40;&#92;mathbf r&#41;&#45;v&#40;&#92;mathbf r&#41;&#93;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;">E&#39;&#60;E&#43;&#92;int&#91;v&#39;&#40;&#92;mathbf r&#41;&#45;v&#40;&#92;mathbf r&#41;&#93;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;</div>

Adding these inequalities cancels both integrals and produces <span class="note-math-inline" data-tex="E&#43;E&#39;&#60;E&#43;E&#39;">E&#43;E&#39;&#60;E&#43;E&#39;</span>, a contradiction. Thus two such potentials cannot have distinct ground states with the same density. The remaining possibility, a shared ground-state wavefunction, implies that the potentials differ only by a constant under the usual regularity conditions for local molecular potentials (see Note A).

The result is a remarkable chain of implications:

<div class="note-math-display note-math-emphasis" data-tex="&#123;n&#95;0&#40;&#92;mathbf r&#41;&#92; &#92;longrightarrow&#92; v&#40;&#92;mathbf r&#41;&#43;C&#92; &#92;longrightarrow&#92; &#92;hat H&#92; &#92;longrightarrow&#92; &#92;Psi&#95;0&#46;&#125;&#92;tag&#123;3&#125;">&#123;n&#95;0&#40;&#92;mathbf r&#41;&#92; &#92;longrightarrow&#92; v&#40;&#92;mathbf r&#41;&#43;C&#92; &#92;longrightarrow&#92; &#92;hat H&#92; &#92;longrightarrow&#92; &#92;Psi&#95;0&#46;&#125;&#92;tag&#123;3&#125;</div>

The subscript zero matters. This is the exact ground-state density, not an arbitrary electron distribution, a collection of partial atomic charges, or the density of an arbitrary excited state. The interaction and particle number are held fixed. The theorem says that within this setting the full ground-state density contains enough information, in principle, to recover the electronic Hamiltonian and hence its nondegenerate ground state. It does not tell us how to perform the recovery efficiently.

For a single electron we can see the recovery explicitly. If its ground-state spatial wavefunction is real and positive, <span class="note-math-inline" data-tex="&#92;psi&#95;0&#61;&#92;sqrt&#123;n&#95;0&#125;">&#92;psi&#95;0&#61;&#92;sqrt&#123;n&#95;0&#125;</span>. Dividing the Schrödinger equation <span class="note-math-inline" data-tex="&#91;&#45;&#92;nabla&#94;2&#47;2&#43;v&#93;&#92;psi&#95;0&#61;E&#95;0&#92;psi&#95;0">&#91;&#45;&#92;nabla&#94;2&#47;2&#43;v&#93;&#92;psi&#95;0&#61;E&#95;0&#92;psi&#95;0</span> by <span class="note-math-inline" data-tex="&#92;psi&#95;0">&#92;psi&#95;0</span> yields

<div class="note-math-display" data-tex="v&#40;&#92;mathbf r&#41;&#61;E&#95;0&#43;&#92;frac&#123;&#92;nabla&#94;2&#92;sqrt&#123;n&#95;0&#40;&#92;mathbf r&#41;&#125;&#125;&#123;2&#92;sqrt&#123;n&#95;0&#40;&#92;mathbf r&#41;&#125;&#125;&#46;">v&#40;&#92;mathbf r&#41;&#61;E&#95;0&#43;&#92;frac&#123;&#92;nabla&#94;2&#92;sqrt&#123;n&#95;0&#40;&#92;mathbf r&#41;&#125;&#125;&#123;2&#92;sqrt&#123;n&#95;0&#40;&#92;mathbf r&#41;&#125;&#125;&#46;</div>

For hydrogen, <span class="note-math-inline" data-tex="n&#95;0&#61;e&#94;&#123;&#45;2r&#125;&#47;&#92;pi">n&#95;0&#61;e&#94;&#123;&#45;2r&#125;&#47;&#92;pi</span>, and <span class="note-math-inline" data-tex="&#92;nabla&#94;2 e&#94;&#123;&#45;r&#125;&#61;&#40;1&#45;2&#47;r&#41;e&#94;&#123;&#45;r&#125;">&#92;nabla&#94;2 e&#94;&#123;&#45;r&#125;&#61;&#40;1&#45;2&#47;r&#41;e&#94;&#123;&#45;r&#125;</span> away from the nucleus. Choosing the potential to vanish at infinity fixes <span class="note-math-inline" data-tex="E&#95;0&#61;&#45;1&#47;2">E&#95;0&#61;&#45;1&#47;2</span> and recovers <span class="note-math-inline" data-tex="v&#61;&#45;1&#47;r">v&#61;&#45;1&#47;r</span>. The density's spatial shape reveals the potential that produced it. With interacting electrons, there is no equally simple formula involving just a square root, but the Hohenberg–Kohn result still tells us that the information is there.

## 3. Finding the ground state without searching over every wavefunction

Recovering the external potential is not how DFT calculations normally work. In practice we already know the positions and charges of the nuclei, so we know <span class="note-math-inline" data-tex="v">v</span>. We want to find the corresponding density and energy. Can we find them by varying a density instead of a many-electron wavefunction?

Start with the ordinary variational principle:

<div class="note-math-display" data-tex="E&#95;0&#91;v&#93;&#61;&#92;min&#95;&#123;&#92;Psi&#125;&#92;left&#92;&#123;&#92;langle&#92;Psi&#124;&#92;hat T&#43;&#92;hat W&#124;&#92;Psi&#92;rangle&#43;&#92;int v&#40;&#92;mathbf r&#41;n&#95;&#92;Psi&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#92;right&#92;&#125;&#46;">E&#95;0&#91;v&#93;&#61;&#92;min&#95;&#123;&#92;Psi&#125;&#92;left&#92;&#123;&#92;langle&#92;Psi&#124;&#92;hat T&#43;&#92;hat W&#124;&#92;Psi&#92;rangle&#43;&#92;int v&#40;&#92;mathbf r&#41;n&#95;&#92;Psi&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#92;right&#92;&#125;&#46;</div>

The minimum runs over normalized, antisymmetric <span class="note-math-inline" data-tex="N">N</span>-electron states with finite energy. The second term depends only on the density of the trial state, <span class="note-math-inline" data-tex="n&#95;&#92;Psi">n&#95;&#92;Psi</span>. Imagine grouping all trial wavefunctions according to the density they produce. Inside one group, the external potential energy is the same for every wavefunction, so we only need the wavefunction that minimizes the remaining energy.

This gives the **Levy constrained-search functional** [3]:

<div class="note-math-display note-math-emphasis" data-tex="&#123;F&#91;n&#93;&#61;&#92;min&#95;&#123;&#92;Psi&#92;to n&#125;&#92;langle&#92;Psi&#124;&#92;hat T&#43;&#92;hat W&#124;&#92;Psi&#92;rangle&#46;&#125;&#92;tag&#123;4&#125;">&#123;F&#91;n&#93;&#61;&#92;min&#95;&#123;&#92;Psi&#92;to n&#125;&#92;langle&#92;Psi&#124;&#92;hat T&#43;&#92;hat W&#124;&#92;Psi&#92;rangle&#46;&#125;&#92;tag&#123;4&#125;</div>

The notation <span class="note-math-inline" data-tex="&#92;Psi&#92;to n">&#92;Psi&#92;to n</span> means that we consider only wavefunctions whose density is exactly <span class="note-math-inline" data-tex="n">n</span>. A *functional* is a rule that takes a function as its input and returns a number. Here <span class="note-math-inline" data-tex="F">F</span> takes an entire electron density and returns the lowest internal electronic energy compatible with it.

We can then compare the best energies from different groups. The ground-state energy is

<div class="note-math-display note-math-emphasis" data-tex="&#123;E&#95;0&#91;v&#93;&#61;&#92;min&#95;n E&#95;v&#91;n&#93;&#44;&#92;qquad E&#95;v&#91;n&#93;&#61;F&#91;n&#93;&#43;&#92;int v&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;&#125;&#92;tag&#123;5&#125;">&#123;E&#95;0&#91;v&#93;&#61;&#92;min&#95;n E&#95;v&#91;n&#93;&#44;&#92;qquad E&#95;v&#91;n&#93;&#61;F&#91;n&#93;&#43;&#92;int v&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;&#125;&#92;tag&#123;5&#125;</div>

This is the density-based variational principle associated with the second Hohenberg–Kohn theorem. Levy's formulation makes the two minimizations explicit and allows trial densities that come from admissible wavefunctions, even if they are not ground-state densities of a local potential. The minimization respects <span class="note-math-inline" data-tex="n&#92;geq0">n&#92;geq0</span>, <span class="note-math-inline" data-tex="&#92;int n&#61;N">&#92;int n&#61;N</span> and the requirement that <span class="note-math-inline" data-tex="n">n</span> be realizable by a physical state of finite kinetic energy. A density satisfying those state constraints is called *N-representable*. Ensemble formulations can accommodate mixtures and degeneracy.

Why is <span class="note-math-inline" data-tex="F">F</span> called universal? For a fixed interaction and electron number, it contains no information about which nuclei or external potential we chose. Changing from one molecule to another changes the term <span class="note-math-inline" data-tex="&#92;int vn">&#92;int vn</span>; the rule for the internal energy stays the same. Finding a useful expression for that universal rule is the central computational challenge of DFT.

### An exact density functional we can calculate ourselves

The two-site model illustrates both searches without any high-dimensional integrals. For a fixed population difference <span class="note-math-inline" data-tex="q">q</span>, every normalized one-electron state can be written, up to an overall phase, as

<div class="note-math-display" data-tex="&#124;&#92;psi&#40;q&#44;&#92;theta&#41;&#92;rangle&#61;&#92;sqrt&#123;&#92;frac&#123;1&#43;q&#125;&#123;2&#125;&#125;&#124;A&#92;rangle&#43;e&#94;&#123;i&#92;theta&#125;&#92;sqrt&#123;&#92;frac&#123;1&#45;q&#125;&#123;2&#125;&#125;&#124;B&#92;rangle&#46;">&#124;&#92;psi&#40;q&#44;&#92;theta&#41;&#92;rangle&#61;&#92;sqrt&#123;&#92;frac&#123;1&#43;q&#125;&#123;2&#125;&#125;&#124;A&#92;rangle&#43;e&#94;&#123;i&#92;theta&#125;&#92;sqrt&#123;&#92;frac&#123;1&#45;q&#125;&#123;2&#125;&#125;&#124;B&#92;rangle&#46;</div>

All choices of the relative phase <span class="note-math-inline" data-tex="&#92;theta">&#92;theta</span> give the same populations. The internal energy of this state, using <span class="note-math-inline" data-tex="H&#95;0">H&#95;0</span> from Section 1, is <span class="note-math-inline" data-tex="&#45;t&#92;sqrt&#123;1&#45;q&#94;2&#125;&#92;cos&#92;theta">&#45;t&#92;sqrt&#123;1&#45;q&#94;2&#125;&#92;cos&#92;theta</span>. To perform the inner search, choose the phase that gives the lowest energy: <span class="note-math-inline" data-tex="&#92;theta&#61;0">&#92;theta&#61;0</span>. Thus the exact internal functional for this one-electron lattice model is

<div class="note-math-display" data-tex="F&#40;q&#41;&#61;&#45;t&#92;sqrt&#123;1&#45;q&#94;2&#125;&#46;">F&#40;q&#41;&#61;&#45;t&#92;sqrt&#123;1&#45;q&#94;2&#125;&#46;</div>

Adding the site potential gives <span class="note-math-inline" data-tex="E&#95;&#92;Delta&#40;q&#41;&#61;F&#40;q&#41;&#43;&#92;Delta q&#47;2">E&#95;&#92;Delta&#40;q&#41;&#61;F&#40;q&#41;&#43;&#92;Delta q&#47;2</span>. Now we minimize over the single variable <span class="note-math-inline" data-tex="q">q</span>. The stationarity condition is

<div class="note-math-display" data-tex="&#92;frac&#123;dE&#95;&#92;Delta&#125;&#123;dq&#125;&#61;&#92;frac&#123;tq&#125;&#123;&#92;sqrt&#123;1&#45;q&#94;2&#125;&#125;&#43;&#92;frac&#123;&#92;Delta&#125;&#123;2&#125;&#61;0&#46;">&#92;frac&#123;dE&#95;&#92;Delta&#125;&#123;dq&#125;&#61;&#92;frac&#123;tq&#125;&#123;&#92;sqrt&#123;1&#45;q&#94;2&#125;&#125;&#43;&#92;frac&#123;&#92;Delta&#125;&#123;2&#125;&#61;0&#46;</div>

Solving it recovers Eq. (1), the same density obtained by solving the original Hamiltonian. We have replaced a search over quantum amplitudes by a search over densities without sacrificing the exact ground-state energy.

{% include scientific-figure.html id="constrained-search" kind="constrained-search" src="/images/notes/electron-density-and-dft/constrained-search.svg" title="Figure 3. Two nested minimizations in the Levy search." alt="Left: several states at fixed population difference have different internal energies; the lower envelope is F(q). Right: adding the external potential tilts the energy curve and shifts its minimum. Curves are computed analytically for the one-electron model; the tilted example uses Delta = 1.5t." caption="Analytical lattice model. The purple curves show internal energies at different phases; fixing q selects a vertical fiber. Its minimum is the green lower envelope F(q). The right panel adds the external potential term (rose) to F(q) and selects the minimum of the resulting total energy (ochre). Changing the potential leaves F(q) invariant." interactive=true label="Site-energy difference Δ/t" progression="Parameter sweep, not physical time" %}

The density did not suddenly acquire the missing phase information. Rather, <span class="note-math-inline" data-tex="F">F</span> supplies the effect of the energetically optimal phase for each density. In a real molecule, it must account for all the analogous missing information, including electron correlation. This is why writing down Eq. (4) solves the formal problem but not yet the computational one.

## 4. The Kohn–Sham idea: keep orbitals where they help

How can we evaluate <span class="note-math-inline" data-tex="F&#91;n&#93;">F&#91;n&#93;</span> without solving the many-electron Schrödinger equation? Two of its ingredients are particularly difficult. The kinetic energy depends on how a wavefunction varies across space, and the electron–electron repulsion depends on how pairs of electrons are distributed. Neither follows from a simple local expression in <span class="note-math-inline" data-tex="n">n</span>.

In 1965, Walter Kohn and Lu Jeu Sham introduced a clever alternative [4]. Instead of trying to express the entire internal energy directly in terms of density, they constructed a reference system of noninteracting electrons whose ground-state density matches that of the interacting system. The reference electrons move in an effective potential chosen for this purpose. Removing their mutual repulsion allows us to describe them with single-electron orbitals, rather than an explicitly correlated many-electron wavefunction.

For an ordinary closed-shell molecule (even <span class="note-math-inline" data-tex="N">N</span>, with two electrons of opposite spin occupying each spatial orbital), the reference density is

<div class="note-math-display" data-tex="n&#40;&#92;mathbf r&#41;&#61;2&#92;sum&#95;&#123;k&#61;1&#125;&#94;&#123;N&#47;2&#125;&#124;&#92;varphi&#95;k&#40;&#92;mathbf r&#41;&#124;&#94;2&#46;">n&#40;&#92;mathbf r&#41;&#61;2&#92;sum&#95;&#123;k&#61;1&#125;&#94;&#123;N&#47;2&#125;&#124;&#92;varphi&#95;k&#40;&#92;mathbf r&#41;&#124;&#94;2&#46;</div>

The functions <span class="note-math-inline" data-tex="&#92;varphi&#95;k">&#92;varphi&#95;k</span> are the Kohn–Sham (KS) orbitals. They are mathematical tools for building the target density, not in general the natural orbitals of the real interacting state. In the general formulation, the factor two is replaced by appropriate occupation numbers; open-shell systems require additional care. The standard KS construction assumes a suitable noninteracting ground-state representation of the target density, possibly using an ensemble.

The reference kinetic energy is easy to evaluate from those orbitals:

<div class="note-math-display" data-tex="T&#95;s&#91;n&#93;&#61;2&#92;sum&#95;&#123;k&#61;1&#125;&#94;&#123;N&#47;2&#125;&#92;left&#92;langle&#92;varphi&#95;k&#92;left&#124;&#45;&#92;frac12&#92;nabla&#94;2&#92;right&#124;&#92;varphi&#95;k&#92;right&#92;rangle&#46;">T&#95;s&#91;n&#93;&#61;2&#92;sum&#95;&#123;k&#61;1&#125;&#94;&#123;N&#47;2&#125;&#92;left&#92;langle&#92;varphi&#95;k&#92;left&#124;&#45;&#92;frac12&#92;nabla&#94;2&#92;right&#124;&#92;varphi&#95;k&#92;right&#92;rangle&#46;</div>

The subscript <span class="note-math-inline" data-tex="s">s</span> labels the noninteracting reference. We define <span class="note-math-inline" data-tex="T&#95;s&#91;n&#93;">T&#95;s&#91;n&#93;</span> by the lowest noninteracting kinetic energy at the given density. It is not generally the true interacting kinetic energy <span class="note-math-inline" data-tex="T&#91;n&#93;">T&#91;n&#93;</span>.

For the electron repulsion, an accessible first approximation treats the density as a classical charge distribution. Its Coulomb self-energy, called the **Hartree energy**, is

<div class="note-math-display" data-tex="E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#61;&#92;frac12&#92;iint&#92;frac&#123;n&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#39;&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;&#125;&#92;&#44;d&#94;3&#92;mathbf r&#92;&#44;d&#94;3&#92;mathbf r&#39;&#46;">E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#61;&#92;frac12&#92;iint&#92;frac&#123;n&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#39;&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;&#125;&#92;&#44;d&#94;3&#92;mathbf r&#92;&#44;d&#94;3&#92;mathbf r&#39;&#46;</div>

The factor <span class="note-math-inline" data-tex="1&#47;2">1&#47;2</span> prevents counting each pair of volume elements twice. Compare this with the expression in [Part I](/notes/physics/quantum-mechanics-of-molecules/) that uses the true pair density <span class="note-math-inline" data-tex="n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;">n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;</span>. Replacing <span class="note-math-inline" data-tex="n&#95;2">n&#95;2</span> with <span class="note-math-inline" data-tex="n&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#39;&#41;">n&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#39;&#41;</span> ignores exchange and correlation, and even introduces spurious self-repulsion for one electron.

We now collect everything the reference kinetic and Hartree terms miss into the **exchange–correlation functional**:

<div class="note-math-display note-math-emphasis" data-tex="&#123;E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#61;F&#91;n&#93;&#45;T&#95;s&#91;n&#93;&#45;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#46;&#125;&#92;tag&#123;6&#125;">&#123;E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#61;F&#91;n&#93;&#45;T&#95;s&#91;n&#93;&#45;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#46;&#125;&#92;tag&#123;6&#125;</div>

This is a definition, not an approximation. At an interacting ground-state density, <span class="note-math-inline" data-tex="E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#61;&#40;T&#45;T&#95;s&#41;&#43;&#40;W&#45;E&#95;&#123;&#92;mathrm H&#125;&#41;">E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#61;&#40;T&#45;T&#95;s&#41;&#43;&#40;W&#45;E&#95;&#123;&#92;mathrm H&#125;&#41;</span>. It includes a kinetic-energy correction as well as corrections to the classical electron repulsion. The name combines exchange, associated with antisymmetry of the fermionic wavefunction, and correlation, associated with interacting electrons beyond an independent-particle exchange description.

The Kohn–Sham energy is consequently

<div class="note-math-display note-math-emphasis" data-tex="&#123;E&#95;v&#91;n&#93;&#61;T&#95;s&#91;n&#93;&#43;&#92;int vn&#43;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#43;E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#46;&#125;&#92;tag&#123;7&#125;">&#123;E&#95;v&#91;n&#93;&#61;T&#95;s&#91;n&#93;&#43;&#92;int vn&#43;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#43;E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#46;&#125;&#92;tag&#123;7&#125;</div>

We write <span class="note-math-inline" data-tex="&#92;int vn">&#92;int vn</span> as shorthand for the spatial integral in Eq. (5). For molecular potential energies, the nuclear repulsion <span class="note-math-inline" data-tex="V&#95;&#123;nn&#125;">V&#95;&#123;nn&#125;</span> must also be added. With the exact functional and appropriate KS representation, this ground-state energy expression is exact. In ordinary calculations, the unknown <span class="note-math-inline" data-tex="E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;">E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;</span> is approximated, while the orbital kinetic and Hartree energies are evaluated from the resulting density.

### The same density, but different electronic behavior

The distinction between the reference system and the interacting one becomes particularly clear if we add a second electron to our two-site model. Suppose both sites have the same energy, electrons can hop between them with coupling <span class="note-math-inline" data-tex="t">t</span>, and placing two electrons on one site costs an energy <span class="note-math-inline" data-tex="U&#62;0">U&#62;0</span>. This is the simplest interacting Hubbard model, often used to study the physics of stretched bonds [5]. The repulsion <span class="note-math-inline" data-tex="U">U</span> is a model parameter, not the full Coulomb interaction of real hydrogen.

At <span class="note-math-inline" data-tex="U&#61;0">U&#61;0</span>, two electrons of opposite spin occupy the symmetric orbital. The ground-state populations are <span class="note-math-inline" data-tex="n&#95;A&#61;n&#95;B&#61;1">n&#95;A&#61;n&#95;B&#61;1</span>. As <span class="note-math-inline" data-tex="U">U</span> increases, the electrons increasingly avoid being on the same site. Yet the populations remain <span class="note-math-inline" data-tex="1">1</span> on each site by symmetry. The exact ground-state energy is

<div class="note-math-display" data-tex="E&#95;0&#40;U&#41;&#61;&#92;frac&#123;U&#45;&#92;sqrt&#123;U&#94;2&#43;16t&#94;2&#125;&#125;&#123;2&#125;&#46;">E&#95;0&#40;U&#41;&#61;&#92;frac&#123;U&#45;&#92;sqrt&#123;U&#94;2&#43;16t&#94;2&#125;&#125;&#123;2&#125;&#46;</div>

The derivation is given in Note B. The probability of both electrons occupying the same site decreases from <span class="note-math-inline" data-tex="1&#47;2">1&#47;2</span> at <span class="note-math-inline" data-tex="U&#61;0">U&#61;0</span> to nearly zero at large <span class="note-math-inline" data-tex="U">U</span>. A noninteracting KS reference with the same symmetric populations, however, retains the original doubly occupied symmetric orbital.

{% include scientific-figure.html id="hubbard-dimer" kind="hubbard-dimer" src="/images/notes/electron-density-and-dft/hubbard-dimer.svg" title="Figure 4. Identical site populations do not imply identical correlations." alt="Exact symmetric Hubbard dimer ground state. The populations remain one electron per site as the repulsion increases, while the probability of double occupation decreases and the exact energy rises. The dashed energy curve is the expectation of the interacting Hamiltonian in the unchanged doubly occupied orbital, not a DFT prediction." caption="Exact two-electron symmetric Hubbard dimer. The bars show joint site probabilities AA, AB, BA and BB (coordinate labels, not distinguishable electrons), with P_D the probability of double occupation anywhere. The noninteracting KS reference has the same populations but retains P_D = 1/2. The dashed energy curve is the interacting Hamiltonian expectation in the unchanged doubly occupied reference orbital, not the KS total energy. Changing U changes the interaction, so this comparison does not contradict the Hohenberg–Kohn theorem." interactive=true label="On-site repulsion U/t" progression="Parameter sweep, not physical time" %}

There is no conflict with the Hohenberg–Kohn theorem: in comparing different values of <span class="note-math-inline" data-tex="U">U</span>, we have changed the interaction itself. Nor is the KS reference supposed to reproduce the interacting pair density. Its task is to reproduce the one-electron density. The exact exchange–correlation functional would account for the energy consequences of the missing interaction and correlations, even when the auxiliary determinant is a poor approximation to the true many-electron state.

This is the fundamental difference from Hartree–Fock. Both methods use orbitals, but Hartree–Fock varies a single determinant to approximate the energy of the interacting system. Kohn–Sham DFT uses a noninteracting reference to represent the density and a separate functional to recover the interacting energy.

## 5. Why do Kohn–Sham equations have to be solved self-consistently?

We now have an energy expression, but we still need the orbitals that minimize it. This introduces a feature of practical DFT that may at first seem circular: the orbitals depend on a potential, while that potential depends on the density produced by the orbitals.

To understand why, consider changing a trial density by a small amount <span class="note-math-inline" data-tex="&#92;delta n&#40;&#92;mathbf r&#41;">&#92;delta n&#40;&#92;mathbf r&#41;</span>. A functional derivative plays the role of an ordinary derivative for functions. For example, the first-order change in the Hartree energy is

<div class="note-math-display" data-tex="&#92;delta E&#95;&#123;&#92;mathrm H&#125;&#61;&#92;int v&#95;&#123;&#92;mathrm H&#125;&#40;&#92;mathbf r&#41;&#92;&#44;&#92;delta n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#44;&#10;&#92;qquad&#10;v&#95;&#123;&#92;mathrm H&#125;&#40;&#92;mathbf r&#41;&#61;&#92;frac&#123;&#92;delta E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#125;&#123;&#92;delta n&#40;&#92;mathbf r&#41;&#125;&#46;">&#92;delta E&#95;&#123;&#92;mathrm H&#125;&#61;&#92;int v&#95;&#123;&#92;mathrm H&#125;&#40;&#92;mathbf r&#41;&#92;&#44;&#92;delta n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#44;&#10;&#92;qquad&#10;v&#95;&#123;&#92;mathrm H&#125;&#40;&#92;mathbf r&#41;&#61;&#92;frac&#123;&#92;delta E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#125;&#123;&#92;delta n&#40;&#92;mathbf r&#41;&#125;&#46;</div>

Expanding the two density factors in the Hartree integral, retaining terms linear in <span class="note-math-inline" data-tex="&#92;delta n">&#92;delta n</span>, and exchanging the integration variables in one of them gives

<div class="note-math-display" data-tex="v&#95;&#123;&#92;mathrm H&#125;&#40;&#92;mathbf r&#41;&#61;&#92;int&#92;frac&#123;n&#40;&#92;mathbf r&#39;&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;&#125;&#92;&#44;d&#94;3&#92;mathbf r&#39;&#46;">v&#95;&#123;&#92;mathrm H&#125;&#40;&#92;mathbf r&#41;&#61;&#92;int&#92;frac&#123;n&#40;&#92;mathbf r&#39;&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;&#125;&#92;&#44;d&#94;3&#92;mathbf r&#39;&#46;</div>

This is a repulsive potential energy: an additional electron near a region of high electron density increases the Hartree energy. Similarly, we define <span class="note-math-inline" data-tex="v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#40;&#92;mathbf r&#41;&#61;&#92;delta E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#47;&#92;delta n&#40;&#92;mathbf r&#41;">v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#40;&#92;mathbf r&#41;&#61;&#92;delta E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#47;&#92;delta n&#40;&#92;mathbf r&#41;</span>, which describes how the exchange–correlation energy changes when we redistribute the density.

This derivative also gives us a way to express the density variational principle. At a differentiable, interior minimum of Eq. (5), moving a small amount of density from one region to another must leave the energy unchanged to first order. Since the total electron number cannot change, this implies the Euler equation

<div class="note-math-display" data-tex="&#92;frac&#123;&#92;delta F&#91;n&#93;&#125;&#123;&#92;delta n&#40;&#92;mathbf r&#41;&#125;&#43;v&#40;&#92;mathbf r&#41;&#61;&#92;mu&#44;">&#92;frac&#123;&#92;delta F&#91;n&#93;&#125;&#123;&#92;delta n&#40;&#92;mathbf r&#41;&#125;&#43;v&#40;&#92;mathbf r&#41;&#61;&#92;mu&#44;</div>

where the constant <span class="note-math-inline" data-tex="&#92;mu">&#92;mu</span> enforces <span class="note-math-inline" data-tex="&#92;int n&#61;N">&#92;int n&#61;N</span>. It plays the same role as a Lagrange multiplier in ordinary constrained optimization. In the Kohn–Sham construction, it is more convenient to vary orbitals than to evaluate the derivative of the kinetic-energy functional directly. The three local potential-energy contributions in Eq. (7) therefore combine into an effective one-electron potential,

<div class="note-math-display note-math-emphasis" data-tex="&#123;v&#95;s&#40;&#92;mathbf r&#41;&#61;v&#40;&#92;mathbf r&#41;&#43;v&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#40;&#92;mathbf r&#41;&#43;v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#40;&#92;mathbf r&#41;&#46;&#125;&#92;tag&#123;8&#125;">&#123;v&#95;s&#40;&#92;mathbf r&#41;&#61;v&#40;&#92;mathbf r&#41;&#43;v&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#40;&#92;mathbf r&#41;&#43;v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#40;&#92;mathbf r&#41;&#46;&#125;&#92;tag&#123;8&#125;</div>

Varying the KS orbitals while keeping them orthonormal gives the **Kohn–Sham equations** (see Note C):

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;left&#91;&#45;&#92;frac12&#92;nabla&#94;2&#43;v&#95;s&#40;&#92;mathbf r&#41;&#92;right&#93;&#92;varphi&#95;k&#40;&#92;mathbf r&#41;&#61;&#92;epsilon&#95;k&#92;varphi&#95;k&#40;&#92;mathbf r&#41;&#46;&#125;&#92;tag&#123;9&#125;">&#123;&#92;left&#91;&#45;&#92;frac12&#92;nabla&#94;2&#43;v&#95;s&#40;&#92;mathbf r&#41;&#92;right&#93;&#92;varphi&#95;k&#40;&#92;mathbf r&#41;&#61;&#92;epsilon&#95;k&#92;varphi&#95;k&#40;&#92;mathbf r&#41;&#46;&#125;&#92;tag&#123;9&#125;</div>

These look remarkably like the one-electron Schrödinger equation from [Part I](/notes/physics/quantum-mechanics-of-molecules/). The difference is that <span class="note-math-inline" data-tex="v&#95;s">v&#95;s</span> contains the density produced by all occupied orbitals, including the one we are solving for. The equations are therefore coupled through their common density.

In a practical calculation, we start from a trial density, perhaps a sum of isolated-atom densities. We construct <span class="note-math-inline" data-tex="v&#95;s">v&#95;s</span>, solve Eq. (9), occupy the appropriate orbitals, and calculate a new density. If that density is different from the one we started with, we update the trial density and repeat. This is the *self-consistent field* (SCF) procedure.

{% include scientific-figure.html id="scf-loop" kind="scf-loop" src="/images/notes/electron-density-and-dft/scf-loop.svg" title="Figure 5. Self-consistency is a fixed-point problem." alt="The Kohn–Sham self-consistency loop. A trial density determines the effective potential, which determines orbitals and an output density. After convergence the input and output densities agree within numerical tolerance." caption="Left: the conceptual KS loop. Right: an explicitly illustrative two-site fixed-point iteration with dimensionless effective site bias d_s = 1.5 + 4q_in, output q_out = −d_s/sqrt(d_s²+4), and initial q = 0.8. Direct replacement (η = 1) oscillates; mixing (η = 0.25) converges in this example. The GIF replays the calculated iterations in order and stops at the final frame. This toy feedback is not a molecular DFT calculation; convergence is not a proof of global optimality." gif="/images/notes/electron-density-and-dft/scf-iterations.gif" %}

Directly replacing the old density with the new one can lead to oscillations. A common stabilization technique is mixing, for example <span class="note-math-inline" data-tex="n&#95;&#123;&#92;mathrm&#123;next&#125;&#125;&#61;&#40;1&#45;&#92;eta&#41;n&#95;&#123;&#92;mathrm&#123;in&#125;&#125;&#43;&#92;eta n&#95;&#123;&#92;mathrm&#123;out&#125;&#125;">n&#95;&#123;&#92;mathrm&#123;next&#125;&#125;&#61;&#40;1&#45;&#92;eta&#41;n&#95;&#123;&#92;mathrm&#123;in&#125;&#125;&#43;&#92;eta n&#95;&#123;&#92;mathrm&#123;out&#125;&#125;</span>, where <span class="note-math-inline" data-tex="0&#60;&#92;eta&#92;leq1">0&#60;&#92;eta&#92;leq1</span> controls the update. Real programs use more sophisticated schemes. Self-consistency means that the orbitals reproduce the density used to generate their effective potential; it does not by itself prove that the solution is the global minimum or that the chosen exchange–correlation approximation is accurate.

There is one more practical detail. The total electronic energy is **not** simply the sum of the occupied orbital energies. Each <span class="note-math-inline" data-tex="&#92;epsilon&#95;k">&#92;epsilon&#95;k</span> includes the effective potential in Eq. (8). Summing them counts Hartree interactions twice and includes the exchange–correlation potential rather than its energy functional. For ordinary local-potential KS DFT, the corrected expression is

<div class="note-math-display" data-tex="E&#95;v&#91;n&#93;&#61;&#92;sum&#95;k f&#95;k&#92;epsilon&#95;k&#45;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#43;E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#45;&#92;int v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#44;">E&#95;v&#91;n&#93;&#61;&#92;sum&#95;k f&#95;k&#92;epsilon&#95;k&#45;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#43;E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#45;&#92;int v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#44;</div>

where <span class="note-math-inline" data-tex="f&#95;k">f&#95;k</span> is the occupation number of orbital <span class="note-math-inline" data-tex="k">k</span>. The derivation is in Note C. The energy expression in Eq. (7) and this eigenvalue-based expression are equivalent at a self-consistent solution. Nuclear repulsion is still a separate contribution.

## 6. What must the exchange–correlation functional capture?

Consider the simplest possible test of Eq. (7): a hydrogen atom. There is only one electron, so there is no electron–electron repulsion. Its kinetic energy is exactly the noninteracting kinetic energy. Yet <span class="note-math-inline" data-tex="E&#95;&#123;&#92;mathrm H&#125;">E&#95;&#123;&#92;mathrm H&#125;</span> is positive because the classical expression treats different parts of the same electron density as if they repelled one another.

For the exact functional this artificial contribution must cancel:

<div class="note-math-display" data-tex="E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#61;&#45;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#92;qquad&#40;N&#61;1&#41;&#46;">E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;&#61;&#45;E&#95;&#123;&#92;mathrm H&#125;&#91;n&#93;&#92;qquad&#40;N&#61;1&#41;&#46;</div>

For hydrogen's exact density <span class="note-math-inline" data-tex="n&#61;e&#94;&#123;&#45;2r&#125;&#47;&#92;pi">n&#61;e&#94;&#123;&#45;2r&#125;&#47;&#92;pi</span>, the Hartree energy is <span class="note-math-inline" data-tex="5&#47;16">5&#47;16</span> hartree. This is a substantial correction compared with the total energy of <span class="note-math-inline" data-tex="&#45;1&#47;2">&#45;1&#47;2</span> hartree. The corresponding exact exchange–correlation potential cancels the Hartree potential, up to a constant, leaving the original hydrogen potential in the KS equation. The exchange part alone supplies the cancellation for a pure one-electron spin state. Many practical functionals fail to cancel it completely, a problem known as *self-interaction error* [6].

{% include scientific-figure.html id="hydrogen-cancellation" kind="hydrogen-cancellation" src="/images/notes/electron-density-and-dft/hydrogen-cancellation.svg" title="Figure 6. Exact cancellation of one-electron self-interaction." alt="Hydrogen's exact nuclear, Hartree and exchange–correlation potentials, in atomic units. The latter two cancel exactly for the one-electron density. The formula and Hartree-energy calculation are in Note D." caption="Analytical hydrogen 1s density in atomic units, with all potentials referenced to zero at infinity. The Hartree potential and exact XC potential cancel pointwise, so the effective potential equals the nuclear potential. Their energy contributions are +5/16 and −5/16 hartree. The singular nuclear potential is plotted only for r ≥ 0.2 bohr." %}

The difficulty grows with multiple electrons. The exact correction has to describe how exchange reduces the probability of finding other same-spin electrons nearby and how Coulomb repulsion rearranges electrons of either spin. The electron at <span class="note-math-inline" data-tex="&#92;mathbf r">&#92;mathbf r</span> is not interacting with a fixed, independent copy of the entire average density. Its presence changes the distribution of the other electrons. These effects, together with the kinetic-energy correction, are hidden inside <span class="note-math-inline" data-tex="E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;">E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#91;n&#93;</span>.

How do we approximate such a complicated functional? The most straightforward strategy is to imagine that each tiny region of a molecule behaves approximately like a uniform electron gas with the same local density. For a spin-unpolarized system, the resulting local density approximation (LDA) has the form

<div class="note-math-display" data-tex="E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#94;&#123;&#92;mathrm&#123;LDA&#125;&#125;&#91;n&#93;&#61;&#92;int n&#40;&#92;mathbf r&#41;&#92;&#44;&#92;varepsilon&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#94;&#123;&#92;mathrm&#123;unif&#125;&#125;&#40;n&#40;&#92;mathbf r&#41;&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;">E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#94;&#123;&#92;mathrm&#123;LDA&#125;&#125;&#91;n&#93;&#61;&#92;int n&#40;&#92;mathbf r&#41;&#92;&#44;&#92;varepsilon&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#94;&#123;&#92;mathrm&#123;unif&#125;&#125;&#40;n&#40;&#92;mathbf r&#41;&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;</div>

Here <span class="note-math-inline" data-tex="&#92;varepsilon&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#94;&#123;&#92;mathrm&#123;unif&#125;&#125;&#40;n&#41;">&#92;varepsilon&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#94;&#123;&#92;mathrm&#123;unif&#125;&#125;&#40;n&#41;</span> is the exchange–correlation energy per electron of a uniform electron gas of density <span class="note-math-inline" data-tex="n">n</span>. We multiply it by the number of electrons in a volume element and sum over the molecule. LDA borrows well-studied physics from a homogeneous system, but a molecule's density can change rapidly near a bond or nucleus.

That observation motivates a family of approximations using more information:

| Approximation | Information used | Examples |
|---|---|---|
| LDA | Local density (and spin density in its spin-polarized form) | Slater exchange with a uniform-gas correlation functional |
| GGA | Density and its spatial gradient <span class="note-math-inline" data-tex="&#92;nabla n">&#92;nabla n</span> | PBE [7] |
| Meta-GGA | Additional local descriptors, often the orbital kinetic-energy density | SCAN [8] |
| Hybrid | A mixture including nonlocal orbital exact exchange | PBE0, B3LYP |

A hybrid functional can reduce some errors by borrowing an exchange expression from Hartree–Fock. It is often implemented using a generalized KS equation with a nonlocal operator rather than precisely the local-potential Eq. (9). The additional information and computational expense do not guarantee a better result for every molecule or property. Long-range dispersion, charge transfer, and strong electronic correlation remain important challenges; dispersion corrections or suitable nonlocal functionals can be needed for weak intermolecular interactions.

The important point is that these approximations target the same unknown physics in Eq. (6), but make different compromises. Calling a calculation *DFT* is therefore not sufficient to specify how it was performed.

## 7. What can DFT tell us, and where should we be careful?

Ground-state DFT gives us an exact theoretical framework, not a promise that a particular approximation will work. Two situations make this distinction especially visible.

First, return to the stretched hydrogen molecule from [Part II](/notes/physics/quantum-mechanics-of-chemical-bonds/). Its exact spin-singlet state at large separation has strong correlation: the two electrons are predominantly on different atoms. A spin-restricted KS description can give the symmetric density with a doubly occupied orbital, just as in the Hubbard example, but that orbital does not describe the correct joint probabilities. There is nothing wrong with this in exact DFT; its functional must supply the correct energy. Common approximations, however, can give large dissociation-energy errors in this regime. Allowing different spin densities on the two atoms may improve approximate energies, but the resulting broken-symmetry determinant is not the exact spin-singlet wavefunction [9].

Second, suppose we gradually remove an electron from an isolated molecule in an ensemble sense. A fractional electron number does not mean a fraction of a single electron was cut off. It means preparing systems with different integer electron numbers with different probabilities. For <span class="note-math-inline" data-tex="0&#92;leq&#92;alpha&#92;leq1">0&#92;leq&#92;alpha&#92;leq1</span>, the exact ensemble energy between adjacent stable integer ground states is

<div class="note-math-display" data-tex="E&#40;N&#43;&#92;alpha&#41;&#61;&#40;1&#45;&#92;alpha&#41;E&#40;N&#41;&#43;&#92;alpha E&#40;N&#43;1&#41;&#46;">E&#40;N&#43;&#92;alpha&#41;&#61;&#40;1&#45;&#92;alpha&#41;E&#40;N&#41;&#43;&#92;alpha E&#40;N&#43;1&#41;&#46;</div>

The energy is a straight line between integers. Many commonly used approximations instead give a bowed, often convex curve, which can make spreading a charge across separated fragments artificially favorable. This is closely related to delocalization error [9,10]. It matters whenever the placement of electrons between competing sites is important.

{% include scientific-figure.html id="fractional-charge" kind="fractional-charge" src="/images/notes/electron-density-and-dft/fractional-charge.svg" title="Figure 7. Fractional particle number and convex energy error." alt="Illustration of exact piecewise-linear ensemble energy versus a bowed approximate curve. The plotted endpoint energies and curvature are illustrative, not calculated for a particular molecule. The approximate curve is aligned to the exact integer endpoints to isolate its curvature error." caption="Illustrative energies, not fitted or calculated for a molecule: relative integer energies 0.9, 0 and −0.3 in arbitrary units. Exact ensemble segments are linear. The dashed approximate curve is aligned to the same endpoints and adds a convex error −0.30α(1−α) on each segment. The half-filled preparation bar denotes an ensemble of integer-particle systems, not a fraction of an individual electron." %}

These limitations also help explain why we should be cautious about interpreting KS orbital energies as physical excitation energies. In exact ground-state theory for a finite bound system, the highest occupied KS orbital energy equals minus the first ionization energy when the potential is referenced to zero at infinity. But the difference between the lowest unoccupied and highest occupied KS orbital energies is not generally the true fundamental gap, which is defined from total energies of different electron numbers:

<div class="note-math-display" data-tex="E&#95;&#123;&#92;mathrm&#123;gap&#125;&#125;&#61;E&#40;N&#43;1&#41;&#43;E&#40;N&#45;1&#41;&#45;2E&#40;N&#41;&#61;I&#45;A&#46;">E&#95;&#123;&#92;mathrm&#123;gap&#125;&#125;&#61;E&#40;N&#43;1&#41;&#43;E&#40;N&#45;1&#41;&#45;2E&#40;N&#41;&#61;I&#45;A&#46;</div>

Here <span class="note-math-inline" data-tex="I&#61;E&#40;N&#45;1&#41;&#45;E&#40;N&#41;">I&#61;E&#40;N&#45;1&#41;&#45;E&#40;N&#41;</span> is the ionization energy and <span class="note-math-inline" data-tex="A&#61;E&#40;N&#41;&#45;E&#40;N&#43;1&#41;">A&#61;E&#40;N&#41;&#45;E&#40;N&#43;1&#41;</span> is the electron affinity, evaluated at the same nuclear geometry. In exact multiplicative KS theory, for a system with a well-defined fundamental gap,

<div class="note-math-display" data-tex="E&#95;&#123;&#92;mathrm&#123;gap&#125;&#125;&#61;&#92;epsilon&#95;&#123;&#92;mathrm&#123;LUMO&#125;&#125;&#45;&#92;epsilon&#95;&#123;&#92;mathrm&#123;HOMO&#125;&#125;&#43;&#92;Delta&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#46;">E&#95;&#123;&#92;mathrm&#123;gap&#125;&#125;&#61;&#92;epsilon&#95;&#123;&#92;mathrm&#123;LUMO&#125;&#125;&#45;&#92;epsilon&#95;&#123;&#92;mathrm&#123;HOMO&#125;&#125;&#43;&#92;Delta&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#46;</div>

HOMO and LUMO denote the highest occupied and lowest unoccupied orbitals of the neutral reference (or, more generally, the integer-<span class="note-math-inline" data-tex="N">N</span> reference). The correction <span class="note-math-inline" data-tex="&#92;Delta&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;">&#92;Delta&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;</span> is the exchange–correlation derivative discontinuity, which reflects a jump in the functional derivative as the electron number passes through an integer [10]. Neutral optical excitations are a different quantity again. They generally require an excited-state or time-dependent treatment, such as time-dependent DFT (TDDFT).

In practice, DFT is a useful tool for predicting structures, energies, charge distributions and trends across many molecules. Its reliability depends on the chosen functional, numerical basis, treatment of spin and environment, and the property of interest. Checking SCF convergence, basis or grid convergence, and accuracy against higher-level calculations or experimental evidence when possible is part of using DFT, not an optional extra. An approximate density that looks chemically reasonable is not proof that the energy or all other electronic properties are accurate.

## 8. What have we gained by using the density?

We started with two states that had identical populations and different energies. The Hohenberg–Kohn theorem does not overturn that example. It tells us that when the interaction and electron number are fixed, and we restrict ourselves to the appropriate exact ground states, the full density determines the external potential. That restriction is what makes a density-based theory possible.

The Levy search turns this observation into a variational principle: for each trial density, find the lowest compatible internal energy, then minimize over densities. The Kohn–Sham construction makes that principle computationally useful by retaining orbitals for the reference kinetic energy and transferring the remaining interacting physics into the exchange–correlation functional.

DFT therefore achieves something subtler than simply throwing away the wavefunction. It changes which information we represent explicitly and which information is recovered through an energy functional. The difficulty has not disappeared; it has been concentrated in a different mathematical object.

In the [next article](/notes/physics/electric-fields-and-electronic-response/), we will change our question. Suppose a molecule has already reached its ground state. What happens if we change the external potential slightly? How does a perturbation at one point change the electron density somewhere else? We now have the language needed to study electronic response.

## Optional mathematical notes

<details markdown="1">
<summary>Note A — The constant-potential freedom in the Hohenberg–Kohn argument</summary>

If two local scalar potentials share an electronic eigenstate <span class="note-math-inline" data-tex="&#92;Psi">&#92;Psi</span> with energies <span class="note-math-inline" data-tex="E">E</span> and <span class="note-math-inline" data-tex="E&#39;">E&#39;</span>, subtract their two Schrödinger equations:

<div class="note-math-display" data-tex="&#92;left&#91;&#92;sum&#95;i&#40;v&#40;&#92;mathbf r&#95;i&#41;&#45;v&#39;&#40;&#92;mathbf r&#95;i&#41;&#41;&#45;&#40;E&#45;E&#39;&#41;&#92;right&#93;&#92;Psi&#61;0&#46;">&#92;left&#91;&#92;sum&#95;i&#40;v&#40;&#92;mathbf r&#95;i&#41;&#45;v&#39;&#40;&#92;mathbf r&#95;i&#41;&#41;&#45;&#40;E&#45;E&#39;&#41;&#92;right&#93;&#92;Psi&#61;0&#46;</div>

For standard molecular Coulomb potentials and admissible additional local potentials with a wavefunction nonzero almost everywhere in the spatial configuration domain (for at least one spin component), the bracket must vanish almost everywhere. Holding all but one electron coordinate fixed then shows that <span class="note-math-inline" data-tex="v&#45;v&#39;">v&#45;v&#39;</span> is constant almost everywhere, and <span class="note-math-inline" data-tex="E&#45;E&#39;&#61;NC">E&#45;E&#39;&#61;NC</span>. The rigorous treatment of nodes, unique continuation, and more general classes of potentials requires care; see [2]. This is the remaining step in the nondegenerate proof in the main text. A constant shift in the potential is not observable through the density because its contribution to the Hamiltonian is proportional to the identity.

</details>

<details markdown="1">
<summary>Note B — Solving the two-electron Hubbard dimer</summary>

In the spin-singlet sector, define <span class="note-math-inline" data-tex="&#124;S&#92;rangle">&#124;S&#92;rangle</span> as the normalized singlet with one electron on each site, and <span class="note-math-inline" data-tex="&#124;D&#95;&#43;&#92;rangle">&#124;D&#95;&#43;&#92;rangle</span> as the symmetric combination of the two doubly occupied configurations. With a consistent phase convention, the even-parity Hamiltonian in this basis is

<div class="note-math-display" data-tex="H&#61;&#92;begin&#123;pmatrix&#125;0&#38;&#45;2t&#92;&#92;&#45;2t&#38;U&#92;end&#123;pmatrix&#125;&#46;">H&#61;&#92;begin&#123;pmatrix&#125;0&#38;&#45;2t&#92;&#92;&#45;2t&#38;U&#92;end&#123;pmatrix&#125;&#46;</div>

The lower eigenvalue is <span class="note-math-inline" data-tex="E&#95;0&#61;&#40;U&#45;&#92;sqrt&#123;U&#94;2&#43;16t&#94;2&#125;&#41;&#47;2">E&#95;0&#61;&#40;U&#45;&#92;sqrt&#123;U&#94;2&#43;16t&#94;2&#125;&#41;&#47;2</span>. For the corresponding eigenvector, the squared amplitude of <span class="note-math-inline" data-tex="&#124;D&#95;&#43;&#92;rangle">&#124;D&#95;&#43;&#92;rangle</span> is the probability of double occupation anywhere in the dimer:

<div class="note-math-display" data-tex="P&#95;D&#61;&#92;frac12&#92;left&#40;1&#45;&#92;frac&#123;U&#125;&#123;&#92;sqrt&#123;U&#94;2&#43;16t&#94;2&#125;&#125;&#92;right&#41;&#46;">P&#95;D&#61;&#92;frac12&#92;left&#40;1&#45;&#92;frac&#123;U&#125;&#123;&#92;sqrt&#123;U&#94;2&#43;16t&#94;2&#125;&#125;&#92;right&#41;&#46;</div>

The doubly occupied symmetric orbital at <span class="note-math-inline" data-tex="U&#61;0">U&#61;0</span> has equal weight on <span class="note-math-inline" data-tex="&#124;S&#92;rangle">&#124;S&#92;rangle</span> and <span class="note-math-inline" data-tex="&#124;D&#95;&#43;&#92;rangle">&#124;D&#95;&#43;&#92;rangle</span>. Evaluating the interacting Hamiltonian on that unchanged state gives <span class="note-math-inline" data-tex="&#45;2t&#43;U&#47;2">&#45;2t&#43;U&#47;2</span>. This is a variational upper bound, not the KS energy. The noninteracting reference kinetic energy is <span class="note-math-inline" data-tex="&#45;2t">&#45;2t</span> at this density. The total correction to it from the interacting internal functional is <span class="note-math-inline" data-tex="E&#95;0&#43;2t">E&#95;0&#43;2t</span>; it includes whatever Hartree and exchange–correlation pieces are used to partition the lattice energy. The lattice model is deliberately simpler than a continuum Coulomb molecule. [5]

</details>

<details markdown="1">
<summary>Note C — Deriving the Kohn–Sham equation and the total-energy formula</summary>

Use orthonormal occupied spin orbitals <span class="note-math-inline" data-tex="&#92;varphi&#95;i">&#92;varphi&#95;i</span>, with spin coordinates suppressed for notational clarity. In a spin-independent local potential, <span class="note-math-inline" data-tex="n&#61;&#92;sum&#95;i&#124;&#92;varphi&#95;i&#124;&#94;2">n&#61;&#92;sum&#95;i&#124;&#92;varphi&#95;i&#124;&#94;2</span> with spin summation understood. Vary the KS energy in Eq. (7) while enforcing <span class="note-math-inline" data-tex="&#92;langle&#92;varphi&#95;i&#124;&#92;varphi&#95;j&#92;rangle&#61;&#92;delta&#95;&#123;ij&#125;">&#92;langle&#92;varphi&#95;i&#124;&#92;varphi&#95;j&#92;rangle&#61;&#92;delta&#95;&#123;ij&#125;</span> using a Hermitian matrix of Lagrange multipliers <span class="note-math-inline" data-tex="&#92;Lambda">&#92;Lambda</span>. The constrained expression is

<div class="note-math-display" data-tex="&#92;mathcal L&#61;E&#95;v&#91;n&#93;&#45;&#92;sum&#95;&#123;ij&#125;&#92;Lambda&#95;&#123;ji&#125;&#40;&#92;langle&#92;varphi&#95;i&#124;&#92;varphi&#95;j&#92;rangle&#45;&#92;delta&#95;&#123;ij&#125;&#41;&#46;">&#92;mathcal L&#61;E&#95;v&#91;n&#93;&#45;&#92;sum&#95;&#123;ij&#125;&#92;Lambda&#95;&#123;ji&#125;&#40;&#92;langle&#92;varphi&#95;i&#124;&#92;varphi&#95;j&#92;rangle&#45;&#92;delta&#95;&#123;ij&#125;&#41;&#46;</div>

The variation with respect to <span class="note-math-inline" data-tex="&#92;varphi&#95;i&#94;&#42;">&#92;varphi&#95;i&#94;&#42;</span> receives a kinetic term <span class="note-math-inline" data-tex="&#45;&#92;nabla&#94;2&#92;varphi&#95;i&#47;2">&#45;&#92;nabla&#94;2&#92;varphi&#95;i&#47;2</span> and a local-potential term <span class="note-math-inline" data-tex="&#40;v&#43;v&#95;&#123;&#92;mathrm H&#125;&#43;v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#41;&#92;varphi&#95;i">&#40;v&#43;v&#95;&#123;&#92;mathrm H&#125;&#43;v&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#41;&#92;varphi&#95;i</span> by the chain rule. Its vanishing gives <span class="note-math-inline" data-tex="&#92;hat h&#95;s&#92;varphi&#95;i&#61;&#92;sum&#95;j&#92;varphi&#95;j&#92;Lambda&#95;&#123;ji&#125;">&#92;hat h&#95;s&#92;varphi&#95;i&#61;&#92;sum&#95;j&#92;varphi&#95;j&#92;Lambda&#95;&#123;ji&#125;</span>, where <span class="note-math-inline" data-tex="&#92;hat h&#95;s&#61;&#45;&#92;nabla&#94;2&#47;2&#43;v&#95;s">&#92;hat h&#95;s&#61;&#45;&#92;nabla&#94;2&#47;2&#43;v&#95;s</span>. A unitary rotation among the occupied orbitals diagonalizes <span class="note-math-inline" data-tex="&#92;Lambda">&#92;Lambda</span> without changing the density, giving Eq. (9). This assumes differentiable functionals at the density and the usual KS ground-state occupancy.

To obtain the total energy, multiply Eq. (9) by <span class="note-math-inline" data-tex="&#92;varphi&#95;k&#94;&#42;">&#92;varphi&#95;k&#94;&#42;</span>, integrate and sum over the occupied orbitals with weights <span class="note-math-inline" data-tex="f&#95;k">f&#95;k</span>. The result is

<div class="note-math-display" data-tex="&#92;sum&#95;k f&#95;k&#92;epsilon&#95;k&#61;T&#95;s&#43;&#92;int vn&#43;&#92;int nv&#95;&#123;&#92;mathrm H&#125;&#43;&#92;int nv&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#46;">&#92;sum&#95;k f&#95;k&#92;epsilon&#95;k&#61;T&#95;s&#43;&#92;int vn&#43;&#92;int nv&#95;&#123;&#92;mathrm H&#125;&#43;&#92;int nv&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#46;</div>

The Hartree integral satisfies <span class="note-math-inline" data-tex="&#92;int nv&#95;&#123;&#92;mathrm H&#125;&#61;2E&#95;&#123;&#92;mathrm H&#125;">&#92;int nv&#95;&#123;&#92;mathrm H&#125;&#61;2E&#95;&#123;&#92;mathrm H&#125;</span> directly from its definition. Substituting into Eq. (7) gives the eigenvalue-based total-energy expression in the main text. In calculations with orbital-dependent nonlocal terms, the corresponding energy bookkeeping must account for those terms separately.

</details>

<details markdown="1">
<summary>Note D — The Hartree potential of a hydrogen atom</summary>

For a spherically symmetric density, integrating the Coulomb kernel over angles gives

<div class="note-math-display" data-tex="v&#95;&#123;&#92;mathrm H&#125;&#40;r&#41;&#61;4&#92;pi&#92;left&#91;&#92;frac1r&#92;int&#95;0&#94;r n&#40;s&#41;s&#94;2&#92;&#44;ds&#43;&#92;int&#95;r&#94;&#92;infty n&#40;s&#41;s&#92;&#44;ds&#92;right&#93;&#46;">v&#95;&#123;&#92;mathrm H&#125;&#40;r&#41;&#61;4&#92;pi&#92;left&#91;&#92;frac1r&#92;int&#95;0&#94;r n&#40;s&#41;s&#94;2&#92;&#44;ds&#43;&#92;int&#95;r&#94;&#92;infty n&#40;s&#41;s&#92;&#44;ds&#92;right&#93;&#46;</div>

The two integrals describe contributions from charge inside and outside a sphere of radius <span class="note-math-inline" data-tex="r">r</span>. Substituting <span class="note-math-inline" data-tex="n&#40;s&#41;&#61;e&#94;&#123;&#45;2s&#125;&#47;&#92;pi">n&#40;s&#41;&#61;e&#94;&#123;&#45;2s&#125;&#47;&#92;pi</span> and integrating gives

<div class="note-math-display" data-tex="v&#95;&#123;&#92;mathrm H&#125;&#40;r&#41;&#61;&#92;frac1r&#45;&#92;left&#40;1&#43;&#92;frac1r&#92;right&#41;e&#94;&#123;&#45;2r&#125;&#44;&#92;qquad v&#95;&#123;&#92;mathrm H&#125;&#40;0&#41;&#61;1&#46;">v&#95;&#123;&#92;mathrm H&#125;&#40;r&#41;&#61;&#92;frac1r&#45;&#92;left&#40;1&#43;&#92;frac1r&#92;right&#41;e&#94;&#123;&#45;2r&#125;&#44;&#92;qquad v&#95;&#123;&#92;mathrm H&#125;&#40;0&#41;&#61;1&#46;</div>

The energy is <span class="note-math-inline" data-tex="E&#95;&#123;&#92;mathrm H&#125;&#61;&#92;tfrac12&#92;int n v&#95;&#123;&#92;mathrm H&#125;&#92;&#44;d&#94;3&#92;mathbf r&#61;5&#47;16">E&#95;&#123;&#92;mathrm H&#125;&#61;&#92;tfrac12&#92;int n v&#95;&#123;&#92;mathrm H&#125;&#92;&#44;d&#94;3&#92;mathbf r&#61;5&#47;16</span> hartree. For one electron, <span class="note-math-inline" data-tex="T&#95;s&#61;F">T&#95;s&#61;F</span> and <span class="note-math-inline" data-tex="E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#61;&#45;E&#95;&#123;&#92;mathrm H&#125;">E&#95;&#123;&#92;mathrm&#123;xc&#125;&#125;&#61;&#45;E&#95;&#123;&#92;mathrm H&#125;</span>, so the functional derivative cancels the Hartree contribution for variations preserving the one-electron normalization, up to a constant.

</details>

## Further reading

[1] P. Hohenberg and W. Kohn, [Inhomogeneous Electron Gas](https://doi.org/10.1103/PhysRev.136.B864), *Physical Review* **136**, B864 (1964). The original density–potential and density variational results.

[2] M. Penz et al., [The Structure of Density-Potential Mapping. Part I: Standard Density-Functional Theory](https://doi.org/10.1021/acsphyschemau.2c00069), *ACS Physical Chemistry Au* **3**, 334–347 (2023). Modern mathematical discussion of uniqueness, degeneracy and representability.

[3] M. Levy, [Universal variational functionals of electron densities, first-order density matrices, and natural spin-orbitals and solution of the v-representability problem](https://doi.org/10.1073/pnas.76.12.6062), *PNAS* **76**, 6062–6065 (1979). The constrained-search formulation.

[4] W. Kohn and L. J. Sham, [Self-Consistent Equations Including Exchange and Correlation Effects](https://doi.org/10.1103/PhysRev.140.A1133), *Physical Review* **140**, A1133 (1965). The Kohn–Sham construction. For an accessible overview, see K. Burke and L. O. Wagner, [DFT in a nutshell](https://doi.org/10.1002/qua.24259), *International Journal of Quantum Chemistry* **113**, 96–101 (2013).

[5] D. J. Carrascal et al., [The Hubbard dimer: a density functional case study of a many-body problem](https://doi.org/10.1088/0953-8984/27/39/393001), *Journal of Physics: Condensed Matter* **27**, 393001 (2015). A detailed tutorial on exact density functionals in a two-site model.

[6] J. P. Perdew and A. Zunger, [Self-interaction correction to density-functional approximations for many-electron systems](https://doi.org/10.1103/PhysRevB.23.5048), *Physical Review B* **23**, 5048 (1981).

[7] J. P. Perdew, K. Burke and M. Ernzerhof, [Generalized Gradient Approximation Made Simple](https://doi.org/10.1103/PhysRevLett.77.3865), *Physical Review Letters* **77**, 3865 (1996).

[8] J. Sun, A. Ruzsinszky and J. P. Perdew, [Strongly Constrained and Appropriately Normed Semilocal Density Functional](https://doi.org/10.1103/PhysRevLett.115.036402), *Physical Review Letters* **115**, 036402 (2015). The SCAN meta-GGA.

[9] A. J. Cohen, P. Mori-Sánchez and W. Yang, [Insights into current limitations of density functional theory](https://doi.org/10.1126/science.1158722), *Science* **321**, 792–794 (2008); see also [Fractional spins and static correlation error in density functional theory](https://doi.org/10.1063/1.2987202), *Journal of Chemical Physics* **129**, 121104 (2008).

[10] J. P. Perdew, R. G. Parr, M. Levy and J. L. Balduz Jr., [Density-Functional Theory for Fractional Particle Number: Derivative Discontinuities of the Energy](https://doi.org/10.1103/PhysRevLett.49.1691), *Physical Review Letters* **49**, 1691 (1982).
