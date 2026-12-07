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

Electrons exhibit wave behavior, as observed in diffraction and interference experiments. To describe an oscillating wave, we need its amplitude and its phase, which specifies where it is in the oscillation cycle. Quantum mechanics describes the spatial state of an electron (with spin omitted for now) by a complex-valued **wavefunction** $\Psi(\mathbf r)$, where $\mathbf r=(x,y,z)$ is the position. At every position we can express the complex amplitude as

$$
\boxed{\Psi(\mathbf r)=A(\mathbf r)e^{i\theta(\mathbf r)}.}
$$

Here $A(\mathbf r)=|\Psi(\mathbf r)|\ge0$ is the magnitude of the amplitude, and $\theta(\mathbf r)$ is its phase, defined wherever the magnitude is nonzero. Euler's formula gives $e^{i\theta}=\cos\theta+i\sin\theta$, where $i^2=-1$. Geometrically, a complex amplitude is an arrow in the complex plane: its length is $A$, and its angle from the positive real axis is $\theta$. This angle describes the quantum amplitude, not the orientation or rotation of the electron itself.

### What does the phase describe?

For a free electron moving along the $x$ direction, a plane wave with phase $kx$ has momentum $\hbar k$, where $k=2\pi/\lambda$ is the wave number, $\lambda$ is the wavelength, and $\hbar$ is the reduced Planck constant. Reversing the spatial phase to $-kx$ reverses the momentum. A plane wave extends over all space, so to describe a localized electron, we can multiply it by a real, normalized envelope $A(x)$:

$$
\Psi_{\rightarrow}(x)=A(x)e^{ikx},\qquad
\Psi_{\leftarrow}(x)=A(x)e^{-ikx},\quad k>0.
$$

Both states have the same amplitude magnitude at every position. The phase increases with $x$ in the first state and decreases in the second, giving mean momenta $+\hbar k$ and $-\hbar k$, respectively. We will derive this connection between momentum and spatial phase in Section 3. Thus, the phase contains information about motion that is absent from a position distribution.

{% include scientific-figure.html id="wavefunction-phase-v4" kind="wavefunction-phase-v4" src="/images/notes/quantum-mechanics-v3/wavefunction-phase-v4.svg" title="Figure 1. Magnitude, phase, and electron motion." alt="A complex amplitude represented by an arrow; two one-dimensional electron states with the same amplitude envelope but opposite spatial phase gradients; their identical position probability density." caption="Schematic of a one-electron wave packet at a fixed instant. The arrows represent complex values in the complex plane at different spatial positions, not physical directions of motion. Opposite phase gradients give opposite mean momenta for the free-electron states in the text." %}

Only differences in phase have physical significance. Multiplying the entire wavefunction by a constant factor $e^{i\alpha}$, with real $\alpha$, changes its **global phase** without changing any measurement probabilities. A phase that varies with position can change physical predictions.

### From amplitude to probability

The **Born rule**, a basic measurement postulate of quantum mechanics supported by experiment, relates the wavefunction to the position probability density:

$$
\boxed{p(\mathbf r)=|\Psi(\mathbf r)|^2
=\Psi^*(\mathbf r)\Psi(\mathbf r)=A(\mathbf r)^2.}
$$

The star denotes complex conjugation, which reverses the sign of the imaginary part. Since $|e^{i\theta}|=1$, taking the squared magnitude removes the phase and produces a real, nonnegative density. The two free-electron states above consequently have identical position distributions. The square is part of the Born rule; nonnegativity alone does not determine it. Its quadratic form is consistent with the geometry of quantum states and the addition of probabilities for mutually exclusive measurement outcomes.

A probability density describes probability per unit volume. The probability of finding the electron in a region $\Omega$ is

$$
P(\mathbf r\in\Omega)=\int_\Omega|\Psi(\mathbf r)|^2\,d^3\mathbf r,
\qquad
\int_{\mathbb R^3}|\Psi(\mathbf r)|^2\,d^3\mathbf r=1.
$$

Here $d^3\mathbf r=dx\,dy\,dz$. The second equation normalizes the total probability to one. The wavefunction retains both magnitude and phase; its squared magnitude retains only the position distribution.

## 2. Quantum states as vectors

A wavefunction assigns a complex amplitude to each position in space. To manipulate quantum states and describe measurements other than position, we use the language of complex vectors.

The mathematical space of these vectors is a **Hilbert space**, a complete inner product space in which vectors have well-defined lengths and overlaps. Completeness means that every Cauchy sequence of vectors converges within the space. The square-integrable spatial wavefunctions of a single electron form an infinite-dimensional Hilbert space, with the same basic linear algebra as finite-dimensional vectors.

In **Dirac notation** (bra-ket notation), a quantum state vector is written as a *ket*, $|\Psi\rangle$. Its coordinates depend on the basis chosen to represent it. The ket denotes the state independently of that choice. In an orthonormal basis the coordinates form a column vector, and the corresponding *bra*, $\langle\Psi|$, is represented by its conjugate transpose. For a simple numerical vector,

$$
|\Psi\rangle=\begin{pmatrix}0.6\\0.8i\end{pmatrix},
\qquad
\langle\Psi|=\begin{pmatrix}0.6&-0.8i\end{pmatrix}.
$$

### Inner products and measurement

The product of a bra and a ket is the **inner product**, the complex generalization of the dot product. If two states have coordinates $\Phi_k$ and $\Psi_k$ in the same orthonormal basis, their inner product is

$$
\langle\Phi|\Psi\rangle=\sum_k\Phi_k^*\Psi_k.
$$

