---
title: "What Is a Molecule, Quantum Mechanically?"
category: Physics
learning_order: 1
date: 2026-11-27
updated: 2026-12-07
tags: [Quantum Mechanics, Quantum Chemistry, Electronic Structure, Density Matrices]
summary: "From wavefunctions to Hamiltonians, orbitals, and reduced density matrices"
qm_visuals: true
figure_scripts:
  - /assets/js/qm-v3-visualizations.js
redirect_from:
  - /notes/physics/electron-density-and-electric-fields/
---
A hydrogen molecule contains two protons and two electrons. Whether the protons remain bound depends on the motion of these particles and the forces between them. A quantum-mechanical description of the molecule begins with the state of its electrons and the Hamiltonian that governs their behavior.

This article develops the mathematical language needed to describe molecular electronic structure, starting with a single electron and extending to interacting electrons. We will connect the wavefunction, orbitals, electron density, and reduced density matrices to the calculation of molecular energy. Basic calculus and linear algebra are sufficient to follow the main text.

## 1. Why do we need a wavefunction?

An electron in a hydrogen atom does not have a definite classical trajectory. If we prepare many hydrogen atoms in the same state and measure the position of the electron once in each atom, we obtain a distribution of positions. A probability density describes that distribution, but it does not fully specify the electron's quantum state. In particular, two electron states can have the same position distribution and different momenta.

Electrons exhibit wave behavior, as observed in diffraction and interference experiments. To describe an oscillating wave, we need its amplitude and its phase, which specifies where it is in the oscillation cycle. Quantum mechanics describes the spatial state of an electron (with spin omitted for now) by a complex-valued **wavefunction** <span class="note-math-inline" data-tex="&#92;Psi&#40;&#92;mathbf r&#41;">&#92;Psi&#40;&#92;mathbf r&#41;</span>, where <span class="note-math-inline" data-tex="&#92;mathbf r&#61;&#40;x&#44;y&#44;z&#41;">&#92;mathbf r&#61;&#40;x&#44;y&#44;z&#41;</span> is the position. At every position we can express the complex amplitude as

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;Psi&#40;&#92;mathbf r&#41;&#61;A&#40;&#92;mathbf r&#41;e&#94;&#123;i&#92;theta&#40;&#92;mathbf r&#41;&#125;&#46;&#125;">&#123;&#92;Psi&#40;&#92;mathbf r&#41;&#61;A&#40;&#92;mathbf r&#41;e&#94;&#123;i&#92;theta&#40;&#92;mathbf r&#41;&#125;&#46;&#125;</div>

Here <span class="note-math-inline" data-tex="A&#40;&#92;mathbf r&#41;&#61;&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#92;ge0">A&#40;&#92;mathbf r&#41;&#61;&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#92;ge0</span> is the magnitude of the amplitude, and <span class="note-math-inline" data-tex="&#92;theta&#40;&#92;mathbf r&#41;">&#92;theta&#40;&#92;mathbf r&#41;</span> is its phase, defined wherever the magnitude is nonzero. Euler's formula gives <span class="note-math-inline" data-tex="e&#94;&#123;i&#92;theta&#125;&#61;&#92;cos&#92;theta&#43;i&#92;sin&#92;theta">e&#94;&#123;i&#92;theta&#125;&#61;&#92;cos&#92;theta&#43;i&#92;sin&#92;theta</span>, where <span class="note-math-inline" data-tex="i&#94;2&#61;&#45;1">i&#94;2&#61;&#45;1</span>. Geometrically, a complex amplitude is an arrow in the complex plane: its length is <span class="note-math-inline" data-tex="A">A</span>, and its angle from the positive real axis is <span class="note-math-inline" data-tex="&#92;theta">&#92;theta</span>. This angle describes the quantum amplitude, not the orientation or rotation of the electron itself.

### What does the phase describe?

For a free electron moving along the <span class="note-math-inline" data-tex="x">x</span> direction, a plane wave with phase <span class="note-math-inline" data-tex="kx">kx</span> has momentum <span class="note-math-inline" data-tex="&#92;hbar k">&#92;hbar k</span>, where <span class="note-math-inline" data-tex="k&#61;2&#92;pi&#47;&#92;lambda">k&#61;2&#92;pi&#47;&#92;lambda</span> is the wave number, <span class="note-math-inline" data-tex="&#92;lambda">&#92;lambda</span> is the wavelength, and <span class="note-math-inline" data-tex="&#92;hbar">&#92;hbar</span> is the reduced Planck constant. Reversing the spatial phase to <span class="note-math-inline" data-tex="&#45;kx">&#45;kx</span> reverses the momentum. A plane wave extends over all space, so to describe a localized electron, we can multiply it by a real, normalized envelope <span class="note-math-inline" data-tex="A&#40;x&#41;">A&#40;x&#41;</span>:

<div class="note-math-display" data-tex="&#92;Psi&#95;&#123;&#92;rightarrow&#125;&#40;x&#41;&#61;A&#40;x&#41;e&#94;&#123;ikx&#125;&#44;&#92;qquad&#10;&#92;Psi&#95;&#123;&#92;leftarrow&#125;&#40;x&#41;&#61;A&#40;x&#41;e&#94;&#123;&#45;ikx&#125;&#44;&#92;quad k&#62;0&#46;">&#92;Psi&#95;&#123;&#92;rightarrow&#125;&#40;x&#41;&#61;A&#40;x&#41;e&#94;&#123;ikx&#125;&#44;&#92;qquad&#10;&#92;Psi&#95;&#123;&#92;leftarrow&#125;&#40;x&#41;&#61;A&#40;x&#41;e&#94;&#123;&#45;ikx&#125;&#44;&#92;quad k&#62;0&#46;</div>

Both states have the same amplitude magnitude at every position. The phase increases with <span class="note-math-inline" data-tex="x">x</span> in the first state and decreases in the second, giving mean momenta <span class="note-math-inline" data-tex="&#43;&#92;hbar k">&#43;&#92;hbar k</span> and <span class="note-math-inline" data-tex="&#45;&#92;hbar k">&#45;&#92;hbar k</span>, respectively. We will derive this connection between momentum and spatial phase in Section 3. Thus, the phase contains information about motion that is absent from a position distribution.

{% include scientific-figure.html id="wavefunction-phase-v4" kind="wavefunction-phase-v4" src="/images/notes/quantum-mechanics-v3/wavefunction-phase-v4.svg" title="Figure 1. Magnitude, phase, and electron motion." alt="A complex amplitude represented by an arrow; two one-dimensional electron states with the same amplitude envelope but opposite spatial phase gradients; their identical position probability density." caption="Schematic of a one-electron wave packet at a fixed instant. The arrows represent complex values in the complex plane at different spatial positions, not physical directions of motion. Opposite phase gradients give opposite mean momenta for the free-electron states in the text." %}

Only differences in phase have physical significance. Multiplying the entire wavefunction by a constant factor <span class="note-math-inline" data-tex="e&#94;&#123;i&#92;alpha&#125;">e&#94;&#123;i&#92;alpha&#125;</span>, with real <span class="note-math-inline" data-tex="&#92;alpha">&#92;alpha</span>, changes its **global phase** without changing any measurement probabilities. A phase that varies with position can change physical predictions.

### From amplitude to probability

The **Born rule**, a basic measurement postulate of quantum mechanics supported by experiment, relates the wavefunction to the position probability density:

<div class="note-math-display note-math-emphasis" data-tex="&#123;p&#40;&#92;mathbf r&#41;&#61;&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#10;&#61;&#92;Psi&#94;&#42;&#40;&#92;mathbf r&#41;&#92;Psi&#40;&#92;mathbf r&#41;&#61;A&#40;&#92;mathbf r&#41;&#94;2&#46;&#125;">&#123;p&#40;&#92;mathbf r&#41;&#61;&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#10;&#61;&#92;Psi&#94;&#42;&#40;&#92;mathbf r&#41;&#92;Psi&#40;&#92;mathbf r&#41;&#61;A&#40;&#92;mathbf r&#41;&#94;2&#46;&#125;</div>

The star denotes complex conjugation, which reverses the sign of the imaginary part. Since <span class="note-math-inline" data-tex="&#124;e&#94;&#123;i&#92;theta&#125;&#124;&#61;1">&#124;e&#94;&#123;i&#92;theta&#125;&#124;&#61;1</span>, taking the squared magnitude removes the phase and produces a real, nonnegative density. The two free-electron states above consequently have identical position distributions. The square is part of the Born rule; nonnegativity alone does not determine it. Its quadratic form is consistent with the geometry of quantum states and the addition of probabilities for mutually exclusive measurement outcomes.

A probability density describes probability per unit volume. The probability of finding the electron in a region <span class="note-math-inline" data-tex="&#92;Omega">&#92;Omega</span> is

<div class="note-math-display" data-tex="P&#40;&#92;mathbf r&#92;in&#92;Omega&#41;&#61;&#92;int&#95;&#92;Omega&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#92;&#44;d&#94;3&#92;mathbf r&#44;&#10;&#92;qquad&#10;&#92;int&#95;&#123;&#92;mathbb R&#94;3&#125;&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#92;&#44;d&#94;3&#92;mathbf r&#61;1&#46;">P&#40;&#92;mathbf r&#92;in&#92;Omega&#41;&#61;&#92;int&#95;&#92;Omega&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#92;&#44;d&#94;3&#92;mathbf r&#44;&#10;&#92;qquad&#10;&#92;int&#95;&#123;&#92;mathbb R&#94;3&#125;&#124;&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#92;&#44;d&#94;3&#92;mathbf r&#61;1&#46;</div>

Here <span class="note-math-inline" data-tex="d&#94;3&#92;mathbf r&#61;dx&#92;&#44;dy&#92;&#44;dz">d&#94;3&#92;mathbf r&#61;dx&#92;&#44;dy&#92;&#44;dz</span>. The second equation normalizes the total probability to one. The wavefunction retains both magnitude and phase; its squared magnitude retains only the position distribution.

## 2. Quantum states as vectors

A wavefunction assigns a complex amplitude to each position in space. To manipulate quantum states and describe measurements other than position, we use the language of complex vectors.

The mathematical space of these vectors is a **Hilbert space**, a complete inner product space in which vectors have well-defined lengths and overlaps. Completeness means that every Cauchy sequence of vectors converges within the space. The square-integrable spatial wavefunctions of a single electron form an infinite-dimensional Hilbert space, with the same basic linear algebra as finite-dimensional vectors.

In **Dirac notation** (bra-ket notation), a quantum state vector is written as a *ket*, <span class="note-math-inline" data-tex="&#124;&#92;Psi&#92;rangle">&#124;&#92;Psi&#92;rangle</span>. Its coordinates depend on the basis chosen to represent it. The ket denotes the state independently of that choice. In an orthonormal basis the coordinates form a column vector, and the corresponding *bra*, <span class="note-math-inline" data-tex="&#92;langle&#92;Psi&#124;">&#92;langle&#92;Psi&#124;</span>, is represented by its conjugate transpose. For a simple numerical vector,

<div class="note-math-display" data-tex="&#124;&#92;Psi&#92;rangle&#61;&#92;begin&#123;pmatrix&#125;0&#46;6&#92;&#92;0&#46;8i&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#92;langle&#92;Psi&#124;&#61;&#92;begin&#123;pmatrix&#125;0&#46;6&#38;&#45;0&#46;8i&#92;end&#123;pmatrix&#125;&#46;">&#124;&#92;Psi&#92;rangle&#61;&#92;begin&#123;pmatrix&#125;0&#46;6&#92;&#92;0&#46;8i&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#92;langle&#92;Psi&#124;&#61;&#92;begin&#123;pmatrix&#125;0&#46;6&#38;&#45;0&#46;8i&#92;end&#123;pmatrix&#125;&#46;</div>

### Inner products and measurement

The product of a bra and a ket is the **inner product**, the complex generalization of the dot product. If two states have coordinates <span class="note-math-inline" data-tex="&#92;Phi&#95;k">&#92;Phi&#95;k</span> and <span class="note-math-inline" data-tex="&#92;Psi&#95;k">&#92;Psi&#95;k</span> in the same orthonormal basis, their inner product is

<div class="note-math-display" data-tex="&#92;langle&#92;Phi&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;k&#92;Phi&#95;k&#94;&#42;&#92;Psi&#95;k&#46;">&#92;langle&#92;Phi&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;k&#92;Phi&#95;k&#94;&#42;&#92;Psi&#95;k&#46;</div>

