---
title: "What Is a Molecule, Quantum Mechanically?"
category: Physics
learning_order: 1
date: 2026-11-27
updated: 2026-11-28
tags: [Quantum Mechanics, Quantum Chemistry, Electronic Structure, Density Matrices]
summary: "From wavefunctions to Hamiltonians, orbitals, and reduced density matrices"
qm_visuals: true
figure_scripts:
  - /assets/js/qm-v3-visualizations.js
redirect_from:
  - /notes/physics/electron-density-and-electric-fields/
---
A hydrogen molecule contains two protons and two electrons. Its chemical formula, H–H, suggests that the two atoms are connected by a bond. But what holds them together? The fundamental equations describing the molecule contain no variable called a chemical bond. They contain particles, their motion, and their interactions.

To understand how a bond emerges from these ingredients, we first need to understand how quantum mechanics describes the particles themselves. We will start with one electron, add a second nucleus, and finally consider what happens when there are two or more electrons. Along the way, we will discover why physicists use wavefunctions and Hamiltonians, why chemists talk about orbitals, and why electron densities and density matrices are useful alternatives to a complete wavefunction.

The article assumes some basic calculus, probability, and linear algebra, but no previous knowledge of quantum mechanics. Longer calculations are available in the optional mathematical notes.

## 1. Why do we need a wavefunction?

Where is the electron in a hydrogen atom? Unlike a tennis ball, it is not described in quantum mechanics by a definite classical trajectory. Imagine preparing many hydrogen atoms in the same state and measuring the electron's position once in each atom. A pattern would emerge: some regions of space would contain many measurement outcomes, others very few. We could describe this pattern by a probability density.

Is that distribution everything we need to know about the electron? Consider an experiment in which one electron enters a device with two possible paths that later recombine. At the output, two detectors can record its arrival. Changing the conditions along just one path can make nearly all electrons arrive at one detector rather than the other, even though neither path is blocked. This is quantum interference.

To describe this effect, quantum mechanics assigns **probability amplitudes** to the possible outcomes. When alternatives lead to the same outcome without leaving a record of which path was taken, their amplitudes are added before taking the squared magnitude. For an ideal device that splits and recombines the electron equally, the two contributions to one detector have magnitude $1/2$: each splitting contributes a factor of $1/\sqrt{2}$.

{% include scientific-figure.html id="interference-v3" kind="interference-v3" src="/images/notes/quantum-mechanics-v3/interference-v3.svg" title="Figure 1. The relative phase controls interference." alt="A balanced two-path interferometer with two phasors and detector probabilities." caption="Ideal balanced interferometer in a fixed splitter phase convention. Both paths have equal amplitude magnitude. The blue and purple phasors add at detector 0; the green vector is their resultant. Vary the relative phase to observe complementary detector probabilities, whose sum is always one. This is a phase sweep, not a trajectory or physical time evolution." interactive=true label="Relative phase θ" gif="/images/notes/quantum-mechanics-v3/interference-sweep.gif" %}

If the two contributions have the same sign, the probability of detection is $|1/2+1/2|^2=1$. If they have opposite signs, it is $|1/2-1/2|^2=0$. The individual magnitudes have not changed, but the result has. Ordinary probabilities cannot capture this difference because they do not retain the signs of the amplitudes.

Signs allow for two possibilities, but interference can vary continuously. Complex numbers give us a way to describe that variation. Imagine an arrow in a plane: its length is $a$, and its angle from the horizontal axis is $\theta$. The complex number representing it is

$$
z=ae^{i\theta}=a(\cos\theta+i\sin\theta),
$$

where $i^2=-1$. The angle $\theta$ is called the **phase**. Adding two complex numbers is like adding two arrows. Equal arrows pointing in the same direction reinforce each other; equal arrows pointing in opposite directions cancel. In our interferometer, if the second contribution is $e^{i\theta}/2$, the probability at the first detector varies smoothly between zero and one:

$$
P(\theta)=\left|\frac{1+e^{i\theta}}2\right|^2
=\frac{1+\cos\theta}{2}.
$$

Now return to the hydrogen atom. Instead of storing only the probabilities of finding its electron in different places, we assign an amplitude to each position $\mathbf r=(x,y,z)$. The function that collects these amplitudes is the **wavefunction**, written $\Psi(\mathbf r)$. Its squared magnitude is the probability density, according to the *Born rule*, a basic rule of quantum mechanics:

