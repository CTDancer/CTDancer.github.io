---
title: "How Do Electrons Move Atomic Nuclei?"
category: Physics
learning_order: 6
date: 2026-11-29
tags: [Quantum Mechanics, Nuclear Forces, Hellmann–Feynman Theorem, Electronic Response, Molecular Dynamics]
summary: "From the Hellmann–Feynman theorem to molecular forces, mixed response and nuclear motion"
figure_scripts:
  - /assets/js/qm-nuclear-force-visualizations.js
---

Imagine stretching a hydrogen molecule a little and releasing it. Its two nuclei move back toward each other. We know from [Part II](/notes/physics/quantum-mechanics-of-chemical-bonds/) that the molecule has a lower energy at its equilibrium bond length, but what actually pulls the nuclei back? And if an electric field redistributes the electrons, as we saw in Parts [IV](/notes/physics/electric-fields-and-electronic-response/) and [V](/notes/physics/why-molecules-respond-differently/), how does that redistribution change the pull on a nucleus?

There is a remarkable answer. Although a many-electron wavefunction may be extremely complicated, the force on a nucleus in an exact electronic eigenstate of a Coulomb molecule can be written in terms of its electron density and the positions of the other nuclei. The quantum mechanics determines the density; electrostatics then tells us how that density pulls on the nuclei.

The result follows from the **Hellmann–Feynman theorem**. We will derive it, use it to connect electronic response to nuclear forces, and then see how those forces determine molecular motion. I assume the basic quantum-mechanical notation and static response theory from Parts [I](/notes/physics/quantum-mechanics-of-molecules/), [II](/notes/physics/quantum-mechanics-of-chemical-bonds/), [III](/notes/physics/electron-density-and-dft/), [IV](/notes/physics/electric-fields-and-electronic-response/), and [V](/notes/physics/why-molecules-respond-differently/). Unless otherwise noted, we use atomic units, in which the elementary charge, electron mass, reduced Planck constant and Coulomb constant are set to one.

## 1. A force is the slope of an energy landscape

Recall the potential energy curve of a diatomic molecule. We hold the nuclei at a separation $R$, solve the electronic problem and add the nuclear repulsion. Repeating this calculation at different separations gives the Born–Oppenheimer potential energy $U(R)$.

Why does the molecule return toward its equilibrium separation $R_e$? A small displacement $dR$ changes the potential energy by $dU=U'(R)dR$. The work done by the conservative force is $-dU$, so the force associated with stretching is

$$
F_R=-\frac{dU}{dR}.
$$

Here $F_R$ is the generalized force conjugate to the bond length: a positive value favors increasing $R$, while a negative value favors decreasing it. Near a stable equilibrium, both signs lead back toward $R_e$. At the minimum, the slope is zero. A molecule can nevertheless have nonzero attractive and repulsive contributions there; they simply balance.

<figure id="energy-force" class="sf-figure" data-sf-kind="energy-force" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/energy-force.svg" alt="A model diatomic potential and its corresponding force." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 1. Force as the slope of an energy landscape.</strong> A Morse potential and its negative derivative, plotted in scaled units. At short distances the force points toward larger separation; just beyond equilibrium it points toward smaller separation. The zero of the force coincides with the energy minimum. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/energy-force.svg">Static figure</a></figcaption>
</figure>

For a molecule with many atoms, the same idea applies to each nuclear coordinate. Let $\mathbf R=(\mathbf R_1,\ldots,\mathbf R_M)$ collect the positions of all $M$ nuclei. Then