Taking the inner product of a state with itself gives its squared norm (squared length). Normalization requires

<div class="note-math-display" data-tex="&#92;langle&#92;Psi&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;k&#124;&#92;Psi&#95;k&#124;&#94;2&#61;1&#46;">&#92;langle&#92;Psi&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;k&#124;&#92;Psi&#95;k&#124;&#94;2&#61;1&#46;</div>

For our numerical vector, the sum is <span class="note-math-inline" data-tex="0&#46;6&#94;2&#43;0&#46;8&#94;2&#61;1">0&#46;6&#94;2&#43;0&#46;8&#94;2&#61;1</span>. The two basis outcomes have probabilities <span class="note-math-inline" data-tex="0&#46;36">0&#46;36</span> and <span class="note-math-inline" data-tex="0&#46;64">0&#46;64</span>. More generally, for any normalized state <span class="note-math-inline" data-tex="&#124;&#92;Phi&#92;rangle">&#124;&#92;Phi&#92;rangle</span>, the Born rule gives the probability of the corresponding outcome in a projective measurement:

<div class="note-math-display note-math-emphasis" data-tex="&#123;P&#95;&#92;Phi&#61;&#124;&#92;langle&#92;Phi&#124;&#92;Psi&#92;rangle&#124;&#94;2&#46;&#125;">&#123;P&#95;&#92;Phi&#61;&#124;&#92;langle&#92;Phi&#124;&#92;Psi&#92;rangle&#124;&#94;2&#46;&#125;</div>

The inner product is the probability amplitude for that outcome. If two states have zero inner product, they are **orthogonal** and can be perfectly distinguished by an appropriate measurement.

### From vectors to wavefunctions

An orthonormal basis <span class="note-math-inline" data-tex="&#92;&#123;&#124;k&#92;rangle&#92;&#125;">&#92;&#123;&#124;k&#92;rangle&#92;&#125;</span> is a set of mutually orthogonal unit vectors spanning the state space. The coefficient of a state along each basis vector is its inner product with that vector:

<div class="note-math-display" data-tex="c&#95;k&#61;&#92;langle k&#124;&#92;Psi&#92;rangle&#44;&#92;qquad&#10;&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;k c&#95;k&#124;k&#92;rangle&#46;">c&#95;k&#61;&#92;langle k&#124;&#92;Psi&#92;rangle&#44;&#92;qquad&#10;&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;k c&#95;k&#124;k&#92;rangle&#46;</div>

For the numerical vector above, the standard basis vectors have coordinates <span class="note-math-inline" data-tex="&#40;1&#44;0&#41;&#94;&#123;&#92;mathsf T&#125;">&#40;1&#44;0&#41;&#94;&#123;&#92;mathsf T&#125;</span> and <span class="note-math-inline" data-tex="&#40;0&#44;1&#41;&#94;&#123;&#92;mathsf T&#125;">&#40;0&#44;1&#41;&#94;&#123;&#92;mathsf T&#125;</span>, and the coefficients are <span class="note-math-inline" data-tex="0&#46;6">0&#46;6</span> and <span class="note-math-inline" data-tex="0&#46;8i">0&#46;8i</span>. In the continuous position representation, the basis label is a position <span class="note-math-inline" data-tex="&#92;mathbf r">&#92;mathbf r</span> instead of an integer <span class="note-math-inline" data-tex="k">k</span>. Its corresponding amplitude is the wavefunction:

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;Psi&#40;&#92;mathbf r&#41;&#61;&#92;langle&#92;mathbf r&#124;&#92;Psi&#92;rangle&#46;&#125;">&#123;&#92;Psi&#40;&#92;mathbf r&#41;&#61;&#92;langle&#92;mathbf r&#124;&#92;Psi&#92;rangle&#46;&#125;</div>

The position basis states <span class="note-math-inline" data-tex="&#124;&#92;mathbf r&#92;rangle">&#124;&#92;mathbf r&#92;rangle</span> are idealized, delta-normalized states rather than normalizable physical wavefunctions. In this representation, the discrete sum in the inner product becomes an integral over space:

<div class="note-math-display" data-tex="&#92;langle&#92;Phi&#124;&#92;Psi&#92;rangle&#61;&#92;int&#95;&#123;&#92;mathbb R&#94;3&#125;&#92;Phi&#94;&#42;&#40;&#92;mathbf r&#41;&#92;Psi&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;">&#92;langle&#92;Phi&#124;&#92;Psi&#92;rangle&#61;&#92;int&#95;&#123;&#92;mathbb R&#94;3&#125;&#92;Phi&#94;&#42;&#40;&#92;mathbf r&#41;&#92;Psi&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;</div>

Setting <span class="note-math-inline" data-tex="&#92;Phi&#61;&#92;Psi">&#92;Phi&#61;&#92;Psi</span> recovers the normalization integral in Section 1. A ket and its wavefunction in a chosen basis describe the same quantum state. The **superposition principle** states that a nonzero linear combination of state vectors can also represent a quantum state after normalization.

### Operators, eigenstates, and expectation values

An **operator** is a linear map that acts on a state vector. In a finite-dimensional basis, we represent it by a matrix. For instance, the product of a ket and a bra in the opposite order gives an outer product. For the first standard basis vector <span class="note-math-inline" data-tex="&#124;1&#92;rangle">&#124;1&#92;rangle</span>, the outer product is

<div class="note-math-display" data-tex="&#92;hat P&#95;1&#61;&#124;1&#92;rangle&#92;langle1&#124;&#61;&#10;&#92;begin&#123;pmatrix&#125;1&#38;0&#92;&#92;0&#38;0&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#92;hat P&#95;1&#124;&#92;Psi&#92;rangle&#61;&#92;begin&#123;pmatrix&#125;0&#46;6&#92;&#92;0&#92;end&#123;pmatrix&#125;&#46;">&#92;hat P&#95;1&#61;&#124;1&#92;rangle&#92;langle1&#124;&#61;&#10;&#92;begin&#123;pmatrix&#125;1&#38;0&#92;&#92;0&#38;0&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#92;hat P&#95;1&#124;&#92;Psi&#92;rangle&#61;&#92;begin&#123;pmatrix&#125;0&#46;6&#92;&#92;0&#92;end&#123;pmatrix&#125;&#46;</div>

This is a **projection operator** because it extracts the component along <span class="note-math-inline" data-tex="&#124;1&#92;rangle">&#124;1&#92;rangle</span>. Its expectation in the original state is <span class="note-math-inline" data-tex="&#92;langle&#92;Psi&#124;&#92;hat P&#95;1&#124;&#92;Psi&#92;rangle&#61;0&#46;36">&#92;langle&#92;Psi&#124;&#92;hat P&#95;1&#124;&#92;Psi&#92;rangle&#61;0&#46;36</span>, the probability of the first basis outcome. Summing the projections onto all vectors of a complete orthonormal basis gives the identity operator, <span class="note-math-inline" data-tex="&#92;sum&#95;k&#124;k&#92;rangle&#92;langle k&#124;&#61;I">&#92;sum&#95;k&#124;k&#92;rangle&#92;langle k&#124;&#61;I</span>, since their components reconstruct every state.

Physical observables, such as position, momentum, and energy, are represented by self-adjoint operators (Hermitian matrices in finite dimensions). For an observable <span class="note-math-inline" data-tex="&#92;hat O">&#92;hat O</span>, the mean result of repeated measurements in a normalized state is the **expectation value**

<div class="note-math-display" data-tex="&#92;langle O&#92;rangle&#61;&#92;langle&#92;Psi&#124;&#92;hat O&#124;&#92;Psi&#92;rangle&#46;">&#92;langle O&#92;rangle&#61;&#92;langle&#92;Psi&#124;&#92;hat O&#124;&#92;Psi&#92;rangle&#46;</div>

If applying an operator to a nonzero state only scales that state, the state is an eigenstate of the operator, and the scaling factor is its eigenvalue:

<div class="note-math-display" data-tex="&#92;hat O&#124;o&#95;k&#92;rangle&#61;o&#95;k&#124;o&#95;k&#92;rangle&#46;">&#92;hat O&#124;o&#95;k&#92;rangle&#61;o&#95;k&#124;o&#95;k&#92;rangle&#46;</div>

Measuring the observable in this eigenstate gives the real value <span class="note-math-inline" data-tex="o&#95;k">o&#95;k</span> with certainty. For a complete discrete orthonormal eigenbasis, a general state gives each outcome with probability <span class="note-math-inline" data-tex="&#124;&#92;langle o&#95;k&#124;&#92;Psi&#92;rangle&#124;&#94;2">&#124;&#92;langle o&#95;k&#124;&#92;Psi&#92;rangle&#124;&#94;2</span>, summed over eigenstates with the same eigenvalue when necessary. Its expectation is the probability-weighted average of these eigenvalues.

A **matrix element**, <span class="note-math-inline" data-tex="&#92;langle&#92;Phi&#124;&#92;hat O&#124;&#92;Psi&#92;rangle">&#92;langle&#92;Phi&#124;&#92;hat O&#124;&#92;Psi&#92;rangle</span>, is the amplitude along <span class="note-math-inline" data-tex="&#124;&#92;Phi&#92;rangle">&#124;&#92;Phi&#92;rangle</span> after applying <span class="note-math-inline" data-tex="&#92;hat O">&#92;hat O</span> to <span class="note-math-inline" data-tex="&#124;&#92;Psi&#92;rangle">&#124;&#92;Psi&#92;rangle</span>. Such elements can be nonzero even when the original states are orthogonal. They will become important when we describe the coupling between orbitals and the response to external fields.

## 3. The Hamiltonian: where the physics enters

The operator associated with a system's energy is its **Hamiltonian**, <span class="note-math-inline" data-tex="&#92;hat H">&#92;hat H</span>. It also determines how a quantum state evolves through the time-dependent Schrödinger equation,

<div class="note-math-display" data-tex="i&#92;hbar&#92;frac&#123;&#92;partial&#125;&#123;&#92;partial t&#125;&#124;&#92;Psi&#40;t&#41;&#92;rangle&#61;&#92;hat H&#40;t&#41;&#124;&#92;Psi&#40;t&#41;&#92;rangle&#46;">i&#92;hbar&#92;frac&#123;&#92;partial&#125;&#123;&#92;partial t&#125;&#124;&#92;Psi&#40;t&#41;&#92;rangle&#61;&#92;hat H&#40;t&#41;&#124;&#92;Psi&#40;t&#41;&#92;rangle&#46;</div>

For a time-independent Hamiltonian, states of definite energy satisfy the time-independent Schrödinger equation:

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;hat H&#124;&#92;Psi&#95;m&#92;rangle&#61;E&#95;m&#124;&#92;Psi&#95;m&#92;rangle&#46;&#125;">&#123;&#92;hat H&#124;&#92;Psi&#95;m&#92;rangle&#61;E&#95;m&#124;&#92;Psi&#95;m&#92;rangle&#46;&#125;</div>

The eigenvalue <span class="note-math-inline" data-tex="E&#95;m">E&#95;m</span> is the energy of the corresponding eigenstate. Its time evolution multiplies the entire state by <span class="note-math-inline" data-tex="e&#94;&#123;&#45;iE&#95;mt&#47;&#92;hbar&#125;">e&#94;&#123;&#45;iE&#95;mt&#47;&#92;hbar&#125;</span>, a global phase, so its position probability density remains constant. The lowest-energy state is the ground state; states with higher energies are excited states.

### Building the molecular Hamiltonian

A molecular Hamiltonian contains the kinetic energies of the electrons and nuclei and the potential energies of their interactions. We can derive the kinetic term from the classical expression <span class="note-math-inline" data-tex="p&#94;2&#47;&#40;2m&#41;">p&#94;2&#47;&#40;2m&#41;</span>, where <span class="note-math-inline" data-tex="p">p</span> is momentum and <span class="note-math-inline" data-tex="m">m</span> is mass. In position space, the quantum momentum operator is