Taking the inner product of a state with itself gives its squared norm (squared length). Normalization requires

$$
\langle\Psi|\Psi\rangle=\sum_k|\Psi_k|^2=1.
$$

For our numerical vector, the sum is $0.6^2+0.8^2=1$. The two basis outcomes have probabilities $0.36$ and $0.64$. More generally, for any normalized state $|\Phi\rangle$, the Born rule gives the probability of the corresponding outcome in a projective measurement:

$$
\boxed{P_\Phi=|\langle\Phi|\Psi\rangle|^2.}
$$

The inner product is the probability amplitude for that outcome. If two states have zero inner product, they are **orthogonal** and can be perfectly distinguished by an appropriate measurement.

### From vectors to wavefunctions

An orthonormal basis $\{|k\rangle\}$ is a set of mutually orthogonal unit vectors spanning the state space. The coefficient of a state along each basis vector is its inner product with that vector:

$$
c_k=\langle k|\Psi\rangle,\qquad
|\Psi\rangle=\sum_k c_k|k\rangle.
$$

For the numerical vector above, the standard basis vectors have coordinates $(1,0)^{\mathsf T}$ and $(0,1)^{\mathsf T}$, and the coefficients are $0.6$ and $0.8i$. In the continuous position representation, the basis label is a position $\mathbf r$ instead of an integer $k$. Its corresponding amplitude is the wavefunction:

$$
\boxed{\Psi(\mathbf r)=\langle\mathbf r|\Psi\rangle.}
$$

The position basis states $|\mathbf r\rangle$ are idealized, delta-normalized states rather than normalizable physical wavefunctions. In this representation, the discrete sum in the inner product becomes an integral over space:

$$
\langle\Phi|\Psi\rangle=\int_{\mathbb R^3}\Phi^*(\mathbf r)\Psi(\mathbf r)\,d^3\mathbf r.
$$

Setting $\Phi=\Psi$ recovers the normalization integral in Section 1. A ket and its wavefunction in a chosen basis describe the same quantum state. The **superposition principle** states that a nonzero linear combination of state vectors can also represent a quantum state after normalization.

### Operators, eigenstates, and expectation values

An **operator** is a linear map that acts on a state vector. In a finite-dimensional basis, we represent it by a matrix. For instance, the product of a ket and a bra in the opposite order gives an outer product. For the first standard basis vector $|1\rangle$, the outer product is

$$
\hat P_1=|1\rangle\langle1|=
\begin{pmatrix}1&0\\0&0\end{pmatrix},
\qquad
\hat P_1|\Psi\rangle=\begin{pmatrix}0.6\\0\end{pmatrix}.
$$

This is a **projection operator** because it extracts the component along $|1\rangle$. Its expectation in the original state is $\langle\Psi|\hat P_1|\Psi\rangle=0.36$, the probability of the first basis outcome. Summing the projections onto all vectors of a complete orthonormal basis gives the identity operator, $\sum_k|k\rangle\langle k|=I$, since their components reconstruct every state.

Physical observables, such as position, momentum, and energy, are represented by self-adjoint operators (Hermitian matrices in finite dimensions). For an observable $\hat O$, the mean result of repeated measurements in a normalized state is the **expectation value**

$$
\langle O\rangle=\langle\Psi|\hat O|\Psi\rangle.
$$

If applying an operator to a nonzero state only scales that state, the state is an eigenstate of the operator, and the scaling factor is its eigenvalue:

$$
\hat O|o_k\rangle=o_k|o_k\rangle.
$$

Measuring the observable in this eigenstate gives the real value $o_k$ with certainty. For a complete discrete orthonormal eigenbasis, a general state gives each outcome with probability $|\langle o_k|\Psi\rangle|^2$, summed over eigenstates with the same eigenvalue when necessary. Its expectation is the probability-weighted average of these eigenvalues.

A **matrix element**, $\langle\Phi|\hat O|\Psi\rangle$, is the amplitude along $|\Phi\rangle$ after applying $\hat O$ to $|\Psi\rangle$. Such elements can be nonzero even when the original states are orthogonal. They will become important when we describe the coupling between orbitals and the response to external fields.

## 3. The Hamiltonian: where the physics enters

The operator associated with a system's energy is its **Hamiltonian**, $\hat H$. It also determines how a quantum state evolves through the time-dependent Schrödinger equation,

$$
i\hbar\frac{\partial}{\partial t}|\Psi(t)\rangle=\hat H(t)|\Psi(t)\rangle.
$$

For a time-independent Hamiltonian, states of definite energy satisfy the time-independent Schrödinger equation:

$$
\boxed{\hat H|\Psi_m\rangle=E_m|\Psi_m\rangle.}
$$

The eigenvalue $E_m$ is the energy of the corresponding eigenstate. Its time evolution multiplies the entire state by $e^{-iE_mt/\hbar}$, a global phase, so its position probability density remains constant. The lowest-energy state is the ground state; states with higher energies are excited states.

### Building the molecular Hamiltonian

A molecular Hamiltonian contains the kinetic energies of the electrons and nuclei and the potential energies of their interactions. We can derive the kinetic term from the classical expression $p^2/(2m)$, where $p$ is momentum and $m$ is mass. In position space, the quantum momentum operator is

$$
\hat{\mathbf p}=-i\hbar\nabla,
\qquad
\hat T=\frac{\hat{\mathbf p}^{\,2}}{2m}
=-\frac{\hbar^2}{2m}\nabla^2.
$$

