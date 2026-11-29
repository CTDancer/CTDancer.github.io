---
title: "Why Do Molecules Respond Differently to Electric Fields?"
category: Physics
learning_order: 5
date: 2026-11-29
tags: [Quantum Mechanics, Linear Response, Electronic Structure, Density Functional Theory, Screening]
summary: "From geometry and chemical state to electron correlation and self-consistent screening"
figure_scripts:
  - /assets/js/qm-molecule-response-visualizations.js
---

In [Part IV](/notes/physics/electric-fields-and-electronic-response/), we learned that an electric field can redistribute electrons without changing their total number. But imagine applying the same field to two molecules, or even to the same molecule before and after twisting one of its bonds. Would their electron clouds move by the same amount?

Not necessarily. A field is an instruction to change the potential energy of electrons; it is not an instruction specifying where the electrons must go. That depends on the molecule itself. A field that readily shifts charge in one structure may barely disturb another. The same molecule can also respond much more strongly along one direction than along another.

We will use the two-site model from [Part I](/notes/physics/quantum-mechanics-of-molecules/), [Part II](/notes/physics/quantum-mechanics-of-chemical-bonds/), [Part III](/notes/physics/electron-density-and-dft/) and [Part IV](/notes/physics/electric-fields-and-electronic-response/) to see why, then return to the many-electron problem. Along the way, we will discover an important distinction between the response of the orbitals in a Kohn–Sham calculation and that of the self-consistent electron density. As in [Part IV](/notes/physics/electric-fields-and-electronic-response/), the main subject is the static electronic response at fixed nuclear geometry and electron number, around a stable, isolated ground state with a well-defined linear response. We use atomic units unless stated otherwise. The symbol $v$ denotes electron potential energy, not electric potential $\phi$; an additional electrostatic potential contributes $\delta v=-\delta\phi$.

## 1. The field is the input; the molecule determines the response

Recall the response equation from [Part IV](/notes/physics/electric-fields-and-electronic-response/):

$$
\delta n(\mathbf r)=\int\chi(\mathbf r,\mathbf r')\delta v(\mathbf r')\,d^3\mathbf r'.
\tag{1}
$$

The function $\delta v$ tells us how we perturb the system. The kernel $\chi$ tells us how that particular system reacts. For a nondegenerate electronic ground state, the static Lehmann representation is