<div class="note-math-display" data-tex="&#92;hat&#123;&#92;mathbf p&#125;&#61;&#45;i&#92;hbar&#92;nabla&#44;&#10;&#92;qquad&#10;&#92;hat T&#61;&#92;frac&#123;&#92;hat&#123;&#92;mathbf p&#125;&#94;&#123;&#92;&#44;2&#125;&#125;&#123;2m&#125;&#10;&#61;&#45;&#92;frac&#123;&#92;hbar&#94;2&#125;&#123;2m&#125;&#92;nabla&#94;2&#46;">&#92;hat&#123;&#92;mathbf p&#125;&#61;&#45;i&#92;hbar&#92;nabla&#44;&#10;&#92;qquad&#10;&#92;hat T&#61;&#92;frac&#123;&#92;hat&#123;&#92;mathbf p&#125;&#94;&#123;&#92;&#44;2&#125;&#125;&#123;2m&#125;&#10;&#61;&#45;&#92;frac&#123;&#92;hbar&#94;2&#125;&#123;2m&#125;&#92;nabla&#94;2&#46;</div>

The gradient <span class="note-math-inline" data-tex="&#92;nabla">&#92;nabla</span> differentiates with respect to position, and the Laplacian <span class="note-math-inline" data-tex="&#92;nabla&#94;2&#61;&#92;partial&#95;x&#94;2&#43;&#92;partial&#95;y&#94;2&#43;&#92;partial&#95;z&#94;2">&#92;nabla&#94;2&#61;&#92;partial&#95;x&#94;2&#43;&#92;partial&#95;y&#94;2&#43;&#92;partial&#95;z&#94;2</span> describes spatial curvature. This explains the connection between phase and motion from Section 1. For a normalized one-dimensional wavefunction <span class="note-math-inline" data-tex="&#92;Psi&#40;x&#41;&#61;A&#40;x&#41;e&#94;&#123;i&#92;theta&#40;x&#41;&#125;">&#92;Psi&#40;x&#41;&#61;A&#40;x&#41;e&#94;&#123;i&#92;theta&#40;x&#41;&#125;</span> with sufficiently decaying, differentiable amplitude, applying the momentum operator and integrating gives

<div class="note-math-display" data-tex="&#92;langle p&#95;x&#92;rangle&#61;&#92;hbar&#92;int A&#40;x&#41;&#94;2&#92;frac&#123;d&#92;theta&#40;x&#41;&#125;&#123;dx&#125;&#92;&#44;dx&#46;">&#92;langle p&#95;x&#92;rangle&#61;&#92;hbar&#92;int A&#40;x&#41;&#94;2&#92;frac&#123;d&#92;theta&#40;x&#41;&#125;&#123;dx&#125;&#92;&#44;dx&#46;</div>

The imaginary amplitude-derivative contribution integrates to zero at the boundaries. For <span class="note-math-inline" data-tex="&#92;theta&#40;x&#41;&#61;&#92;pm kx">&#92;theta&#40;x&#41;&#61;&#92;pm kx</span>, the formula gives <span class="note-math-inline" data-tex="&#92;langle p&#95;x&#92;rangle&#61;&#92;pm&#92;hbar k">&#92;langle p&#95;x&#92;rangle&#61;&#92;pm&#92;hbar k</span>. Similarly, integration by parts gives the kinetic energy of a normalized spatial electron wavefunction with appropriate boundary conditions:

<div class="note-math-display" data-tex="T&#95;e&#61;&#92;frac&#123;&#92;hbar&#94;2&#125;&#123;2m&#95;e&#125;&#92;int&#124;&#92;nabla&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#92;&#44;d&#94;3&#92;mathbf r&#46;">T&#95;e&#61;&#92;frac&#123;&#92;hbar&#94;2&#125;&#123;2m&#95;e&#125;&#92;int&#124;&#92;nabla&#92;Psi&#40;&#92;mathbf r&#41;&#124;&#94;2&#92;&#44;d&#94;3&#92;mathbf r&#46;</div>

Rapid variation in magnitude or phase can increase kinetic energy. Localizing an electron more tightly therefore has an energy cost, even in a region where electrostatic attraction is strong.

The remaining terms come from Coulomb interactions: opposite charges attract and like charges repel. From here onward we use atomic units, in which <span class="note-math-inline" data-tex="&#92;hbar&#61;m&#95;e&#61;e&#61;4&#92;pi&#92;varepsilon&#95;0&#61;1">&#92;hbar&#61;m&#95;e&#61;e&#61;4&#92;pi&#92;varepsilon&#95;0&#61;1</span>. Let <span class="note-math-inline" data-tex="&#92;mathbf r&#95;i">&#92;mathbf r&#95;i</span> be the position of electron <span class="note-math-inline" data-tex="i">i</span> and <span class="note-math-inline" data-tex="&#92;mathbf R&#95;A">&#92;mathbf R&#95;A</span>, <span class="note-math-inline" data-tex="Z&#95;A">Z&#95;A</span>, and <span class="note-math-inline" data-tex="&#92;mathcal M&#95;A">&#92;mathcal M&#95;A</span> the position, charge number, and mass (in electron masses) of nucleus <span class="note-math-inline" data-tex="A">A</span>. For an isolated molecule, the nonrelativistic Coulomb Hamiltonian is

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;begin&#123;aligned&#125;&#10;&#92;hat H&#61;&#123;&#125;&#38;&#45;&#92;frac12&#92;sum&#95;i&#92;nabla&#95;i&#94;2&#45;&#92;sum&#95;A&#92;frac&#123;&#92;nabla&#95;A&#94;2&#125;&#123;2&#92;mathcal M&#95;A&#125;&#92;&#92;&#10;&#38;&#45;&#92;sum&#95;&#123;i&#44;A&#125;&#92;frac&#123;Z&#95;A&#125;&#123;&#124;&#92;mathbf r&#95;i&#45;&#92;mathbf R&#95;A&#124;&#125;&#10;&#43;&#92;sum&#95;&#123;i&#60;j&#125;&#92;frac1&#123;&#124;&#92;mathbf r&#95;i&#45;&#92;mathbf r&#95;j&#124;&#125;&#92;&#92;&#10;&#38;&#43;&#92;sum&#95;&#123;A&#60;B&#125;&#92;frac&#123;Z&#95;AZ&#95;B&#125;&#123;&#124;&#92;mathbf R&#95;A&#45;&#92;mathbf R&#95;B&#124;&#125;&#46;&#10;&#92;end&#123;aligned&#125;&#125;">&#123;&#92;begin&#123;aligned&#125;&#10;&#92;hat H&#61;&#123;&#125;&#38;&#45;&#92;frac12&#92;sum&#95;i&#92;nabla&#95;i&#94;2&#45;&#92;sum&#95;A&#92;frac&#123;&#92;nabla&#95;A&#94;2&#125;&#123;2&#92;mathcal M&#95;A&#125;&#92;&#92;&#10;&#38;&#45;&#92;sum&#95;&#123;i&#44;A&#125;&#92;frac&#123;Z&#95;A&#125;&#123;&#124;&#92;mathbf r&#95;i&#45;&#92;mathbf R&#95;A&#124;&#125;&#10;&#43;&#92;sum&#95;&#123;i&#60;j&#125;&#92;frac1&#123;&#124;&#92;mathbf r&#95;i&#45;&#92;mathbf r&#95;j&#124;&#125;&#92;&#92;&#10;&#38;&#43;&#92;sum&#95;&#123;A&#60;B&#125;&#92;frac&#123;Z&#95;AZ&#95;B&#125;&#123;&#124;&#92;mathbf R&#95;A&#45;&#92;mathbf R&#95;B&#124;&#125;&#46;&#10;&#92;end&#123;aligned&#125;&#125;</div>

The first two terms are the electron and nuclear kinetic-energy operators. The negative Coulomb term describes electron-nucleus attraction; the positive terms describe electron-electron and nucleus-nucleus repulsion, counting each like-particle pair once. There is no separate bond term: binding must emerge from the energies of the resulting quantum states.

{% include scientific-figure.html id="hamiltonian-v3" kind="hamiltonian-v3" src="/images/notes/quantum-mechanics-v3/hamiltonian-v3.svg" title="Figure 2. The five terms of the molecular Hamiltonian." alt="Two kinetic operators, electron–nucleus attraction, electron–electron repulsion, and nucleus–nucleus repulsion." caption="The kinetic terms describe spatial variation of the state in electron and nuclear coordinates. The Coulomb terms describe attraction and repulsion between charged particles. Positions are schematic." %}

### Why we usually hold the nuclei fixed

The nuclei are much heavier than electrons (a proton is about 1,836 times heavier). The **Born–Oppenheimer approximation** separates electronic and nuclear motion, assuming the electrons can remain in an electronic state as the nuclei move sufficiently slowly. We first fix the nuclear geometry <span class="note-math-inline" data-tex="&#92;mathbf R&#61;&#40;&#92;mathbf R&#95;1&#44;&#92;ldots&#44;&#92;mathbf R&#95;M&#41;">&#92;mathbf R&#61;&#40;&#92;mathbf R&#95;1&#44;&#92;ldots&#44;&#92;mathbf R&#95;M&#41;</span> and solve the electronic Schrödinger equation,

<div class="note-math-display" data-tex="&#92;hat H&#95;e&#40;&#92;mathbf R&#41;&#124;&#92;Psi&#95;m&#40;&#92;mathbf R&#41;&#92;rangle&#10;&#61;E&#95;&#123;e&#44;m&#125;&#40;&#92;mathbf R&#41;&#124;&#92;Psi&#95;m&#40;&#92;mathbf R&#41;&#92;rangle&#46;">&#92;hat H&#95;e&#40;&#92;mathbf R&#41;&#124;&#92;Psi&#95;m&#40;&#92;mathbf R&#41;&#92;rangle&#10;&#61;E&#95;&#123;e&#44;m&#125;&#40;&#92;mathbf R&#41;&#124;&#92;Psi&#95;m&#40;&#92;mathbf R&#41;&#92;rangle&#46;</div>

The electronic Hamiltonian <span class="note-math-inline" data-tex="&#92;hat H&#95;e">&#92;hat H&#95;e</span> contains electron kinetic energy, electron-nucleus attraction, and electron-electron repulsion. At fixed geometry, nuclear repulsion is a constant added to the electronic energy. The ground-state potential energy surface is

<div class="note-math-display note-math-emphasis" data-tex="&#123;U&#95;0&#40;&#92;mathbf R&#41;&#61;E&#95;&#123;e&#44;0&#125;&#40;&#92;mathbf R&#41;&#43;&#10;&#92;sum&#95;&#123;A&#60;B&#125;&#92;frac&#123;Z&#95;AZ&#95;B&#125;&#123;&#124;&#92;mathbf R&#95;A&#45;&#92;mathbf R&#95;B&#124;&#125;&#46;&#125;">&#123;U&#95;0&#40;&#92;mathbf R&#41;&#61;E&#95;&#123;e&#44;0&#125;&#40;&#92;mathbf R&#41;&#43;&#10;&#92;sum&#95;&#123;A&#60;B&#125;&#92;frac&#123;Z&#95;AZ&#95;B&#125;&#123;&#124;&#92;mathbf R&#95;A&#45;&#92;mathbf R&#95;B&#124;&#125;&#46;&#125;</div>

For a diatomic molecule, this surface is a curve in the internuclear separation <span class="note-math-inline" data-tex="R">R</span>. A stable minimum corresponds to an equilibrium bond length.

{% include scientific-figure.html id="born-oppenheimer" kind="born-oppenheimer" src="/images/notes/quantum-mechanics/born-oppenheimer.svg" title="Figure 3. Nuclear separation changes the electronic problem." alt="Hydrogen molecular ion density and electronic and total energies as the internuclear separation varies." caption="Minimal-basis variational model of H₂⁺. Vary the fixed nuclear separation to see the density and energy change. The total energy includes nuclear repulsion and has a minimum. This is a comparison of geometries, not a simulation of nuclear motion." interactive=true label="Internuclear separation R (bohr)" %}

For larger molecules, many nuclear coordinates define the surface. A chemical transition state is typically a first-order saddle point on it, not necessarily an electronic excited state. The Born–Oppenheimer approximation can break down near electronic degeneracies or when transitions between electronic states become important.

The same electronic Hamiltonian describes the effect of a static external electrostatic potential <span class="note-math-inline" data-tex="&#92;phi&#95;&#123;&#92;mathrm&#123;ext&#125;&#125;&#40;&#92;mathbf r&#41;">&#92;phi&#95;&#123;&#92;mathrm&#123;ext&#125;&#125;&#40;&#92;mathbf r&#41;</span>. An electron has charge <span class="note-math-inline" data-tex="&#45;1">&#45;1</span> in atomic units, so the perturbed Hamiltonian is