The gradient $\nabla$ differentiates with respect to position, and the Laplacian $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$ describes spatial curvature. This explains the connection between phase and motion from Section 1. For a normalized one-dimensional wavefunction $\Psi(x)=A(x)e^{i\theta(x)}$ with sufficiently decaying, differentiable amplitude, applying the momentum operator and integrating gives

$$
\langle p_x\rangle=\hbar\int A(x)^2\frac{d\theta(x)}{dx}\,dx.
$$

The imaginary amplitude-derivative contribution integrates to zero at the boundaries. For $\theta(x)=\pm kx$, the formula gives $\langle p_x\rangle=\pm\hbar k$. Similarly, integration by parts gives the kinetic energy of a normalized spatial electron wavefunction with appropriate boundary conditions:

$$
T_e=\frac{\hbar^2}{2m_e}\int|\nabla\Psi(\mathbf r)|^2\,d^3\mathbf r.
$$

Rapid variation in magnitude or phase can increase kinetic energy. Localizing an electron more tightly therefore has an energy cost, even in a region where electrostatic attraction is strong.

The remaining terms come from Coulomb interactions: opposite charges attract and like charges repel. From here onward we use atomic units, in which $\hbar=m_e=e=4\pi\varepsilon_0=1$. Let $\mathbf r_i$ be the position of electron $i$ and $\mathbf R_A$, $Z_A$, and $\mathcal M_A$ the position, charge number, and mass (in electron masses) of nucleus $A$. For an isolated molecule, the nonrelativistic Coulomb Hamiltonian is

$$
\boxed{\begin{aligned}
\hat H={}&-\frac12\sum_i\nabla_i^2-\sum_A\frac{\nabla_A^2}{2\mathcal M_A}\\
&-\sum_{i,A}\frac{Z_A}{|\mathbf r_i-\mathbf R_A|}
+\sum_{i<j}\frac1{|\mathbf r_i-\mathbf r_j|}\\
&+\sum_{A<B}\frac{Z_AZ_B}{|\mathbf R_A-\mathbf R_B|}.
\end{aligned}}
$$

The first two terms are the electron and nuclear kinetic-energy operators. The negative Coulomb term describes electron-nucleus attraction; the positive terms describe electron-electron and nucleus-nucleus repulsion, counting each like-particle pair once. There is no separate bond term: binding must emerge from the energies of the resulting quantum states.

{% include scientific-figure.html id="hamiltonian-v3" kind="hamiltonian-v3" src="/images/notes/quantum-mechanics-v3/hamiltonian-v3.svg" title="Figure 2. The five terms of the molecular Hamiltonian." alt="Two kinetic operators, electron–nucleus attraction, electron–electron repulsion, and nucleus–nucleus repulsion." caption="The kinetic terms describe spatial variation of the state in electron and nuclear coordinates. The Coulomb terms describe attraction and repulsion between charged particles. Positions are schematic." %}

### Why we usually hold the nuclei fixed

The nuclei are much heavier than electrons (a proton is about 1,836 times heavier). The **Born–Oppenheimer approximation** separates electronic and nuclear motion, assuming the electrons can remain in an electronic state as the nuclei move sufficiently slowly. We first fix the nuclear geometry $\mathbf R=(\mathbf R_1,\ldots,\mathbf R_M)$ and solve the electronic Schrödinger equation,

$$
\hat H_e(\mathbf R)|\Psi_m(\mathbf R)\rangle
=E_{e,m}(\mathbf R)|\Psi_m(\mathbf R)\rangle.
$$

The electronic Hamiltonian $\hat H_e$ contains electron kinetic energy, electron-nucleus attraction, and electron-electron repulsion. At fixed geometry, nuclear repulsion is a constant added to the electronic energy. The ground-state potential energy surface is

$$
\boxed{U_0(\mathbf R)=E_{e,0}(\mathbf R)+
\sum_{A<B}\frac{Z_AZ_B}{|\mathbf R_A-\mathbf R_B|}.}
$$

For a diatomic molecule, this surface is a curve in the internuclear separation $R$. A stable minimum corresponds to an equilibrium bond length.

{% include scientific-figure.html id="born-oppenheimer" kind="born-oppenheimer" src="/images/notes/quantum-mechanics/born-oppenheimer.svg" title="Figure 3. Nuclear separation changes the electronic problem." alt="Hydrogen molecular ion density and electronic and total energies as the internuclear separation varies." caption="Minimal-basis variational model of H₂⁺. Vary the fixed nuclear separation to see the density and energy change. The total energy includes nuclear repulsion and has a minimum. This is a comparison of geometries, not a simulation of nuclear motion." interactive=true label="Internuclear separation R (bohr)" %}

For larger molecules, many nuclear coordinates define the surface. A chemical transition state is typically a first-order saddle point on it, not necessarily an electronic excited state. The Born–Oppenheimer approximation can break down near electronic degeneracies or when transitions between electronic states become important.

The same electronic Hamiltonian describes the effect of a static external electrostatic potential $\phi_{\mathrm{ext}}(\mathbf r)$. An electron has charge $-1$ in atomic units, so the perturbed Hamiltonian is

$$
\hat H'_e=\hat H_e-\sum_i\phi_{\mathrm{ext}}(\mathbf r_i).
$$

The nuclei contribute $\sum_A Z_A\phi_{\mathrm{ext}}(\mathbf R_A)$ separately to the energy surface. At fixed particle number, a spatially constant potential shifts energies without changing eigenstates; a spatially varying potential generally changes the electronic states. This is the starting point for the later articles on electric fields and electronic response.