$$
\textcolor{#306c53}{p(\mathbf r)=|\Psi(\mathbf r)|^2.}
$$

The probability of finding the electron inside a region $\Omega$ is the integral of this density over the region:

$$
P(\mathbf r\in\Omega)=\int_\Omega|\Psi(\mathbf r)|^2\,d^3\mathbf r.
$$

Here $d^3\mathbf r=dx\,dy\,dz$ is a volume element. Because the electron must be found somewhere, a normalized wavefunction obeys $\int_{\mathbb R^3}|\Psi|^2\,d^3\mathbf r=1$. The wavefunction is therefore a function of position whose complex values encode both the magnitudes and the phases of the amplitudes; it is not a physical wave of electric charge moving through space.

The addition of amplitudes in our interferometer is an example of the **superposition principle**: linear combinations of quantum state vectors are also possible states after normalization. Suppose two spatial wavefunctions are $\psi_A$ and $\psi_B$. We can form a state proportional to $\psi_A+e^{i\theta}\psi_B$, with the factor $e^{i\theta}$ changing the phase of the second contribution. Before normalization, its squared magnitude is

$$
\begin{aligned}
|\psi_A+e^{i\theta}\psi_B|^2={}&|\psi_A|^2+|\psi_B|^2\\
&+2\operatorname{Re}\!\left[e^{i\theta}\psi_A^*\psi_B\right].
\end{aligned}
$$

The star means complex conjugation, and $\operatorname{Re}$ takes the real part. The final term, obtained by multiplying the amplitude by its conjugate, is the interference term: it can increase or decrease the resulting density where the two functions overlap. Multiplying both contributions by the same phase merely rotates both arrows together; the squared length of their sum does not change. Multiplying just one changes the angle between them, and can change the result. This is the distinction between a global phase and a relative phase.

A position probability distribution tells us where the electron may be found. A wavefunction also carries the information needed to predict interference. We will see that this extra information can affect a molecule's energy.

## 2. Quantum states as vectors

Continuous space makes the mathematics look more difficult than it needs to be. For the moment, imagine a simpler system: an electron has only two possible location states, A and B. We can store the amplitudes at the two locations in a vector $(a,b)^{\mathsf T}$. The probabilities are $|a|^2$ and $|b|^2$, so their sum is one.

Physicists write these vectors using *bra-ket notation*. A **ket** is a state vector, written with a vertical line and a closing angle bracket. In the A/B basis,

$$
|A\rangle=\begin{pmatrix}1\\0\end{pmatrix},\quad
|B\rangle=\begin{pmatrix}0\\1\end{pmatrix},\quad
|\psi\rangle=a|A\rangle+b|B\rangle.
$$

The **bra** is its conjugate transpose: if $|\psi\rangle=(a,b)^{\mathsf T}$, then $\langle\psi|=(a^*,b^*)$. A bra multiplied by a ket produces an inner product. This is the complex version of a dot product. For $|\phi\rangle=(c,d)^{\mathsf T}$,

$$
\langle\phi|\psi\rangle=c^*a+d^*b.
$$

Normalization becomes $\langle\psi|\psi\rangle=1$. The squared magnitude $|\langle\phi|\psi\rangle|^2$ is the probability of obtaining the normalized state $|\phi\rangle$ in a measurement that projects onto it. A zero inner product means the states are orthogonal and can be distinguished perfectly by an appropriate measurement.

Consider the following two normalized states. We will return to them throughout the article:

$$
|+\rangle=\frac{|A\rangle+|B\rangle}{\sqrt2},\qquad
|-\rangle=\frac{|A\rangle-|B\rangle}{\sqrt2}.
$$

Both give a 50% probability at each location, but $\langle+|-\rangle=(1-1)/2=0$. They are entirely different states even though the A/B measurement cannot distinguish them.

The vector space that contains quantum states is called a **Hilbert space**. For now, think of it as a space in which we can add vectors and calculate their lengths and inner products, including spaces with infinitely many coordinates. A wavefunction is exactly such a representation: the coordinates of the vector are indexed by continuous positions rather than the two labels A and B.

More generally, an orthonormal basis $\{|k\rangle\}$ consists of unit vectors that are mutually orthogonal. If it spans the space, the state can be reconstructed from its components $\langle k|\psi\rangle$. The corresponding completeness relation is $\sum_k|k\rangle\langle k|=I$, where $I$ leaves every vector unchanged. In the continuous position representation, the same projection idea gives

$$
\textcolor{#306c53}{\Psi(\mathbf r)=\langle\mathbf r|\Psi\rangle,}\qquad
\langle\Phi|\Psi\rangle=\int\Phi^*(\mathbf r)\Psi(\mathbf r)\,d^3\mathbf r.
$$

Here $|\mathbf r\rangle$ is an idealized position basis state, not itself a normalizable wavefunction. The ket and wavefunction describe the same state, just in abstract and coordinate form.

### Asking questions about a state: operators

If we want to find the probability of detecting the electron at A, we can extract the first component of its vector. The following matrix does exactly that:

$$
\hat n_A=|A\rangle\langle A|=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad
\hat n_A|\psi\rangle=\begin{pmatrix}a\\0\end{pmatrix}.
$$

Notice the order: a bra times a ket gives a number, while a ket times a bra gives a matrix, called an outer product. The matrix here is a **projection operator**: it keeps the part of the state pointing along A. Taking the inner product with the original state yields

$$
\langle\psi|\hat n_A|\psi\rangle
=\begin{pmatrix}a^*&b^*\end{pmatrix}\begin{pmatrix}a\\0\end{pmatrix}=|a|^2.
$$

In general, a linear operation acting on a state is an *operator*. A measurable quantity, or **observable**, is represented by a self-adjoint operator (a Hermitian matrix in finite dimensions). For a normalized state, the mean measurement result, called the expectation value, is $\langle A\rangle=\langle\psi|\hat A|\psi\rangle$.

Our occupation operator acts particularly simply on $|A\rangle$ and $|B\rangle$: it multiplies the first by one and the second by zero. Whenever an operator acts on a nonzero state by just multiplying it by a number, we have an **eigenstate** and its eigenvalue:

$$
\hat A|a_k\rangle=a_k|a_k\rangle.
$$

If the system is in an eigenstate, measuring the observable gives that eigenvalue with certainty. Otherwise, for a discrete orthonormal eigenbasis, the possible outcomes $a_k$ have weights $|\langle a_k|\psi\rangle|^2$ (adding the weights for a degenerate outcome). Hermiticity ensures the eigenvalues are real.

We can also put different states on the two sides of an operator. For our example,

$$
\langle+|\hat n_A|-\rangle=\frac12,\qquad \langle+|-\rangle=0.
$$

The operator removed the B component that previously canceled the A component in the inner product. Such a quantity, $\langle\phi|\hat A|\psi\rangle$, is called a **matrix element**. It measures how much of the vector produced by applying $\hat A$ to $|\psi\rangle$ points along $|\phi\rangle$. Two orthogonal states can have a nonzero matrix element; this fact will matter when we later study how external disturbances change molecules.

## 3. The Hamiltonian: where the physics enters

So far, we have represented quantum states and learned how to extract information from them. But which state does an electron actually occupy, and how does it change with time?

In quantum mechanics, the energy operator governs both questions. This operator is called the **Hamiltonian**, denoted $\hat H$. The time-dependent Schrödinger equation is the basic law that specifies the evolution of the state:

$$
i\hbar\frac{\partial}{\partial t}|\Psi(t)\rangle=\hat H(t)|\Psi(t)\rangle.
$$

Here $t$ is time and $\hbar$ is the reduced Planck constant, which sets the quantum scale relating energy to frequency. If the Hamiltonian does not depend on time, one especially useful set of states consists of its eigenstates:

$$
\textcolor{#306c53}{\hat H|\Psi_m\rangle=E_m|\Psi_m\rangle.}
$$

This is the time-independent Schrödinger equation. Its eigenvalues $E_m$ are the corresponding energies. A state of definite energy evolves only by a common phase $e^{-iE_mt/\hbar}$, so its position density does not change. The lowest-energy state is called the ground state, and states at higher energies are excited states.

### Building the molecular Hamiltonian

For a molecule, we need to account for the motion of the electrons and nuclei and the forces between them. To see how, start with the simplest expression for classical kinetic energy, $T=p^2/(2m)$. In quantum mechanics, momentum in position space is represented by $-i\hbar\nabla$, where $\nabla$ differentiates with respect to position. Inserting this operator into the kinetic-energy expression gives $-\hbar^2\nabla^2/(2m)$. The Laplacian $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$ measures the spatial curvature of the wavefunction.

For a normalized one-electron wavefunction that decays sufficiently fast at infinity, integration by parts gives

$$
T_e=\frac{\hbar^2}{2m_e}\int|\nabla\Psi(\mathbf r)|^2\,d^3\mathbf r.
$$

The formula tells us that rapid spatial variation costs kinetic energy. Confining an electron to a small region often increases this cost, so its distribution is not determined by electrostatic attraction alone.

The remaining terms follow from Coulomb's law: oppositely charged particles attract and like charges repel. Let $\mathbf r_i$ denote electron $i$'s position and $\mathbf R_A$ nucleus $A$'s position; $Z_A$ is the number of protons in that nucleus. To keep the expressions readable, from here onward we use *atomic units*, setting $\hbar=m_e=e=4\pi\varepsilon_0=1$. Energies are in hartrees, lengths in bohr, and the nuclear mass $\mathcal M_A$ is measured in electron masses.

{% include scientific-figure.html id="hamiltonian-v3" kind="hamiltonian-v3" src="/images/notes/quantum-mechanics-v3/hamiltonian-v3.svg" title="Figure 2. The five terms of the molecular Hamiltonian." alt="Two kinetic operators, electron–nucleus attraction, electron–electron repulsion, and nucleus–nucleus repulsion." caption="Conceptual diagram in atomic units. The electron and nuclear curves illustrate variation along coordinates, not particle trajectories. Purple lines identify Coulomb pairs, while the outward arrows indicate repulsion. The positions are illustrative, not a measured molecular configuration." %}

Putting the five contributions together gives the nonrelativistic Coulomb Hamiltonian of an isolated molecule:

$$
\textcolor{#306c53}{\begin{aligned}
\hat H={}&-\frac12\sum_i\nabla_i^2-\sum_A\frac{\nabla_A^2}{2\mathcal M_A}\\
&-\sum_{i,A}\frac{Z_A}{|\mathbf r_i-\mathbf R_A|}
+\sum_{i<j}\frac1{|\mathbf r_i-\mathbf r_j|}\\
&+\sum_{A<B}\frac{Z_AZ_B}{|\mathbf R_A-\mathbf R_B|}.
\end{aligned}}
$$

The first line describes electron and nuclear motion. The second contains electron–nucleus attraction (negative) and electron–electron repulsion (positive). The last is repulsion between nuclei. Each pair of like particles is counted only once. Notice that there is no separate term for a chemical bond. Whether the atoms bind must follow from solving this Hamiltonian.

### Why we usually hold the nuclei fixed

Even a small molecule presents a difficult problem if electrons and nuclei must be described together. Fortunately, nuclei are much heavier than electrons: a proton is about 1,836 times as massive as an electron. For many molecular processes, the electrons adjust to changes in nuclear positions much faster than the nuclei move. This motivates the *Born–Oppenheimer approximation*.

We first hold all the nuclear positions $\mathbf R=(\mathbf R_1,\ldots,\mathbf R_M)$ fixed and solve the electronic problem. The electronic Hamiltonian $\hat H_e(\mathbf R)$ consists of the electron kinetic energy, electron–nucleus attraction and electron–electron repulsion from the equation above. We leave out nuclear motion and treat nuclear repulsion separately. Then

$$
\hat H_e(\mathbf R)|\Psi_m(\mathbf R)\rangle=E_{e,m}(\mathbf R)|\Psi_m(\mathbf R)\rangle.
$$

Repeating the calculation at different geometries gives a function of nuclear positions. For the electronic ground state, the corresponding **potential energy surface** is

$$
\textcolor{#306c53}{U_0(\mathbf R)=E_{e,0}(\mathbf R)+\sum_{A<B}\frac{Z_AZ_B}{|\mathbf R_A-\mathbf R_B|}.}
$$

{% include scientific-figure.html id="born-oppenheimer" kind="born-oppenheimer" src="/images/notes/quantum-mechanics/born-oppenheimer.svg" title="Figure 3. Nuclear separation changes the electronic problem." alt="Hydrogen molecular ion density and electronic and total energies as the internuclear separation varies." caption="Analytical minimal-basis variational model of H₂⁺ with normalized hydrogen 1s basis functions of fixed exponent. The nuclear positions and density in a plane through the bond are linked to the energy curves. The vertical segment represents nuclear repulsion; the total energy has a minimum. This is an approximation, and changing R compares fixed geometries rather than simulating nuclear motion." interactive=true label="Internuclear separation R (bohr)" %}

For two nuclei, we can vary just their separation $R$ and plot $U_0(R)$. A stable minimum gives an equilibrium separation. For larger molecules, the surface has many coordinates. A chemical transition state is a saddle point on such a surface, not necessarily an electronic excited state. The approximation can fail when electronic states approach degeneracy or transitions between surfaces become important.

The Hamiltonian also tells us how a molecule responds to its surroundings. If an external electrostatic potential $\phi_{\mathrm{ext}}(\mathbf r)$ is applied, a charge $q$ gains potential energy $q\phi_{\mathrm{ext}}$. Each electron has charge $-1$ in atomic units, so the electronic operator becomes

$$
\hat H'_e=\hat H_e-\sum_i\phi_{\mathrm{ext}}(\mathbf r_i).
$$

The nuclei contribute an additional $\sum_AZ_A\phi_{\mathrm{ext}}(\mathbf R_A)$ to the potential energy. A spatially constant potential shifts energies at fixed particle numbers without changing electronic eigenstates. A spatially varying potential generally changes the states themselves. We will return to this in a later article.

## 4. Orbitals: from one atom to two

The hydrogen atom is the simplest case of the electronic equation. There is one proton at the origin and one electron, so $\hat H_e=-\nabla^2/2-1/r$, where $r=|\mathbf r|$. Its normalized ground-state spatial wavefunction is

$$
\psi_{1s}(\mathbf r)=\frac{e^{-r}}{\sqrt\pi},\qquad E_{1s}=-\frac12.
$$

This function is called the hydrogen $1s$ **orbital**. It describes the amplitude of finding the electron at each position. Its density $|\psi_{1s}|^2$ is largest near the nucleus and decays with distance. Other orbitals, such as $2p$, can have angular structure and *nodes*, locations where the wavefunction vanishes. A drawing of an orbital usually shows surfaces of equal amplitude; it is not a path that an electron follows. For this one-electron atom, the orbital and its spin state together describe the electronic state.

What happens if we add a second proton to make $\mathrm H_2^+$? A reasonable starting point is to combine two hydrogen-like functions $\phi_A$ and $\phi_B$, one centered on each proton. Their overlap is $S=\langle\phi_A|\phi_B\rangle$. It is nonzero when the functions overlap in space. For real, normalized hydrogen $1s$ functions, two useful normalized combinations are

$$
\psi_+=\frac{\phi_A+\phi_B}{\sqrt{2(1+S)}},\qquad
\psi_-=\frac{\phi_A-\phi_B}{\sqrt{2(1-S)}}.
$$

The denominators follow from the normalization integral: the squared norms of $\phi_A\pm\phi_B$ are $2\pm2S$. We already know what happens when amplitudes add with different signs. The interference term $\pm2\phi_A\phi_B$ in the squared amplitude increases or decreases density in the region between the protons. The symmetric combination is the usual bonding orbital in this model, and the antisymmetric one is antibonding, with a node between the nuclei. The energies, however, must be determined by the Hamiltonian rather than by the density picture alone.

{% include scientific-figure.html id="orbital-interference" kind="orbital-interference" src="/images/notes/quantum-mechanics/orbital-interference.svg" title="Figure 4. From bonding to antibonding by changing relative phase." alt="The normalized superposition of two hydrogen 1s functions, shown as a density map and a bond-axis profile." caption="Analytical two-center model at a fixed nuclear separation of 2.5 bohr. The overlap-dependent normalization is included at every phase; both panels represent the same density on fixed scales. The symmetric and antisymmetric combinations occur at phase 0 and π, respectively. At π the midpoint is a true node. The phase sweep compares states rather than describing time evolution." interactive=true label="Relative phase θ" %}

This is the idea behind the *linear combination of atomic orbitals* (LCAO) approximation. With more basis functions, a molecular orbital can be represented as $\psi_a=\sum_\mu C_{\mu a}\phi_\mu$. The coefficients $C_{\mu a}$ determine how the basis functions are combined. Projecting the one-electron equation $\hat h\psi_a=\epsilon_a\psi_a$ onto each basis function gives the matrix equation

$$
\mathbf h\mathbf c_a=\epsilon_a\mathbf S\mathbf c_a,\qquad
h_{\mu\nu}=\langle\phi_\mu|\hat h|\phi_\nu\rangle,\quad
S_{\mu\nu}=\langle\phi_\mu|\phi_\nu\rangle.
$$

Here $\hat h$ is a one-electron or effective one-electron Hamiltonian, $\mathbf c_a$ is the coefficient vector, and $\mathbf S$ accounts for overlap between basis functions. Overlap and Hamiltonian coupling are different: orthogonal functions can still have a nonzero off-diagonal Hamiltonian element.

### A molecule in two numbers

Return to our orthonormal A/B model from Section 2. Think of these states as two localized functions. Suppose both have the same site energy, chosen as zero, and the electron can be coupled between them. A minimal Hamiltonian is

$$
H=\begin{pmatrix}0&-\tau\\-\tau&0\end{pmatrix},\qquad \tau>0.
$$

The off-diagonal energy $-\tau$ describes the coupling. Multiplying this matrix by our two familiar states gives

$$
H|+\rangle=-\tau|+\rangle,\qquad H|-\rangle=+\tau|-\rangle.
$$

The symmetric state has lower energy than the antisymmetric state, even though both assign exactly the same probabilities to A and B. This simple model is not a quantitative calculation of $\mathrm H_2^+$, but it shows how the relative signs of amplitudes can affect energy through orbital coupling.

For real many-electron molecules, orbitals remain useful building blocks, but a single orbital is no longer a complete electronic state. To understand why, we need one more electron.

## 5. What changes when there are many electrons?

Adding an electron to $\mathrm H_2^+$ gives $\mathrm H_2$. A new question arises: if we find one electron near the first proton, does that affect where we are likely to find the second? Since electrons repel, we cannot generally describe them independently. The wavefunction now assigns amplitudes to *joint configurations*. For $N$ electrons it is written

$$
\Psi(x_1,\ldots,x_N),\qquad x_i=(\mathbf r_i,s_i).
$$

The variable $s_i$ is the electron's spin coordinate. Spin is an intrinsic quantum property, not a small ball physically spinning about an axis. We can use two spin basis states, commonly called spin-up and spin-down. The notation $dx_i$ below includes integration over position and summation over these spin values. Normalization is $\int |\Psi|^2\,dx_1\cdots dx_N=1$. With three spatial coordinates for each electron, this wavefunction lives in a $3N$-dimensional spatial configuration space, with additional spin labels.

Electrons are identical particles of a kind called *fermions*. Their full wavefunction changes sign when two electron coordinates are exchanged:

$$
\Psi(\ldots,x_i,\ldots,x_j,\ldots)=-\Psi(\ldots,x_j,\ldots,x_i,\ldots).
$$

This antisymmetry is a fundamental property of electrons. It prevents us from simply multiplying arbitrary single-electron functions together. Given two orthonormal spin orbitals $u_a,u_b$ (functions of both position and spin), we can construct a valid state by subtracting the exchanged product:

$$
\begin{aligned}
\Psi(x_1,x_2)&=\frac{u_a(x_1)u_b(x_2)-u_b(x_1)u_a(x_2)}{\sqrt2}\\
&=\frac1{\sqrt2}\begin{vmatrix}u_a(x_1)&u_b(x_1)\\u_a(x_2)&u_b(x_2)\end{vmatrix}.
\end{aligned}
$$

This is a **Slater determinant**. Exchanging the electrons swaps the rows, changing the sign. If $u_a=u_b$, both terms cancel everywhere: two electrons cannot occupy the same spin orbital (the Pauli exclusion principle). They may share a spatial orbital if their spin states are different. For $N$ orthonormal spin orbitals, the construction generalizes to an $N\times N$ determinant with normalization $1/\sqrt{N!}$.

In many cases one determinant is not flexible enough. A general state in an orbital basis can be expanded as $|\Psi\rangle=\sum_K c_K|D_K\rangle$, with each $D_K$ representing a different determinant. For example, near the equilibrium geometry of $\mathrm H_2$, a determinant with both electrons in a bonding spatial orbital is a useful starting point. At large separation, the two electrons should largely reside on separate atoms; a single doubly occupied bonding orbital also includes configurations where both reside on the same atom. Additional determinants are needed to describe the dissociation correctly.

Hartree–Fock theory finds an optimized single-determinant approximation. Its antisymmetry already captures exchange effects, but electron correlation beyond that approximation generally requires more information. Kohn–Sham density functional theory instead uses orbitals of an auxiliary noninteracting system to reproduce the ground-state density. Neither kind of orbital should be confused with an exact wavefunction of an identifiable individual electron in the interacting molecule.

The number of determinants grows rapidly as we increase the number of electrons and basis functions. Fortunately, many questions about a molecule do not require all of that information at once.

## 6. Electron density: how much is in each region?

Suppose we measure whether each of two electrons is in region A or B. The table shows an illustrative joint position distribution (the indices label coordinates, not distinguishable electrons):

| | Coordinate 2 in A | Coordinate 2 in B |
|---|---:|---:|
| Coordinate 1 in A | 0.10 | 0.40 |
| Coordinate 1 in B | 0.40 | 0.10 |

If we care only about coordinate 1, we add across its row: the probability of A is $0.10+0.40=0.50$. This is called marginalization. The other coordinate has the same marginal probability, so the expected number of electrons in A is one. The same is true for B. These expected counts are simpler to describe than the whole joint distribution.

For a continuous many-electron wavefunction, we replace the sums by integrals. Holding one position $\mathbf r$ fixed, integrating over every other electron coordinate, and summing over spin yields the one-electron marginal. Since electrons are identical, we multiply by $N$ to obtain the total **electron number density**:

$$
\textcolor{#306c53}{n(\mathbf r)=N\sum_s\int|\Psi((\mathbf r,s),x_2,\ldots,x_N)|^2\,dx_2\cdots dx_N.}
$$

{% include scientific-figure.html id="density-marginalization" kind="density-marginalization" src="/images/notes/quantum-mechanics/density-marginalization.svg" title="Figure 5. Integrating a joint-probability slice gives electron density." alt="A joint probability field, selected coordinate, integral slice, and the corresponding one-electron density." caption="Analytical continuous example using a normalized determinant of two orthonormal, same-spin one-dimensional oscillator orbitals. Move the purple line to fix the first coordinate; the middle panel integrates twice the joint-probability slice over the second coordinate. Its area equals the corresponding value of the one-electron density on the right. The total density integrates to two. This is a separate dimensionless toy model, not a molecular calculation." interactive=true label="Selected coordinate x₁" %}

Integrating $n$ over a region gives its expected electron count, and integrating over all space gives $N$, not one. Unlike the full wavefunction, this function is defined in ordinary three-dimensional space regardless of the number of electrons. The electronic charge density is $-en(\mathbf r)$, or $-n(\mathbf r)$ in atomic units.

### Writing density as an operator

We can obtain the same quantity using the operator language of Section 2. Remember that $\hat n_A$ counted whether a single electron was at A. For continuous space, the corresponding position selector is the Dirac delta distribution. Its defining property is $\int f(\mathbf x)\delta^{(3)}(\mathbf x-\mathbf r)\,d^3\mathbf x=f(\mathbf r)$: it picks out the value at one position. Summing such selectors over the electrons gives

$$
\hat n(\mathbf r)=\sum_i\delta^{(3)}(\mathbf r-\mathbf r_i),\qquad
\textcolor{#306c53}{n(\mathbf r)=\langle\Psi|\hat n(\mathbf r)|\Psi\rangle.}
$$

Here $\mathbf r$ is the position at which we ask for density; $\mathbf r_i$ is a coordinate inside the wavefunction. Integrating the operator over a finite region counts the electrons in that region. Its expectation value gives the average count.

One reason this representation matters is that a local potential energy $v(\mathbf r)$ acts on each electron. Using the delta selector, we can write the total potential operator as $\hat V=\sum_i v(\mathbf r_i)=\int v(\mathbf r)\hat n(\mathbf r)\,d^3\mathbf r$. Taking its expectation value immediately gives

$$
\textcolor{#306c53}{\langle V\rangle=\int v(\mathbf r)n(\mathbf r)\,d^3\mathbf r.}
$$

Thus, for a local potential, knowing how much electron density lies at each position is enough to calculate its interaction energy. But our A/B model taught us that equal populations can give different energies. What information are we missing?

## 7. The one-particle reduced density matrix

### A matrix that remembers phase

Take the states $|+\rangle$ and $|-\rangle$ again. We know their populations are identical; we also know they have different energies. Instead of recording just the squared amplitudes, let us form the outer product of each state vector with its bra. For a general normalized pure state this gives the **density operator**, $\hat\rho=|\psi\rangle\langle\psi|$.

$$
\rho_+=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix},\qquad
\rho_-=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.
$$

{% include scientific-figure.html id="coherence-v3" kind="coherence-v3" src="/images/notes/quantum-mechanics-v3/coherence-v3.svg" title="Figure 6. Fixed populations do not imply fixed energy." alt="Real and imaginary parts of the one-electron density matrix, and energy as a function of relative phase." caption="Exact one-electron A/B model from Section 4, with the hopping energy denoted by τ. The phase changes the off-diagonal complex amplitudes and therefore the energy, while the two diagonal populations and the trace remain fixed. At 0 and π the matrix is exactly ρ₊ and ρ₋, respectively. The plot is a state-parameter sweep." interactive=true label="Relative phase θ" %}

The diagonal entries are the probabilities of A and B. The off-diagonal entries are products of amplitudes, $a b^*$ and $b a^*$, so they retain the phase relationship between the two locations. This information is often called quantum coherence. In fact, the full density operator retains all the information of a pure state except its unobservable global phase. It also describes statistical mixtures: if the system is prepared in state $|\psi_k\rangle$ with probability $w_k$, its density operator is $\sum_k w_k|\psi_k\rangle\langle\psi_k|$.

To calculate an observable from this matrix, we use the *trace*, the sum of diagonal elements. For a pure state, $\operatorname{Tr}(\rho A)=\langle\psi|\hat A|\psi\rangle$. In particular, using the Hamiltonian of our A/B model,

$$
\langle H\rangle=\operatorname{Tr}(\rho H)=-\tau(\rho_{AB}+\rho_{BA}).
$$

The two density matrices above give $-\tau$ and $+\tau$, respectively. Now we can point directly to the information responsible for the different energies: the off-diagonal entries. The trace of a normalized full density operator is one.

### Keeping one electron and discarding the others

For $N$ interacting electrons, the full density operator is huge: its row and column each describe a complete electron configuration. Can we keep the information relevant to any measurement on a single electron without retaining the whole matrix?

Think first of two quantum degrees of freedom with basis states $|A\rangle$ and $|B\rangle$ each. Their joint state has coefficients $C_{ij}$ for $|i\rangle|j\rangle$. The full density matrix has entries $C_{ij}C_{kl}^*$, with row $(i,j)$ and column $(k,l)$. To obtain the density matrix for the first degree of freedom, we hold its indices $i,k$ fixed, set the second indices equal, and sum them out:

$$
(\rho_1)_{ik}=\sum_j (\rho_{12})_{ij,kj}=\sum_j C_{ij}C_{kj}^*.
$$

This is a **partial trace**. It preserves the expectation values of operators acting only on the first degree of freedom, because the operator is the identity on the second. It is the quantum analogue of marginalization: instead of keeping only the probabilities, it keeps their corresponding one-particle coherences as well. A worked $4\times4$ example is in the mathematical notes.

For electrons in continuous space we use integrals instead of sums. All the other coordinates are the same in the two factors of the wavefunction; only the retained coordinates $x,x'$ are independent. With $X'=(x_2,\ldots,x_N)$, and multiplying by $N$ to count all electrons, we get the **one-particle reduced density matrix** (1-RDM):

$$
\textcolor{#306c53}{\gamma(x,x')=N\int\Psi(x,X')\Psi^*(x',X')\,dX'.}
$$

Equivalently, $\hat\gamma=N\operatorname{Tr}_{2,\ldots,N}(\hat\rho)$. This is a function of two possible coordinates of one electron, not the joint distribution of two electrons. If we set $x=x'$, the product reduces to a squared amplitude; after summing spin, the density from Section 6 reappears:

$$
\textcolor{#306c53}{n(\mathbf r)=\sum_s\gamma((\mathbf r,s),(\mathbf r,s)).}
$$

So the electron density is the spin-summed position-space diagonal of the 1-RDM. The off-diagonal part keeps additional information about coherence. The two-site example compares diagonals in a localized basis; actual spatial densities of overlapping molecular orbitals need not be identical.

### What can the 1-RDM calculate?

The 1-RDM is useful because the same reduction works for *any* one-electron observable. Suppose $\hat A=\sum_i\hat a(i)$, where $\hat a(i)$ acts on electron $i$ only. Since the electrons are identical, the expectation of each term is the same. Tracing over the other coordinates and accounting for the factor $N$ gives

$$
\textcolor{#306c53}{\langle\hat A\rangle=\operatorname{Tr}(\hat\gamma\hat a).}
$$

For a local potential, the trace uses only the diagonal density, giving the integral in Section 6. The kinetic-energy operator is different: it differentiates the wavefunction. In atomic units, applying $-\nabla^2/2$ to the first spatial argument of $\gamma$ gives

$$
T_e=-\frac12\sum_s\int
\left[\nabla_{\mathbf r}^2\gamma((\mathbf r,s),(\mathbf r',s))\right]_{\mathbf r'=\mathbf r}\,d^3\mathbf r.
$$

The derivative is evaluated before setting $\mathbf r'=\mathbf r$. We therefore need information about how the 1-RDM varies off its diagonal, not just its value on the diagonal. This is one concrete reason that density matrices are useful for energy calculations.

We can also choose the basis that diagonalizes the 1-RDM itself. It is Hermitian, positive semidefinite (its expectation against any vector is nonnegative), and has trace $N$. Its eigenfunctions $\varphi_k(x)$ are called **natural spin orbitals**, and their eigenvalues $f_k$ are the natural occupation numbers:

$$
\hat\gamma|\varphi_k\rangle=f_k|\varphi_k\rangle,\qquad
\gamma(x,x')=\sum_k f_k\varphi_k(x)\varphi_k^*(x').
$$

For spin orbitals, $0\le f_k\le1$ and $\sum_kf_k=N$; for spin-summed spatial orbitals the upper bound is two. A single Slater determinant has occupations exactly zero or one in its natural spin orbital basis, so $\gamma^2=\gamma$. A correlated pure state that cannot be represented by one determinant has fractional occupations. Natural orbitals diagonalize the 1-RDM, not necessarily the Hamiltonian. The spectrum thus provides a compact way to diagnose how far a pure electronic state departs from a single determinant.

## 8. Why one-electron information is still not enough

Return to the joint probability table in Section 6. Each electron coordinate is equally likely to lie in A or B. But the two are more likely to occupy different regions than the same region. We could change their joint probabilities to $0.25$ in every cell without changing either marginal. Knowing the two separate distributions does not tell us how the electrons are correlated.

To retain information about pairs of electrons, we trace out all but two coordinates. The resulting **two-particle reduced density matrix** (2-RDM) is

$$
\Gamma(x_1,x_2;x'_1,x'_2)=N(N-1)\int\Psi(x_1,x_2,X)\Psi^*(x'_1,x'_2,X)\,dX,
$$

where $X$ collects the remaining $N-2$ coordinates. The factor $N(N-1)$ counts ordered pairs. Its diagonal, summed over the two spins, gives the pair density $n_2(\mathbf r,\mathbf r')$, whose integral is $N(N-1)$. In contrast to the two arguments of the 1-RDM, these two positions describe two distinct electrons.

The Coulomb repulsion of a pair at $\mathbf r,\mathbf r'$ is $1/|\mathbf r-\mathbf r'|$ in atomic units. Multiplying by the pair density and integrating gives

$$
\textcolor{#306c53}{V_{ee}=\frac12\iint\frac{n_2(\mathbf r,\mathbf r')}{|\mathbf r-\mathbf r'|}\,d^3\mathbf r\,d^3\mathbf r'.}
$$

The half avoids counting each pair twice. Replacing $n_2$ with a product of separate densities would discard exchange and correlation (and would require correcting the pair normalization). Just as the 1-RDM determines one-electron expectations, the 2-RDM determines two-electron expectations. For the Coulomb Hamiltonian, that is enough to calculate the interaction energy without explicitly storing the full wavefunction.

## 9. Putting everything together

We began with a molecule containing only electrons and nuclei. We can now express the energy at a fixed nuclear geometry using the representations we have built. For the electronic ground state,

$$
\textcolor{#306c53}{U_0(\mathbf R)=T_e[\gamma]+V_{en}[n;\mathbf R]+V_{ee}[n_2]+V_{nn}(\mathbf R).}
$$

The bracket notation tells us what information is used in each contribution. Electron kinetic energy uses the 1-RDM; electron–nucleus attraction uses $n$ and the nuclear coordinates; electron–electron repulsion uses the pair density; nuclear repulsion uses just the nuclear coordinates and charges. All electronic quantities refer to the same state at geometry $\mathbf R$. In particular,

$$
V_{en}=-\sum_A Z_A\int\frac{n(\mathbf r)}{|\mathbf r-\mathbf R_A|}\,d^3\mathbf r.
$$

{% include scientific-figure.html id="hierarchy-v3" kind="hierarchy-v3" src="/images/notes/quantum-mechanics-v3/hierarchy-v3.svg" title="Figure 7. The hierarchy of quantum representations." alt="The full density operator reduced to one- and two-particle density matrices and their spin-summed spatial diagonals, connected to the energy expression." caption="Mathematical relationship diagram. Partial traces discard explicit electron coordinates while retaining the relevant reduced operators; taking spin-summed spatial diagonals produces local densities. The normalization factors count electrons or ordered pairs. At fixed nuclear geometry the indicated quantities suffice to evaluate the Coulomb energy." %}

A useful distinction runs through this article: the Hamiltonian specifies the physical problem; the wavefunction describes its state; orbitals are one-electron functions for representing or analyzing it; reduced density matrices extract the information needed for particular measurements.

There is an interesting exception to the information-loss story. The Hohenberg–Kohn theorem says that, for a fixed number of interacting electrons in the usual scalar-potential ground-state setting, the exact ground-state electron density determines the external potential up to a constant and hence the nondegenerate ground state up to an overall phase. This does not contradict the A/B example, which compared different quantum states through site populations. The theorem places strong restrictions on the states being compared. Nor does it provide an explicit, practical formula for every property in terms of the density. We will revisit this subtlety in the [article on density functional theory](/notes/physics/electron-density-and-dft/).

We now have the tools to ask a more precise version of our opening question: as two atoms approach one another, how do the electronic kinetic energy, the attractions, and the repulsions change? Under what conditions does their total energy develop a stable minimum? That is the subject of the next article: [*What Is a Chemical Bond, Really?*](/notes/physics/quantum-mechanics-of-chemical-bonds/)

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

The full state has coherence between $AA$ and $BB$, but that coherence is not visible in measurements on the first subsystem alone. For electrons, the reduced operator with trace one is multiplied by $N$ to obtain the 1-RDM convention used here.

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