<div class="note-math-display" data-tex="&#92;hat H&#39;&#95;e&#61;&#92;hat H&#95;e&#45;&#92;sum&#95;i&#92;phi&#95;&#123;&#92;mathrm&#123;ext&#125;&#125;&#40;&#92;mathbf r&#95;i&#41;&#46;">&#92;hat H&#39;&#95;e&#61;&#92;hat H&#95;e&#45;&#92;sum&#95;i&#92;phi&#95;&#123;&#92;mathrm&#123;ext&#125;&#125;&#40;&#92;mathbf r&#95;i&#41;&#46;</div>

The nuclei contribute <span class="note-math-inline" data-tex="&#92;sum&#95;A Z&#95;A&#92;phi&#95;&#123;&#92;mathrm&#123;ext&#125;&#125;&#40;&#92;mathbf R&#95;A&#41;">&#92;sum&#95;A Z&#95;A&#92;phi&#95;&#123;&#92;mathrm&#123;ext&#125;&#125;&#40;&#92;mathbf R&#95;A&#41;</span> separately to the energy surface. At fixed particle number, a spatially constant potential shifts energies without changing eigenstates; a spatially varying potential generally changes the electronic states. This is the starting point for the later articles on electric fields and electronic response.

## 4. Orbitals: from one atom to two

An **orbital** is a one-electron wavefunction. For a hydrogen atom with the proton fixed at the origin, the electronic Hamiltonian has only kinetic energy and attraction to the proton, <span class="note-math-inline" data-tex="&#92;hat H&#95;e&#61;&#45;&#92;nabla&#94;2&#47;2&#45;1&#47;r">&#92;hat H&#95;e&#61;&#45;&#92;nabla&#94;2&#47;2&#45;1&#47;r</span>, where <span class="note-math-inline" data-tex="r&#61;&#124;&#92;mathbf r&#124;">r&#61;&#124;&#92;mathbf r&#124;</span>. The normalized spatial ground-state solution is the hydrogen <span class="note-math-inline" data-tex="1s">1s</span> orbital:

<div class="note-math-display" data-tex="&#92;psi&#95;&#123;1s&#125;&#40;&#92;mathbf r&#41;&#61;&#92;frac&#123;e&#94;&#123;&#45;r&#125;&#125;&#123;&#92;sqrt&#92;pi&#125;&#44;&#10;&#92;qquad E&#95;&#123;1s&#125;&#61;&#45;&#92;frac12&#46;">&#92;psi&#95;&#123;1s&#125;&#40;&#92;mathbf r&#41;&#61;&#92;frac&#123;e&#94;&#123;&#45;r&#125;&#125;&#123;&#92;sqrt&#92;pi&#125;&#44;&#10;&#92;qquad E&#95;&#123;1s&#125;&#61;&#45;&#92;frac12&#46;</div>

Its squared magnitude is greatest near the nucleus and decays with distance. Other orbitals have different spatial shapes and can have nodes, where the wavefunction vanishes. Orbital illustrations often show surfaces of constant wavefunction magnitude, sometimes colored by sign. They describe spatial amplitudes, not electron trajectories. Together with the spin state, a spatial orbital specifies a one-electron state when position and spin are separable.

### Combining orbitals and quantum interference

Adding a second proton gives the hydrogen molecular ion <span class="note-math-inline" data-tex="&#92;mathrm H&#95;2&#94;&#43;">&#92;mathrm H&#95;2&#94;&#43;</span>, still with only one electron. We can approximate its molecular orbitals by combining two normalized, real hydrogen <span class="note-math-inline" data-tex="1s">1s</span> functions <span class="note-math-inline" data-tex="&#92;phi&#95;A">&#92;phi&#95;A</span> and <span class="note-math-inline" data-tex="&#92;phi&#95;B">&#92;phi&#95;B</span>, centered on the two protons. Their overlap <span class="note-math-inline" data-tex="S&#61;&#92;langle&#92;phi&#95;A&#124;&#92;phi&#95;B&#92;rangle">S&#61;&#92;langle&#92;phi&#95;A&#124;&#92;phi&#95;B&#92;rangle</span> measures how much the functions overlap in space. The normalized symmetric and antisymmetric combinations are

<div class="note-math-display" data-tex="&#92;psi&#95;&#43;&#61;&#92;frac&#123;&#92;phi&#95;A&#43;&#92;phi&#95;B&#125;&#123;&#92;sqrt&#123;2&#40;1&#43;S&#41;&#125;&#125;&#44;&#10;&#92;qquad&#10;&#92;psi&#95;&#45;&#61;&#92;frac&#123;&#92;phi&#95;A&#45;&#92;phi&#95;B&#125;&#123;&#92;sqrt&#123;2&#40;1&#45;S&#41;&#125;&#125;&#46;">&#92;psi&#95;&#43;&#61;&#92;frac&#123;&#92;phi&#95;A&#43;&#92;phi&#95;B&#125;&#123;&#92;sqrt&#123;2&#40;1&#43;S&#41;&#125;&#125;&#44;&#10;&#92;qquad&#10;&#92;psi&#95;&#45;&#61;&#92;frac&#123;&#92;phi&#95;A&#45;&#92;phi&#95;B&#125;&#123;&#92;sqrt&#123;2&#40;1&#45;S&#41;&#125;&#125;&#46;</div>

The denominators are the lengths of the unnormalized combinations: expanding the squared norms gives <span class="note-math-inline" data-tex="2&#43;2S">2&#43;2S</span> and <span class="note-math-inline" data-tex="2&#45;2S">2&#45;2S</span>. Where both atomic functions are positive, their amplitudes reinforce each other in the symmetric combination and cancel to some extent in the antisymmetric combination.

More generally, consider the unnormalized combination <span class="note-math-inline" data-tex="&#92;phi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;phi&#95;B">&#92;phi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;phi&#95;B</span>, in which <span class="note-math-inline" data-tex="&#92;theta">&#92;theta</span> is the relative phase. Its squared magnitude is

<div class="note-math-display" data-tex="&#124;&#92;phi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;phi&#95;B&#124;&#94;2&#10;&#61;&#124;&#92;phi&#95;A&#124;&#94;2&#43;&#124;&#92;phi&#95;B&#124;&#94;2&#43;&#10;2&#92;operatorname&#123;Re&#125;&#40;e&#94;&#123;i&#92;theta&#125;&#92;phi&#95;A&#94;&#42;&#92;phi&#95;B&#41;&#46;">&#124;&#92;phi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;phi&#95;B&#124;&#94;2&#10;&#61;&#124;&#92;phi&#95;A&#124;&#94;2&#43;&#124;&#92;phi&#95;B&#124;&#94;2&#43;&#10;2&#92;operatorname&#123;Re&#125;&#40;e&#94;&#123;i&#92;theta&#125;&#92;phi&#95;A&#94;&#42;&#92;phi&#95;B&#41;&#46;</div>

The last term is the **interference term**. Here <span class="note-math-inline" data-tex="&#92;operatorname&#123;Re&#125;">&#92;operatorname&#123;Re&#125;</span> denotes the real part. It depends on the phase relationship between the two amplitudes. The relative phase can therefore change the density of a normalized superposition, whereas a common global phase has no observable effect. Mathematical note A gives the general normalization factor.

{% include scientific-figure.html id="orbital-interference" kind="orbital-interference" src="/images/notes/quantum-mechanics/orbital-interference.svg" title="Figure 4. From bonding to antibonding by changing relative phase." alt="The normalized superposition of two hydrogen 1s functions, shown as a density map and a bond-axis profile." caption="Normalized two-center model at a fixed separation of 2.5 bohr. The relative phase varies from the bonding combination to the antibonding combination, whose midpoint is a node. Both density panels use fixed scales; the phase sweep compares states, not time evolution." interactive=true label="Relative phase θ" %}

The symmetric combination is the bonding orbital in this model, with enhanced density between the protons; the antisymmetric combination is antibonding, with a node at the midpoint. The Hamiltonian determines their energies, accounting for kinetic energy as well as the electrostatic terms. We will examine this balance in Part II.

### Orbitals as vectors of coefficients

The **linear combination of atomic orbitals** (LCAO) approximation extends the same construction to a set of basis functions <span class="note-math-inline" data-tex="&#92;&#123;&#92;phi&#95;&#92;mu&#92;&#125;">&#92;&#123;&#92;phi&#95;&#92;mu&#92;&#125;</span>. An orbital <span class="note-math-inline" data-tex="&#92;psi&#95;a">&#92;psi&#95;a</span> is expressed as <span class="note-math-inline" data-tex="&#92;psi&#95;a&#61;&#92;sum&#95;&#92;mu C&#95;&#123;&#92;mu a&#125;&#92;phi&#95;&#92;mu">&#92;psi&#95;a&#61;&#92;sum&#95;&#92;mu C&#95;&#123;&#92;mu a&#125;&#92;phi&#95;&#92;mu</span>, where <span class="note-math-inline" data-tex="C&#95;&#123;&#92;mu a&#125;">C&#95;&#123;&#92;mu a&#125;</span> are its coefficients. Substitution into a one-electron (or effective one-electron) equation <span class="note-math-inline" data-tex="&#92;hat h&#92;psi&#95;a&#61;&#92;epsilon&#95;a&#92;psi&#95;a">&#92;hat h&#92;psi&#95;a&#61;&#92;epsilon&#95;a&#92;psi&#95;a</span> and projection onto each basis function give

<div class="note-math-display" data-tex="&#92;mathbf h&#92;mathbf c&#95;a&#61;&#92;epsilon&#95;a&#92;mathbf S&#92;mathbf c&#95;a&#44;&#10;&#92;qquad&#10;h&#95;&#123;&#92;mu&#92;nu&#125;&#61;&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;hat h&#124;&#92;phi&#95;&#92;nu&#92;rangle&#44;&#92;quad&#10;S&#95;&#123;&#92;mu&#92;nu&#125;&#61;&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;phi&#95;&#92;nu&#92;rangle&#46;">&#92;mathbf h&#92;mathbf c&#95;a&#61;&#92;epsilon&#95;a&#92;mathbf S&#92;mathbf c&#95;a&#44;&#10;&#92;qquad&#10;h&#95;&#123;&#92;mu&#92;nu&#125;&#61;&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;hat h&#124;&#92;phi&#95;&#92;nu&#92;rangle&#44;&#92;quad&#10;S&#95;&#123;&#92;mu&#92;nu&#125;&#61;&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;phi&#95;&#92;nu&#92;rangle&#46;</div>

The matrix <span class="note-math-inline" data-tex="&#92;mathbf h">&#92;mathbf h</span> contains Hamiltonian elements, <span class="note-math-inline" data-tex="&#92;mathbf S">&#92;mathbf S</span> contains overlaps, and <span class="note-math-inline" data-tex="&#92;mathbf c&#95;a">&#92;mathbf c&#95;a</span> collects the coefficients. In an orthonormal basis, <span class="note-math-inline" data-tex="&#92;mathbf S&#61;I">&#92;mathbf S&#61;I</span>. An off-diagonal Hamiltonian element can remain nonzero even for two orthogonal basis functions, since applying the Hamiltonian can couple them.

A two-dimensional orthonormal basis gives a useful numerical illustration of this coupling. Denote the basis vectors by <span class="note-math-inline" data-tex="&#124;A&#92;rangle">&#124;A&#92;rangle</span> and <span class="note-math-inline" data-tex="&#124;B&#92;rangle">&#124;B&#92;rangle</span>. If their diagonal energies are zero and their coupling is <span class="note-math-inline" data-tex="&#45;&#92;tau">&#45;&#92;tau</span> (where <span class="note-math-inline" data-tex="&#92;tau&#62;0">&#92;tau&#62;0</span> has units of energy), the Hamiltonian and its normalized eigenvectors are

<div class="note-math-display" data-tex="H&#61;&#92;begin&#123;pmatrix&#125;0&#38;&#45;&#92;tau&#92;&#92;&#45;&#92;tau&#38;0&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#124;&#43;&#92;rangle&#61;&#92;frac1&#123;&#92;sqrt2&#125;&#92;begin&#123;pmatrix&#125;1&#92;&#92;1&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#124;&#45;&#92;rangle&#61;&#92;frac1&#123;&#92;sqrt2&#125;&#92;begin&#123;pmatrix&#125;1&#92;&#92;&#45;1&#92;end&#123;pmatrix&#125;&#46;">H&#61;&#92;begin&#123;pmatrix&#125;0&#38;&#45;&#92;tau&#92;&#92;&#45;&#92;tau&#38;0&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#124;&#43;&#92;rangle&#61;&#92;frac1&#123;&#92;sqrt2&#125;&#92;begin&#123;pmatrix&#125;1&#92;&#92;1&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#124;&#45;&#92;rangle&#61;&#92;frac1&#123;&#92;sqrt2&#125;&#92;begin&#123;pmatrix&#125;1&#92;&#92;&#45;1&#92;end&#123;pmatrix&#125;&#46;</div>