## 4. Orbitals: from one atom to two

An **orbital** is a one-electron wavefunction. For a hydrogen atom with the proton fixed at the origin, the electronic Hamiltonian has only kinetic energy and attraction to the proton, $\hat H_e=-\nabla^2/2-1/r$, where $r=|\mathbf r|$. The normalized spatial ground-state solution is the hydrogen $1s$ orbital:

$$
\psi_{1s}(\mathbf r)=\frac{e^{-r}}{\sqrt\pi},
\qquad E_{1s}=-\frac12.
$$

Its squared magnitude is greatest near the nucleus and decays with distance. Other orbitals have different spatial shapes and can have nodes, where the wavefunction vanishes. Orbital illustrations often show surfaces of constant wavefunction magnitude, sometimes colored by sign. They describe spatial amplitudes, not electron trajectories. Together with the spin state, a spatial orbital specifies a one-electron state when position and spin are separable.

### Combining orbitals and quantum interference

Adding a second proton gives the hydrogen molecular ion $\mathrm H_2^+$, still with only one electron. We can approximate its molecular orbitals by combining two normalized, real hydrogen $1s$ functions $\phi_A$ and $\phi_B$, centered on the two protons. Their overlap $S=\langle\phi_A|\phi_B\rangle$ measures how much the functions overlap in space. The normalized symmetric and antisymmetric combinations are

$$
\psi_+=\frac{\phi_A+\phi_B}{\sqrt{2(1+S)}},
\qquad
\psi_-=\frac{\phi_A-\phi_B}{\sqrt{2(1-S)}}.
$$

The denominators are the lengths of the unnormalized combinations: expanding the squared norms gives $2+2S$ and $2-2S$. Where both atomic functions are positive, their amplitudes reinforce each other in the symmetric combination and cancel to some extent in the antisymmetric combination.

More generally, consider the unnormalized combination $\phi_A+e^{i\theta}\phi_B$, in which $\theta$ is the relative phase. Its squared magnitude is

$$
|\phi_A+e^{i\theta}\phi_B|^2
=|\phi_A|^2+|\phi_B|^2+
2\operatorname{Re}(e^{i\theta}\phi_A^*\phi_B).
$$

The last term is the **interference term**. Here $\operatorname{Re}$ denotes the real part. It depends on the phase relationship between the two amplitudes. The relative phase can therefore change the density of a normalized superposition, whereas a common global phase has no observable effect. Mathematical note A gives the general normalization factor.

{% include scientific-figure.html id="orbital-interference" kind="orbital-interference" src="/images/notes/quantum-mechanics/orbital-interference.svg" title="Figure 4. From bonding to antibonding by changing relative phase." alt="The normalized superposition of two hydrogen 1s functions, shown as a density map and a bond-axis profile." caption="Normalized two-center model at a fixed separation of 2.5 bohr. The relative phase varies from the bonding combination to the antibonding combination, whose midpoint is a node. Both density panels use fixed scales; the phase sweep compares states, not time evolution." interactive=true label="Relative phase θ" %}

The symmetric combination is the bonding orbital in this model, with enhanced density between the protons; the antisymmetric combination is antibonding, with a node at the midpoint. The Hamiltonian determines their energies, accounting for kinetic energy as well as the electrostatic terms. We will examine this balance in Part II.

### Orbitals as vectors of coefficients

The **linear combination of atomic orbitals** (LCAO) approximation extends the same construction to a set of basis functions $\{\phi_\mu\}$. An orbital $\psi_a$ is expressed as $\psi_a=\sum_\mu C_{\mu a}\phi_\mu$, where $C_{\mu a}$ are its coefficients. Substitution into a one-electron (or effective one-electron) equation $\hat h\psi_a=\epsilon_a\psi_a$ and projection onto each basis function give

$$
\mathbf h\mathbf c_a=\epsilon_a\mathbf S\mathbf c_a,
\qquad
h_{\mu\nu}=\langle\phi_\mu|\hat h|\phi_\nu\rangle,\quad
S_{\mu\nu}=\langle\phi_\mu|\phi_\nu\rangle.
$$

The matrix $\mathbf h$ contains Hamiltonian elements, $\mathbf S$ contains overlaps, and $\mathbf c_a$ collects the coefficients. In an orthonormal basis, $\mathbf S=I$. An off-diagonal Hamiltonian element can remain nonzero even for two orthogonal basis functions, since applying the Hamiltonian can couple them.

A two-dimensional orthonormal basis gives a useful numerical illustration of this coupling. Denote the basis vectors by $|A\rangle$ and $|B\rangle$. If their diagonal energies are zero and their coupling is $-\tau$ (where $\tau>0$ has units of energy), the Hamiltonian and its normalized eigenvectors are

$$
H=\begin{pmatrix}0&-\tau\\-\tau&0\end{pmatrix},
\qquad
|+\rangle=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},
\qquad
|-\rangle=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}.
$$

Matrix multiplication gives $H|+\rangle=-\tau|+\rangle$ and $H|-\rangle=+\tau|-\rangle$. For example, with $\tau=1$ the energies are $-1$ and $+1$ in the chosen energy units. Both states have probabilities $(0.5,0.5)$ in the original basis and zero mutual inner product. The phase relationship changes the energy through the coupling. This two-site model illustrates the matrix algebra; it is not a quantitative calculation of $\mathrm H_2^+$, whose atomic basis functions overlap.

## 5. What changes when there are many electrons?

