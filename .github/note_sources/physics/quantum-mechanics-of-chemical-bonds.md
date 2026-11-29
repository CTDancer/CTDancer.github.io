---
title: "What Is a Chemical Bond, Really?"
category: Physics
learning_order: 2
date: 2026-11-29
tags: [Quantum Mechanics, Quantum Chemistry, Chemical Bonding, Electronic Structure]
summary: "How electronic structure gives rise to bonding, bond strength, and chemical reactions"
figure_scripts:
  - /assets/js/qm-bond-visualizations.js
---

Two protons repel each other. Yet if we bring them together with just one electron, they can form a stable molecule: the hydrogen molecular ion, $\mathrm{H}_2^+$. Add another electron and we obtain ordinary hydrogen, $\mathrm{H}_2$. Why does this work? And what makes a bond in one molecule harder to break than a bond in another?

In [Part I](https://ctdancer.github.io/notes/physics/quantum-mechanics-of-molecules/), we learned how to describe electrons using wavefunctions, orbitals, and density matrices. Now we will use those objects to understand a chemical bond. The same small hydrogen systems will take us from quantum interference to molecular energy, and eventually to the distinction between breaking a bond and carrying out a chemical reaction.

We use atomic units ($\hbar=m_e=e=4\pi\varepsilon_0=1$) unless stated otherwise. A few longer calculations are available in the optional notes.

## 1. Why do atoms stay together?

Imagine fixing two protons at positions $\mathbf R_A$ and $\mathbf R_B$, separated by a distance $R=|\mathbf R_A-\mathbf R_B|$. An electron can move around both of them. Write $r_A=|\mathbf r-\mathbf R_A|$ and $r_B=|\mathbf r-\mathbf R_B|$ for its distances from the two nuclei. The Hamiltonian of this clamped-nuclei system is

$$
\hat H(R)=-\frac12\nabla^2-\frac1{r_A}-\frac1{r_B}+\frac1R.
$$

There is no term for a bond. The first term is the electron’s kinetic energy, the next two are its attractions to the protons, and the final term accounts for repulsion between the protons. At every distance $R$, we can solve the Schrödinger equation for the lowest electronic state and evaluate the total energy $U(R)$. This is the Born–Oppenheimer potential energy curve introduced in [Part I](/notes/physics/quantum-mechanics-of-molecules/).

When the nuclei are infinitely far apart, the lowest-energy arrangement is a hydrogen atom and a bare proton, with total energy $-0.5$ hartree. If there is a finite distance at which $U(R)$ is lower than this separated limit, the system can be energetically bound. If we compress it far enough, the nuclear repulsion eventually becomes enormous. Between these extremes there may be an energy minimum, an equilibrium separation at which neither stretching nor compression lowers the energy.

Notice that this gives us a way to test whether a bond exists without assuming that electrons are shared, drawing a line between atoms, or assigning a bond order. We can calculate the energy of the system with and without the connection. For the simplest diatomic case, the depth of the minimum measures how favorable the connection is. In larger molecules, individual connections are not always separable in this way, and some bonds are only metastable rather than stable against every possible rearrangement. But the same energy-landscape perspective applies.

What happens to the electron as we bring the protons together? That is where the quantum part of bonding becomes visible.

## 2. How can one electron hold two nuclei together?

### From interference to an energy difference

Recall the hydrogen $1s$ orbital from [Part I](/notes/physics/quantum-mechanics-of-molecules/): $\phi(\mathbf r)=\pi^{-1/2}e^{-r}$, where the nucleus is at the origin. Place one copy, $\phi_A$, on the first proton and another, $\phi_B$, on the second. At large separations they hardly overlap. At smaller separations, both functions have nonzero amplitudes in the space between the nuclei.

There are two especially simple ways to combine them: add them or subtract them. For real, normalized hydrogen orbitals, define their overlap $S=\langle\phi_A|\phi_B\rangle$. The normalized combinations are

$$
\psi_+=\frac{\phi_A+\phi_B}{\sqrt{2(1+S)}},\qquad
\psi_-=\frac{\phi_A-\phi_B}{\sqrt{2(1-S)}}.
$$

The overlap accounts for the fact that the two original functions are not orthogonal. Squaring the two combinations gives their electron densities:

$$
|\psi_\pm|^2=\frac{\phi_A^2+\phi_B^2\pm2\phi_A\phi_B}{2(1\pm S)}.
$$

The cross term is the interference term we encountered in [Part I](/notes/physics/quantum-mechanics-of-molecules/). In the plus combination, the amplitudes reinforce each other. In the minus combination, they cancel halfway between the nuclei, producing a **node**, a plane on which the wavefunction is zero. These are the simplest examples of bonding and antibonding orbitals.

{% include scientific-figure.html id="bond-interference" src="/images/notes/chemical-bonds/bond-interference.svg" title="Figure 1. Signed wavefunctions and their densities." alt="Normalized one-electron bonding and antibonding wavefunctions and their densities at the same nuclear separation. Colors above show the sign of the wavefunction; the lower panels show its squared amplitude along the internuclear axis." caption="Analytical fixed-exponent hydrogen 1s LCAO model at R = 2.5 bohr. Both orbitals are normalized in three dimensions. Blue and rose encode positive and negative wavefunction amplitudes on a shared absolute scale, not charge. The two green curves show the corresponding densities on the internuclear axis with identical limits. The antibonding midpoint is a node." %}

The density pictures are revealing, but they do not by themselves prove that one state has lower energy than the other. To find out, we need to evaluate the Hamiltonian.

Let $\hat h=-\frac12\nabla^2-1/r_A-1/r_B$ be its electronic part. In our two-function basis there are two kinds of matrix elements:

$$
h_{AA}=\langle\phi_A|\hat h|\phi_A\rangle,\qquad
h_{AB}=\langle\phi_A|\hat h|\phi_B\rangle.
$$

The first is the energy expectation for an electron described by the function on A, in the presence of both nuclei. The second describes how the Hamiltonian connects the two functions. Since the two protons are identical, $h_{BB}=h_{AA}$ and, for these real functions, $h_{BA}=h_{AB}$. Substituting $\psi_\pm$ into the energy expectation and adding nuclear repulsion gives

$$
\textcolor{#306c53}{
U_\pm(R)=\frac{h_{AA}(R)\pm h_{AB}(R)}{1\pm S(R)}+\frac1R.
}
$$

Unlike the orbital sketches, this equation makes a quantitative prediction about bonding. Every matrix element and the overlap depend on the nuclear separation. For the hydrogen ion, these integrals can even be evaluated analytically with the unmodified hydrogen $1s$ functions (see Note A). This approach is called the linear combination of atomic orbitals, or LCAO.

{% include scientific-figure.html id="h2plus-energy" src="/images/notes/chemical-bonds/h2plus-energy.svg" title="Figure 2. Bonding and antibonding energy curves." alt="Energy curves computed from the fixed hydrogen 1s LCAO model. The symmetric state has a minimum below the separated hydrogen atom plus proton limit, whereas the antisymmetric state is unbound in this approximation." caption="The fixed 1s integrals in Note A determine both curves, including nuclear repulsion. Move the slider to compare their energies at the same separation. The magnified panel resolves the bonding minimum and its depth below the H + proton dissociation limit. This restricted variational model is not the exact clamped-nuclei solution." interactive=true kind="h2plus-energy" label="Internuclear distance R (bohr)" progression="Parameter sweep, not physical time" %}

The lower curve has a minimum near $R=2.49\,a_0$, where $a_0$ is the bohr (about $0.529$ Å), and an energy about $1.76$ eV below the separated limit. The upper curve does not produce a bound state in this model. More accurate solutions of the clamped-nuclei ground-state problem give roughly $R_e=2.00\,a_0$ and a well depth of $2.79$ eV.[1] The simple orbitals are not flexible enough to reproduce the full binding energy, but they already explain how a single electron can stabilize two repelling nuclei. Neither the calculated minimum nor the bond requires a separate attractive force between the protons.

### Is bonding caused by electrostatic attraction or by kinetic energy?

Looking at the density, one might conclude that the electron simply accumulates between the protons and pulls them toward one another. This is an appealing picture, but there is another important term in the Hamiltonian: the electron's kinetic energy.

For a normalized one-electron state with suitable boundary conditions, the kinetic energy can be written as

$$
T_e=\left\langle\psi\left|-\frac12\nabla^2\right|\psi\right\rangle
=\frac12\int|\nabla\psi(\mathbf r)|^2\,d^3\mathbf r.
$$

The gradient $\nabla\psi$ measures how rapidly the wavefunction varies in space. A wavefunction confined to a very small region generally needs to change rapidly as it approaches zero outside that region, which costs kinetic energy. Allowing the electron to spread over a larger region can reduce this cost. In the two-center problem, constructive interference can make the wavefunction smoother between the nuclei, while the extra node in the antibonding state requires a change of sign.

We can see this directly in the same hydrogen model. At $R=2.49\,a_0$, evaluating the kinetic energy of the fixed-$1s$ bonding combination gives about $0.383$ hartree, below the isolated hydrogen atom value of $0.5$ hartree. This comparison holds the shapes of the original atomic functions fixed. It demonstrates a genuine kinetic contribution to the stabilization produced by delocalization. It is not a general rule for the total kinetic energy of a real molecule after all its orbitals have relaxed.

Why the distinction? The electron can also reshape its wavefunction, for example by concentrating more closely around a nucleus. That may increase its kinetic energy but lower its electrostatic energy. An exact result called the **virial theorem** makes this point particularly clear. For an isolated, nonrelativistic Coulomb molecule at an equilibrium nuclear geometry, with a stationary electronic state,

$$
2T_e+V=0,\qquad U=T_e+V=-T_e,
$$

where $V$ includes all Coulomb energies, including nuclear repulsion. The same relation applies to the isolated ground-state atomic fragments. If we compare these fully relaxed endpoints, defining $\Delta$ as the bonded state minus the separated fragments, we find

$$
\Delta T_e=-\Delta U,\qquad \Delta V=2\Delta U.
$$

For a bound molecule, $\Delta U$ is negative, so the total electronic kinetic energy is actually *higher* than that of the separated fragments. The total Coulomb energy has decreased by more. Note B derives the virial relation using a simple scaling argument.

There is no contradiction: permitting electron sharing in a fixed set of atomic functions and comparing two fully relaxed physical systems are different comparisons. Studies of covalent bonding have examined precisely this distinction.[2,3] The relative contributions also vary with the kind of bond. We should not take a kinetic-energy decrease or an increase in nuclear-region density as a universal definition of a chemical bond. The robust criterion is the total energy of the quantum system relative to appropriate alternatives.

## 3. Why do bonds have different shapes and polarities?

The hydrogen ion already illustrates a bond formed by a single electron. To understand the variety of bonds in chemistry, we can now change two features of that example: the shapes of the starting orbitals, and the energies of the two atomic sites.

### Sigma and pi: changing the shapes of the orbitals

The two $1s$ orbitals in $\mathrm H_2^+$ are spherical. Their bonding combination has amplitude along the line connecting the nuclei. For a diatomic molecule, an orbital of sigma ($\sigma$) symmetry is invariant under rotations about this axis. In a localized two-center bond, the familiar picture is head-on overlap, without a nodal plane containing the bond axis.

Now replace the starting functions with two $p$ orbitals oriented perpendicular to the internuclear axis. Each has two lobes of opposite sign. The lobes on the same side of the axis can reinforce one another, producing a bonding combination above and below the axis. The plane containing the axis between the lobes remains a node. This is a **pi ($\pi$) bond**.[4]

{% include scientific-figure.html id="sigma-pi" src="/images/notes/chemical-bonds/sigma-pi.svg" title="Figure 3. Sigma and pi orbital symmetry." alt="Cross sections of idealized sigma and pi bonding combinations. The blue and rust contours represent positive and negative wavefunction amplitudes, not charge." caption="Analytically constructed cross sections using two idealized s-like or perpendicular p-like functions, at the same internuclear separation. Each signed amplitude field is scaled by its own peak magnitude to compare shape rather than strength. Blue and rose indicate opposite signs; the horizontal dashed line marks the internuclear axis and, in the pi case, the nodal plane." %}

The two combinations illustrate why orbital orientation matters. Imagine rotating one of the $p$ orbitals about the line joining the nuclei, while leaving the other fixed. When the orbitals are parallel, their matching lobes overlap. At a perpendicular orientation, the overlap contributions of opposite signs cancel by symmetry. In a simple two-$p$-orbital description, the corresponding coupling varies approximately as $t_\pi(\theta)=t_\pi(0)\cos\theta$, where $\theta$ is the angle between the orientations. This is one reason twisting an alkene costs energy: it disrupts the favorable pi interaction while the sigma connection remains. A real torsional energy also depends on changes in the other orbitals and the molecular geometry.

In ethene ($\mathrm{C}_2\mathrm H_4$), the carbon–carbon double bond is conventionally described as one sigma and one pi bond. In acetylene ($\mathrm{C}_2\mathrm H_2$), two mutually perpendicular pi components accompany a sigma bond. These familiar categories refer to the symmetry of the orbital contributions, not different fundamental forces.

### Covalent and ionic: changing the relative site energies

Hydrogen has a useful symmetry: both nuclei attract the electron in the same way. When atoms are different, they need not be equally favorable places for an electron to reside. We can illustrate the effect using the orthonormal two-site model from [Part I](/notes/physics/quantum-mechanics-of-molecules/). Let the energy of an electron at site A exceed that at B by $\Delta$. Set the average site energy to zero and write

$$
H=\begin{pmatrix}\Delta/2&-t\\-t&-\Delta/2\end{pmatrix},\qquad t>0.
$$

Here $t$ is the coupling between the two sites. The lower eigenvalue is $-\tfrac12\sqrt{\Delta^2+4t^2}$. Its eigenvector gives the probability of occupying site B:

$$
p_B=\frac12\left(1+\frac{\Delta}{\sqrt{\Delta^2+4t^2}}\right).
$$

When $\Delta=0$, the electron is equally distributed. If the energy of site B is much lower, $\Delta\gg t$, the electron becomes concentrated there. There is no abrupt boundary between the two situations. The relative preference for one site competes with the coupling that allows the electron to be shared.

{% include scientific-figure.html id="bond-polarity" src="/images/notes/chemical-bonds/bond-polarity.svg" title="Figure 4. The competition between site energy and coupling." alt="The lower state of the two-site Hamiltonian changes continuously from equally shared to strongly polarized as the energy difference increases relative to the coupling. The dashed curve is its off-diagonal density-matrix element, derived in Note C." caption="Exact ground-state projector of the orthonormal two-site, one-electron Hamiltonian in Section 3. Circle area represents occupation probability. Increasing the positive site-energy difference transfers occupation toward B while decreasing the off-diagonal density-matrix element (purple dashed curve). These probabilities are not calculated atomic charges." interactive=true kind="bond-polarity" label="Site-energy difference Δ/(2t)" progression="Parameter sweep, not physical time" %}

This is an intentionally simplified one-electron model, not a calculation of charges in a particular molecule. It nevertheless explains a useful distinction. **Covalent bonding** emphasizes electron sharing and quantum coherence between atoms; **ionic bonding** emphasizes charge separation and attraction between oppositely charged constituents. H–H is symmetric and covalent. H–F is strongly polar but still has substantial covalent character. In a salt such as sodium chloride, charge separation is much more pronounced. Real bonds need not belong exclusively to one category.

A direct way to quantify the overall electrical asymmetry of a molecule is its electric dipole moment. Given the electron number density $n(\mathbf r)$ and the nuclear coordinates, the dipole is the charge-weighted position of the particles:

$$
\boldsymbol\mu=\sum_A Z_A\mathbf R_A-\int\mathbf r\,n(\mathbf r)\,d^3\mathbf r.
$$

The first term comes from positively charged nuclei; the second from negatively charged electrons. For a neutral molecule, the result is independent of the choice of coordinate origin. In a simple model with separated charges $+q$ and $-q$ a distance $R$ apart, its magnitude is $qR$. This gives polarity a measurable meaning, whereas assigning a particular fraction of the continuous electron density to an individual atom or bond requires a choice of partition.

The sigma/pi and covalent/ionic classifications therefore answer different questions. One concerns spatial symmetry, the other the extent of sharing and charge separation. A polar covalent bond can be a sigma bond at the same time.

## 4. Counting bonds with orbitals and density matrices

What changes when we add a second electron to $\mathrm H_2^+$? In the simplest molecular-orbital picture, both electrons occupy the lower-energy spatial orbital with opposite spins. This is a valid arrangement because the Pauli exclusion principle forbids two electrons from sharing the same *spin orbital*, not the same spatial orbital. Occupying an antibonding orbital instead would oppose the stabilization of the bonding orbital.

This suggests a convenient way to count the net contribution of electrons to a bond. In the elementary molecular-orbital model, let $N_b$ and $N_a$ be the numbers of electrons in bonding and antibonding orbitals associated with a given pair of atoms. The **bond order** is

$$
\textcolor{#306c53}{b=\frac{N_b-N_a}{2}.}
$$

A shared pair in a bonding orbital gives a bond order of one, which agrees with the single line in the Lewis structure H–H.

| System | Bonding electrons | Antibonding electrons | Formal MO bond order |
|---|---:|---:|---:|
| $\mathrm H_2^+$ | 1 | 0 | 1/2 |
| $\mathrm H_2$ | 2 | 0 | 1 |
| $\mathrm{He}_2$ | 2 | 2 | 0 |

For helium, filling the antibonding orbital cancels the ordinary covalent bond order. This does not rule out very weak attraction between helium atoms through dispersion (correlations in their fluctuating electron distributions). The formula counts the net occupation of selected bonding and antibonding orbitals, not every possible source of molecular binding.

Why does this counting work? Return to the symmetric two-site model, whose bonding and antibonding states are $|+\rangle=(|A\rangle+|B\rangle)/\sqrt2$ and $|-\rangle=(|A\rangle-|B\rangle)/\sqrt2$. Suppose these have occupations $N_b$ and $N_a$, including both spins. Their spin-summed one-particle reduced density matrix is

$$
\begin{aligned}
P&=N_b|+\rangle\langle+|+N_a|-\rangle\langle-|\\
&=\frac12\begin{pmatrix}
N_b+N_a & N_b-N_a\\
N_b-N_a & N_b+N_a
\end{pmatrix}.
\end{aligned}
$$

The diagonal elements count electrons on each site. The off-diagonal element $P_{AB}=(N_b-N_a)/2$ is precisely the bond order in this model. The same density-matrix expression is used for pi-bond orders in simple Hückel models. It retains the constructive or destructive phase relationship between the two sites. With the Hamiltonian from [Part I](/notes/physics/quantum-mechanics-of-molecules/), whose off-diagonal elements are $-t$, the corresponding one-electron energy is

$$
\operatorname{Tr}(PH)=-2tP_{AB}.
$$

So, in this model, a positive off-diagonal density-matrix element is energetically favorable because it couples to a negative Hamiltonian matrix element. The same diagonal site populations could correspond to very different energies. In a many-electron system this trace accounts for the one-electron part of the energy only; the electron–electron interaction must also be considered.

For larger molecules, there may be several basis functions on each atom, and an orbital may extend over many atoms rather than belonging to a single bond. Chemists therefore use other quantitative bond indices. In an orthonormal, atom-centered spatial basis, one common choice is the Wiberg bond index,

$$
W_{AB}=\sum_{\mu\in A}\sum_{\nu\in B}|P_{\mu\nu}|^2,
$$

where $P$ is the spin-summed density matrix and $\mu,\nu$ label the basis functions assigned to A and B. It summarizes the magnitude of the cross-atom density-matrix block. The Mayer bond order extends a related idea to nonorthogonal basis functions by including their overlap matrix (Note C).[5,6] These indices are useful for tracking changes in electronic structure, for example as a bond stretches, but their numerical values depend on the definition and representation. Even the simple one-electron two-site model gives $P_{AB}=1/2$ but $W_{AB}=1/4$. There is no contradiction: they are different indices, not measurements of a single universal bond-order observable.

## 5. What happens to electrons when a bond breaks?

The hydrogen molecule reveals a limitation of the picture we have used so far. Near equilibrium, placing both electrons in the bonding orbital is a reasonable starting point. Suppose we now pull the protons so far apart that their localized orbitals $A$ and $B$ have negligible overlap. Physically, the lowest-energy neutral dissociation channel of $\mathrm H_2$ should give one electron on each atom. Does the simple doubly occupied molecular orbital predict that?

At large separation, the bonding spatial orbital is $g=(A+B)/\sqrt2$. Put both electrons in it, with a spin state in which their total spin is zero (a singlet). The spatial part of the wavefunction is then

$$
\begin{aligned}
\Phi_{g^2}(1,2)&=g(1)g(2)\\
&=\tfrac12[A(1)+B(1)][A(2)+B(2)]\\
&=\tfrac12[A(1)A(2)+A(1)B(2)]\\
&\quad+\tfrac12[B(1)A(2)+B(1)B(2)].
\end{aligned}
$$

The labels 1 and 2 refer to the two electron coordinates. The first and last terms put both electrons on the same atom; the middle terms put one on each. Because the localized orbitals are orthogonal in this limit, these four configurations have equal probability, $1/4$ each. Even at infinite separation, the doubly occupied orbital predicts a 50% probability that both electrons are on the same atom. That is not the neutral dissociation state we wanted.

The problem is that the two electrons were described using the same spatial orbital without allowing their positions to be correlated beyond the restrictions imposed by spin and antisymmetry. To describe neutral dissociation, we instead need the symmetric spatial combination

$$
\textcolor{#306c53}{\Phi_{\mathrm{HL}}(1,2)=\frac{A(1)B(2)+B(1)A(2)}{\sqrt2}.}
$$

Multiplying by the antisymmetric spin singlet gives a valid antisymmetric two-electron wavefunction. This is the large-separation form of the Heitler–London description of the hydrogen molecule.[7] It retains the indistinguishability of the electrons while ensuring that the two atoms each contain one electron in this model.

{% include scientific-figure.html id="bond-dissociation" src="/images/notes/chemical-bonds/bond-dissociation.svg" title="Figure 5. Identical populations do not imply identical joint probabilities." alt="Joint site probabilities in the large-separation limit. The doubly occupied bonding orbital contains ionic configurations, while the neutral singlet dissociation state contains only configurations with one electron on each atom. Both have identical one-electron site populations." caption="In the zero-overlap two-orbital limit, the four cells show normalized joint probabilities for the two coordinate labels, not distinguishable electron identities. Rose outlines mark same-site ionic configurations. These have total probability one half in the doubly occupied bonding state and zero in the neutral Heitler–London singlet. Both have one electron per site on average." %}

Remarkably, the two states have the same average electron population at each site: one electron on A and one on B. The difference lies in the joint distribution, which requires more than the diagonal density. This is exactly why [Part I](/notes/physics/quantum-mechanics-of-molecules/) introduced the pair density and the 2-RDM. Electron–electron repulsion is sensitive to whether the electrons occur together, not merely to the average population of each atom.

The same correction can be expressed in molecular-orbital language. Define the antibonding orbital $u=(A-B)/\sqrt2$. Expanding the two products shows that

$$
\Phi_{\mathrm{HL}}(1,2)=\frac{g(1)g(2)-u(1)u(2)}{\sqrt2}.
$$

The second product cancels the unwanted same-atom configurations in the first. In this two-orbital limit, the spatial natural occupations change from $(2,0)$ in the single doubly occupied orbital to $(1,1)$ in the correlated neutral singlet. We need a combination of electronic configurations even though both atoms may look perfectly ordinary in a picture of their average density. This is a classic example of **static correlation**, the need to retain multiple configurations when their energies become comparable.

A bond can thus lose its stabilizing electronic structure through changes in coherence, orbital occupations, and electron correlations. It is not necessary that some fixed amount of electron density simply disappears from the space between the atoms. Stretching changes the Hamiltonian, which changes the electronic state appropriate to that geometry.

## 6. What makes a bond strong, stiff, or short?

We have discussed several ways to describe electrons and bonding. To connect these descriptions to measurable molecular properties, we return to the energy curve from Section 1.

In a general molecule, the energy depends on all nuclear coordinates $\mathbf R$. In the clamped-nuclei Coulomb model it can be decomposed into four terms using the electronic quantities from [Part I](/notes/physics/quantum-mechanics-of-molecules/):

$$
\textcolor{#306c53}{U(\mathbf R)=T_e[\gamma]+V_{en}[n;\mathbf R]+V_{ee}[n_2]+V_{nn}(\mathbf R).}
$$

The kinetic energy depends on the one-particle reduced density matrix $\gamma$; electron–nucleus attraction on the electron density $n$; electron–electron repulsion on the pair density $n_2$; and nuclear repulsion on the nuclear charges and positions. Pauli exclusion is not an extra force in this equation: the required antisymmetry of the wavefunction changes the allowed electronic configurations and therefore their energy. Their combined effects determine the energy of a molecular geometry. We cannot determine the energy cost of breaking a bond from the local density between two nuclei alone.

For a diatomic molecule, the geometry can be reduced to one distance $R$. A graph of $U(R)$ tells us three different things.

{% include scientific-figure.html id="bond-properties" src="/images/notes/chemical-bonds/bond-properties.svg" title="Figure 6. Well depth and stiffness are distinct quantities." alt="A model diatomic potential energy well. The horizontal position of the minimum gives the equilibrium bond length, the curvature describes stiffness, and the depth relative to separated fragments gives the electronic dissociation energy. The lowest vibrational level is above the minimum. The potential and vibrational level are illustrative, not fitted to a real molecule." caption="An illustrative Morse potential from Note D, with fixed well depth 1 and equilibrium distance 2 in model units, and reduced mass 40 in consistent units with hbar = 1. Vary a to change the curvature, harmonic approximation (blue dashed curve), and the Morse ground vibrational level. The electronic dissociation energy remains fixed. This is not a fit to a real molecule." interactive=true kind="bond-properties" label="Morse inverse-length parameter a" progression="Parameter sweep, not physical time" %}

**Bond length.** The equilibrium distance $R_e$ is a minimum of the energy curve: $U'(R_e)=0$ and $U''(R_e)>0$. The slope is related to the force along the distance coordinate by $F_R=-dU/dR$. If the nuclei are slightly too close, the force pushes them apart; if they are slightly too far away, it pulls them back toward the minimum.

**Dissociation energy.** Choose the separated fragments and their electronic states, and compare their energy with that at equilibrium. For a diatomic ground-state dissociation channel,

$$
D_e=U(\infty)-U(R_e).
$$

This is the depth of the electronic potential well. Because the nuclei also obey quantum mechanics, even the lowest vibrational state lies above the bottom. If its vibrational energy relative to the minimum is $E_{\mathrm{ZPE}}$, the energy needed to reach the separated atomic limit from this level is $D_0=D_e-E_{\mathrm{ZPE}}$. For polyatomic fragments, their zero-point energies must also be included. In thermochemistry, bond dissociation energy commonly refers to the molar enthalpy required for homolysis at a specified temperature, not directly to $D_e$.[8]

**Bond stiffness.** Near the minimum, we can expand the energy in powers of the small displacement $q=R-R_e$. Since the first derivative vanishes there, the leading change is quadratic:

$$
U(R_e+q)\approx U(R_e)+\frac12 kq^2,
\qquad k=\left.\frac{d^2U}{dR^2}\right|_{R_e}.
$$

The force is approximately $-kq$, the same law as for an ideal spring. The force constant $k$ measures how strongly the bond resists a small stretch. For two nuclei of masses $M_A$ and $M_B$, their relative motion uses the reduced mass $\mu_r=M_AM_B/(M_A+M_B)$. The angular frequency of the resulting harmonic vibration is

$$
\omega=\sqrt{\frac{k}{\mu_r}}.
$$

This connects the curvature of an electronic energy curve to an observable in vibrational spectroscopy. For polyatomic molecules, the corresponding analysis involves the mass-weighted Hessian (the matrix of second derivatives of the energy), because different atomic displacements can be coupled.

Importantly, a deep energy well is not necessarily a narrow one. Two model bonds can have the same $D_e$ but different force constants, or the same stiffness but different dissociation energies. A vibrational frequency is not a direct measurement of bond dissociation energy. Similarly, bond order and bond length can be useful trends within comparable molecules, but they do not provide a universal conversion to bond strength.

## 7. Breaking a bond is not the same as crossing a reaction barrier

Imagine trying to break a bond between two atoms, A–B. There is already a choice hidden in the question: where do the two bonding electrons go?

If each fragment keeps one electron, we obtain two radicals (fragments with unpaired electrons). This is **homolysis**. If both electrons are formally assigned to B, we obtain oppositely charged fragments in a simple neutral A–B molecule. This is **heterolysis**.[9]

$$
\begin{aligned}
\text{Homolysis:}\quad &\mathrm{A{-}B\longrightarrow A^{\bullet}+B^{\bullet}}\\
\text{Heterolysis:}\quad &\mathrm{A{-}B\longrightarrow A^++B^-}.
\end{aligned}
$$

These two channels have different fragment energies. In the gas phase, for example, the energy difference between the ionic and radical fragment pairs can be understood by ionizing the A radical and adding that electron to the B radical. In terms of the adiabatic ionization energy $I_A$ and electron affinity $EA_B$, using consistent energy conventions,

$$
D_{\mathrm{hetero}}=D_{\mathrm{homo}}+I_A-EA_B.
$$

Solvation can substantially change this comparison by stabilizing charged fragments. Therefore even the phrase “the energy of breaking a bond” needs a specified process and environment.

A chemical reaction often does not involve either of these isolated dissociations. Consider nucleophilic substitution, in which an electron-rich species forms a new bond to a carbon atom while another group leaves. A standard textbook example is

$$
\mathrm{HO^-+CH_3Br\longrightarrow CH_3OH+Br^-}.
$$

The oxygen–carbon distance can decrease at the same time as the carbon–bromine distance increases. The reacting system need not first produce an isolated methyl cation or radical and then form the C–O bond. The energy of the entire interacting system changes as both distances change.

To describe the path, imagine tracing a curve through the many-dimensional space of nuclear geometries. A single parameter $s$ can label progress along this curve; it is called a reaction coordinate here. For a simple elementary reaction passing through one first-order saddle point on the potential energy surface, the transition state is locally unstable in the reaction direction and stable in the remaining internal directions. The corresponding potential energy barrier is the energy difference from the chosen reactant reference to this saddle.

$$
\textcolor{#306c53}{\Delta U^{\ddagger}=U_{\mathrm{TS}}-U_{\mathrm R},\qquad
\Delta U_{\mathrm{rxn}}=U_{\mathrm P}-U_{\mathrm R}.}
$$

The first quantity measures the height of the barrier along the specified pathway; the second compares the two endpoints. Neither is, in general, the dissociation energy of the original C–Br bond.

{% include scientific-figure.html id="reaction-paths" src="/images/notes/chemical-bonds/reaction-paths.svg" title="Figure 7. Cleavage energy is not a reaction barrier." alt="Illustrative energy profiles comparing isolated cleavage with a concerted bond substitution pathway, starting from the same reactants including the incoming nucleophile. The barrier and the product energy are distinct from the dissociation limit. Curve heights are schematic, not calculated energies for this reaction." caption="Schematic potential energy profiles starting from the same reactants, including the incoming nucleophile. An isolated cleavage channel must specify its fragments and environment. The gold curve illustrates concerted substitution; its maximum and endpoint difference are distinct from the isolated cleavage limit. The reactive-center sketches omit hydrogen atoms. Neither the curve heights nor the geometries are calculated." %}

For reactions in solution, temperature, solvent organization, and the number of accessible configurations also matter. The activation free energy $\Delta G^\ddagger$ is the free-energy cost of reaching the transition-state region relative to the reactants, with a specified standard state. It governs the reaction rate in transition-state theory: the rate contains a factor $\exp(-\Delta G^\ddagger/(RT))$, where $R$ here denotes the gas constant and $T$ is the temperature.[10] We will return to reaction energetics later in the series. For now, the important point is that a molecule can have a strong bond and still react readily if a favorable pathway couples its cleavage to other interactions or bond formation. A low-energy product alone, however, does not guarantee a low barrier.

## 8. A different way to look at a molecular structure

A chemical drawing is a compact description of a molecular geometry and its electronic structure. The lines are not extra objects in the underlying Hamiltonian. Rather, the laws of quantum mechanics allow electrons and nuclei to adopt arrangements with characteristic energies, distributions, and responses to displacement. Those arrangements give rise to the bonds we draw.

Three kinds of information that we encountered in [Part I](/notes/physics/quantum-mechanics-of-molecules/) now have distinct roles. Electron density tells us where charge is distributed. The one-particle density matrix retains the coherence that allows electrons to be shared between sites. The two-particle density matrix contains information about correlations that become especially important as bonds break. All of these are connected to the total energy, from which equilibrium geometries, stiffnesses, dissociation energies, and reaction barriers can be obtained.

Yet electronic density has a special status. If it generally loses phase and pair information, how can density functional theory use it as the central variable for calculating ground-state molecular energies? That apparent contradiction is the subject of [Part III](/notes/physics/electron-density-and-dft/), *Can Electron Density Describe an Entire Molecule?*

## Optional mathematical notes

<details markdown="1">
<summary>Note A — Calculating the hydrogen molecular ion energy curves</summary>

Use unmodified normalized hydrogen $1s$ orbitals on nuclei A and B, with exponent one in atomic units. The relevant overlap and Coulomb integrals are

$$
\begin{aligned}
S(R)&=e^{-R}(1+R+R^2/3),\\
J(R)&=\langle\phi_A|1/r_B|\phi_A\rangle
=\frac1R-\left(1+\frac1R\right)e^{-2R},\\
K(R)&=\langle\phi_A|1/r_A|\phi_B\rangle
=(1+R)e^{-R}.
\end{aligned}
$$

These positive-integral conventions make the attraction terms in the Hamiltonian negative. Using $(-\frac12\nabla^2-1/r_A)\phi_A=-\frac12\phi_A$ and its counterpart for B gives $h_{AA}=-1/2-J$, $h_{AB}=-S/2-K$. Hence

$$
U_\pm(R)=-\frac12-\frac{J(R)\pm K(R)}{1\pm S(R)}+\frac1R.
$$

Both curves approach $-1/2$ hartree as $R\to\infty$. Numerically minimizing the plus curve gives $R_e\approx2.493\,a_0$, $U_+(R_e)\approx-0.5648$ hartree, and $D_e\approx0.0648$ hartree ($1.76$ eV). The Rayleigh–Ritz variational principle guarantees that the ground-state trial energy at each fixed $R$ is an upper bound on the exact ground-state energy. Our restricted trial space cannot recover the exact well depth. [1,7]

For the kinetic-energy calculation, the same hydrogen equation gives $\langle\phi_A|\hat T|\phi_B\rangle=K-S/2$, while $\langle\phi_A|\hat T|\phi_A\rangle=1/2$. Thus

$$
T_+(R)=\frac{1/2+K-S/2}{1+S}.
$$

At $R\approx2.49$, $S\approx0.461$, $K\approx0.289$, and $T_+\approx0.383$ hartree. This is a fixed-orbital result. The unmodified exponent prevents the trial wavefunction from satisfying the full virial condition at its minimum.

</details>

<details markdown="1">
<summary>Note B — Why the virial theorem relates kinetic and potential energies</summary>

For an isolated Coulomb system, scale all electronic and nuclear coordinates by a factor $1/\lambda$. If the original normalized $N$-electron wavefunction is $\Psi(\mathbf r_1,\ldots,\mathbf r_N)$, its scaled version is $\Psi_\lambda(\mathbf r_1,\ldots,\mathbf r_N)=\lambda^{3N/2}\Psi(\lambda\mathbf r_1,\ldots,\lambda\mathbf r_N)$, with spin coordinates unchanged. Set $\mathbf R_\lambda=\mathbf R/\lambda$ as well. The prefactor preserves normalization. Since every spatial derivative gains a factor $\lambda$, the kinetic energy scales as $\lambda^2$. Every Coulomb interaction scales as $\lambda$ because distances scale as $1/\lambda$. The total energy evaluated on this scaled trial state is therefore

$$
U(\lambda)=\lambda^2T_e+\lambda V.
$$

At a stationary electronic state and equilibrium nuclear geometry the first derivative with respect to this allowed variation vanishes at $\lambda=1$. Thus $2T_e+V=0$. For fixed, nonequilibrium nuclear geometries the same argument must include the nuclear-coordinate derivative of the energy. An arbitrary approximate wavefunction or a system with non-Coulomb external potentials need not obey this simple equilibrium relation. The theorem constrains the total energy components at equilibrium; it does not by itself identify a unique causal decomposition of bonding.

</details>

<details markdown="1">
<summary>Note C — Two-site polarization and bond indices</summary>

For the two-site Hamiltonian in Section 3 let $\Omega=\sqrt{\Delta^2+4t^2}$. Since $H^2=(\Omega^2/4)I$, the projector onto its lower eigenstate is $P_-=(I-2H/\Omega)/2$. Its diagonal elements give $p_A=(1-\Delta/\Omega)/2$, $p_B=(1+\Delta/\Omega)/2$, and its off-diagonal element is $t/\Omega$. This shows explicitly how both population imbalance and coherence depend on the ratio of site-energy difference to coupling.

When the basis is not orthonormal, the coefficient density matrix is $P=C f C^\dagger$, where the columns of $C$ are orbital coefficients, $f$ is the diagonal matrix of spatial orbital occupations, and $S_{\mu\nu}=\langle\phi_\mu|\phi_\nu\rangle$ is the basis overlap matrix. Normalization of the electronic density becomes $\operatorname{Tr}(PS)=N$. For the conventional closed-shell definition, the Mayer index between two atoms is

$$
B_{AB}=\sum_{\mu\in A}\sum_{\nu\in B}(PS)_{\mu\nu}(PS)_{\nu\mu}.
$$

For an orthonormal basis, $S=I$, the index reduces to the quadratic Wiberg form because $P$ is Hermitian. Spin-polarized definitions can require additional spin-density contributions. Both indices depend on the selected atom-resolved representation and should not be regarded as direct measures of a bond's dissociation energy. [5,6]

</details>

<details markdown="1">
<summary>Note D — The same well depth can have different stiffness</summary>

A convenient model for a diatomic energy curve is the Morse potential,

$$
U(R)=D_e\big[1-e^{-a(R-R_e)}\big]^2-D_e,
$$

where $a>0$ has dimensions of inverse length. It has a minimum of $-D_e$ at $R=R_e$ and tends to zero at large distance. Expanding the exponential for small $q=R-R_e$ gives $U(R_e+q)\approx-D_e+D_e a^2q^2$, so the harmonic force constant is $k=2D_e a^2$. The depth $D_e$ can remain fixed as we change $a$ and hence the curvature. The harmonic zero-point energy is approximately $\hbar\omega/2$; the exact vibrational levels of the Morse potential include anharmonic corrections. This model is used only to illustrate the different geometrical features of a potential well, not to fit a particular molecule.

</details>

## Further reading

[1] [Quantum Mechanics, Chapter 39: The Molecular Orbital Method, the Hydrogen Molecular Ion, and Overlap Integrals](https://mochizuki-tus.github.io/QM_Textbook_EN/ch39_molecular_orbital_h2plus.html), especially Section 39.5.2. Analytic fixed-$1s$ integrals and numerical comparisons with the exact clamped-nuclei solution. See also [Linear combination of atomic orbitals, Chemistry LibreTexts (NYU)](https://chem.libretexts.org/Courses/New_York_University/CHEM-UA_127%3A_Advanced_General_Chemistry_I_%28Tuckerman%29/01%3A_Modules/1.17%3A_Linear_combination_of_atomic_orbitals).

[2] [The Basics of Covalent Bonding in Terms of Energy and Dynamics](https://pmc.ncbi.nlm.nih.gov/articles/PMC7321125/) (2020). A review of the Hellmann–Ruedenberg interpretation of covalent bonding and electron delocalization.

[3] [Clarifying the quantum mechanical origin of the covalent chemical bond](https://doi.org/10.1038/s41467-020-18670-8), *Nature Communications* (2020). Examines the limits of generalizing kinetic-energy lowering to bonds involving heavier atoms.

[4] IUPAC Gold Book, [sigma and pi](https://doi.org/10.1351/goldbook.S05434). Definitions of sigma and pi symmetry in localized and molecular orbital descriptions.

[5] IUPAC Gold Book, [bond order](https://doi.org/10.1351/goldbook.B00707). Theoretical indices of bonding.

[6] I. Mayer, [Bond orders and valences from ab initio wave functions](https://doi.org/10.1002/qua.560290320), *International Journal of Quantum Chemistry* (1986). Also see the closed-shell formula in A. R. Leach, [An Introduction to Computational Quantum Mechanics](https://dasher.wustl.edu/chem430/readings/leach-abinitio.pdf), Eq. (2.220).

[7] TU Delft, [Beyond hydrogen: the electronic structure of atoms, molecules, and solids](https://interactivetextbooks.tudelft.nl/introduction-to-quantum-mechanics/content/variationalprinciple.html). The variational method, hydrogen molecular ion, and Heitler–London description of molecular hydrogen.

[8] IUPAC Gold Book, [spectroscopic bond-dissociation energy](https://doi.org/10.1351/goldbook.BT07006) and [thermochemical bond-dissociation energy](https://doi.org/10.1351/goldbook.B00699).

[9] IUPAC Gold Book, [homolysis](https://doi.org/10.1351/goldbook.H02851) and [heterolytic bond-dissociation energy](https://doi.org/10.1351/goldbook.H02810).

[10] IUPAC Gold Book, [transition state theory](https://doi.org/10.1351/goldbook.T06470) and [Gibbs energy of activation](https://doi.org/10.1351/goldbook.G02631).

For a more systematic treatment of the underlying wavefunctions and molecular-orbital theory, see A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry: Introduction to Advanced Electronic Structure Theory*, Dover (1996).