Matrix multiplication gives <span class="note-math-inline" data-tex="H&#124;&#43;&#92;rangle&#61;&#45;&#92;tau&#124;&#43;&#92;rangle">H&#124;&#43;&#92;rangle&#61;&#45;&#92;tau&#124;&#43;&#92;rangle</span> and <span class="note-math-inline" data-tex="H&#124;&#45;&#92;rangle&#61;&#43;&#92;tau&#124;&#45;&#92;rangle">H&#124;&#45;&#92;rangle&#61;&#43;&#92;tau&#124;&#45;&#92;rangle</span>. For example, with <span class="note-math-inline" data-tex="&#92;tau&#61;1">&#92;tau&#61;1</span> the energies are <span class="note-math-inline" data-tex="&#45;1">&#45;1</span> and <span class="note-math-inline" data-tex="&#43;1">&#43;1</span> in the chosen energy units. Both states have probabilities <span class="note-math-inline" data-tex="&#40;0&#46;5&#44;0&#46;5&#41;">&#40;0&#46;5&#44;0&#46;5&#41;</span> in the original basis and zero mutual inner product. The phase relationship changes the energy through the coupling. This two-site model illustrates the matrix algebra; it is not a quantitative calculation of <span class="note-math-inline" data-tex="&#92;mathrm H&#95;2&#94;&#43;">&#92;mathrm H&#95;2&#94;&#43;</span>, whose atomic basis functions overlap.

## 5. What changes when there are many electrons?

Adding an electron to <span class="note-math-inline" data-tex="&#92;mathrm H&#95;2&#94;&#43;">&#92;mathrm H&#95;2&#94;&#43;</span> gives <span class="note-math-inline" data-tex="&#92;mathrm H&#95;2">&#92;mathrm H&#95;2</span>. The electronic Hamiltonian now contains electron-electron repulsion, so the spatial distributions of the electrons are generally correlated. A complete wavefunction assigns amplitudes to joint configurations of all electrons:

<div class="note-math-display" data-tex="&#92;Psi&#40;x&#95;1&#44;&#92;ldots&#44;x&#95;N&#41;&#44;&#92;qquad x&#95;i&#61;&#40;&#92;mathbf r&#95;i&#44;s&#95;i&#41;&#46;">&#92;Psi&#40;x&#95;1&#44;&#92;ldots&#44;x&#95;N&#41;&#44;&#92;qquad x&#95;i&#61;&#40;&#92;mathbf r&#95;i&#44;s&#95;i&#41;&#46;</div>

The coordinate <span class="note-math-inline" data-tex="x&#95;i">x&#95;i</span> includes position <span class="note-math-inline" data-tex="&#92;mathbf r&#95;i">&#92;mathbf r&#95;i</span> and spin <span class="note-math-inline" data-tex="s&#95;i">s&#95;i</span>, an intrinsic quantum degree of freedom of the electron. Spin has two basis states, usually called spin-up and spin-down. The many-electron wavefunction depends on <span class="note-math-inline" data-tex="3N">3N</span> spatial coordinates and <span class="note-math-inline" data-tex="N">N</span> spin labels, with normalization <span class="note-math-inline" data-tex="&#92;int&#124;&#92;Psi&#124;&#94;2&#92;&#44;dx&#95;1&#92;cdots dx&#95;N&#61;1">&#92;int&#124;&#92;Psi&#124;&#94;2&#92;&#44;dx&#95;1&#92;cdots dx&#95;N&#61;1</span>. Each <span class="note-math-inline" data-tex="dx&#95;i">dx&#95;i</span> denotes spatial integration and summation over spin.

Electrons are identical fermions. Their full wavefunction must change sign under exchange of any two electron coordinates:

<div class="note-math-display" data-tex="&#92;Psi&#40;&#92;ldots&#44;x&#95;i&#44;&#92;ldots&#44;x&#95;j&#44;&#92;ldots&#41;&#10;&#61;&#45;&#92;Psi&#40;&#92;ldots&#44;x&#95;j&#44;&#92;ldots&#44;x&#95;i&#44;&#92;ldots&#41;&#46;">&#92;Psi&#40;&#92;ldots&#44;x&#95;i&#44;&#92;ldots&#44;x&#95;j&#44;&#92;ldots&#41;&#10;&#61;&#45;&#92;Psi&#40;&#92;ldots&#44;x&#95;j&#44;&#92;ldots&#44;x&#95;i&#44;&#92;ldots&#41;&#46;</div>

This **antisymmetry** is a basic property of the electronic state. To construct an antisymmetric wavefunction from two orthonormal spin orbitals <span class="note-math-inline" data-tex="u&#95;a">u&#95;a</span> and <span class="note-math-inline" data-tex="u&#95;b">u&#95;b</span>, we subtract the product with exchanged coordinates:

<div class="note-math-display" data-tex="&#92;Psi&#40;x&#95;1&#44;x&#95;2&#41;&#61;&#92;frac&#123;1&#125;&#123;&#92;sqrt2&#125;&#10;&#92;begin&#123;vmatrix&#125;u&#95;a&#40;x&#95;1&#41;&#38;u&#95;b&#40;x&#95;1&#41;&#92;&#92;u&#95;a&#40;x&#95;2&#41;&#38;u&#95;b&#40;x&#95;2&#41;&#92;end&#123;vmatrix&#125;&#10;&#61;&#92;frac&#123;u&#95;a&#40;x&#95;1&#41;u&#95;b&#40;x&#95;2&#41;&#45;u&#95;b&#40;x&#95;1&#41;u&#95;a&#40;x&#95;2&#41;&#125;&#123;&#92;sqrt2&#125;&#46;">&#92;Psi&#40;x&#95;1&#44;x&#95;2&#41;&#61;&#92;frac&#123;1&#125;&#123;&#92;sqrt2&#125;&#10;&#92;begin&#123;vmatrix&#125;u&#95;a&#40;x&#95;1&#41;&#38;u&#95;b&#40;x&#95;1&#41;&#92;&#92;u&#95;a&#40;x&#95;2&#41;&#38;u&#95;b&#40;x&#95;2&#41;&#92;end&#123;vmatrix&#125;&#10;&#61;&#92;frac&#123;u&#95;a&#40;x&#95;1&#41;u&#95;b&#40;x&#95;2&#41;&#45;u&#95;b&#40;x&#95;1&#41;u&#95;a&#40;x&#95;2&#41;&#125;&#123;&#92;sqrt2&#125;&#46;</div>

This is a **Slater determinant**. Exchanging the electron coordinates swaps two rows and reverses the sign. If both spin orbitals are identical, the columns coincide and the determinant vanishes. This is the Pauli exclusion principle: two electrons cannot occupy the same spin orbital, although they can share a spatial orbital with different spin states. For <span class="note-math-inline" data-tex="N">N</span> orthonormal spin orbitals, the determinant has size <span class="note-math-inline" data-tex="N&#92;times N">N&#92;times N</span> and normalization factor <span class="note-math-inline" data-tex="1&#47;&#92;sqrt&#123;N&#33;&#125;">1&#47;&#92;sqrt&#123;N&#33;&#125;</span>.

A general many-electron state can require a linear combination of determinants, <span class="note-math-inline" data-tex="&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;K c&#95;K&#124;D&#95;K&#92;rangle">&#124;&#92;Psi&#92;rangle&#61;&#92;sum&#95;K c&#95;K&#124;D&#95;K&#92;rangle</span>, where each <span class="note-math-inline" data-tex="D&#95;K">D&#95;K</span> is a determinant. For example, near the equilibrium geometry of hydrogen, a determinant with both electrons occupying the bonding spatial orbital is a useful approximation. As the two atoms separate, that determinant retains configurations with both electrons on one atom, so additional determinants are needed to describe dissociation correctly.

Hartree–Fock theory optimizes a single determinant. It includes the effects of antisymmetry (exchange) but omits correlation beyond the single-determinant description. Kohn–Sham density functional theory uses orbitals of an auxiliary noninteracting system to reproduce the interacting ground-state density. Neither approximation assigns an exact, independent orbital to each identifiable electron in an interacting molecule.

The many-electron wavefunction is expensive to represent because the number of configurations grows rapidly with the number of electrons and basis functions. For many molecular properties, we can reduce this description to functions of fewer coordinates.

## 6. Electron density: how much is in each region?

The squared magnitude of the many-electron wavefunction is a joint probability density over electron coordinates. To calculate the probability distribution for one electron coordinate at position <span class="note-math-inline" data-tex="&#92;mathbf r">&#92;mathbf r</span>, integrate over all remaining coordinates and sum over the retained spin. This operation is marginalization. All electrons have the same marginal distribution because they are identical; multiplying by <span class="note-math-inline" data-tex="N">N</span> gives the total **electron number density**:

<div class="note-math-display note-math-emphasis" data-tex="&#123;n&#40;&#92;mathbf r&#41;&#61;N&#92;sum&#95;s&#92;int&#10;&#124;&#92;Psi&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;x&#95;2&#44;&#92;ldots&#44;x&#95;N&#41;&#124;&#94;2&#92;&#44;dx&#95;2&#92;cdots dx&#95;N&#46;&#125;">&#123;n&#40;&#92;mathbf r&#41;&#61;N&#92;sum&#95;s&#92;int&#10;&#124;&#92;Psi&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;x&#95;2&#44;&#92;ldots&#44;x&#95;N&#41;&#124;&#94;2&#92;&#44;dx&#95;2&#92;cdots dx&#95;N&#46;&#125;</div>

The factor <span class="note-math-inline" data-tex="N">N</span> converts a distribution normalized to one into a number density normalized to the electron count:

<div class="note-math-display" data-tex="&#92;int&#95;&#123;&#92;mathbb R&#94;3&#125;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#61;N&#46;">&#92;int&#95;&#123;&#92;mathbb R&#94;3&#125;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#61;N&#46;</div>

Integrating over a region gives the expected number of electrons in that region. The electronic charge density is <span class="note-math-inline" data-tex="&#45;en&#40;&#92;mathbf r&#41;">&#45;en&#40;&#92;mathbf r&#41;</span>, or <span class="note-math-inline" data-tex="&#45;n&#40;&#92;mathbf r&#41;">&#45;n&#40;&#92;mathbf r&#41;</span> in atomic units. Unlike the many-electron wavefunction, the density depends on just three spatial coordinates, regardless of <span class="note-math-inline" data-tex="N">N</span>.

{% include scientific-figure.html id="density-marginalization" kind="density-marginalization" src="/images/notes/quantum-mechanics/density-marginalization.svg" title="Figure 5. Integrating a joint-probability slice gives electron density." alt="A joint probability field, selected coordinate, integral slice, and the corresponding one-electron density." caption="Analytical one-dimensional example with two orthonormal same-spin oscillator orbitals. Select the first coordinate and integrate the joint-probability slice over the second. Twice that integral gives the electron density; its total integral is two. This illustrates the mathematics of marginalization." interactive=true label="Selected coordinate x₁" %}

### Writing density as an operator

We can also obtain the density as an expectation value. The three-dimensional Dirac delta distribution selects a value of a function, <span class="note-math-inline" data-tex="&#92;int f&#40;&#92;mathbf x&#41;&#92;delta&#94;&#123;&#40;3&#41;&#125;&#40;&#92;mathbf x&#45;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf x&#61;f&#40;&#92;mathbf r&#41;">&#92;int f&#40;&#92;mathbf x&#41;&#92;delta&#94;&#123;&#40;3&#41;&#125;&#40;&#92;mathbf x&#45;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf x&#61;f&#40;&#92;mathbf r&#41;</span>. Summing such selectors over electron coordinates gives the electron number-density operator and its expectation:

<div class="note-math-display note-math-emphasis" data-tex="&#92;hat n&#40;&#92;mathbf r&#41;&#61;&#92;sum&#95;i&#92;delta&#94;&#123;&#40;3&#41;&#125;&#40;&#92;mathbf r&#45;&#92;mathbf r&#95;i&#41;&#44;&#10;&#92;qquad&#10;&#123;n&#40;&#92;mathbf r&#41;&#61;&#92;langle&#92;Psi&#124;&#92;hat n&#40;&#92;mathbf r&#41;&#124;&#92;Psi&#92;rangle&#46;&#125;">&#92;hat n&#40;&#92;mathbf r&#41;&#61;&#92;sum&#95;i&#92;delta&#94;&#123;&#40;3&#41;&#125;&#40;&#92;mathbf r&#45;&#92;mathbf r&#95;i&#41;&#44;&#10;&#92;qquad&#10;&#123;n&#40;&#92;mathbf r&#41;&#61;&#92;langle&#92;Psi&#124;&#92;hat n&#40;&#92;mathbf r&#41;&#124;&#92;Psi&#92;rangle&#46;&#125;</div>

Here <span class="note-math-inline" data-tex="&#92;mathbf r">&#92;mathbf r</span> is the point at which we evaluate the density, while <span class="note-math-inline" data-tex="&#92;mathbf r&#95;i">&#92;mathbf r&#95;i</span> is a coordinate of the many-electron state. Integrating <span class="note-math-inline" data-tex="&#92;hat n">&#92;hat n</span> over a region gives the corresponding electron-number operator.

This form makes it easy to calculate the energy of electrons in a local potential <span class="note-math-inline" data-tex="v&#40;&#92;mathbf r&#41;">v&#40;&#92;mathbf r&#41;</span> (potential energy per electron). The total potential-energy operator is <span class="note-math-inline" data-tex="&#92;hat V&#61;&#92;sum&#95;i v&#40;&#92;mathbf r&#95;i&#41;&#61;&#92;int v&#40;&#92;mathbf r&#41;&#92;hat n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r">&#92;hat V&#61;&#92;sum&#95;i v&#40;&#92;mathbf r&#95;i&#41;&#61;&#92;int v&#40;&#92;mathbf r&#41;&#92;hat n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r</span>. Taking the expectation gives

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;langle V&#92;rangle&#61;&#92;int v&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;&#125;">&#123;&#92;langle V&#92;rangle&#61;&#92;int v&#40;&#92;mathbf r&#41;n&#40;&#92;mathbf r&#41;&#92;&#44;d&#94;3&#92;mathbf r&#46;&#125;</div>

The local potential energy depends only on the spatial density. Kinetic energy, however, depends on derivatives of the wavefunction. In the wave-packet example in Section 1, changing the magnitude of the wave number changes the kinetic energy without changing the position density. A reduced description that retains more information than the density is therefore useful.

## 7. The one-particle reduced density matrix

### From a state vector to a density matrix

A state vector contains complex amplitudes. The outer product of a normalized pure state with its bra defines its **density operator**:

<div class="note-math-display" data-tex="&#92;hat&#92;rho&#61;&#124;&#92;Psi&#92;rangle&#92;langle&#92;Psi&#124;&#44;&#10;&#92;qquad&#10;&#92;rho&#95;&#123;ij&#125;&#61;c&#95;i c&#95;j&#94;&#42;&#46;">&#92;hat&#92;rho&#61;&#124;&#92;Psi&#92;rangle&#92;langle&#92;Psi&#124;&#44;&#10;&#92;qquad&#10;&#92;rho&#95;&#123;ij&#125;&#61;c&#95;i c&#95;j&#94;&#42;&#46;</div>

The entries are written in an orthonormal basis with coefficients <span class="note-math-inline" data-tex="c&#95;i">c&#95;i</span>. Diagonal entries <span class="note-math-inline" data-tex="&#92;rho&#95;&#123;ii&#125;&#61;&#124;c&#95;i&#124;&#94;2">&#92;rho&#95;&#123;ii&#125;&#61;&#124;c&#95;i&#124;&#94;2</span> are the outcome probabilities in that basis. Off-diagonal entries <span class="note-math-inline" data-tex="c&#95;ic&#95;j&#94;&#42;">c&#95;ic&#95;j&#94;&#42;</span> retain the relative phases, often called quantum coherence. A common global phase cancels between the ket and bra, so the full density operator retains the pure state's information up to global phase. It also represents statistical mixtures: for normalized states <span class="note-math-inline" data-tex="&#124;&#92;Psi&#95;k&#92;rangle">&#124;&#92;Psi&#95;k&#92;rangle</span> prepared with classical probabilities <span class="note-math-inline" data-tex="w&#95;k">w&#95;k</span>, it is <span class="note-math-inline" data-tex="&#92;sum&#95;k w&#95;k&#124;&#92;Psi&#95;k&#92;rangle&#92;langle&#92;Psi&#95;k&#124;">&#92;sum&#95;k w&#95;k&#124;&#92;Psi&#95;k&#92;rangle&#92;langle&#92;Psi&#95;k&#124;</span>.

For the two numerical eigenvectors in Section 4, the outer products are

<div class="note-math-display" data-tex="&#92;rho&#95;&#43;&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;1&#92;&#92;1&#38;1&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#92;rho&#95;&#45;&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;&#45;1&#92;&#92;&#45;1&#38;1&#92;end&#123;pmatrix&#125;&#46;">&#92;rho&#95;&#43;&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;1&#92;&#92;1&#38;1&#92;end&#123;pmatrix&#125;&#44;&#10;&#92;qquad&#10;&#92;rho&#95;&#45;&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;&#45;1&#92;&#92;&#45;1&#38;1&#92;end&#123;pmatrix&#125;&#46;</div>

The diagonals match, but the off-diagonal entries have opposite signs. The trace of a matrix, <span class="note-math-inline" data-tex="&#92;operatorname&#123;Tr&#125;">&#92;operatorname&#123;Tr&#125;</span>, is the sum of its diagonal entries. A normalized density operator has trace one. For any observable, its expectation is <span class="note-math-inline" data-tex="&#92;langle&#92;hat O&#92;rangle&#61;&#92;operatorname&#123;Tr&#125;&#40;&#92;rho O&#41;">&#92;langle&#92;hat O&#92;rangle&#61;&#92;operatorname&#123;Tr&#125;&#40;&#92;rho O&#41;</span>. For the Hamiltonian in Section 4,

<div class="note-math-display" data-tex="&#92;langle H&#92;rangle&#61;&#45;&#92;tau&#40;&#92;rho&#95;&#123;AB&#125;&#43;&#92;rho&#95;&#123;BA&#125;&#41;&#46;">&#92;langle H&#92;rangle&#61;&#45;&#92;tau&#40;&#92;rho&#95;&#123;AB&#125;&#43;&#92;rho&#95;&#123;BA&#125;&#41;&#46;</div>

The off-diagonal entries give energies <span class="note-math-inline" data-tex="&#45;&#92;tau">&#45;&#92;tau</span> and <span class="note-math-inline" data-tex="&#43;&#92;tau">&#43;&#92;tau</span>, respectively. This calculation isolates the information lost when retaining only probabilities in a chosen basis.

{% include scientific-figure.html id="coherence-v3" kind="coherence-v3" src="/images/notes/quantum-mechanics-v3/coherence-v3.svg" title="Figure 6. Fixed populations do not imply fixed energy." alt="Real and imaginary parts of the one-electron density matrix, and energy as a function of relative phase." caption="The two-dimensional Hamiltonian from Section 4. Vary the relative phase: diagonal populations remain one-half, whereas off-diagonal entries and energy change. At 0 and π the matrices are ρ₊ and ρ₋. The sweep compares states, not time evolution." interactive=true label="Relative phase θ" %}

### Reducing a many-electron density operator

A full density operator for <span class="note-math-inline" data-tex="N">N</span> electrons depends on two complete electron configurations. To retain the information needed for one-electron observables, we integrate out the other electrons in both configurations, using identical coordinates in the two factors. This operation is called a **partial trace**. Mathematical note D shows the corresponding sum in a finite matrix.

Let <span class="note-math-inline" data-tex="X&#39;&#61;&#40;x&#95;2&#44;&#92;ldots&#44;x&#95;N&#41;">X&#39;&#61;&#40;x&#95;2&#44;&#92;ldots&#44;x&#95;N&#41;</span> denote the other coordinates and <span class="note-math-inline" data-tex="x&#44;x&#39;">x&#44;x&#39;</span> two independent values of the retained electron coordinate. Multiplying the partial trace by <span class="note-math-inline" data-tex="N">N</span> defines the **one-particle reduced density matrix (1-RDM)** in the electron-number normalization:

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;gamma&#40;x&#44;x&#39;&#41;&#61;N&#92;int&#92;Psi&#40;x&#44;X&#39;&#41;&#92;Psi&#94;&#42;&#40;x&#39;&#44;X&#39;&#41;&#92;&#44;dX&#39;&#46;&#125;">&#123;&#92;gamma&#40;x&#44;x&#39;&#41;&#61;N&#92;int&#92;Psi&#40;x&#44;X&#39;&#41;&#92;Psi&#94;&#42;&#40;x&#39;&#44;X&#39;&#41;&#92;&#44;dX&#39;&#46;&#125;</div>

Equivalently, <span class="note-math-inline" data-tex="&#92;hat&#92;gamma&#61;N&#92;operatorname&#123;Tr&#125;&#95;&#123;2&#44;&#92;ldots&#44;N&#125;&#40;&#92;hat&#92;rho&#41;">&#92;hat&#92;gamma&#61;N&#92;operatorname&#123;Tr&#125;&#95;&#123;2&#44;&#92;ldots&#44;N&#125;&#40;&#92;hat&#92;rho&#41;</span>. The two arguments of <span class="note-math-inline" data-tex="&#92;gamma">&#92;gamma</span> refer to two coordinate values for the same electron, not two different electrons. When <span class="note-math-inline" data-tex="x&#61;x&#39;">x&#61;x&#39;</span>, the integrand becomes the squared magnitude of the wavefunction. Summing over spin recovers the spatial density:

<div class="note-math-display note-math-emphasis" data-tex="&#123;n&#40;&#92;mathbf r&#41;&#61;&#92;sum&#95;s&#92;gamma&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#44;s&#41;&#41;&#46;&#125;">&#123;n&#40;&#92;mathbf r&#41;&#61;&#92;sum&#95;s&#92;gamma&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#44;s&#41;&#41;&#46;&#125;</div>

The diagonal of the 1-RDM therefore contains local population information, and the off-diagonal contains additional coherence information. The earlier two-site matrices compare populations in an orthonormal basis; real-space densities of overlapping orbital combinations need not coincide.

### What can the 1-RDM calculate?

For any one-electron operator <span class="note-math-inline" data-tex="&#92;hat a">&#92;hat a</span>, the corresponding many-electron observable has the form <span class="note-math-inline" data-tex="&#92;hat A&#61;&#92;sum&#95;i&#92;hat a&#40;i&#41;">&#92;hat A&#61;&#92;sum&#95;i&#92;hat a&#40;i&#41;</span>, where <span class="note-math-inline" data-tex="&#92;hat a&#40;i&#41;">&#92;hat a&#40;i&#41;</span> acts only on electron <span class="note-math-inline" data-tex="i">i</span>. Identical electrons contribute equally to its expectation, and the factor <span class="note-math-inline" data-tex="N">N</span> in the 1-RDM accounts for their sum. By the definition of the partial trace,

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;langle&#92;hat A&#92;rangle&#61;&#92;operatorname&#123;Tr&#125;&#40;&#92;hat&#92;gamma&#92;hat a&#41;&#46;&#125;">&#123;&#92;langle&#92;hat A&#92;rangle&#61;&#92;operatorname&#123;Tr&#125;&#40;&#92;hat&#92;gamma&#92;hat a&#41;&#46;&#125;</div>

For a local potential, only the spin-summed position diagonal contributes. For kinetic energy, the operator <span class="note-math-inline" data-tex="&#45;&#92;nabla&#94;2&#47;2">&#45;&#92;nabla&#94;2&#47;2</span> acts on the first spatial argument of the 1-RDM in atomic units:

<div class="note-math-display" data-tex="T&#95;e&#61;&#45;&#92;frac12&#92;sum&#95;s&#92;int&#10;&#92;left&#91;&#92;nabla&#95;&#123;&#92;mathbf r&#125;&#94;2&#92;gamma&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#39;&#44;s&#41;&#41;&#92;right&#93;&#95;&#123;&#92;mathbf r&#39;&#61;&#92;mathbf r&#125;&#10;&#92;&#44;d&#94;3&#92;mathbf r&#46;">T&#95;e&#61;&#45;&#92;frac12&#92;sum&#95;s&#92;int&#10;&#92;left&#91;&#92;nabla&#95;&#123;&#92;mathbf r&#125;&#94;2&#92;gamma&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#39;&#44;s&#41;&#41;&#92;right&#93;&#95;&#123;&#92;mathbf r&#39;&#61;&#92;mathbf r&#125;&#10;&#92;&#44;d&#94;3&#92;mathbf r&#46;</div>