Adding an electron to $\mathrm H_2^+$ gives $\mathrm H_2$. The electronic Hamiltonian now contains electron-electron repulsion, so the spatial distributions of the electrons are generally correlated. A complete wavefunction assigns amplitudes to joint configurations of all electrons:

$$
\Psi(x_1,\ldots,x_N),\qquad x_i=(\mathbf r_i,s_i).
$$

The coordinate $x_i$ includes position $\mathbf r_i$ and spin $s_i$, an intrinsic quantum degree of freedom of the electron. Spin has two basis states, usually called spin-up and spin-down. The many-electron wavefunction depends on $3N$ spatial coordinates and $N$ spin labels, with normalization $\int|\Psi|^2\,dx_1\cdots dx_N=1$. Each $dx_i$ denotes spatial integration and summation over spin.

Electrons are identical fermions. Their full wavefunction must change sign under exchange of any two electron coordinates:

$$
\Psi(\ldots,x_i,\ldots,x_j,\ldots)
=-\Psi(\ldots,x_j,\ldots,x_i,\ldots).
$$

This **antisymmetry** is a basic property of the electronic state. To construct an antisymmetric wavefunction from two orthonormal spin orbitals $u_a$ and $u_b$, we subtract the product with exchanged coordinates:

$$
\Psi(x_1,x_2)=\frac{1}{\sqrt2}
\begin{vmatrix}u_a(x_1)&u_b(x_1)\\u_a(x_2)&u_b(x_2)\end{vmatrix}
=\frac{u_a(x_1)u_b(x_2)-u_b(x_1)u_a(x_2)}{\sqrt2}.
$$

This is a **Slater determinant**. Exchanging the electron coordinates swaps two rows and reverses the sign. If both spin orbitals are identical, the columns coincide and the determinant vanishes. This is the Pauli exclusion principle: two electrons cannot occupy the same spin orbital, although they can share a spatial orbital with different spin states. For $N$ orthonormal spin orbitals, the determinant has size $N\times N$ and normalization factor $1/\sqrt{N!}$.

A general many-electron state can require a linear combination of determinants, $|\Psi\rangle=\sum_K c_K|D_K\rangle$, where each $D_K$ is a determinant. For example, near the equilibrium geometry of hydrogen, a determinant with both electrons occupying the bonding spatial orbital is a useful approximation. As the two atoms separate, that determinant retains configurations with both electrons on one atom, so additional determinants are needed to describe dissociation correctly.

Hartree–Fock theory optimizes a single determinant. It includes the effects of antisymmetry (exchange) but omits correlation beyond the single-determinant description. Kohn–Sham density functional theory uses orbitals of an auxiliary noninteracting system to reproduce the interacting ground-state density. Neither approximation assigns an exact, independent orbital to each identifiable electron in an interacting molecule.

The many-electron wavefunction is expensive to represent because the number of configurations grows rapidly with the number of electrons and basis functions. For many molecular properties, we can reduce this description to functions of fewer coordinates.

## 6. Electron density: how much is in each region?

The squared magnitude of the many-electron wavefunction is a joint probability density over electron coordinates. To calculate the probability distribution for one electron coordinate at position $\mathbf r$, integrate over all remaining coordinates and sum over the retained spin. This operation is marginalization. All electrons have the same marginal distribution because they are identical; multiplying by $N$ gives the total **electron number density**:

$$
\boxed{n(\mathbf r)=N\sum_s\int
|\Psi((\mathbf r,s),x_2,\ldots,x_N)|^2\,dx_2\cdots dx_N.}
$$

The factor $N$ converts a distribution normalized to one into a number density normalized to the electron count:

$$
\int_{\mathbb R^3}n(\mathbf r)\,d^3\mathbf r=N.
$$

Integrating over a region gives the expected number of electrons in that region. The electronic charge density is $-en(\mathbf r)$, or $-n(\mathbf r)$ in atomic units. Unlike the many-electron wavefunction, the density depends on just three spatial coordinates, regardless of $N$.

{% include scientific-figure.html id="density-marginalization" kind="density-marginalization" src="/images/notes/quantum-mechanics/density-marginalization.svg" title="Figure 5. Integrating a joint-probability slice gives electron density." alt="A joint probability field, selected coordinate, integral slice, and the corresponding one-electron density." caption="Analytical one-dimensional example with two orthonormal same-spin oscillator orbitals. Select the first coordinate and integrate the joint-probability slice over the second. Twice that integral gives the electron density; its total integral is two. This illustrates the mathematics of marginalization." interactive=true label="Selected coordinate x₁" %}

### Writing density as an operator

We can also obtain the density as an expectation value. The three-dimensional Dirac delta distribution selects a value of a function, $\int f(\mathbf x)\delta^{(3)}(\mathbf x-\mathbf r)\,d^3\mathbf x=f(\mathbf r)$. Summing such selectors over electron coordinates gives the electron number-density operator and its expectation:

$$
\hat n(\mathbf r)=\sum_i\delta^{(3)}(\mathbf r-\mathbf r_i),
\qquad
\boxed{n(\mathbf r)=\langle\Psi|\hat n(\mathbf r)|\Psi\rangle.}
$$

Here $\mathbf r$ is the point at which we evaluate the density, while $\mathbf r_i$ is a coordinate of the many-electron state. Integrating $\hat n$ over a region gives the corresponding electron-number operator.

This form makes it easy to calculate the energy of electrons in a local potential $v(\mathbf r)$ (potential energy per electron). The total potential-energy operator is $\hat V=\sum_i v(\mathbf r_i)=\int v(\mathbf r)\hat n(\mathbf r)\,d^3\mathbf r$. Taking the expectation gives