$$
\textcolor{#306c53}{\mathbf F_A=-\nabla_{\mathbf R_A}U(\mathbf R).}\tag{1}
$$

The gradient contains three derivatives, one for each Cartesian component of the position of nucleus $A$. Equation (1) is simple to state but seems difficult to evaluate: as a nucleus moves, the electronic wavefunction changes, often throughout the entire molecule. Do we have to compute all of those changes before we can know the force?

## 2. The Hellmann–Feynman theorem: differentiating energy without differentiating the state

To see the difficulty more clearly, temporarily replace the nuclear position by a single parameter $\lambda$. It could be a bond length, an electric field strength or any quantity that changes the Hamiltonian. At each value of $\lambda$, suppose we have a normalized electronic eigenstate,

$$
\hat H(\lambda)|\Psi(\lambda)\rangle=E(\lambda)|\Psi(\lambda)\rangle,
\qquad \langle\Psi|\Psi\rangle=1.
$$

Both the Hamiltonian and the state depend on $\lambda$. The energy is the expectation value $E=\langle\Psi|\hat H|\Psi\rangle$. Applying the ordinary product rule gives three terms:

$$
\begin{aligned}
\frac{dE}{d\lambda}={}&
\left\langle\frac{\partial\Psi}{\partial\lambda}\middle|\hat H\middle|\Psi\right\rangle
+\left\langle\Psi\middle|\frac{\partial\hat H}{\partial\lambda}\middle|\Psi\right\rangle\\
&+\left\langle\Psi\middle|\hat H\middle|\frac{\partial\Psi}{\partial\lambda}\right\rangle.
\end{aligned}
$$

The middle term is the explicit change in the Hamiltonian. The first and last terms account for the changing wavefunction. We would normally have to calculate all three, but the eigenvalue equation makes the first and last terms particularly simple. Using $\hat H|\Psi\rangle=E|\Psi\rangle$ and its adjoint, their sum becomes

$$
E\left(\left\langle\frac{\partial\Psi}{\partial\lambda}\middle|\Psi\right\rangle+
\left\langle\Psi\middle|\frac{\partial\Psi}{\partial\lambda}\right\rangle\right)
=E\frac{d}{d\lambda}\langle\Psi|\Psi\rangle=0.
$$

The state changes, but its norm remains one. This is why the two wavefunction-derivative terms cancel. What remains is the Hellmann–Feynman theorem [1]:

$$
\textcolor{#306c53}{\frac{dE}{d\lambda}=\left\langle\Psi\middle|\frac{\partial\hat H}{\partial\lambda}\middle|\Psi\right\rangle.}\tag{2}
$$

We only need the eigenstate at the parameter value of interest and the explicit derivative of the Hamiltonian. This does not mean that the wavefunction is independent of $\lambda$, nor that we can ignore its response in general. The cancellation is special to the first derivative of an eigenvalue. We assume a differentiable normalized eigenstate branch of a self-adjoint Hamiltonian with the required derivatives well defined; a smooth, isolated ground state is the case we will use. At degeneracies, the appropriate eigenstate branches must be treated carefully.

<figure id="hellmann-feynman" class="sf-figure" data-sf-kind="hellmann-feynman" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/hellmann-feynman.svg" alt="Normalization and cancellation of the state derivative terms." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 2. Why the state-derivative terms cancel.</strong> A real two-dimensional normalized state illustrates tangency. In the general complex Hilbert space, the real part of the state–derivative overlap is zero. For a normalized exact eigenstate the two terms cancel, leaving the explicit Hamiltonian derivative. This does not imply a stationary wavefunction. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/hellmann-feynman.svg">Static figure</a></figcaption>
</figure>

**A familiar example.** In [Part IV](/notes/physics/electric-fields-and-electronic-response/), lowering the energy of site A in a two-site model gave us the Hamiltonian

$$
H(u)=\begin{pmatrix}-u&-t\\-t&0\end{pmatrix},
\qquad E_0(u)=\frac{-u-\sqrt{u^2+4t^2}}2,
$$

where $t>0$ is a fixed electronic coupling and $u$ controls the site energy. Direct differentiation yields

$$
\frac{dE_0}{du}=-\frac12-\frac{u}{2\sqrt{u^2+4t^2}}.
$$

The theorem gives the same answer by a different route. The only element of $H$ that changes with $u$ is the energy of site A. Thus $\partial H/\partial u=-|A\rangle\langle A|=-\hat n_A$, and

$$
\frac{dE_0}{du}=-\langle\Psi_0|\hat n_A|\Psi_0\rangle=-n_A.
$$

The slope of the energy curve is just minus the probability of finding the electron on A. No derivative of the state was needed. This example also gives the density–energy relation from [Part IV](/notes/physics/electric-fields-and-electronic-response/): for a local potential perturbation, the corresponding energy derivative is the density integrated against the perturbation.

## 3. Why the electron density determines nuclear forces

Now apply Eq. (2) to a real molecule. In the Born–Oppenheimer approximation, the electronic Hamiltonian at fixed nuclear coordinates is

$$
\hat H_e(\mathbf R)= -\frac12\sum_i\nabla_i^2
-\sum_{i,A}\frac{Z_A}{|\mathbf r_i-\mathbf R_A|}
+\sum_{i<j}\frac1{|\mathbf r_i-\mathbf r_j|}.
$$

Here $Z_A$ is the charge number of nucleus $A$ and $\mathbf r_i$ is electron $i$'s position variable. We first consider a molecule with no additional external field. Its potential energy is $U(\mathbf R)=E_e(\mathbf R)+V_{nn}(\mathbf R)$, where $E_e$ is the electronic eigenvalue and $V_{nn}=\sum_{A<B}Z_AZ_B/|\mathbf R_A-\mathbf R_B|$ is the nuclear repulsion. Combining Eqs. (1) and (2),

$$
\mathbf F_A=-\left\langle\Psi\middle|\nabla_{\mathbf R_A}\hat H_e\middle|\Psi\right\rangle-\nabla_{\mathbf R_A}V_{nn}.
$$

Look closely at the Hamiltonian. Neither the electron kinetic-energy operator nor the electron–electron repulsion explicitly depends on $\mathbf R_A$. Only the electron–nucleus attraction changes explicitly when that nucleus is displaced. Its derivative is a sum of one-electron functions, which we can evaluate using the density $n(\mathbf r)$ from [Part I](/notes/physics/quantum-mechanics-of-molecules/). In general, $\langle\sum_i f(\mathbf r_i)\rangle=\int n(\mathbf r)f(\mathbf r)\,d^3\mathbf r$.

For the Coulomb potential, differentiation gives $\nabla_{\mathbf R_A}|\mathbf r-\mathbf R_A|^{-1}=(\mathbf r-\mathbf R_A)/|\mathbf r-\mathbf R_A|^3$. Substituting and differentiating the nuclear repulsion, we obtain

$$
\textcolor{#306c53}{\begin{aligned}
\mathbf F_A={}&\sum_{B\ne A}Z_A Z_B\frac{\mathbf R_A-\mathbf R_B}{|\mathbf R_A-\mathbf R_B|^3}\\
&+Z_A\int n(\mathbf r)\frac{\mathbf r-\mathbf R_A}{|\mathbf r-\mathbf R_A|^3}\,d^3\mathbf r.
\end{aligned}}\tag{3}
$$

The first line is the repulsion exerted by the other nuclei. The second is the attraction exerted by the electron density. The sign and direction become easier to read if we imagine dividing the density into tiny volumes. A volume at $\mathbf r$ contains an expected electronic charge $-n(\mathbf r)d^3\mathbf r$. It pulls the positive nucleus toward $\mathbf r$, with a contribution proportional to that charge's magnitude and inversely proportional to the square of the distance.

<figure id="density-force" class="sf-figure" data-sf-kind="density-force" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/density-force.svg" alt="The electrostatic contributions to the force on nucleus A." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 3. Electrostatic contributions to the nuclear force.</strong> Force contributions to nucleus A. Each small region of electron density contributes an attraction toward itself; nucleus B contributes a repulsion. The illustration shows selected contributions, not the net force of a calculated molecule. Equal electron-number elements at r and twice r exert forces in a 4:1 ratio; opposite equal contributions cancel. The density field itself is schematic. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/density-force.svg">Static figure</a></figcaption>
</figure>

Equation (3) is an exact statement for the specified all-electron Coulomb Hamiltonian and electronic eigenstate [1,2]. This is not a classical approximation to the electrons. Exchange, electron correlation and electron kinetic energy all help determine the quantum-mechanical density appearing in the integral. They do not require additional explicit terms in the force expression for this Hamiltonian.

Notice the distinction from [Part I](/notes/physics/quantum-mechanics-of-molecules/). To evaluate the total electronic energy of an arbitrary state directly, we generally need more than its density: for example, the kinetic energy involves the 1-RDM. Yet the first derivative of the eigenstate energy with respect to a nuclear coordinate can be calculated from the density. The reason is not that those other quantities cease to matter. It is that their operators have no explicit dependence on that nuclear coordinate, and Eq. (2) accounts for the implicit wavefunction dependence.

This also explains why merely counting electrons on two atoms cannot determine their force. The integrand includes both a direction and a distance-dependent weight. Charge placed on one side of a nucleus pulls differently from the same charge placed on the other side. A spherical density centered at an isolated nucleus gives zero net electronic force by angular cancellation, even though every tiny volume attracts the nucleus.

## 4. How does an electric field change a nuclear force?

Suppose an additional external electrostatic potential $\phi(\mathbf r)$ is prescribed in the laboratory frame, independently of the molecule. In atomic units its contribution to the electronic potential energy is $v(\mathbf r)=-\phi(\mathbf r)$. It also acts directly on the positive nuclei, adding $\sum_A Z_A\phi(\mathbf R_A)$ to the molecular potential energy. Differentiating that contribution gives $Z_A\boldsymbol{\mathcal E}(\mathbf R_A)$, where $\boldsymbol{\mathcal E}=-\nabla\phi$ is the external electric field.

There are therefore two ways a field can change a nuclear force. It pushes the nucleus directly, and it changes the density that pulls on the nucleus. Comparing two electronic states at the **same nuclear geometry**, the change is exactly

$$
\textcolor{#306c53}{\delta\mathbf F_A=
Z_A\,\delta\boldsymbol{\mathcal E}(\mathbf R_A)
+Z_A\int\delta n(\mathbf r)\frac{\mathbf r-\mathbf R_A}{|\mathbf r-\mathbf R_A|^3}\,d^3\mathbf r.}\tag{4}
$$

The first term is the direct force change; the second is the density-mediated change. The nuclear repulsion cancels because the nuclei have not moved. This expression remains valid for a finite density change between well-defined eigenstates; no weak-field approximation has yet been made.

<figure id="force-paths" class="sf-figure" data-sf-kind="force-paths" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/force-paths.svg" alt="Two pathways from an applied field to nuclear force." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 4. Direct and density-mediated force.</strong> A prescribed electrostatic field acts directly on nuclei and indirectly through the electronic density. The direct and induced contributions can reinforce or oppose one another. The spectral contribution depends on both the external perturbation matrix element and the nuclear-force matrix element. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/force-paths.svg">Static figure</a></figcaption>
</figure>

We already know how to calculate the second term for a weak static perturbation. [Part IV](/notes/physics/electric-fields-and-electronic-response/) gave us the density response kernel $\chi(\mathbf r,\mathbf r')=\delta n(\mathbf r)/\delta v(\mathbf r')$. Define the vector

$$
\mathbf g_A(\mathbf r)=Z_A\frac{\mathbf r-\mathbf R_A}{|\mathbf r-\mathbf R_A|^3}.
$$

It is the electronic contribution to the force on nucleus $A$ per unit of electron number placed at $\mathbf r$. Inserting the linear response $\delta n(\mathbf r)=\int\chi(\mathbf r,\mathbf r')\delta v(\mathbf r')d^3\mathbf r'$ into Eq. (4) gives the first-order density-mediated force:

$$
\textcolor{#306c53}{\delta\mathbf F_A^{\mathrm{ind}}=\iint\mathbf g_A(\mathbf r)\chi(\mathbf r,\mathbf r')\delta v(\mathbf r')\,d^3\mathbf r'\,d^3\mathbf r.}\tag{5}
$$

This formula links the two theories. The response kernel tells us where the electrons redistribute, and the Coulomb factor tells us how that redistribution pulls on a particular nucleus. The potential perturbation is the electronic potential energy, so $\delta v=-\delta\phi$ in these units. The direct nuclear term of Eq. (4) must still be included for the total force.

One can go a step further by using the Lehmann representation. Let $T_m(\mathbf r)=\langle\Psi_0|\hat n(\mathbf r)|\Psi_m\rangle$ be the transition density and $\Delta E_m=E_m-E_0$ the electronic excitation energy. Define $\mathbf b_{Am}=\int\mathbf g_A(\mathbf r)T_m(\mathbf r)d^3\mathbf r$, the force matrix element, and $V_{m0}=\int T_m^*(\mathbf r')\delta v(\mathbf r')d^3\mathbf r'$, the perturbation matrix element. Equation (5) becomes

$$
\textcolor{#306c53}{\delta\mathbf F_A^{\mathrm{ind}}=-2\operatorname{Re}\sum_{m\ne0}\frac{\mathbf b_{Am}V_{m0}}{\Delta E_m}.}\tag{6}
$$

Each electronic excitation contributes only if the external potential couples to it and its transition density couples to the nuclear force. A large density response alone does not guarantee a large force change on a chosen nucleus: density changes at different positions can cancel in the force integral. The nondegenerate, static, weak-perturbation assumptions of [Part IV](/notes/physics/electric-fields-and-electronic-response/) apply to Eqs. (5)–(6).

## 5. The reciprocal relationship: moving a nucleus also changes the density

So far the nuclei have been fixed while we changed the external potential. What if we reverse the situation and move one nucleus instead?

Moving nucleus $A$ changes the potential energy experienced by every electron, just as an external perturbation does. The nuclear potential is $v_{\mathrm{nuc}}(\mathbf r)=-\sum_A Z_A/|\mathbf r-\mathbf R_A|$. Its first-order change under a displacement $d\mathbf R_A$ is

$$
dv_{\mathrm{nuc}}(\mathbf r)=-\mathbf g_A(\mathbf r)\cdot d\mathbf R_A.
$$

We can feed this change into the same response kernel, evaluated at the original geometry. For Cartesian component $\alpha$ of nucleus $A$,

$$
\frac{\partial n(\mathbf r)}{\partial R_{A\alpha}}=-\int\chi(\mathbf r,\mathbf s)g_{A\alpha}(\mathbf s)\,d^3\mathbf s.
\tag{7}
$$

This is the linear density response to an infinitesimal change in geometry, with the external potential held fixed. It assumes that the Hamiltonian changes only through the nuclear Coulomb potential and stays on the same smooth electronic branch. As usual for Coulomb operators, derivatives at the nuclear singularities are understood in their appropriate integral sense.

Compare Eqs. (5) and (7). Because the static ground-state kernel is symmetric, the response of the *electronic* force to an external electronic potential is minus the response of the electron density to a nuclear displacement:

$$
\textcolor{#306c53}{\frac{\delta F_{A\alpha}^{\mathrm{ind}}}{\delta v(\mathbf s)}=-\frac{\partial n(\mathbf s)}{\partial R_{A\alpha}}.}\tag{8}
$$

Here the functional derivative refers to the density-mediated force at fixed geometry, not to its direct external-field contribution. There is a simple way to see the same result. For the electronic energy $E_e[\mathbf R,v]$, the Hellmann–Feynman theorem gives $\delta E_e/\delta v=n$, and $F_{A\alpha}^{e}=-\partial E_e/\partial R_{A\alpha}$. If these mixed derivatives exist and commute, their order makes no difference. Equation (8) is therefore a **mixed response relation**, the molecular analogue of the mixed derivatives used widely in electronic-structure perturbation theory [3,4].

For a weak homogeneous field, there is another useful form. Denote its Cartesian components by $\mathcal E_\beta$. The total molecular dipole moment (electrons plus nuclei) is $\mu_\beta=-\partial U/\partial\mathcal E_\beta$. Since $F_{A\alpha}=-\partial U/\partial R_{A\alpha}$, the total force obeys

$$
\textcolor{#306c53}{\frac{\partial F_{A\alpha}}{\partial\mathcal E_\beta}=\frac{\partial\mu_\beta}{\partial R_{A\alpha}}.}\tag{9}
$$

Both derivatives are evaluated with the other independent variables fixed. The same quantity tells us how a field pushes a particular nucleus and how moving that nucleus changes the molecular dipole. For a displacement along a vibrational normal coordinate, a nonzero dipole derivative also underlies infrared activity in the electric-dipole approximation. The derivative is more informative than simply assigning a fixed partial charge to an atom: it contains the redistribution of the other electrons as that atom moves.

<figure id="mixed-response" class="sf-figure" data-sf-kind="mixed-response" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/mixed-response.svg" alt="Two mixed derivative relations, with distinct force conventions." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 5. Mixed-response reciprocity.</strong> Both derivatives follow from the same smooth energy function. The total force–field derivative equals the dipole–displacement derivative, whereas the electronic-force derivative with respect to electron potential energy is minus the density–displacement derivative. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/mixed-response.svg">Static figure</a></figcaption>
</figure>

## 6. A two-site model in which the nuclei can move

The equations above look rather different from the simple electronic models we have used so far. To make the connection tangible, let us give our familiar two-site system one movable nuclear coordinate $x$. Think of $x$ as a distortion that changes the relative energies of sites A and B. We will model the surrounding nuclear restoring energy as $kx^2/2$, with $k>0$, and let the site energy difference change by $gx$. A uniform field component $\mathcal E$ also changes the site energy difference by $-d\mathcal E$, where $d$ is a dipole scale. This is a small illustrative model, not an all-electron Coulomb description of a particular molecule. We omit any separate background nuclear dipole in it to isolate the electronic contribution to the field-dependent force.

$$
\begin{aligned}
H_e(x,\mathcal E)&=\begin{pmatrix}\Delta/2&-t\\-t&-\Delta/2\end{pmatrix},\\
\Delta&=gx-d\mathcal E,\\
U(x,\mathcal E)&=\frac12kx^2-\frac12\sqrt{\Delta^2+4t^2}.
\end{aligned}\tag{10}
$$

The last line is the ground-state potential energy: the first term is the restoring energy and the second is the lowest eigenvalue of the electronic Hamiltonian. Here the coupling $t$ is held constant; a more elaborate model could also allow it to depend on geometry. From [Part V](/notes/physics/why-molecules-respond-differently/) we know the population difference $q=n_A-n_B=-\Delta/\sqrt{\Delta^2+4t^2}$. Applying the Hellmann–Feynman theorem with respect to $x$ now gives

$$
F_x=-kx-\frac{g}{2}q.
\tag{11}
$$

Why does $q$ appear in a force? The operator $\partial H_e/\partial x=(g/2)(\hat n_A-\hat n_B)$ measures which site the electron occupies. If A has the larger population, increasing $x$ raises the electronic energy, and the electron favors motion in the opposite direction. The restoring term pulls toward $x=0$. At equilibrium these contributions balance.

<figure id="coupled-model" class="sf-figure" data-sf-kind="coupled-model" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/coupled-model.svg" alt="Charge, energy and force in a two-site electronic model with a movable coordinate." loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-coupled-model">Applied field (scaled units): <output for="sf-control-coupled-model"></output></label>
    <input type="range" id="sf-control-coupled-model">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Parameter sweep, not physical time</span></div>
  </div>
  <figcaption><strong>Figure 6. Coupled electronic and nuclear response.</strong> Exact solutions of Eq. (10), using scaled units with $t=1$, $g=1.4$, $k=1.2$ and $d=1$. A change in the field biases the charge population, produces a force at the old equilibrium, and shifts the energy minimum. The dots denote equilibria of the model, not simulated molecular structures. The control compares static equilibria; no real-time nuclear path is implied. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/coupled-model.svg">Static figure</a> · <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/coupled-model-sweep.gif">GIF animation</a></figcaption>
</figure>

Let $\kappa=\partial q/\partial\Delta$ be the charge response from [Part V](/notes/physics/why-molecules-respond-differently/). Differentiating Eq. (11) at fixed $x$ gives the field-induced change in force:

$$
\frac{\partial F_x}{\partial\mathcal E}=\frac{gd}{2}\kappa
=-\frac{2gd\,t^2}{(\Delta^2+4t^2)^{3/2}}.
\tag{12}
$$

In this model the dipole is $\mu=-\partial U/\partial\mathcal E=dq/2$. Because $\partial q/\partial x=g\kappa$, we have $\partial\mu/\partial x=gd\kappa/2$, exactly the same result. This checks Eq. (9) without any appeal to molecular intuition. A field-induced charge redistribution and a displacement-induced dipole change are two views of the same electronic response.

The example reveals something else: the field changes the force even if the nuclei have not yet moved. The new force is a slope of the new energy surface. If the nuclei are free to move, they may subsequently approach a new equilibrium; they do not instantaneously appear there.

### Clamped nuclei versus relaxed nuclei

We can make that distinction quantitative. Let $x_0$ be a stable equilibrium at zero field, and let $K=\partial^2 U/\partial x^2$ be the local curvature at that equilibrium. In the weak-field limit, expand the force about $x_0$:

$$
F_x(x_0+\delta x,\mathcal E)\approx -K\delta x+B\mathcal E,
\qquad B=\left.\frac{\partial F_x}{\partial\mathcal E}\right|_{x_0,0}.
$$

The new equilibrium has zero force, so $\delta x=B\mathcal E/K$. The same field-induced force produces a larger displacement if the structure is mechanically soft (small positive $K$). This is why the electronic response alone does not determine the size of a molecular deformation.

The molecular dipole can change both because the electrons polarize at fixed geometry and because the equilibrium geometry changes. Define the clamped-nuclei polarizability $\alpha_{\mathrm{el}}=\partial\mu/\partial\mathcal E|_x$. Since $\partial\mu/\partial x=B$ by Eq. (9), the relaxed dipole has the response

$$
\textcolor{#306c53}{\alpha_{\mathrm{relaxed}}=\alpha_{\mathrm{el}}+\frac{B^2}{K}.}\tag{13}
$$

The second term is the contribution of structural relaxation in this harmonic, zero-temperature equilibrium model. It is positive for a stable mode. For a free molecule one must specify its orientation and remove rigid translations and rotations when discussing internal relaxation. Thermal reorientation and vibrational quantum effects can add other contributions; Eq. (13) is not a general finite-temperature dielectric formula.

<figure id="relaxation" class="sf-figure" data-sf-kind="relaxation" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/relaxation.svg" alt="Comparison of clamped and relaxed polarizability in the two-site model." loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-relaxation">Effective stiffness K: <output for="sf-control-relaxation"></output></label>
    <input type="range" id="sf-control-relaxation">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Weak-field local harmonic response</span></div>
  </div>
  <figcaption><strong>Figure 7. Clamped and relaxed polarizability.</strong> The same two-site model, shown near zero field. Allowing the nuclear coordinate to relax increases the dipole response. The slopes are calculated from Eq. (13); no thermal or rotational contribution is included. Vary the positive effective curvature while holding the electronic parameters fixed. This is a local weak-field model. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/relaxation.svg">Static figure</a></figcaption>
</figure>

There is an important lesson here for interpreting a measured response. The fixed-geometry density kernel from [Part IV](/notes/physics/electric-fields-and-electronic-response/) describes an electronic adjustment. A measurement slow enough for nuclear motion can include additional structural changes. They are related, but they are not the same response function.

## 7. From individual forces to the entire energy surface

A force describes what happens locally in configuration space. We can recover an energy difference by adding up the work done by the force as we move along a path. For an isolated electronic surface in a fixed conservative environment, Eq. (1) implies

$$
\textcolor{#306c53}{U(\mathbf R_2)-U(\mathbf R_1)=-\int_{\mathbf R_1}^{\mathbf R_2}\sum_A\mathbf F_A(\mathbf R)\cdot d\mathbf R_A.}\tag{14}
$$

Here the integral is over a path through the $3M$-dimensional nuclear configuration space. The result depends only on the endpoints, provided the force is the gradient of the same differentiable energy surface throughout the path. The individual forces are not constant during this process; as the nuclei move, the electronic problem must be solved again.

<figure id="landscape" class="sf-figure" data-sf-kind="landscape" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/landscape.svg" alt="A two-coordinate potential energy surface with its gradient forces." loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-landscape">Path height h: <output for="sf-control-landscape"></output></label>
    <input type="range" id="sf-control-landscape">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Path comparison, not a dynamical trajectory</span></div>
  </div>
  <figcaption><strong>Figure 8. Energy landscape, forces and path heights.</strong> Contours of the illustrative energy surface $U(x,y)=(x^2-1)^2/4+y^2/2$, with arrows proportional to $-\nabla U$. Two paths connect the same minima and pass through different regions of the landscape. Their integrated work is identical, but their maximum energies need not be. The path height is adjustable; only the stationary saddle is a transition-state candidate. The arbitrary curved path maximum is not a stationary saddle. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/landscape.svg">Static figure</a></figcaption>
</figure>

This is an important difference between a potential energy difference and a reaction barrier. Two paths connecting the same states can pass through different heights on the landscape. A force that initially points toward the product does not guarantee that the subsequent path has a low barrier. It may lead to a local minimum or toward a different configuration entirely.

At a stationary geometry all the independent components of the gradient vanish. To decide whether the geometry is stable, we need the next derivative of the energy. For nuclear Cartesian coordinates, collect these derivatives into a matrix called the **Hessian**:

$$
K_{A\alpha,B\beta}=\frac{\partial^2 U}{\partial R_{A\alpha}\partial R_{B\beta}}
=-\frac{\partial F_{A\alpha}}{\partial R_{B\beta}}.
$$

Near a stationary geometry, a small displacement changes the energy by approximately $\tfrac12\delta\mathbf R^{\mathsf T}K\delta\mathbf R$. At a stable minimum the curvature is positive in the internal vibrational directions. At an ordinary first-order saddle point, one internal direction has negative curvature: motion in either direction along it initially lowers the energy. Such saddles are central to the description of chemical transition states on a potential energy surface.

Unlike the first energy derivative in Eq. (2), the second derivative generally does depend explicitly on the electronic response. The nuclei move, the density changes, and the resulting force changes again. Optional Note C shows the corresponding Hessian formula in terms of $\chi$. It provides a direct link between response theory and molecular force constants.

## 8. How the nuclei actually move

An energy surface tells us where forces point, but not how a molecule travels through it. To predict motion we also need the nuclear masses and initial velocities. In classical Born–Oppenheimer molecular dynamics, we propagate the nuclear positions with Newton's equation:

$$
\textcolor{#306c53}{M_A\frac{d^2\mathbf R_A}{d\tau^2}=\mathbf F_A=-\nabla_{\mathbf R_A}U.}\tag{15}
$$

Here $M_A$ is the nuclear mass and $\tau$ is time (we use $\tau$ to distinguish time from the electronic coupling $t$). At a given instant, we solve the electronic problem at the current nuclear geometry and calculate the forces. We then advance the positions and velocities a short step, solve for the new electronic state, and repeat. In this approximation the electrons follow the selected adiabatic electronic surface, rather than being propagated as independent classical particles. This is the basis of Born–Oppenheimer molecular dynamics [5].

The simplest example is a diatomic molecule near equilibrium. For the relative displacement $x=R-R_e$, the energy is approximately $U(R_e)+kx^2/2$, where now $k$ denotes the local bond force constant. The equation of motion is $\mu_{\mathrm{red}}\ddot x=-kx$, with reduced mass $\mu_{\mathrm{red}}=M_AM_B/(M_A+M_B)$. If the molecule is released from $x=x_0$ with zero initial velocity, the solution is

$$
x(\tau)=x_0\cos(\omega\tau),\qquad \omega=\sqrt{\frac{k}{\mu_{\mathrm{red}}}}.
$$

This explains why replacing hydrogen with deuterium changes the vibrational frequency even though the clamped-nuclei Coulomb Hamiltonian is essentially unchanged: the nuclear masses enter the dynamics, not the electronic potential energy surface in this approximation. For $\mathrm{H}_2$ and $\mathrm{D}_2$, taking the deuterium nucleus to be twice as heavy gives $\omega_{\mathrm{D}_2}\approx\omega_{\mathrm{H}_2}/\sqrt2$.

<figure id="nuclear-motion" class="sf-figure" data-sf-kind="nuclear-motion" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/electrons-and-nuclear-forces/nuclear-motion.svg" alt="Motion on the same harmonic potential for two different nuclear masses." loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-nuclear-motion">Scaled physical time: <output for="sf-control-nuclear-motion"></output></label>
    <input type="range" id="sf-control-nuclear-motion">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play time</button><button type="button" data-sf-reset>Reset</button><span>Forward classical model time; finite playback</span></div>
  </div>
  <figcaption><strong>Figure 9. Classical nuclear motion.</strong> Classical harmonic motion after release from the same displacement, with equal force constants and a factor of two difference in reduced mass. The time axis is scaled by the lighter oscillator's period; the curves are not experimental hydrogen spectra. Both oscillators have equal initial potential energy; the energy bars show its exchange with kinetic energy. The animation follows forward model time and does not loop. <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/nuclear-motion.svg">Static figure</a> · <a class="sf-full" href="/images/notes/electrons-and-nuclear-forces/nuclear-motion.gif">GIF animation</a></figcaption>
</figure>

Of course, nuclei themselves are quantum particles. The classical approximation neglects phenomena such as zero-point motion, quantized vibrational levels and tunneling. When these matter, the nuclear wavefunction can instead be propagated on the Born–Oppenheimer energy surface, using the nuclear Hamiltonian $\hat H_n=-\sum_A\nabla_A^2/(2M_A)+U(\mathbf R)$. Near crossings or very small gaps between electronic surfaces, even the single-surface Born–Oppenheimer approximation can break down; electronic transitions and nonadiabatic coupling then become important. The force on a nucleus alone cannot describe all of this physics.

It is also worth separating geometry optimization from molecular dynamics. An optimization algorithm moves coordinates to reduce energy and find a stationary structure. A dynamical trajectory follows Newton's equation and includes inertia. In isolated conservative dynamics, kinetic plus potential energy is conserved, so the molecule need not stop at the minimum; it may oscillate around it. Dissipation into other degrees of freedom or an external environment is a different physical process.

## 9. A practical subtlety: calculating accurate forces

Equation (3) was derived for an exact eigenstate of an all-electron Coulomb Hamiltonian. Real electronic-structure calculations use approximations. Can we simply insert a numerically calculated density into it and obtain the gradient of the calculated energy?

Not always. Suppose we represent a molecular orbital as a sum of atom-centered basis functions $\phi_\nu(\mathbf r;\mathbf R)$, with optimized coefficients. When a nucleus moves, the basis functions centered on it move as well. Optimizing the coefficients makes the approximate energy stationary with respect to those coefficients, but it does not make the energy stationary with respect to arbitrary wavefunction changes outside the finite basis. The cancellation in the proof of Eq. (2) may therefore be incomplete. The resulting basis-response contribution to the gradient is called a **Pulay term** [6,7].

For a normalized approximate wavefunction $|\widetilde\Psi\rangle$ with energy expectation $\widetilde E$, the exact product rule can be rearranged as

$$
\frac{d\widetilde E}{d\lambda}=\left\langle\widetilde\Psi\middle|\frac{\partial\hat H}{\partial\lambda}\middle|\widetilde\Psi\right\rangle+2\operatorname{Re}\left\langle\frac{\partial\widetilde\Psi}{\partial\lambda}\middle|(\hat H-\widetilde E)\middle|\widetilde\Psi\right\rangle.
$$

The second term contains the eigenstate residual $(\hat H-\widetilde E)|\widetilde\Psi\rangle$. It vanishes for an exact eigenstate but not necessarily for an approximate one. This identity also explains why electronic convergence matters for calculating accurate forces. Practical analytical-gradient methods account for the parameter dependence of the chosen energy approximation, including basis-response terms where required. Pseudopotentials and other nonlocal operators also change the simple all-electron force expression; their explicit derivatives must be included. The Hellmann–Feynman theorem itself remains valid under its assumptions.

A useful numerical check is to recompute the total energy at displaced geometries. For a Cartesian component $R_{A\alpha}$ and a small step $h$,

$$
F_{A\alpha}\approx-\frac{U(\mathbf R+h\mathbf e_{A\alpha})-U(\mathbf R-h\mathbf e_{A\alpha})}{2h},
$$

where $\mathbf e_{A\alpha}$ is the unit displacement along that coordinate. This central difference approaches the gradient for a smooth surface with sufficiently converged energies. If $h$ is too large, higher-order changes distort the derivative; if it is too small, numerical energy errors are amplified. A comparison with analytical forces over several step sizes is often more informative than using a single tiny displacement.

## 10. Putting electrons and nuclei on the same picture

We can now answer the opening question. A stretched molecule experiences a restoring force because its energy changes with nuclear separation. In an exact clamped-nuclei Coulomb eigenstate, the electron density and nuclear charges determine that force through Eq. (3). An external electrostatic potential changes the force both directly and by changing the density. Once nuclei move, the nuclear potential changes, and so does the electronic state. Equations (5)–(9) quantify the first-order connection in both directions.

There is no need to assign a separate physical force to every chemical bond. The full electronic structure determines the energy landscape and the forces acting on all the nuclei. Bond stretching, bending, vibrational motion and chemical rearrangement are different ways of moving on such a landscape.

So far we have considered potential energies at fixed or relaxed geometries, not the probabilities of configurations in a thermal environment. A chemical reaction in solution or in a biological system also involves fluctuations, entropy, competing pathways and the possibility of crossing a free-energy barrier. [The final article in this series](/notes/physics/electric-fields-and-chemical-catalysis/) will ask how electric fields change reaction energies and barriers, and why stabilizing one molecular state is not necessarily the same as catalyzing a reaction.

## Optional mathematical notes

<details markdown="1">
<summary>A. Deriving the Coulomb force and checking the signs</summary>

Write $\mathbf u=\mathbf r-\mathbf R_A$ and $u=|\mathbf u|$. Since $\partial u/\partial R_{A\alpha}=-u_\alpha/u$, the derivative of $1/u$ is $+u_\alpha/u^3$. Thus

$$
\frac{\partial}{\partial R_{A\alpha}}\left(-\frac{Z_A}{u}\right)=-Z_A\frac{u_\alpha}{u^3}.
$$

Taking the negative derivative and using the density gives the attraction in Eq. (3). In contrast, for $\mathbf w=\mathbf R_A-\mathbf R_B$, the derivative of $1/|\mathbf w|$ with respect to $R_{A\alpha}$ is $-w_\alpha/|\mathbf w|^3$. Its negative derivative gives repulsion. The direct force from the external potential follows from $-\nabla_{\mathbf R_A}(Z_A\phi)=Z_A\boldsymbol{\mathcal E}$. In SI units the Coulomb forces acquire the factor $e^2/(4\pi\varepsilon_0)$ when $Z$ is a charge number and $n$ a number density, and the direct term is $Z_A e\boldsymbol{\mathcal E}$.

</details>

<details markdown="1">
<summary>B. A mixed-response formula directly from the eigenstates</summary>

For a smooth nondegenerate eigenstate and two scalar parameters $a,b$, differentiate $\partial_a E=\langle\Psi_0|\partial_a\hat H|\Psi_0\rangle$ with respect to $b$ and insert the first-order state correction from [Part IV](/notes/physics/electric-fields-and-electronic-response/). The result is

$$
\partial_b\partial_a E=\langle\Psi_0|\partial_b\partial_a\hat H|\Psi_0\rangle
-2\operatorname{Re}\sum_{m\ne0}\frac{\langle\Psi_0|\partial_a\hat H|\Psi_m\rangle\langle\Psi_m|\partial_b\hat H|\Psi_0\rangle}{E_m-E_0}.
$$

For real parameters, the second term is symmetric under exchange of $a$ and $b$, by Hermiticity and taking the real part. If $a$ is a nuclear coordinate and $b$ scales an external potential, the two operators in the numerator are a nuclear-potential derivative and a one-body potential perturbation. With the minus sign relating force to energy gradient, this recovers the density-mediated force of Eq. (6). For the total molecular energy, explicit mixed derivatives, such as the direct coupling of a nucleus to the applied field, must also be included. The formula is for differentiable eigenbranches and assumes the response exists.

</details>

<details markdown="1">
<summary>C. Electronic response in the nuclear Hessian</summary>

Let $a,b$ label nuclear Cartesian coordinates and define $w_a(\mathbf r)=\partial v_{\mathrm{nuc}}(\mathbf r)/\partial R_a$. With a fixed external potential and a fixed electron number, Eq. (7) says $\partial n/\partial R_b=\chi w_b$. Differentiating the first derivative of the molecular energy gives

$$
\begin{aligned}
K_{ab}={}&\partial_a\partial_b V_{nn}
+\partial_a\partial_b\sum_A Z_A\phi(\mathbf R_A)\\
&+\int n(\mathbf r)\partial_a\partial_b v_{\mathrm{nuc}}(\mathbf r)d^3\mathbf r\\
&+\iint w_a(\mathbf r)\chi(\mathbf r,\mathbf r')w_b(\mathbf r')d^3\mathbf r\,d^3\mathbf r'.
\end{aligned}
$$

The first three terms describe explicit second derivatives of the Hamiltonian, including nuclear interactions. The last term is the change in the electronic state. For all-electron Coulomb potentials, their second derivatives include distributional terms at the nuclei; the integrals must be evaluated with this in mind. Because the ground-state static $\chi$ is negative semidefinite, the response contribution alone is negative semidefinite when these quadratic forms exist. This does not imply that the full Hessian is negative, or that all bonds soften under an external field.

For small vibrations, linearize Newton's equation about equilibrium: $\mathsf M\delta\ddot{\mathbf R}=-K\delta\mathbf R$, where $\mathsf M$ is the diagonal matrix of nuclear masses, each repeated for its three Cartesian components. The mass-weighted Hessian $\mathsf M^{-1/2}K\mathsf M^{-1/2}$ has eigenvalues $\omega_j^2$ for normal modes. Rigid translations and rotations are removed in an isolated molecule; negative internal eigenvalues signal unstable directions rather than ordinary oscillations.

</details>

<details markdown="1">
<summary>D. The two-site model and structural polarizability</summary>

At zero field, the symmetric equilibrium of Eq. (10) is $x_0=0$ when $k>g^2/(4t)$. To see this, note that

$$
\left.\frac{\partial^2U}{\partial x^2}\right|_{0,0}=k-\frac{g^2}{4t}\equiv K.
$$

The electronic part lowers the curvature because $\kappa(\Delta=0)=-1/(2t)$. We have $B=-gd/(4t)$ and $\alpha_{\mathrm{el}}=d^2/(4t)$ at this equilibrium. Consequently the leading displacement is $x_{\mathrm{eq}}\approx-gd\mathcal E/(4tK)$, and the relaxed polarizability is $d^2/(4t)+g^2d^2/(16t^2K)$. The plots in Figures 6 and 7 use these expressions or the exact ground-state energy and its numerically minimized geometry. With the stated parameters, $K=0.71$, $B=-0.35$, $\alpha_{\mathrm{el}}=0.25$ and $\alpha_{\mathrm{relaxed}}\approx0.423$ in scaled units.

For several internal coordinates, collect the linear force coefficients into a matrix $B$ with entries $B_{a\beta}=\partial F_a/\partial\mathcal E_\beta$. On the stable internal subspace the equilibrium condition gives $\delta\mathbf R=K^{-1}B\boldsymbol{\mathcal E}$, and the static structural contribution to the polarizability tensor is $B^{\mathsf T}K^{-1}B$. The inverse is restricted to that subspace; zero modes or unstable directions cannot be handled by this simple harmonic relaxation formula.

</details>

## Further reading

[1] R. P. Feynman, [Forces in Molecules](https://doi.org/10.1103/PhysRev.56.340), *Physical Review* **56**, 340–343 (1939). The original molecular force analysis associated with the Hellmann–Feynman theorem.

[2] P. Politzer and J. S. Murray, [The Hellmann-Feynman theorem: a perspective](https://doi.org/10.1007/s00894-018-3784-7), *Journal of Molecular Modeling* **24**, 266 (2018). Discusses the physical interpretation of nuclear forces in terms of charge distributions.

[3] S. Baroni, S. de Gironcoli, A. Dal Corso and P. Giannozzi, [Phonons and related crystal properties from density-functional perturbation theory](https://doi.org/10.1103/RevModPhys.73.515), *Reviews of Modern Physics* **73**, 515–562 (2001). A broad treatment of electronic response, force constants and mixed perturbations in the context of solids.

[4] X. Wu, D. Vanderbilt and D. R. Hamann, [Systematic treatment of displacements, strains, and electric fields in density-functional perturbation theory](https://doi.org/10.1103/PhysRevB.72.035105), *Physical Review B* **72**, 035105 (2005). Develops coupled response tensors as mixed energy derivatives for insulating crystals.

[5] *Physical Chemistry II: Quantum Chemistry and Spectroscopy*, [The Born–Oppenheimer approximation](https://www.physchem.no/physchem_book/chapters-17-born-oppenheimer.html). A readable introduction to the electronic potential energy surface and classical and quantum nuclear dynamics.

[6] P. Pulay, [Ab initio calculation of force constants and equilibrium geometries in polyatomic molecules. I. Theory](https://doi.org/10.1080/00268976900100941), *Molecular Physics* **17**, 197–204 (1969). Foundational work on molecular gradients in finite basis calculations.

[7] P. Pulay, [Analytical derivatives, forces, force constants, molecular geometries, and related response properties in electronic structure theory](https://doi.org/10.1002/wcms.1171), *WIREs Computational Molecular Science* **4**, 169–181 (2014). A review of analytical gradients and related molecular response properties.