The derivative must be taken before setting <span class="note-math-inline" data-tex="&#92;mathbf r&#39;&#61;&#92;mathbf r">&#92;mathbf r&#39;&#61;&#92;mathbf r</span>. Knowing the density on the diagonal alone generally does not specify this derivative.

The 1-RDM is Hermitian and positive semidefinite, with trace <span class="note-math-inline" data-tex="N">N</span>. Its orthonormal eigenfunctions <span class="note-math-inline" data-tex="&#92;varphi&#95;k&#40;x&#41;">&#92;varphi&#95;k&#40;x&#41;</span> are called **natural spin orbitals**, and its eigenvalues <span class="note-math-inline" data-tex="f&#95;k">f&#95;k</span> are their natural occupation numbers:

<div class="note-math-display" data-tex="&#92;hat&#92;gamma&#124;&#92;varphi&#95;k&#92;rangle&#61;f&#95;k&#124;&#92;varphi&#95;k&#92;rangle&#44;&#10;&#92;qquad&#10;&#92;gamma&#40;x&#44;x&#39;&#41;&#61;&#92;sum&#95;k f&#95;k&#92;varphi&#95;k&#40;x&#41;&#92;varphi&#95;k&#94;&#42;&#40;x&#39;&#41;&#46;">&#92;hat&#92;gamma&#124;&#92;varphi&#95;k&#92;rangle&#61;f&#95;k&#124;&#92;varphi&#95;k&#92;rangle&#44;&#10;&#92;qquad&#10;&#92;gamma&#40;x&#44;x&#39;&#41;&#61;&#92;sum&#95;k f&#95;k&#92;varphi&#95;k&#40;x&#41;&#92;varphi&#95;k&#94;&#42;&#40;x&#39;&#41;&#46;</div>

For spin orbitals, <span class="note-math-inline" data-tex="0&#92;le f&#95;k&#92;le1">0&#92;le f&#95;k&#92;le1</span> and <span class="note-math-inline" data-tex="&#92;sum&#95;k f&#95;k&#61;N">&#92;sum&#95;k f&#95;k&#61;N</span>; the upper bound for spin-summed spatial occupations is two. In a single Slater determinant the natural spin occupations are exactly zero or one, so <span class="note-math-inline" data-tex="&#92;hat&#92;gamma&#94;2&#61;&#92;hat&#92;gamma">&#92;hat&#92;gamma&#94;2&#61;&#92;hat&#92;gamma</span>. Fractional occupations in a pure electronic state indicate that it cannot be represented by a single determinant. Natural orbitals diagonalize the 1-RDM and do not necessarily diagonalize the Hamiltonian.

## 8. Why one-electron information is still not enough

Electron-electron repulsion depends on the distance between two electrons. Even a complete one-electron reduced density matrix generally does not determine their joint distribution. To see what a marginal distribution loses, consider two numerical joint position distributions. The first is shown below, with A and B denoting two disjoint spatial regions.

| | Coordinate 2 in A | Coordinate 2 in B |
|---|---:|---:|
| Coordinate 1 in A | 0.10 | 0.40 |
| Coordinate 1 in B | 0.40 | 0.10 |

Each coordinate has probability <span class="note-math-inline" data-tex="0&#46;5">0&#46;5</span> in each region, and the probability that the two coordinates lie in different regions is <span class="note-math-inline" data-tex="0&#46;8">0&#46;8</span>. If every entry were <span class="note-math-inline" data-tex="0&#46;25">0&#46;25</span>, the marginal probabilities would remain unchanged but the probability of different regions would fall to <span class="note-math-inline" data-tex="0&#46;5">0&#46;5</span>. These are illustrative joint probabilities, with the indices labeling coordinates rather than distinguishable electrons.

To retain two-electron information, take the partial trace of the full density operator over all but two electron coordinates. With <span class="note-math-inline" data-tex="X&#61;&#40;x&#95;3&#44;&#92;ldots&#44;x&#95;N&#41;">X&#61;&#40;x&#95;3&#44;&#92;ldots&#44;x&#95;N&#41;</span>, the **two-particle reduced density matrix (2-RDM)** is

<div class="note-math-display note-math-emphasis" data-tex="&#123;&#92;Gamma&#40;x&#95;1&#44;x&#95;2&#59;x&#39;&#95;1&#44;x&#39;&#95;2&#41;&#61;N&#40;N&#45;1&#41;&#10;&#92;int&#92;Psi&#40;x&#95;1&#44;x&#95;2&#44;X&#41;&#92;Psi&#94;&#42;&#40;x&#39;&#95;1&#44;x&#39;&#95;2&#44;X&#41;&#92;&#44;dX&#46;&#125;">&#123;&#92;Gamma&#40;x&#95;1&#44;x&#95;2&#59;x&#39;&#95;1&#44;x&#39;&#95;2&#41;&#61;N&#40;N&#45;1&#41;&#10;&#92;int&#92;Psi&#40;x&#95;1&#44;x&#95;2&#44;X&#41;&#92;Psi&#94;&#42;&#40;x&#39;&#95;1&#44;x&#39;&#95;2&#44;X&#41;&#92;&#44;dX&#46;&#125;</div>

The factor <span class="note-math-inline" data-tex="N&#40;N&#45;1&#41;">N&#40;N&#45;1&#41;</span> counts ordered pairs. Summing the position-space diagonal over both spin coordinates gives the pair density <span class="note-math-inline" data-tex="n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;">n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;</span>, which integrates to <span class="note-math-inline" data-tex="N&#40;N&#45;1&#41;">N&#40;N&#45;1&#41;</span>. Its two spatial arguments refer to two distinct electron coordinates.

Coulomb repulsion at positions <span class="note-math-inline" data-tex="&#92;mathbf r&#44;&#92;mathbf r&#39;">&#92;mathbf r&#44;&#92;mathbf r&#39;</span> is <span class="note-math-inline" data-tex="1&#47;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;">1&#47;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;</span> in atomic units. Integrating it against the pair density gives the total electron-electron interaction energy:

<div class="note-math-display note-math-emphasis" data-tex="&#123;V&#95;&#123;ee&#125;&#61;&#92;frac12&#92;iint&#10;&#92;frac&#123;n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;&#125;&#10;&#92;&#44;d&#94;3&#92;mathbf r&#92;&#44;d&#94;3&#92;mathbf r&#39;&#46;&#125;">&#123;V&#95;&#123;ee&#125;&#61;&#92;frac12&#92;iint&#10;&#92;frac&#123;n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf r&#39;&#124;&#125;&#10;&#92;&#44;d&#94;3&#92;mathbf r&#92;&#44;d&#94;3&#92;mathbf r&#39;&#46;&#125;</div>

The factor <span class="note-math-inline" data-tex="1&#47;2">1&#47;2</span> avoids counting each pair twice. Replacing the pair density with a product of one-electron densities discards exchange and correlation and does not preserve its normalization without correction. The 2-RDM determines expectations of two-electron operators, just as the 1-RDM determines one-electron expectations. Mathematical note E gives the general trace expression and the relation between the two RDMs.

## 9. Putting everything together

For the nonrelativistic Coulomb Hamiltonian at fixed nuclear geometry, the electronic state determines the electron kinetic energy, electron-nucleus attraction, and electron-electron repulsion. Adding the nuclear repulsion gives the ground-state potential energy surface:

<div class="note-math-display note-math-emphasis" data-tex="&#123;U&#95;0&#40;&#92;mathbf R&#41;&#61;T&#95;e&#91;&#92;gamma&#93;&#43;V&#95;&#123;en&#125;&#91;n&#59;&#92;mathbf R&#93;&#43;V&#95;&#123;ee&#125;&#91;n&#95;2&#93;&#43;V&#95;&#123;nn&#125;&#40;&#92;mathbf R&#41;&#46;&#125;">&#123;U&#95;0&#40;&#92;mathbf R&#41;&#61;T&#95;e&#91;&#92;gamma&#93;&#43;V&#95;&#123;en&#125;&#91;n&#59;&#92;mathbf R&#93;&#43;V&#95;&#123;ee&#125;&#91;n&#95;2&#93;&#43;V&#95;&#123;nn&#125;&#40;&#92;mathbf R&#41;&#46;&#125;</div>

The kinetic energy depends on the 1-RDM; the electron-nucleus attraction depends on the electron density and nuclear positions,

<div class="note-math-display" data-tex="V&#95;&#123;en&#125;&#61;&#45;&#92;sum&#95;A Z&#95;A&#92;int&#92;frac&#123;n&#40;&#92;mathbf r&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf R&#95;A&#124;&#125;&#92;&#44;d&#94;3&#92;mathbf r&#46;">V&#95;&#123;en&#125;&#61;&#45;&#92;sum&#95;A Z&#95;A&#92;int&#92;frac&#123;n&#40;&#92;mathbf r&#41;&#125;&#123;&#124;&#92;mathbf r&#45;&#92;mathbf R&#95;A&#124;&#125;&#92;&#44;d&#94;3&#92;mathbf r&#46;</div>

The pair density determines electron-electron repulsion, and the nuclear positions and charges determine nuclear repulsion. All electronic quantities must correspond to the same state at geometry <span class="note-math-inline" data-tex="&#92;mathbf R">&#92;mathbf R</span>.

{% include scientific-figure.html id="hierarchy-v3" kind="hierarchy-v3" src="/images/notes/quantum-mechanics-v3/hierarchy-v3.svg" title="Figure 7. The hierarchy of quantum representations." alt="The full density operator reduced to one- and two-particle density matrices and their spin-summed spatial diagonals, connected to the energy expression." caption="Partial traces give the 1-RDM and 2-RDM. Their spin-summed position diagonals give the electron and pair densities. Together with the nuclear geometry, these reduced quantities determine the Coulomb energy." %}

The Hamiltonian specifies the interactions and governs quantum evolution. The wavefunction describes the electronic state. Orbitals are one-electron functions used to represent or approximate that state, while the reduced density matrices retain the information required to calculate one- and two-electron observables.

There is an important qualification to the loss of information upon reduction to the electron density. The Hohenberg–Kohn theorem establishes that for a fixed number of interacting electrons in the usual scalar-potential ground-state setting, the exact ground-state density determines the external potential up to a constant, and hence the nondegenerate ground state up to a phase. This is a statement about ground states under specific conditions, not arbitrary states with the same density. It also does not give an explicit practical formula for the energy functional. We will explore this result in [Part III](/notes/physics/electron-density-and-dft/).

We can now describe the energy of a molecule at different nuclear geometries. In [Part II: What Is a Chemical Bond, Really?](/notes/physics/quantum-mechanics-of-chemical-bonds/), we will use the same energy terms to understand why a stable bond forms and what happens when the nuclei separate.

---

## Optional mathematical notes

<details markdown="1">
<summary>A. Checking the normalization and interference formulas</summary>

For two normalized functions <span class="note-math-inline" data-tex="&#92;psi&#95;A&#44;&#92;psi&#95;B">&#92;psi&#95;A&#44;&#92;psi&#95;B</span>, the normalized state proportional to <span class="note-math-inline" data-tex="&#92;psi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;psi&#95;B">&#92;psi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;psi&#95;B</span> is obtained by dividing by <span class="note-math-inline" data-tex="&#92;sqrt&#123;2&#43;2&#92;operatorname&#123;Re&#125;&#40;e&#94;&#123;i&#92;theta&#125;&#92;langle&#92;psi&#95;A&#124;&#92;psi&#95;B&#92;rangle&#41;&#125;">&#92;sqrt&#123;2&#43;2&#92;operatorname&#123;Re&#125;&#40;e&#94;&#123;i&#92;theta&#125;&#92;langle&#92;psi&#95;A&#124;&#92;psi&#95;B&#92;rangle&#41;&#125;</span>, provided the numerator is not zero. For orthogonal states this reduces to <span class="note-math-inline" data-tex="&#92;sqrt2">&#92;sqrt2</span>. The squared magnitude formula follows from multiplying <span class="note-math-inline" data-tex="&#40;&#92;psi&#95;A&#94;&#42;&#43;e&#94;&#123;&#45;i&#92;theta&#125;&#92;psi&#95;B&#94;&#42;&#41;&#40;&#92;psi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;psi&#95;B&#41;">&#40;&#92;psi&#95;A&#94;&#42;&#43;e&#94;&#123;&#45;i&#92;theta&#125;&#92;psi&#95;B&#94;&#42;&#41;&#40;&#92;psi&#95;A&#43;e&#94;&#123;i&#92;theta&#125;&#92;psi&#95;B&#41;</span>; the cross terms are conjugates. Multiplication by a common <span class="note-math-inline" data-tex="e&#94;&#123;i&#92;alpha&#125;">e&#94;&#123;i&#92;alpha&#125;</span> cancels between bra and ket in any observable expectation.