$$
\textcolor{#306c53}{\chi(\mathbf r,\mathbf r')=-2\operatorname{Re}\sum_{m\ne0}\frac{T_m(\mathbf r)T_m^*(\mathbf r')}{\Delta E_m},\qquad \Delta E_m=E_m-E_0.}\tag{2}
$$

Here $T_m(\mathbf r)=\langle\Psi_0|\hat n(\mathbf r)|\Psi_m\rangle$ is the transition density between the ground state and the $m$-th electronic excited state. The sum includes the full excitation spectrum, including continuum contributions where needed. Each term describes a possible pattern of density redistribution. Its strength depends both on the coupling to the perturbation and on the energy required to mix the corresponding excited state into the ground state. [1]

One way to picture this is to place a weak potential perturbation near the left end of a molecule. If a transition density has appreciable amplitude at both ends, that perturbation may generate a response far from its source. If no such mode couples to the perturbation, the distant response can be small. A low excitation energy helps only if the relevant matrix elements are nonzero.

There is a useful distinction between having a permanent dipole and being polarizable. A permanent dipole measures the existing separation of charge; polarizability measures how easily an external field changes that separation. For a uniform field, the induced dipole is $\delta\boldsymbol\mu=\boldsymbol\alpha\mathbf E$ to first order. In atomic units the clamped-nuclei electronic polarizability tensor is

$$
\alpha_{ij}=2\operatorname{Re}\sum_{m\ne0}
\frac{\langle\Psi_0|\hat\mu_i|\Psi_m\rangle\langle\Psi_m|\hat\mu_j|\Psi_0\rangle}{\Delta E_m}.
\tag{3}
$$

The indices $i,j$ label Cartesian directions, and $\hat{\boldsymbol\mu}$ is the dipole operator. Because the nuclei are fixed, their contribution is constant and has no off-diagonal transition matrix element. A tensor is useful here because a field along $x$ need not produce a dipole exactly along $x$. In the principal-axis frame, the three diagonal polarizabilities measure the responses along three independent directions.

{% include scientific-figure.html id="anisotropy" kind="anisotropy" src="/images/notes/why-molecules-respond-differently/anisotropy.svg" title="Figure 1. The induced dipole can rotate away from the field." alt="Figure 1. The induced dipole can rotate away from the field." caption="An illustrative two-dimensional polarizability tensor with principal values 4 and 1 in consistent reference units. Rotate a unit field and compare its direction with the induced dipole. The ellipse is the locus of induced dipole vectors for unit fields, not a molecular shape; field and dipole arrows are shown in their respective normalized units." interactive=true label="Field direction (degrees)" progression="Parameter sweep, not physical time" %}

We now have a way to ask what makes molecules different: what changes the transition densities and excitation energies in Eq. (2)?

## 2. Geometry changes both the energy gaps and the coupling

Recall that the Hamiltonian depends explicitly on nuclear coordinates $\mathbf R=(\mathbf R_1,\ldots,\mathbf R_M)$:

$$
\hat H_e(\mathbf R)=-\frac12\sum_i\nabla_i^2-\sum_{i,A}\frac{Z_A}{|\mathbf r_i-\mathbf R_A|}+\sum_{i<j}\frac1{|\mathbf r_i-\mathbf r_j|}.
$$

Moving a nucleus changes the attractive potential experienced by all electrons. Solving this new Hamiltonian can give different wavefunctions, transition densities and excitation energies, even if the electron number has not changed. Thus the response kernel is more accurately written as

$$
\textcolor{#306c53}{\chi(\mathbf r,\mathbf r';\mathbf R)=-2\operatorname{Re}\sum_{m\ne0}\frac{T_m(\mathbf r;\mathbf R)T_m^*(\mathbf r';\mathbf R)}{\Delta E_m(\mathbf R)}.}\tag{4}
$$

An intuitive example is the torsion of two neighboring conjugated groups. Their local $p$ orbitals can overlap well when aligned; twisting the groups changes their orientation and usually changes the effective coupling between them. But does stronger coupling always mean a stronger electronic response? Our familiar two-site Hamiltonian gives a surprisingly informative answer.

Let $|A\rangle$ and $|B\rangle$ be orthonormal localized orbitals. The one-electron Hamiltonian is

$$
H(\Delta,t)=\begin{pmatrix}\Delta/2&-t\\-t&-\Delta/2\end{pmatrix},\qquad t>0.
$$

The parameter $t$ measures hopping (Hamiltonian coupling) between the sites. The energy difference $\Delta$ describes how much less favorable site A is than site B. Neither parameter is a field by itself. They describe the reference electronic system; a further applied potential can change $\Delta$ by a small amount $\delta\Delta$. For a simple two-orbital torsion model one may approximate $t(\theta)=t_0\cos\theta$ between 0 and 90 degrees, with $\theta$ the relative angle between orbital axes. Real molecules need not obey this formula: other orbitals, through-bond coupling and changing site energies can all matter.

{% include scientific-figure.html id="torsion" kind="torsion" src="/images/notes/why-molecules-respond-differently/torsion.svg" title="Figure 2. Relative orbital orientation changes hopping." alt="Figure 2. Relative orbital orientation changes hopping." caption="An end-on schematic of two neighboring p orbitals, with solid lobes for A and dashed outlines for B. Blue and rose denote positive and negative wavefunction amplitudes, not charge. The projected axes motivate the idealized cosine dependence; orbital overlap and Hamiltonian hopping are different quantities." %}

From [Part III](/notes/physics/electron-density-and-dft/), the ground-state population difference $q=n_A-n_B$ and the energy gap are

$$
q=-\frac{\Delta}{\Omega},\qquad \Omega=\sqrt{\Delta^2+4t^2}.
$$

Differentiating the population difference with respect to a further potential difference gives the response in this particular channel:

$$
\textcolor{#306c53}{\kappa=\frac{\partial q}{\partial\Delta}=-\frac{4t^2}{(\Delta^2+4t^2)^{3/2}}.}\tag{5}
$$

It is negative because raising the energy of site A relative to B shifts population toward B. The units of $\kappa$ are inverse energy. It is not quite an element of the density response matrix: $q$ is a difference of two populations, and $\Delta$ changes both site energies. In fact, the off-diagonal site response $\chi_{AB}$ is $-\kappa/2$.

We can also obtain this result using Eq. (2). The magnitudes of the two site transition densities are $|T_1(A)|=|T_1(B)|=t/\Omega$, and they have opposite signs in a real representation. The associated matrix is

$$
\chi=\frac{2t^2}{\Omega^3}\begin{pmatrix}-1&1\\1&-1\end{pmatrix}.
$$

This shows exactly where orbital coupling enters the Lehmann expression: it determines the shapes and mixing of the eigenstates, and thereby the transition density, as well as the energy gap. Orbital overlap is not the same mathematical object as $t$; it is possible for two orthogonal orbitals to have nonzero Hamiltonian coupling.

{% include scientific-figure.html id="coupling-response" kind="coupling-response" src="/images/notes/why-molecules-respond-differently/coupling-response.svg" title="Figure 3. Coupling and the gap compete." alt="Figure 3. Coupling and the gap compete." caption="Exact one-electron dimer susceptibility in a fixed reference energy unit E*. Two fixed comparison curves use site-energy differences 0 and 1.2; the selected green curve starts at 0.6 and can be varied independently. Sweep the hopping to see the gap, squared transition density and response change together. Open circles mark maxima when they lie within the plotted domain. The symmetric divergent limit is excluded; near degeneracy the linear-response window shrinks. The GIF holds the selected bias at 0.6." interactive=true label="Hopping t/E*" progression="Parameter sweep, not physical time" gif="/images/notes/why-molecules-respond-differently/coupling-response-sweep.gif" %}

Consider two limits. If $\Delta\ne0$ and $t$ approaches zero, the electron is localized on the lower-energy site. A small change of the energy difference does not mix the sites effectively, so $|\kappa|$ approaches zero. For very large $t$, the gap grows and the response decreases again. For fixed nonzero $\Delta$, the maximum lies at $t=|\Delta|/\sqrt2$.

If instead $\Delta=0$, Eq. (5) reduces to $\kappa=-1/(2t)$: weakening the coupling actually makes the infinitesimal response stronger. The energy splitting collapses while the site transition density remains finite. This does not mean an infinitely large physical charge transfer is possible. Near degeneracy, the range of perturbations over which linear response is accurate shrinks. At $t=\Delta=0$ there is no unique ground state in this model, so the nondegenerate formula cannot be used.

The lesson is not that twisting a molecule always increases or decreases polarizability. Rather, changes in geometry modify two competing ingredients: the available response patterns and their energy costs. Even a very simple model can exhibit both trends.

## 3. Protonation, oxidation and spin: changing the electronic problem

So far we have moved nuclei without changing their number or charge. Chemical changes can alter the Hamiltonian more fundamentally.

Consider the ground state of a hydrogen-like ion: a nucleus of charge $Z$ with one electron. Its Hamiltonian is $-\nabla^2/2-Z/r$. The electron is more tightly confined as $Z$ increases. In the nonrelativistic, clamped-nucleus model the static dipole polarizability is exactly

$$
\alpha(Z)=\frac{9}{2Z^4}.
\tag{6}
$$

Why the fourth power? Rescaling the coordinate as $\mathbf x=Z\mathbf r$ makes the Hamiltonian $Z^2$ times the hydrogen Hamiltonian. Excitation energies therefore scale as $Z^2$, while dipole matrix elements scale as $1/Z$. Their squares divided by the gap scale as $Z^{-4}$, as Eq. (3) predicts. Hydrogen has a polarizability of 4.5 atomic units; singly ionized helium has only $4.5/16=0.28125$. These are idealized nonrelativistic values, not experimental values including finite nuclear mass. [2]

{% include scientific-figure.html id="hydrogenic" kind="hydrogenic" src="/images/notes/why-molecules-respond-differently/hydrogenic.svg" title="Figure 4. Nuclear attraction changes the response." alt="Figure 4. Nuclear attraction changes the response." caption="Exact normalized hydrogenic radial probability densities for Z = 1, 2, 3, with the most probable radii marked. The right-hand bars show exact nonrelativistic clamped-nucleus polarizabilities in atomic units. The scaling illustrates the competition between dipole matrix elements and excitation gaps, not a universal rule for molecular protonation." %}

This example shows how changing nuclear attraction alone can reshape response. Protonation is a molecular version of changing the nuclear potential, although it is more complicated than changing the charge at the center of a hydrogen atom. For instance, a carboxylate group can gain a proton:

$$
\mathrm{R{-}COO^-+H^+\longrightarrow R{-}COOH}.
$$

If we describe the isolated molecule before and after protonation, the additional proton contributes an attractive potential $-1/|\mathbf r-\mathbf R_H|$ to every electron, where $\mathbf R_H$ is the new proton position. The electron number stays the same, but the total molecular charge changes. In the symmetric carboxylate group, the two oxygen atoms can be equivalent; adding a proton to one oxygen breaks that equivalence. The electronic orbitals, densities and excitation spectrum generally reorganize, and the nuclei may relax to a new geometry. Consequently, both the reference density $n_0$ and the response $\chi$ may change. There is no universal rule that protonation increases or decreases polarizability.

Oxidation and reduction can change the electronic problem without adding or removing nuclei. Removing an electron from a molecule changes $N$ and the number of electrons that interact with each other. A different orbital occupation and a different many-electron spectrum follow. In a larger system, an electron can instead move from one molecular group to another while the total $N$ remains fixed. The local oxidation states may change even though the Hamiltonian acts in the same total electron-number sector. Formal oxidation state is a chemical electron-counting convention, not an exact measurement of the charge density around an atom. [3]

Spin matters as well. A closed-shell singlet has paired electrons; an open-shell state may have unpaired electrons and different spin coupling. Two states with the same nuclear geometry and electron number can have very different spectra. In a spin-independent Hamiltonian, the ordinary electrostatic density operator does not connect states of different total spin. A low-energy triplet, for instance, does not by itself enhance the spin-singlet ground-state density response. Spin–orbit coupling can relax such restrictions, but it lies outside the nonrelativistic scalar model used here. Degenerate ground states, spin crossings and electronic excited-state responses require special treatment rather than an automatic application of Eq. (2).

These distinctions can be summarized by giving the reference system a label $\mathcal S$, specifying nuclear charges and coordinates, electron number, reference environment, and the electronic state or spin sector under consideration. For a well-defined linear response around that reference,

$$
n(\mathbf r;\mathcal S,\delta v)=n_0(\mathbf r;\mathcal S)+\int\chi_{\mathcal S}(\mathbf r,\mathbf r')\delta v(\mathbf r')d^3\mathbf r'+O(\delta v^2).
\tag{7}
$$

The first term is the density before applying the additional perturbation. The second is the change induced by it. Changing chemical state is not generally a small perturbation, and should not be confused with the second term. In particular, if a subsystem gains an electron from its environment, its integrated density changes; the fixed-$N$ response of an isolated molecule does not describe that process by itself.

## 4. The same electron density can have a different response

[Part III](/notes/physics/electron-density-and-dft/) introduced a two-electron model in which both sites have one electron on average, even as the strength of electron repulsion changes. This provides an instructive test of Eq. (2). Can two systems with the same site populations respond differently to a field? Yes, if the underlying interaction differs.

In the Hubbard dimer, two electrons can move between sites A and B, and placing both electrons on the same site costs an energy $U\ge0$. The hopping is still $t$. We can write the Hamiltonian as

$$
\hat H=-t\sum_{s=\uparrow,\downarrow}(\hat a^\dagger_{As}\hat a_{Bs}+\hat a^\dagger_{Bs}\hat a_{As})+U\sum_{i=A,B}\hat n_{i\uparrow}\hat n_{i\downarrow}+\frac{\Delta}{2}(\hat n_A-\hat n_B).
$$

The creation and annihilation operators move electrons between the two orbitals, while the number operators count electrons of a specified spin. The last term is the potential difference. If $\Delta=0$, symmetry gives $n_A=n_B=1$ for all $U/t$ at finite $t$. But when $U$ becomes large, moving charge from one site to the other costs energy because that motion can produce double occupation.

To see how the response changes, consider three two-electron singlet configurations: $|S\rangle$ has one electron on each site, while $|D_A\rangle$ and $|D_B\rangle$ have both electrons on A or B. Define $|D_\pm\rangle=(|D_A\rangle\pm|D_B\rangle)/\sqrt2$. At $\Delta=0$ the ground state is a mixture of $|S\rangle$ and $|D_+\rangle$. Let $w$ be its probability of double occupation. The exact model gives [4]

$$
w=\frac12\left(1-\frac{U}{\sqrt{U^2+16t^2}}\right),\qquad E_0=\frac{U-\sqrt{U^2+16t^2}}2.
$$

The difference operator $\hat Q=\hat n_A-\hat n_B$ maps $|D_+\rangle$ to $2|D_-\rangle$ and annihilates $|S\rangle$. Therefore its only ground-state coupling relevant to the symmetric dimer's charge response is to $|D_-\rangle$, whose energy is $U$. Applying the Lehmann formula to $\delta\hat H=\delta\Delta\,\hat Q/2$ gives

$$
\textcolor{#306c53}{\kappa_U=\left.\frac{\partial\langle\hat Q\rangle}{\partial\Delta}\right|_{\Delta=0}=-\frac{4w}{U-E_0}.}\tag{8}
$$

At $U=0$, $\kappa_U=-1/t$ (twice the one-electron result at $\Delta=0$). As $U$ grows, the magnitude drops because both the double-occupation weight and the accessible charge-transfer response decrease. For $U\gg t$, $|\kappa_U|\sim16t^2/U^3$. A nearly gapless spin excitation can coexist with a small charge response because the scalar charge operator cannot couple the singlet to the triplet.

{% include scientific-figure.html id="hubbard-response" kind="hubbard-response" src="/images/notes/why-molecules-respond-differently/hubbard-response.svg" title="Figure 5. The density can stay fixed as correlation suppresses response." alt="Figure 5. The density can stay fixed as correlation suppresses response." caption="Exact symmetric two-electron Hubbard dimer with t as the energy unit. Both site populations remain one; the singlet configuration weights, double-occupation probability, accessible charge gap and interacting susceptibility change with U/t. The bare KS reference susceptibility has constant magnitude 1/t. The charge operator cannot couple the singlet to a triplet in the scalar spin-independent model. These are analytic lattice-model results." interactive=true label="On-site repulsion U/t" progression="Parameter sweep, not physical time" %}

This is not a counterexample to the Hohenberg–Kohn theorem. That theorem assumes a fixed electron–electron interaction. Here we deliberately change $U$. The symmetric site populations alone do not tell us which interaction the model has. Even at fixed interaction, an approximate density or just a few atomic populations is not the exact, full ground-state density assumed by the continuum theorem. The example explains why predicting response from an orbital picture without accounting for electron repulsion and correlation can be misleading.

## 5. Why the effective potential changes when electrons move

The Lehmann representation gives the response of the full interacting quantum system. But directly calculating all of its many-electron excited states is expensive. Can we use the Kohn–Sham orbitals from [Part III](/notes/physics/electron-density-and-dft/) instead?

Recall the Kohn–Sham equation for a local scalar potential:

$$
\left[-\frac12\nabla^2+v_{\mathrm{KS}}[n](\mathbf r)\right]\varphi_p(\mathbf r)=\epsilon_p\varphi_p(\mathbf r),
$$

where

$$
v_{\mathrm{KS}}[n]=v_{\mathrm{ext}}+v_{\mathrm H}[n]+v_{\mathrm{xc}}[n].\tag{9}
$$

The external term contains the nuclear attraction and the applied environment. The Hartree term describes the classical repulsion associated with the electron density, and the exchange–correlation term corrects the noninteracting description. The orbitals are chosen so that their occupied density equals that of the interacting ground state when the exact functional is used and a suitable local Kohn–Sham representation exists. [5]

Imagine now that an applied perturbation pushes extra electronic density toward one end of the molecule. Those electrons create a new electrostatic potential. Consequently, the orbitals elsewhere experience a different potential from the one we initially applied. That new potential can redistribute the density again.

{% include scientific-figure.html id="feedback" kind="feedback" src="/images/notes/why-molecules-respond-differently/feedback.svg" title="Figure 6. Self-consistency of the linear response." alt="Figure 6. Self-consistency of the linear response." caption="The external perturbation and induced Hartree and exchange–correlation potential together determine the effective perturbation. The bare orbital response gives a density change, which in turn determines the induced potential. The arrows denote algebraic dependencies, not electronic time evolution." %}

We can calculate the first-order change of each term of Eq. (9). Start with the Hartree potential,

$$
v_{\mathrm H}[n](\mathbf r)=\int\frac{n(\mathbf r')}{|\mathbf r-\mathbf r'|}\,d^3\mathbf r'.
$$

It is linear in the density, so its change is exactly

$$
\delta v_{\mathrm H}(\mathbf r)=\int v_c(\mathbf r,\mathbf r')\delta n(\mathbf r')\,d^3\mathbf r',\qquad v_c(\mathbf r,\mathbf r')=\frac1{|\mathbf r-\mathbf r'|}.
$$

Here $v_c$ is the Coulomb kernel: it describes the potential-energy change at one position due to a unit electron density change at another. Unlike Hartree, the exchange–correlation potential is generally a nonlinear functional of the density. To first order around the reference density $n_0$, define its derivative

$$
f_{\mathrm{xc}}(\mathbf r,\mathbf r')=\left.\frac{\delta v_{\mathrm{xc}}(\mathbf r)}{\delta n(\mathbf r')}\right|_{n_0}.
$$

This is the static exchange–correlation kernel. It measures how the quantum-mechanical correction to the effective potential changes in response to density redistribution. Combining the three terms gives

$$
\textcolor{#306c53}{\delta v_{\mathrm{KS}}=\delta v_{\mathrm{ext}}+(v_c+f_{\mathrm{xc}})\delta n.}\tag{10}
$$

We use operator notation in this equation: a kernel acting on a function denotes integration over the shared spatial coordinate, as in Eq. (1). The effective potential is not itself a literal electrostatic potential: $v_{\mathrm{xc}}$ also encodes nonclassical effects.

## 6. The response of independent orbitals is not the response of the molecule

If we temporarily treat the effective Kohn–Sham potential as a prescribed function, its orbitals form an independent-electron problem. We can calculate their response using the same perturbation theory as in [Part IV](/notes/physics/electric-fields-and-electronic-response/). A one-electron perturbation mixes each occupied spin orbital $i$ with unoccupied spin orbitals $a$. Contributions from rotations within the occupied subspace cancel in the total density. With fixed integer occupations and a gap, we obtain

$$
\chi_s(\mathbf r,\mathbf r')=-2\operatorname{Re}\sum_{i\in\mathrm{occ}}\sum_{a\in\mathrm{virt}}
\frac{T_{ia}(\mathbf r)T_{ia}^*(\mathbf r')}{\epsilon_a-\epsilon_i},\qquad
T_{ia}(\mathbf r)=\sum_s\varphi_i^*(\mathbf r,s)\varphi_a(\mathbf r,s).
\tag{11}
$$

We sum over spin orbitals, each occupied once; a closed-shell spatial-orbital formula has an additional factor of two. The subscript $s$ indicates a noninteracting system. This looks like Eq. (2), but $\epsilon_a-\epsilon_i$ is now a Kohn–Sham orbital-energy difference rather than a true many-electron excitation energy. The two are not generally equal. The independent-electron response describes the change due to a prescribed effective potential, not yet to the applied external potential.

By definition, $\delta n=\chi_s\delta v_{\mathrm{KS}}$. Substitute Eq. (10):

$$
\delta n=\chi_s\delta v_{\mathrm{ext}}+\chi_s(v_c+f_{\mathrm{xc}})\delta n.
$$

But the response to the external perturbation is $\delta n=\chi\delta v_{\mathrm{ext}}$. Since the equation holds for arbitrary allowed small perturbations, we arrive at

$$
\textcolor{#306c53}{\chi=\chi_s+\chi_s(v_c+f_{\mathrm{xc}})\chi.}\tag{12}
$$

This is the static **Dyson-like response equation** of Kohn–Sham DFT. [1,6] Its first term is the bare independent-orbital response. The second accounts for the potential generated by the induced density and the response to that potential. For a differentiable exact functional and a suitable differentiable Kohn–Sham mapping, this is an exact relation for the static density response. In practical calculations, the functional and its kernel are approximated. Equation (12) is not an assertion that the physical electrons are independent.

If we write $K=v_c+f_{\mathrm{xc}}$, then formally

$$
\chi=(I-\chi_sK)^{-1}\chi_s.\tag{13}
$$

Here $I$ is the identity operator. The inverse is taken on the admissible response space where it exists; constant shifts of the scalar potential do not change a fixed-$N$ density. On a nonsingular projected space, the equivalent inverse relation is $\chi^{-1}=\chi_s^{-1}-K$. We must not invert a density response matrix blindly: the constant-potential null direction and potentially other null modes must be removed or handled explicitly.

## 7. Screening: why the induced potential can oppose the applied one

The operator equation becomes easier to understand if we look at one charge redistribution channel. Write $q$ for a population difference, $\kappa_s=-a$ ($a>0$) for the independent-particle susceptibility, and $k\,\delta q$ for the change of effective potential difference created by that redistribution. Then

$$
\delta q=-a(\delta\Delta+k\,\delta q),\qquad
\textcolor{#306c53}{\kappa=\frac{\delta q}{\delta\Delta}=-\frac{a}{1+ak}.}\tag{14}
$$

If $k>0$, transferring electrons onto one site makes that site less favorable relative to the other. The induced potential partly opposes the original perturbation, so the actual redistribution is smaller. This is the basic idea of electronic screening. The self-consistent field is not obtained by simply adding a fixed correction to the applied field; it depends on the density that the field itself creates.

{% include scientific-figure.html id="screening" kind="screening" src="/images/notes/why-molecules-respond-differently/screening.svg" title="Figure 7. Screening and enhancement are two sides of feedback." alt="Figure 7. Screening and enhancement are two sides of feedback." caption="The scalar response ratio is 1/(1+ak). The right-hand panel gives the corresponding local quadratic energy model with a = 1/E* and an applied site-energy difference of 0.12 E*. The green marker is the self-consistent minimum; the blue marker is the bare minimum. The slider and GIF stay on the stable branch, away from the pole. The curves compare static model parameters, not physical time." interactive=true label="Dimensionless feedback stiffness ak" progression="Parameter sweep, not physical time" gif="/images/notes/why-molecules-respond-differently/screening-sweep.gif" %}

The Hartree kernel is positive in the Coulomb quadratic form, so by itself it penalizes charge redistribution. Neglecting $f_{\mathrm{xc}}$ gives the direct random-phase approximation (RPA) for the response of a chosen independent-electron reference. The full exchange–correlation kernel need not be positive; it may enhance or suppress responses and couples different redistribution patterns. A near-zero eigenvalue of $I-\chi_sK$ signals possible strong response or a loss of stability of the reference, not a guarantee of infinite physical polarization. Near such a point, checking nonlinear behavior and the reference state is essential.

A particularly revealing limit is the one-electron system. There is no other electron to repel it. Nevertheless, the Hartree functional in Kohn–Sham DFT formally assigns it a self-repulsion energy. For the exact one-electron functional $E_{\mathrm{xc}}=-E_{\mathrm H}$; the variations of the two potentials cancel along number-conserving density changes. [7] Therefore the net kernel in this subspace vanishes and $\chi=\chi_s$. Hartree-only screening would incorrectly make the single electron respond to its own charge cloud.

Return also to the symmetric Hubbard dimer. The two-site Kohn–Sham reference with the same hopping and density has $\kappa_s=-1/t$ for every $U$. Its independent-electron response therefore never sees the suppression in Eq. (8). The exact derivative $k_{\mathrm{Hxc}}=d\Delta_{\mathrm{Hxc}}/dq$ of the Hartree–exchange–correlation potential difference must satisfy

$$
k_{\mathrm{Hxc}}=\frac1{\kappa_s}-\frac1{\kappa_U}=-t+\frac{U-E_0}{4w}.
$$

At $U=0$, this correction is zero; for strong repulsion it becomes large and positive. The reference density is correct all along, but the interaction correction is essential to its response. This is an explicit example of the difference between matching a value and matching its derivative.

## 8. How is the response calculated in practice?

A straightforward method does not require evaluating any excited states. Start with a converged electronic calculation at fixed nuclear geometry. Choose a spatial potential pattern $b(\mathbf r)$ and add it with small positive and negative coefficients $\pm\eta$. Solve the electronic problem again for each potential. The central finite difference is

$$
\textcolor{#306c53}{\frac{n[v_0+\eta b](\mathbf r)-n[v_0-\eta b](\mathbf r)}{2\eta}\approx\int\chi(\mathbf r,\mathbf r')b(\mathbf r')\,d^3\mathbf r'.}\tag{15}
$$

When the ground-state density is smooth in $\eta$, the truncation error is of order $\eta^2$. The difference gives the response to one pattern, not the entire kernel. Three uniform field directions can give the clamped-nuclei dipole polarizability tensor, but cannot determine the full spatial density response. One must sample additional independent perturbations to explore nonuniform responses. The two calculations should be converged tightly enough to resolve their small difference, and use the same geometry, basis, electron count and electronic branch. Taking $\eta$ smaller indefinitely can amplify numerical noise. A sequence of perturbation magnitudes is a simple way to check the usable linear regime.

{% include scientific-figure.html id="finite-field-response" kind="finite-field-response" src="/images/notes/why-molecules-respond-differently/finite-field-response.svg" title="Figure 8. Finite differences trade truncation error against noise." alt="Figure 8. Finite differences trade truncation error against noise." caption="The exact one-electron dimer at zero reference bias gives an analytic tangent and a central secant for a finite perturbation. The log-log panel compares the actual truncation error against an illustrative error bound from assumed population-difference uncertainty of 10⁻⁶ in each calculation. The sum is an upper bound, not measured DFT convergence data. Each perturbation probes one direction of the response kernel." %}

The same idea can be implemented without separate finite-field calculations. Instead of explicitly summing over unoccupied states in Eq. (11), one solves a linear equation for the first-order change of each occupied orbital. This is the Sternheimer or coupled-perturbed Kohn–Sham approach. It must include the induced Hartree and exchange–correlation potential for a self-consistent response. Density-functional perturbation theory uses this strategy to compute many response properties, including responses to fields and nuclear displacements. [8] Optional Note C explains the linear equation.

| Approach | What is calculated? | Main consideration |
|---|---|---|
| Interacting sum over states | Excitation energies and transition densities | Direct physical interpretation; many-electron spectrum is costly |
| Finite-field electronic structure | Differences of converged densities or dipoles | Simple, flexible; test field size and numerical precision |
| Coupled-perturbed KS / Sternheimer | First-order self-consistent orbital changes | Avoids explicit virtual-state sum; depends on functional and convergence |
| Linear-response TDDFT | Frequency-dependent response, including its static limit where regular | Excitations and optical response; depends on the chosen kernel |

The last row generalizes the static equations to time-dependent perturbations. An oscillating field can couple to resonances; its response need not resemble the zero-frequency response. That is a separate topic from the equilibrium electronic response developed here.

We should also be careful about what is held fixed. If nuclei are allowed to move in a static field, the induced dipole includes both the electronic redistribution and the change of molecular geometry. At finite temperature, changes in the distribution of conformations or molecular orientations can contribute as well. These additional effects are not contained in the clamped-nuclei $\chi$. To understand them, we need to ask how electronic structure determines the forces on nuclei.

## 9. What actually determines a molecule's response?

We can now answer the question that opened the article. The response to a field is determined by the reference electronic system, not by field strength alone. Nuclear geometry and chemical state change the spectrum and the transition densities; electron interactions change the available charge redistribution patterns; self-consistent screening determines how independent-orbital responses combine with the induced potential. A permanent charge distribution or an orbital-energy gap, taken alone, cannot capture all of this information.

So far we have kept nuclear coordinates fixed even when the electrons polarize. But the electrons attract the nuclei, and changing the electron density changes that attraction. In [Part VI](/notes/physics/electrons-and-nuclear-forces/), we will use the Hellmann–Feynman theorem to find out exactly how this happens, and connect the response theory developed here to forces and molecular energy landscapes.

## Optional mathematical notes

<details markdown="1">
<summary>Note A — Deriving the two-site transition density and its maximum</summary>

The eigenvalues of $H(\Delta,t)$ are $\pm\Omega/2$. Write $\cos\beta=\Delta/\Omega$, $\sin\beta=2t/\Omega$. Real normalized eigenvectors may be chosen as $|g\rangle=(\sin(\beta/2),\cos(\beta/2))^{\mathsf T}$ and $|e\rangle=(\cos(\beta/2),-\sin(\beta/2))^{\mathsf T}$. Then $\langle g|\hat n_A|e\rangle=\sin\beta/2=t/\Omega$ and $T_1(B)=-T_1(A)$. Inserting these into Eq. (2) gives the site matrix in Section 2. For $\delta\mathbf v=(\delta\Delta/2,-\delta\Delta/2)^{\mathsf T}$, the change in $q$ is $(1,-1)\chi\,\delta\mathbf v$, giving Eq. (5). For fixed $\Delta\ne0$,

$$
\frac{d|\kappa|}{dt}=\frac{8t(\Delta^2-2t^2)}{(\Delta^2+4t^2)^{5/2}},
$$

so the maximum occurs at $t=|\Delta|/\sqrt2$. This is a one-electron site-population response; a physical dipole polarizability also depends on the site separation and on any intra-site polarization omitted from the model.

</details>

<details markdown="1">
<summary>Note B — Exact Hubbard dimer charge response</summary>

In the singlet basis $(|S\rangle,|D_+\rangle,|D_-\rangle)$, choose phases such that the Hamiltonian is

$$
H=\begin{pmatrix}0&-2t&0\\-2t&U&\Delta\\0&\Delta&U\end{pmatrix}.
$$

At $\Delta=0$, diagonalizing its upper $2\times2$ block gives $E_0=(U-\sqrt{U^2+16t^2})/2$. The squared $|D_+\rangle$ coefficient is $w=(1-U/\sqrt{U^2+16t^2})/2$. Equivalently, the derivative $dE_0/dU$ gives the double occupation. In this basis the only nonzero entries of $Q$ are $Q_{23}=Q_{32}=2$. Thus $|\langle D_-|Q|g\rangle|^2=4w$, and applying first-order perturbation theory to $\delta\Delta Q/2$ gives $\delta q=-4w\,\delta\Delta/(U-E_0)$. For large $U/t$, $w\sim4t^2/U^2$ and $U-E_0\sim U$. These yield the asymptotic expression in Section 4. This result is for finite $t$, fixed two-electron number, and the singlet ground state of the specified model.

</details>

<details markdown="1">
<summary>Note C — From an orbital sum to the Sternheimer equation</summary>

Differentiate the unperturbed eigenvalue equation $\hat h_s|i\rangle=\epsilon_i|i\rangle$ to first order:

$$
(\hat h_s-\epsilon_i)|\delta i\rangle=-(\delta v_{\mathrm{KS}}-\delta\epsilon_i)|i\rangle.
$$

Let $P_{\mathrm{virt}}=I-\sum_{j\in\mathrm{occ}}|j\rangle\langle j|$ project onto the unoccupied space. Only the occupied–unoccupied part of the orbital change is needed to compute the first-order density; occupied rotations leave it invariant. In that gauge,

$$
(\hat h_s-\epsilon_i)|\delta i\rangle=-P_{\mathrm{virt}}\delta v_{\mathrm{KS}}|i\rangle,\qquad
\delta n(\mathbf r)=2\operatorname{Re}\sum_{i\in\mathrm{occ},s}\varphi_i^*(\mathbf r,s)\delta\varphi_i(\mathbf r,s).
$$

Expanding $|\delta i\rangle$ in virtual eigenstates recovers Eq. (11), so solving the linear equation avoids explicitly enumerating them. The right-hand side still depends on $\delta n$ through Eq. (10); the equations must be solved together. Degenerate, fractionally occupied or metallic references require an appropriate extension to account for occupation changes.

</details>

<details markdown="1">
<summary>Note D — A second view of screening from density-functional curvature</summary>

Recall the density variational principle in [Part III](/notes/physics/electron-density-and-dft/): $E_v[n]=F[n]+\int vn$, with $F[n]=T_s[n]+E_H[n]+E_{xc}[n]$. At a differentiable constrained minimum, $\delta F/\delta n+v=\mu$, where $\mu$ enforces fixed electron number. Linearizing this condition gives $F''\delta n+\delta v=\delta\mu$. Project out the constant-potential direction and restrict to the number-conserving, invertible response subspace. There, $\chi=-(F'')^{-1}$ and $\chi_s=-(T_s'')^{-1}$. Since $F''=T_s''+v_c+f_{xc}$, we recover $\chi^{-1}=\chi_s^{-1}-(v_c+f_{xc})$. This explains the screening relation as a statement about the curvature of the ground-state energy functional. The derivation is formal and assumes the functional derivatives and projected inverses exist; singular response modes require separate treatment.

</details>

## Further reading

[1] C. A. Ullrich, [Time-Dependent Density-Functional Theory: Concepts and Applications, Chapter 7 — The formal framework of linear-response TDDFT](https://doi.org/10.1093/acprof:oso/9780199563029.003.0007), Oxford University Press (2012). Many-electron response, spectral representations and the Kohn–Sham response equation.

[2] P. Schwerdtfeger and J. K. Nagle, [2018 Table of static dipole polarizabilities of the neutral elements in the periodic table](https://doi.org/10.1080/00268976.2018.1535143), *Molecular Physics* **117**, 1200–1225 (2019). Includes hydrogenic scaling and corrections to the nonrelativistic result.

[3] IUPAC, [Oxidation state](https://goldbook.iupac.org/terms/view/O04365), *Compendium of Chemical Terminology (Gold Book)*. Formal oxidation-state definition.

[4] D. J. Carrascal, J. Ferrer, J. C. Smith and K. Burke, [The Hubbard dimer: a density functional case study of a many-body problem](https://doi.org/10.1088/0953-8984/27/39/393001), *Journal of Physics: Condensed Matter* **27**, 393001 (2015). The exact dimer and its Kohn–Sham representation.

[5] W. Kohn and L. J. Sham, [Self-consistent equations including exchange and correlation effects](https://doi.org/10.1103/PhysRev.140.A1133), *Physical Review* **140**, A1133–A1138 (1965). Original Kohn–Sham construction.

[6] K. Burke and friends, [The ABC of DFT](https://www.chem.uci.edu/~kieron/dft/teaching/lausanne/ABCDFT.pdf), section 23. An accessible treatment of the independent-particle and interacting response equations.

[7] T. Schmidt, E. Kraisler, L. Kronik and S. Kümmel, [One-electron self-interaction and the asymptotics of the Kohn–Sham potential: an impaired relation](https://doi.org/10.1039/C3CP55433C), *Physical Chemistry Chemical Physics* **16**, 14357–14367 (2014). Exact cancellation of one-electron Hartree self-interaction and challenges for approximate functionals.

[8] S. Baroni, S. de Gironcoli, A. Dal Corso and P. Giannozzi, [Phonons and related crystal properties from density-functional perturbation theory](https://doi.org/10.1103/RevModPhys.73.515), *Reviews of Modern Physics* **73**, 515–562 (2001). A foundational review of self-consistent perturbation equations and their applications.