$$
\boxed{\langle V\rangle=\int v(\mathbf r)n(\mathbf r)\,d^3\mathbf r.}
$$

The local potential energy depends only on the spatial density. Kinetic energy, however, depends on derivatives of the wavefunction. In the wave-packet example in Section 1, changing the magnitude of the wave number changes the kinetic energy without changing the position density. A reduced description that retains more information than the density is therefore useful.

## 7. The one-particle reduced density matrix

### From a state vector to a density matrix

A state vector contains complex amplitudes. The outer product of a normalized pure state with its bra defines its **density operator**:

$$
\hat\rho=|\Psi\rangle\langle\Psi|,
\qquad
\rho_{ij}=c_i c_j^*.
$$

The entries are written in an orthonormal basis with coefficients $c_i$. Diagonal entries $\rho_{ii}=|c_i|^2$ are the outcome probabilities in that basis. Off-diagonal entries $c_ic_j^*$ retain the relative phases, often called quantum coherence. A common global phase cancels between the ket and bra, so the full density operator retains the pure state's information up to global phase. It also represents statistical mixtures: for normalized states $|\Psi_k\rangle$ prepared with classical probabilities $w_k$, it is $\sum_k w_k|\Psi_k\rangle\langle\Psi_k|$.

For the two numerical eigenvectors in Section 4, the outer products are

$$
\rho_+=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix},
\qquad
\rho_-=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.
$$

The diagonals match, but the off-diagonal entries have opposite signs. The trace of a matrix, $\operatorname{Tr}$, is the sum of its diagonal entries. A normalized density operator has trace one. For any observable, its expectation is $\langle\hat O\rangle=\operatorname{Tr}(\rho O)$. For the Hamiltonian in Section 4,

$$
\langle H\rangle=-\tau(\rho_{AB}+\rho_{BA}).
$$

The off-diagonal entries give energies $-\tau$ and $+\tau$, respectively. This calculation isolates the information lost when retaining only probabilities in a chosen basis.

{% include scientific-figure.html id="coherence-v3" kind="coherence-v3" src="/images/notes/quantum-mechanics-v3/coherence-v3.svg" title="Figure 6. Fixed populations do not imply fixed energy." alt="Real and imaginary parts of the one-electron density matrix, and energy as a function of relative phase." caption="The two-dimensional Hamiltonian from Section 4. Vary the relative phase: diagonal populations remain one-half, whereas off-diagonal entries and energy change. At 0 and π the matrices are ρ₊ and ρ₋. The sweep compares states, not time evolution." interactive=true label="Relative phase θ" %}

### Reducing a many-electron density operator

A full density operator for $N$ electrons depends on two complete electron configurations. To retain the information needed for one-electron observables, we integrate out the other electrons in both configurations, using identical coordinates in the two factors. This operation is called a **partial trace**. Mathematical note D shows the corresponding sum in a finite matrix.

Let $X'=(x_2,\ldots,x_N)$ denote the other coordinates and $x,x'$ two independent values of the retained electron coordinate. Multiplying the partial trace by $N$ defines the **one-particle reduced density matrix (1-RDM)** in the electron-number normalization:

$$
\boxed{\gamma(x,x')=N\int\Psi(x,X')\Psi^*(x',X')\,dX'.}
$$

Equivalently, $\hat\gamma=N\operatorname{Tr}_{2,\ldots,N}(\hat\rho)$. The two arguments of $\gamma$ refer to two coordinate values for the same electron, not two different electrons. When $x=x'$, the integrand becomes the squared magnitude of the wavefunction. Summing over spin recovers the spatial density:

$$
\boxed{n(\mathbf r)=\sum_s\gamma((\mathbf r,s),(\mathbf r,s)).}
$$

The diagonal of the 1-RDM therefore contains local population information, and the off-diagonal contains additional coherence information. The earlier two-site matrices compare populations in an orthonormal basis; real-space densities of overlapping orbital combinations need not coincide.

### What can the 1-RDM calculate?

For any one-electron operator $\hat a$, the corresponding many-electron observable has the form $\hat A=\sum_i\hat a(i)$, where $\hat a(i)$ acts only on electron $i$. Identical electrons contribute equally to its expectation, and the factor $N$ in the 1-RDM accounts for their sum. By the definition of the partial trace,

$$
\boxed{\langle\hat A\rangle=\operatorname{Tr}(\hat\gamma\hat a).}
$$

For a local potential, only the spin-summed position diagonal contributes. For kinetic energy, the operator $-\nabla^2/2$ acts on the first spatial argument of the 1-RDM in atomic units:

$$
T_e=-\frac12\sum_s\int
\left[\nabla_{\mathbf r}^2\gamma((\mathbf r,s),(\mathbf r',s))\right]_{\mathbf r'=\mathbf r}
\,d^3\mathbf r.
$$

The derivative must be taken before setting $\mathbf r'=\mathbf r$. Knowing the density on the diagonal alone generally does not specify this derivative.

The 1-RDM is Hermitian and positive semidefinite, with trace $N$. Its orthonormal eigenfunctions $\varphi_k(x)$ are called **natural spin orbitals**, and its eigenvalues $f_k$ are their natural occupation numbers:

$$
\hat\gamma|\varphi_k\rangle=f_k|\varphi_k\rangle,
\qquad
\gamma(x,x')=\sum_k f_k\varphi_k(x)\varphi_k^*(x').
$$

For spin orbitals, $0\le f_k\le1$ and $\sum_k f_k=N$; the upper bound for spin-summed spatial occupations is two. In a single Slater determinant the natural spin occupations are exactly zero or one, so $\hat\gamma^2=\hat\gamma$. Fractional occupations in a pure electronic state indicate that it cannot be represented by a single determinant. Natural orbitals diagonalize the 1-RDM and do not necessarily diagonalize the Hamiltonian.

## 8. Why one-electron information is still not enough

Electron-electron repulsion depends on the distance between two electrons. Even a complete one-electron reduced density matrix generally does not determine their joint distribution. To see what a marginal distribution loses, consider two numerical joint position distributions. The first is shown below, with A and B denoting two disjoint spatial regions.

| | Coordinate 2 in A | Coordinate 2 in B |
|---|---:|---:|
| Coordinate 1 in A | 0.10 | 0.40 |
| Coordinate 1 in B | 0.40 | 0.10 |

Each coordinate has probability $0.5$ in each region, and the probability that the two coordinates lie in different regions is $0.8$. If every entry were $0.25$, the marginal probabilities would remain unchanged but the probability of different regions would fall to $0.5$. These are illustrative joint probabilities, with the indices labeling coordinates rather than distinguishable electrons.

To retain two-electron information, take the partial trace of the full density operator over all but two electron coordinates. With $X=(x_3,\ldots,x_N)$, the **two-particle reduced density matrix (2-RDM)** is

$$
\boxed{\Gamma(x_1,x_2;x'_1,x'_2)=N(N-1)
\int\Psi(x_1,x_2,X)\Psi^*(x'_1,x'_2,X)\,dX.}
$$

The factor $N(N-1)$ counts ordered pairs. Summing the position-space diagonal over both spin coordinates gives the pair density $n_2(\mathbf r,\mathbf r')$, which integrates to $N(N-1)$. Its two spatial arguments refer to two distinct electron coordinates.

Coulomb repulsion at positions $\mathbf r,\mathbf r'$ is $1/|\mathbf r-\mathbf r'|$ in atomic units. Integrating it against the pair density gives the total electron-electron interaction energy:

$$
\boxed{V_{ee}=\frac12\iint
\frac{n_2(\mathbf r,\mathbf r')}{|\mathbf r-\mathbf r'|}
\,d^3\mathbf r\,d^3\mathbf r'.}
$$

The factor $1/2$ avoids counting each pair twice. Replacing the pair density with a product of one-electron densities discards exchange and correlation and does not preserve its normalization without correction. The 2-RDM determines expectations of two-electron operators, just as the 1-RDM determines one-electron expectations. Mathematical note E gives the general trace expression and the relation between the two RDMs.

## 9. Putting everything together

For the nonrelativistic Coulomb Hamiltonian at fixed nuclear geometry, the electronic state determines the electron kinetic energy, electron-nucleus attraction, and electron-electron repulsion. Adding the nuclear repulsion gives the ground-state potential energy surface:

$$
\boxed{U_0(\mathbf R)=T_e[\gamma]+V_{en}[n;\mathbf R]+V_{ee}[n_2]+V_{nn}(\mathbf R).}
$$

The kinetic energy depends on the 1-RDM; the electron-nucleus attraction depends on the electron density and nuclear positions,

$$
V_{en}=-\sum_A Z_A\int\frac{n(\mathbf r)}{|\mathbf r-\mathbf R_A|}\,d^3\mathbf r.
$$

The pair density determines electron-electron repulsion, and the nuclear positions and charges determine nuclear repulsion. All electronic quantities must correspond to the same state at geometry $\mathbf R$.

{% include scientific-figure.html id="hierarchy-v3" kind="hierarchy-v3" src="/images/notes/quantum-mechanics-v3/hierarchy-v3.svg" title="Figure 7. The hierarchy of quantum representations." alt="The full density operator reduced to one- and two-particle density matrices and their spin-summed spatial diagonals, connected to the energy expression." caption="Partial traces give the 1-RDM and 2-RDM. Their spin-summed position diagonals give the electron and pair densities. Together with the nuclear geometry, these reduced quantities determine the Coulomb energy." %}

The Hamiltonian specifies the interactions and governs quantum evolution. The wavefunction describes the electronic state. Orbitals are one-electron functions used to represent or approximate that state, while the reduced density matrices retain the information required to calculate one- and two-electron observables.

There is an important qualification to the loss of information upon reduction to the electron density. The Hohenberg–Kohn theorem establishes that for a fixed number of interacting electrons in the usual scalar-potential ground-state setting, the exact ground-state density determines the external potential up to a constant, and hence the nondegenerate ground state up to a phase. This is a statement about ground states under specific conditions, not arbitrary states with the same density. It also does not give an explicit practical formula for the energy functional. We will explore this result in [Part III](/notes/physics/electron-density-and-dft/).

We can now describe the energy of a molecule at different nuclear geometries. In [Part II: What Is a Chemical Bond, Really?](/notes/physics/quantum-mechanics-of-chemical-bonds/), we will use the same energy terms to understand why a stable bond forms and what happens when the nuclei separate.

---

## Optional mathematical notes

<details markdown="1">
<summary>A. Checking the normalization and interference formulas</summary>

For two normalized functions $\psi_A,\psi_B$, the normalized state proportional to $\psi_A+e^{i\theta}\psi_B$ is obtained by dividing by $\sqrt{2+2\operatorname{Re}(e^{i\theta}\langle\psi_A|\psi_B\rangle)}$, provided the numerator is not zero. For orthogonal states this reduces to $\sqrt2$. The squared magnitude formula follows from multiplying $(\psi_A^*+e^{-i\theta}\psi_B^*)(\psi_A+e^{i\theta}\psi_B)$; the cross terms are conjugates. Multiplication by a common $e^{i\alpha}$ cancels between bra and ket in any observable expectation.

</details>

<details markdown="1">
<summary>B. Verifying the hydrogen 1s orbital</summary>

For a spherically symmetric function $f(r)$, $\nabla^2 f=f''+(2/r)f'$. For $f=e^{-r}/\sqrt\pi$, we have $f'=-f$ and $f''=f$. Hence $(-\nabla^2/2-1/r)f=-f/2$. Its norm is $4\int_0^\infty r^2e^{-2r}\,dr=1$. This verifies the normalized ground-state solution quoted in Section 4 (for a clamped proton).

</details>

<details markdown="1">
<summary>C. From the orbital equation to a matrix eigenvalue problem</summary>

Substituting $\psi_a=\sum_\nu C_{\nu a}\phi_\nu$ into $\hat h\psi_a=\epsilon_a\psi_a$ and taking the inner product with $\phi_\mu$ gives

$$
\sum_\nu\langle\phi_\mu|\hat h|\phi_\nu\rangle C_{\nu a}
=\epsilon_a\sum_\nu\langle\phi_\mu|\phi_\nu\rangle C_{\nu a}.
$$

Writing these equations for all $\mu$ yields $\mathbf h\mathbf c_a=\epsilon_a\mathbf S\mathbf c_a$. In a linearly independent orthonormal basis, $\mathbf S=I$ and this becomes an ordinary matrix eigenvalue problem.

</details>

<details markdown="1">
<summary>D. A partial trace, calculated by hand</summary>

Use two labeled two-level degrees of freedom (this is a mathematical example, not an antisymmetric two-electron state). In the basis $AA,AB,BA,BB$, consider the normalized state $(|AA\rangle+|BB\rangle)/\sqrt2$. Its full density operator is

$$
\rho_{12}=\frac12\begin{pmatrix}1&0&0&1\\0&0&0&0\\0&0&0&0\\1&0&0&1\end{pmatrix}.
$$

The first reduced diagonal entry is $\rho_{AA,AA}+\rho_{AB,AB}=1/2$. The second is $\rho_{BA,BA}+\rho_{BB,BB}=1/2$. The off-diagonal entry is $\rho_{AA,BA}+\rho_{AB,BB}=0$; the conjugate entry is also zero. Therefore

$$
\rho_1=\frac12\begin{pmatrix}1&0\\0&1\end{pmatrix}.
$$

The full state contains coherence between $AA$ and $BB$, but that coherence is not visible in measurements on the first subsystem alone. For electrons, the reduced operator with trace one is multiplied by $N$ to obtain the 1-RDM convention used here.

{% include scientific-figure.html id="partial-trace-v3" kind="partial-trace-v3" src="/images/notes/quantum-mechanics-v3/partial-trace-v3.svg" title="Figure A1. A partial trace in the two-degree-of-freedom example." alt="The four-by-four density matrix reduced by summing the two same-second-index submatrices to obtain a two-by-two matrix." caption="Exact calculation for the normalized two-level state in mathematical note D. Green and purple outlines identify elements with the same second-subsystem index. Extract each corresponding two-by-two submatrix and sum them entrywise. Cross-subsystem coherences outside these blocks disappear from the reduced operator; this example is not an antisymmetric two-electron state." %}

</details>

<details markdown="1">
<summary>E. Relating the 2-RDM to the 1-RDM</summary>

The pair density is explicitly $n_2(\mathbf r,\mathbf r')=\sum_{s,s'}\Gamma((\mathbf r,s),(\mathbf r',s');(\mathbf r,s),(\mathbf r',s'))$. Integrating over one retained electron in the 2-RDM, while keeping the other electron's two arguments independent, gives

$$
\gamma(x,x')=\frac1{N-1}\int\Gamma(x,y;x',y)\,dy,\quad N\ge2.
$$

The division by $N-1$ corrects the ordered-pair normalization. More generally, if $\hat B=\sum_{i<j}\hat b(i,j)$ for a symmetric two-electron operator $\hat b$, then $\langle\hat B\rangle=\tfrac12\operatorname{Tr}(\hat\Gamma\hat b)$. For the local Coulomb operator this reduces to the pair-density integral in Section 8.

</details>

## Further reading

- D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed., Cambridge University Press (2018). States, operators, interference, and the Schrödinger equation.
- A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry: Introduction to Advanced Electronic Structure Theory*, Dover (1996). Molecular Hamiltonians, Slater determinants, and density matrices.
- [TU Delft: The variational principle](https://interactivetextbooks.tudelft.nl/introduction-to-quantum-mechanics/content/variationalprinciple.html). A treatment of variational approximations in molecular electronic structure.
- [Physical Chemistry II: The Born–Oppenheimer approximation](https://www.physchem.no/physchem_book/chapters-17-born-oppenheimer.html). Connecting electronic and nuclear motion.
- [Correlation energy from random phase approximations: A reduced density matrices perspective](https://doi.org/10.1002/qua.25462). Definitions and energy expressions using reduced density matrices.
- P. Hohenberg and W. Kohn, [Inhomogeneous Electron Gas](https://doi.org/10.1103/PhysRev.136.B864), *Physical Review* **136**, B864–B871 (1964).