</details>

<details markdown="1">
<summary>B. Verifying the hydrogen 1s orbital</summary>

For a spherically symmetric function <span class="note-math-inline" data-tex="f&#40;r&#41;">f&#40;r&#41;</span>, <span class="note-math-inline" data-tex="&#92;nabla&#94;2 f&#61;f&#39;&#39;&#43;&#40;2&#47;r&#41;f&#39;">&#92;nabla&#94;2 f&#61;f&#39;&#39;&#43;&#40;2&#47;r&#41;f&#39;</span>. For <span class="note-math-inline" data-tex="f&#61;e&#94;&#123;&#45;r&#125;&#47;&#92;sqrt&#92;pi">f&#61;e&#94;&#123;&#45;r&#125;&#47;&#92;sqrt&#92;pi</span>, we have <span class="note-math-inline" data-tex="f&#39;&#61;&#45;f">f&#39;&#61;&#45;f</span> and <span class="note-math-inline" data-tex="f&#39;&#39;&#61;f">f&#39;&#39;&#61;f</span>. Hence <span class="note-math-inline" data-tex="&#40;&#45;&#92;nabla&#94;2&#47;2&#45;1&#47;r&#41;f&#61;&#45;f&#47;2">&#40;&#45;&#92;nabla&#94;2&#47;2&#45;1&#47;r&#41;f&#61;&#45;f&#47;2</span>. Its norm is <span class="note-math-inline" data-tex="4&#92;int&#95;0&#94;&#92;infty r&#94;2e&#94;&#123;&#45;2r&#125;&#92;&#44;dr&#61;1">4&#92;int&#95;0&#94;&#92;infty r&#94;2e&#94;&#123;&#45;2r&#125;&#92;&#44;dr&#61;1</span>. This verifies the normalized ground-state solution quoted in Section 4 (for a clamped proton).

</details>

<details markdown="1">
<summary>C. From the orbital equation to a matrix eigenvalue problem</summary>

Substituting <span class="note-math-inline" data-tex="&#92;psi&#95;a&#61;&#92;sum&#95;&#92;nu C&#95;&#123;&#92;nu a&#125;&#92;phi&#95;&#92;nu">&#92;psi&#95;a&#61;&#92;sum&#95;&#92;nu C&#95;&#123;&#92;nu a&#125;&#92;phi&#95;&#92;nu</span> into <span class="note-math-inline" data-tex="&#92;hat h&#92;psi&#95;a&#61;&#92;epsilon&#95;a&#92;psi&#95;a">&#92;hat h&#92;psi&#95;a&#61;&#92;epsilon&#95;a&#92;psi&#95;a</span> and taking the inner product with <span class="note-math-inline" data-tex="&#92;phi&#95;&#92;mu">&#92;phi&#95;&#92;mu</span> gives

<div class="note-math-display" data-tex="&#92;sum&#95;&#92;nu&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;hat h&#124;&#92;phi&#95;&#92;nu&#92;rangle C&#95;&#123;&#92;nu a&#125;&#10;&#61;&#92;epsilon&#95;a&#92;sum&#95;&#92;nu&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;phi&#95;&#92;nu&#92;rangle C&#95;&#123;&#92;nu a&#125;&#46;">&#92;sum&#95;&#92;nu&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;hat h&#124;&#92;phi&#95;&#92;nu&#92;rangle C&#95;&#123;&#92;nu a&#125;&#10;&#61;&#92;epsilon&#95;a&#92;sum&#95;&#92;nu&#92;langle&#92;phi&#95;&#92;mu&#124;&#92;phi&#95;&#92;nu&#92;rangle C&#95;&#123;&#92;nu a&#125;&#46;</div>

Writing these equations for all <span class="note-math-inline" data-tex="&#92;mu">&#92;mu</span> yields <span class="note-math-inline" data-tex="&#92;mathbf h&#92;mathbf c&#95;a&#61;&#92;epsilon&#95;a&#92;mathbf S&#92;mathbf c&#95;a">&#92;mathbf h&#92;mathbf c&#95;a&#61;&#92;epsilon&#95;a&#92;mathbf S&#92;mathbf c&#95;a</span>. In a linearly independent orthonormal basis, <span class="note-math-inline" data-tex="&#92;mathbf S&#61;I">&#92;mathbf S&#61;I</span> and this becomes an ordinary matrix eigenvalue problem.

</details>

<details markdown="1">
<summary>D. A partial trace, calculated by hand</summary>

Use two labeled two-level degrees of freedom (this is a mathematical example, not an antisymmetric two-electron state). In the basis <span class="note-math-inline" data-tex="AA&#44;AB&#44;BA&#44;BB">AA&#44;AB&#44;BA&#44;BB</span>, consider the normalized state <span class="note-math-inline" data-tex="&#40;&#124;AA&#92;rangle&#43;&#124;BB&#92;rangle&#41;&#47;&#92;sqrt2">&#40;&#124;AA&#92;rangle&#43;&#124;BB&#92;rangle&#41;&#47;&#92;sqrt2</span>. Its full density operator is

<div class="note-math-display" data-tex="&#92;rho&#95;&#123;12&#125;&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;0&#38;0&#38;1&#92;&#92;0&#38;0&#38;0&#38;0&#92;&#92;0&#38;0&#38;0&#38;0&#92;&#92;1&#38;0&#38;0&#38;1&#92;end&#123;pmatrix&#125;&#46;">&#92;rho&#95;&#123;12&#125;&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;0&#38;0&#38;1&#92;&#92;0&#38;0&#38;0&#38;0&#92;&#92;0&#38;0&#38;0&#38;0&#92;&#92;1&#38;0&#38;0&#38;1&#92;end&#123;pmatrix&#125;&#46;</div>

The first reduced diagonal entry is <span class="note-math-inline" data-tex="&#92;rho&#95;&#123;AA&#44;AA&#125;&#43;&#92;rho&#95;&#123;AB&#44;AB&#125;&#61;1&#47;2">&#92;rho&#95;&#123;AA&#44;AA&#125;&#43;&#92;rho&#95;&#123;AB&#44;AB&#125;&#61;1&#47;2</span>. The second is <span class="note-math-inline" data-tex="&#92;rho&#95;&#123;BA&#44;BA&#125;&#43;&#92;rho&#95;&#123;BB&#44;BB&#125;&#61;1&#47;2">&#92;rho&#95;&#123;BA&#44;BA&#125;&#43;&#92;rho&#95;&#123;BB&#44;BB&#125;&#61;1&#47;2</span>. The off-diagonal entry is <span class="note-math-inline" data-tex="&#92;rho&#95;&#123;AA&#44;BA&#125;&#43;&#92;rho&#95;&#123;AB&#44;BB&#125;&#61;0">&#92;rho&#95;&#123;AA&#44;BA&#125;&#43;&#92;rho&#95;&#123;AB&#44;BB&#125;&#61;0</span>; the conjugate entry is also zero. Therefore

<div class="note-math-display" data-tex="&#92;rho&#95;1&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;0&#92;&#92;0&#38;1&#92;end&#123;pmatrix&#125;&#46;">&#92;rho&#95;1&#61;&#92;frac12&#92;begin&#123;pmatrix&#125;1&#38;0&#92;&#92;0&#38;1&#92;end&#123;pmatrix&#125;&#46;</div>

The full state contains coherence between <span class="note-math-inline" data-tex="AA">AA</span> and <span class="note-math-inline" data-tex="BB">BB</span>, but that coherence is not visible in measurements on the first subsystem alone. For electrons, the reduced operator with trace one is multiplied by <span class="note-math-inline" data-tex="N">N</span> to obtain the 1-RDM convention used here.

{% include scientific-figure.html id="partial-trace-v3" kind="partial-trace-v3" src="/images/notes/quantum-mechanics-v3/partial-trace-v3.svg" title="Figure A1. A partial trace in the two-degree-of-freedom example." alt="The four-by-four density matrix reduced by summing the two same-second-index submatrices to obtain a two-by-two matrix." caption="Exact calculation for the normalized two-level state in mathematical note D. Green and purple outlines identify elements with the same second-subsystem index. Extract each corresponding two-by-two submatrix and sum them entrywise. Cross-subsystem coherences outside these blocks disappear from the reduced operator; this example is not an antisymmetric two-electron state." %}

</details>

<details markdown="1">
<summary>E. Relating the 2-RDM to the 1-RDM</summary>

The pair density is explicitly <span class="note-math-inline" data-tex="n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;&#61;&#92;sum&#95;&#123;s&#44;s&#39;&#125;&#92;Gamma&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#39;&#44;s&#39;&#41;&#59;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#39;&#44;s&#39;&#41;&#41;">n&#95;2&#40;&#92;mathbf r&#44;&#92;mathbf r&#39;&#41;&#61;&#92;sum&#95;&#123;s&#44;s&#39;&#125;&#92;Gamma&#40;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#39;&#44;s&#39;&#41;&#59;&#40;&#92;mathbf r&#44;s&#41;&#44;&#40;&#92;mathbf r&#39;&#44;s&#39;&#41;&#41;</span>. Integrating over one retained electron in the 2-RDM, while keeping the other electron's two arguments independent, gives

<div class="note-math-display" data-tex="&#92;gamma&#40;x&#44;x&#39;&#41;&#61;&#92;frac1&#123;N&#45;1&#125;&#92;int&#92;Gamma&#40;x&#44;y&#59;x&#39;&#44;y&#41;&#92;&#44;dy&#44;&#92;quad N&#92;ge2&#46;">&#92;gamma&#40;x&#44;x&#39;&#41;&#61;&#92;frac1&#123;N&#45;1&#125;&#92;int&#92;Gamma&#40;x&#44;y&#59;x&#39;&#44;y&#41;&#92;&#44;dy&#44;&#92;quad N&#92;ge2&#46;</div>

The division by <span class="note-math-inline" data-tex="N&#45;1">N&#45;1</span> corrects the ordered-pair normalization. More generally, if <span class="note-math-inline" data-tex="&#92;hat B&#61;&#92;sum&#95;&#123;i&#60;j&#125;&#92;hat b&#40;i&#44;j&#41;">&#92;hat B&#61;&#92;sum&#95;&#123;i&#60;j&#125;&#92;hat b&#40;i&#44;j&#41;</span> for a symmetric two-electron operator <span class="note-math-inline" data-tex="&#92;hat b">&#92;hat b</span>, then <span class="note-math-inline" data-tex="&#92;langle&#92;hat B&#92;rangle&#61;&#92;tfrac12&#92;operatorname&#123;Tr&#125;&#40;&#92;hat&#92;Gamma&#92;hat b&#41;">&#92;langle&#92;hat B&#92;rangle&#61;&#92;tfrac12&#92;operatorname&#123;Tr&#125;&#40;&#92;hat&#92;Gamma&#92;hat b&#41;</span>. For the local Coulomb operator this reduces to the pair-density integral in Section 8.

</details>

## Further reading

- D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed., Cambridge University Press (2018). States, operators, interference, and the Schrödinger equation.
- A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry: Introduction to Advanced Electronic Structure Theory*, Dover (1996). Molecular Hamiltonians, Slater determinants, and density matrices.
- [TU Delft: The variational principle](https://interactivetextbooks.tudelft.nl/introduction-to-quantum-mechanics/content/variationalprinciple.html). A treatment of variational approximations in molecular electronic structure.
- [Physical Chemistry II: The Born–Oppenheimer approximation](https://www.physchem.no/physchem_book/chapters-17-born-oppenheimer.html). Connecting electronic and nuclear motion.
- [Correlation energy from random phase approximations: A reduced density matrices perspective](https://doi.org/10.1002/qua.25462). Definitions and energy expressions using reduced density matrices.
- P. Hohenberg and W. Kohn, [Inhomogeneous Electron Gas](https://doi.org/10.1103/PhysRev.136.B864), *Physical Review* **136**, B864–B871 (1964).
