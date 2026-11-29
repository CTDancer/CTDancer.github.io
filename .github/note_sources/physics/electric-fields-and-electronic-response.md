---
title: "How Do Electric Fields Reshape Electronic Structure?"
category: Physics
learning_order: 4
date: 2026-11-29
tags: [Quantum Mechanics, Electronic Structure, Electrostatics, Linear Response, Perturbation Theory]
summary: "From electrostatic potentials and perturbation theory to the Lehmann representation"
figure_scripts:
  - /assets/js/qm-response-visualizations.js
---

In [Part III](/notes/physics/electron-density-and-dft/), we saw that changing the potential energy of an electron at one site can change its probability of occupying another. This happens in real molecules too. Bring a positive charge close to a neutral molecule, and its electron cloud can shift toward that charge without the molecule gaining or losing an electron. We call this redistribution *electronic polarization*.

But how much does the density change? And why might a perturbation near one end of a molecule affect electrons at the other end? Answering these questions requires more than knowing the force on an electron. It requires knowing how the entire electronic quantum state responds to a change in its Hamiltonian.

We will develop that connection using the two-site model from the previous articles, then generalize it to a continuous electron density. The result is a remarkably informative formula: the static Lehmann representation of the density response function. This article builds on [Part I](https://ctdancer.github.io/notes/physics/quantum-mechanics-of-molecules/), [Part II](/notes/physics/quantum-mechanics-of-chemical-bonds/), and [Part III](/notes/physics/electron-density-and-dft/). We keep the nuclei fixed, use a fixed number of electrons, and assume a nondegenerate, isolated electronic ground state and sufficiently weak static perturbations unless stated otherwise. After introducing electrostatics in SI notation, we use atomic units ($\hbar=m_e=e=4\pi\varepsilon_0=1$) for electronic structure.

## 1. What does an electric field actually change?

Imagine placing a positive test charge in the space around a molecule. The electric field $\mathbf E(\mathbf r)$ tells us the force per unit positive charge at position $\mathbf r$. Another way to describe the same electrostatic environment is through a scalar electric potential $\phi(\mathbf r)$, which tells us the potential energy per unit charge. A particle of charge $q$ has potential energy $q\phi(\mathbf r)$ and feels a force $q\mathbf E(\mathbf r)$. Since a conservative force points down the potential-energy slope, these two descriptions are related by

$$
\textcolor{#306c53}{\mathbf E(\mathbf r)=-\nabla\phi(\mathbf r).}\tag{1}
$$

The gradient gives the direction and rate of steepest increase of the potential. The minus sign makes the field point toward lower electric potential. For an electron, however, $q=-e$, where $e$ is the positive elementary charge. Its potential energy and force are therefore

$$
v(\mathbf r)=-e\phi(\mathbf r),\qquad \mathbf F_e(\mathbf r)=-e\mathbf E(\mathbf r).
$$

An electron tends toward higher electric potential, which is lower *electron potential energy*. Keeping these two potentials distinct will save us from sign errors later. [1]

{% include scientific-figure.html id="field-and-potential" kind="field-and-potential" src="/images/notes/electric-fields-and-electronic-response/field-and-potential.svg" title="Figure 1. Electric field and electron potential energy." alt="Figure 1. Electric field and electron potential energy." caption="Uniform positive field in a one-dimensional schematic, choosing the potential zero at x = 0. The electric potential decreases while the electron potential energy increases. Force points left; no electron trajectory is implied." %}

In quantum mechanics, the electron is not a point following a classical trajectory. Nevertheless, its potential energy enters the Hamiltonian in exactly the way we saw in [Part I](/notes/physics/quantum-mechanics-of-molecules/). Write the original electronic Hamiltonian as $\hat H_0$, including electron kinetic energy, electron–nucleus attraction, electron repulsion and any reference environment. If we apply an additional electrostatic potential $\delta\phi$, the new Hamiltonian is

$$
\textcolor{#306c53}{\hat H=\hat H_0+\hat V,\qquad \hat V=\sum_{i=1}^N\delta v(\mathbf r_i),\qquad \delta v=-e\,\delta\phi.}\tag{2}
$$

Here $\hat V$ is the energy operator added to the system, called a *perturbation*. It acts on every electron. We use the symbol $\delta$ to indicate an additional potential relative to the reference, rather than the entire potential experienced by the electrons. In atomic units $e=1$.

This equation reveals why the potential, rather than the electric-field vector itself, is a convenient input to electronic structure theory. It specifies the energy change everywhere that an electron might be found. The field describes the spatial slope of that energy, with the charge-dependent sign accounted for. An arbitrary constant added to $\delta v$ shifts every $N$-electron energy by the same amount and leaves the wavefunctions unchanged.

### Where does the field come from?

A static potential is not arbitrary: it is generated by charges and boundary conditions. In vacuum, a charge density $\rho_{\mathrm{ch}}$ produces a potential satisfying Poisson's equation,

$$
\nabla\cdot\mathbf E=\frac{\rho_{\mathrm{ch}}}{\varepsilon_0},\qquad
\nabla^2\phi=-\frac{\rho_{\mathrm{ch}}}{\varepsilon_0}.
$$

The first equation is Gauss's law in differential form; the second follows by substituting Eq. (1). In a region containing none of the source charges, the potential due to those sources satisfies Laplace's equation, $\nabla^2\phi=0$. The field can still be strong and spatially nonuniform there.

The total charge density of a molecule contains its positive nuclei and negative electronic density. In SI notation it is $\rho_{\mathrm{mol}}(\mathbf r)=e\sum_A Z_A\delta^{(3)}(\mathbf r-\mathbf R_A)-en(\mathbf r)$. When electrons redistribute, the electrostatic field they generate changes too. In Eq. (2), however, we vary only the added *external* potential. The electron–electron interactions are already part of $\hat H_0$. A fully interacting response to the added potential includes their effects; it does not require us to add the induced electronic field a second time.

## 2. A field can change a ground state without exciting the system

Let us return to a single electron with two orthonormal localized states $|A\rangle$ and $|B\rangle$. As before, a coupling $t>0$ allows the electron to delocalize between the two sites. In the absence of a site-energy difference,

$$
H_0=\begin{pmatrix}0&-t\\-t&0\end{pmatrix},\qquad
|+\rangle=\frac{|A\rangle+|B\rangle}{\sqrt2},\quad
|-\rangle=\frac{|A\rangle-|B\rangle}{\sqrt2}.
$$

The symmetric state $|+\rangle$ has energy $-t$, while $|-\rangle$ has energy $+t$. An electron in either state has equal site populations.

Now lower the electron potential energy of site A by an amount $u$ while leaving B unchanged. This could approximate the effect of an external positive charge nearer A than B. The Hamiltonian becomes

$$
H(u)=\begin{pmatrix}-u&-t\\-t&0\end{pmatrix}.
$$

Solving this matrix exactly gives the new ground-state site populations (see Note A):

$$
n_A(u)=\frac12+\frac{u}{2\sqrt{u^2+4t^2}},\qquad n_B(u)=1-n_A(u).
$$

For small $u/t$, the denominator is approximately $2t$, giving

$$
\textcolor{#306c53}{\delta n_A\approx\frac{u}{4t},\qquad \delta n_B\approx-\frac{u}{4t}.}\tag{3}
$$

Here $\delta n_A=n_A(u)-n_A(0)$. If $t=1$ eV and $u=0.2$ eV, the exact occupation of A is approximately 0.5498; the linear approximation gives 0.5500. The electron has shifted toward A, but its total occupation is still one. Notice that the density at B changes even though we did not change the potential energy at B.

{% include scientific-figure.html id="two-site-response" kind="two-site-response" src="/images/notes/electric-fields-and-electronic-response/two-site-response.svg" title="Figure 2. A local potential changes both site populations." alt="Figure 2. A local potential changes both site populations." caption="Exact two-site ground-state populations and their weak-field tangents, with fixed coupling t. Drag the slider to lower or raise the site-A energy. The linear approximation can exceed the physical occupation bounds at large perturbations. The shaded interval indicates small perturbations, not a universal accuracy threshold." interactive=true label="Site-A potential lowering u/t" progression="Parameter sweep, not physical time" %}

The new ground state is no longer purely symmetric. It has a larger amplitude on A and can be expressed as a combination of the original symmetric and antisymmetric states. The latter contributes because it provides a way to increase one amplitude while decreasing the other. For small $u$,

$$
|\Psi(u)\rangle\approx |+\rangle+\frac{u}{4t}|-\rangle.
$$

This expression describes the ground state of the *new* Hamiltonian, using eigenstates of the *old* one as a basis. It does not mean that the electron has absorbed energy and moved into a higher-energy eigenstate of the new Hamiltonian. If a field is switched on suddenly, real electronic excitations and time-dependent motion may occur instead. Here we ask a static question: how do two ground states differ when their Hamiltonians differ slightly?

The two-site result is simple enough to obtain by diagonalization. A molecule has many electronic states, and we need a more general way to calculate their changes without solving a completely new eigenvalue problem for every small perturbation.

## 3. Perturbation theory: how much of each state is mixed in?

Assume the original eigenstates $|\Psi_m\rangle$ and their energies $E_m$ satisfy $\hat H_0|\Psi_m\rangle=E_m|\Psi_m\rangle$, where $m=0$ denotes the ground state. Introduce a dimensionless parameter $\lambda$ multiplying the perturbation, so that $\hat H(\lambda)=\hat H_0+\lambda\hat V$. It lets us vary the perturbation continuously from zero.

When $\lambda$ is small, we can expand the new ground state and its energy just as we would expand an ordinary function using a Taylor series:

$$
\begin{aligned}
|\Psi(\lambda)\rangle&=|\Psi_0\rangle+\lambda|\Psi^{(1)}\rangle+O(\lambda^2),\\
E(\lambda)&=E_0+\lambda E^{(1)}+O(\lambda^2).
\end{aligned}
$$

The superscript $(1)$ means the first-order correction, not the first excited state. The notation $O(\lambda^2)$ groups terms of second and higher order. We can choose the phase and first-order normalization of the state so that $\langle\Psi_0|\Psi^{(1)}\rangle=0$. The correction then lies entirely along directions orthogonal to the original ground state. Hence we can expand it using the other eigenstates:

$$
|\Psi^{(1)}\rangle=\sum_{m\ne0}c_m|\Psi_m\rangle.
$$

The unknown coefficients $c_m$ are precisely what we need. Substitute the expansions into the Schrödinger equation and keep only terms proportional to $\lambda$. The zeroth-order terms cancel because we already solved the original problem. The remaining equation is

$$
(\hat H_0-E_0)|\Psi^{(1)}\rangle
=(E^{(1)}-\hat V)|\Psi_0\rangle.
$$

Taking the inner product with the original ground state gives $E^{(1)}=\langle\Psi_0|\hat V|\Psi_0\rangle$. Taking it instead with an excited state $\langle\Psi_m|$ makes the $E^{(1)}$ term vanish by orthogonality, while $\hat H_0-E_0$ contributes $E_m-E_0$. Rearranging gives the standard first-order result of nondegenerate, time-independent perturbation theory: [2,3]

$$
\textcolor{#306c53}{c_m=\frac{\langle\Psi_m|\hat V|\Psi_0\rangle}{E_0-E_m},\qquad
|\Psi^{(1)}\rangle=\sum_{m\ne0}\frac{\langle\Psi_m|\hat V|\Psi_0\rangle}{E_0-E_m}|\Psi_m\rangle.}\tag{4}
$$

There are two factors controlling each contribution. The numerator is the matrix element of the perturbation between the two states. It tells us whether the perturbation couples those states at all. The denominator is minus the excitation energy $\Delta E_m=E_m-E_0$. All else equal, a nearby energy level is easier to mix into the ground state than a distant level. A small energy gap alone does not guarantee a large response: the numerator can vanish, for example because of symmetry.

{% include scientific-figure.html id="state-mixing" kind="state-mixing" src="/images/notes/electric-fields-and-electronic-response/state-mixing.svg" title="Figure 3. Coupling and excitation energy control basis mixing." alt="Figure 3. Coupling and excitation energy control basis mixing." caption="Illustrative signed matrix elements and gaps in the same energy unit. The bars represent first-order amplitude coefficients, not probabilities. The intermediate excited state has zero coupling despite its finite gap. The corrected ground state is written in the old eigenbasis; no physical excitation is depicted." %}

We can immediately check Eq. (4) against our two-site example. The perturbation is $\hat V=-u|A\rangle\langle A|$, so $\langle-|\hat V|+\rangle=-u/2$, while $E_0-E_1=-2t$. Therefore $c_1=u/(4t)$, exactly the coefficient found earlier. The first-order energy shift is $-u/2$, the potential change multiplied by the original occupation of A. These are different quantities: the energy shift is a scalar, while the state correction changes the electronic distribution.

Throughout the remainder of the article, we absorb the small factor $\lambda$ into $\hat V$ and $\delta v$, and use $\delta\Psi$ for the resulting first-order correction. The sum over excited states is understood to include continuum contributions where necessary. In a finite orbital basis it becomes an ordinary sum. The expansion assumes a well-separated reference ground state and perturbations small enough that higher-order corrections are negligible.

## 4. From wavefunction changes to density changes

Equation (4) tells us how the quantum state changes. To find the density, recall from [Part I](/notes/physics/quantum-mechanics-of-molecules/) that the density operator counts electrons at a given observation point:

$$
\hat n(\mathbf r)=\sum_i\delta^{(3)}(\mathbf r-\mathbf r_i),\qquad
n_0(\mathbf r)=\langle\Psi_0|\hat n(\mathbf r)|\Psi_0\rangle.
$$

The Dirac delta selects an electron's coordinate in a spatial integral. Using this property, we can express the entire perturbation operator from Eq. (2) as

$$
\hat V=\int\hat n(\mathbf r')\delta v(\mathbf r')\,d^3\mathbf r'.\tag{5}
$$

This is just another way of writing the sum of the added potential energies of all electrons. It is useful because both our input, $\delta v$, and our output, the density, can now be described using the same density operator.

### A density between two different states

The new state is approximately $|\Psi_0\rangle+|\delta\Psi\rangle$. Substituting it into the density expectation value and keeping the first-order terms yields

$$
\begin{aligned}
\delta n(\mathbf r)&=\langle\Psi_0|\hat n(\mathbf r)|\delta\Psi\rangle+\langle\delta\Psi|\hat n(\mathbf r)|\Psi_0\rangle\\
&=2\operatorname{Re}\langle\Psi_0|\hat n(\mathbf r)|\delta\Psi\rangle.
\end{aligned}
$$

The two terms are complex conjugates because the density operator is Hermitian. The omitted term $\langle\delta\Psi|\hat n|\delta\Psi\rangle$ and normalization corrections are of second or higher order. Substituting the expansion over excited states gives

$$
\delta n(\mathbf r)=2\operatorname{Re}\sum_{m\ne0}c_m T_m(\mathbf r),\qquad
\textcolor{#306c53}{T_m(\mathbf r)=\langle\Psi_0|\hat n(\mathbf r)|\Psi_m\rangle.}\tag{6}
$$

The function $T_m$ is called a *transition density*. Unlike $n_0$, it contains a different state on each side of the density operator. It describes the spatial pattern of the first-order density change associated with mixing these states, with the actual magnitude and sign determined by $c_m$. It is not the electron density of the excited state, nor the difference between that density and the ground-state density.

For one electron, the delta function reduces this matrix element to a simple product, $T_m(\mathbf r)=\Psi_0^*(\mathbf r)\Psi_m(\mathbf r)$ (with a spin sum if needed). In a many-electron system, it involves the corresponding integral of the product of two many-electron wavefunctions over the remaining electron coordinates. This is the off-diagonal-in-state counterpart of the ordinary density formula from [Part I](/notes/physics/quantum-mechanics-of-molecules/); Note B connects it to the one-particle transition density matrix.

To see what a transition density looks like, consider a one-dimensional electron confined by a harmonic potential. In dimensionless oscillator units the real ground and first excited wavefunctions are $\psi_0(x)=\pi^{-1/4}e^{-x^2/2}$ and $\psi_1(x)=\sqrt2\,x\psi_0(x)$. The ground state is symmetric, while the first excited state reverses sign across the center. Their product $T_1(x)=\sqrt2\,x|\psi_0(x)|^2$ has one positive and one negative lobe.

{% include scientific-figure.html id="transition-density" kind="transition-density" src="/images/notes/electric-fields-and-electronic-response/transition-density.svg" title="Figure 4. Orthogonal states can overlap locally." alt="Figure 4. Orthogonal states can overlap locally." caption="Normalized analytic ground and first excited harmonic-oscillator wavefunctions in dimensionless oscillator units. Their signed product is the transition density. Equal positive and negative integrals cancel exactly; the product is not a physical electron-number density." %}

Although the two states are orthogonal, their product is not zero everywhere. It integrates to zero because its positive and negative regions cancel. In fact, this holds for any pair of orthogonal $N$-electron states:

$$
\int T_m(\mathbf r)\,d^3\mathbf r=N\langle\Psi_0|\Psi_m\rangle=0.
$$

The factor $N$ appears because integrating the density operator over space gives $N$ times the identity. This explains why a transition density can be positive, negative, or complex without violating the nonnegativity of a physical electron density. Only the real combination in Eq. (6) is a first-order physical density change. Multiplying an excited state by an arbitrary phase changes the phase of $T_m$ but also changes the coefficient $c_m$ oppositely; their product is unchanged.

## 5. The Lehmann representation: an equation for electronic response

We now have the ingredients needed to connect a potential change directly to a density change. First, using Eq. (5), the numerator of the wavefunction correction is

$$
\langle\Psi_m|\hat V|\Psi_0\rangle=\int T_m^*(\mathbf r')\delta v(\mathbf r')\,d^3\mathbf r'.
$$

This is an overlap integral between two spatial functions. If the perturbation and transition density have compatible spatial patterns, their product can add up to a substantial value. If positive and negative contributions cancel, the coupling can vanish. For the oscillator just discussed, a linear potential $\delta v(x)=fx$ is odd in $x$, like $T_1(x)$, and couples the ground state to the first excited state. An even perturbation instead has zero matrix element between these two states. Its first-order contribution through this state vanishes, though it can couple other states. This is a simple example of a symmetry selection rule.

{% include scientific-figure.html id="spatial-coupling" kind="spatial-coupling" src="/images/notes/electric-fields-and-electronic-response/spatial-coupling.svg" title="Figure 5. Spatial matching determines the coupling." alt="Figure 5. Spatial matching determines the coupling." caption="Analytic oscillator transition density multiplied by an odd potential x/2 or an even potential x²/4. Shaded products show the contributions to the coupling integral. Only the coupling between the ground state and state 1 is illustrated: an even perturbation can still couple other states." %}

Putting this overlap into Eq. (4), then substituting the result in Eq. (6), gives

$$
\delta n(\mathbf r)=-2\operatorname{Re}\sum_{m\ne0}\frac{T_m(\mathbf r)}{\Delta E_m}
\int T_m^*(\mathbf r')\delta v(\mathbf r')\,d^3\mathbf r'.
$$

This equation already answers our original question. Each excited state provides a possible first-order contribution to the density. The potential determines how strongly it is coupled; the energy gap determines how much it contributes; and the transition density describes its spatial shape. Because the potential is real, we can move the integral outside the sum and group the part independent of $\delta v$ into a single function of two positions:

$$
\textcolor{#306c53}{\begin{aligned}
\chi(\mathbf r,\mathbf r')&=-2\operatorname{Re}\sum_{m\ne0}\frac{T_m(\mathbf r)T_m^*(\mathbf r')}{\Delta E_m},\\
\delta n(\mathbf r)&=\int\chi(\mathbf r,\mathbf r')\delta v(\mathbf r')\,d^3\mathbf r'.
\end{aligned}}\tag{7}
$$

The first line is the **static Lehmann representation** of the interacting density response function, also called a static susceptibility. The second line applies that function to an arbitrary weak scalar potential perturbation. The convention here is response to electron potential *energy*, not electric potential; using the latter requires the factor $-e$. The Lehmann representation also appears in frequency-dependent linear response theory, where the excitation energies determine resonances. Here we have derived its zero-frequency, ground-state form using ordinary static perturbation theory. [4]

Why does $\chi$ have two spatial arguments? The position $\mathbf r'$ specifies where the input potential changes, and $\mathbf r$ specifies where we observe the response. In the contribution of one excited state, $T_m^*(\mathbf r')$ controls how the input couples to it, while $T_m(\mathbf r)$ controls where the corresponding density change appears. The factor $1/\Delta E_m$ weights the contribution. The factor $2\operatorname{Re}$ combines the two conjugate first-order terms. There is no assumption that the actual electron travels from $\mathbf r'$ to $\mathbf r$ along a particular path.

More formally, since the density $n[v]$ depends on an entire potential function, its derivative with respect to that function is called a *functional derivative*:

$$
\textcolor{#306c53}{\chi(\mathbf r,\mathbf r')=\left.\frac{\delta n[v](\mathbf r)}{\delta v(\mathbf r')}\right|_{v=v_0}.}\tag{8}
$$

This is the continuous analogue of a Jacobian. In a discrete model, if $v_j$ is the potential energy at site $j$ and $n_i$ is the occupation at site $i$, the derivative is simply $\chi_{ij}=\partial n_i/\partial v_j$. Equation (7) becomes $\delta\mathbf n=\boldsymbol\chi\,\delta\mathbf v$. For real transition densities, the Lehmann expression becomes a sum of outer products, $\boldsymbol\chi=-2\sum_m\mathbf T_m\mathbf T_m^{\mathsf T}/\Delta E_m$, using a site basis or a consistently weighted spatial discretization. These are rank-one contributions, not necessarily orthogonal eigenmodes of $\chi$.

{% include scientific-figure.html id="nonlocal-response-kernel" kind="nonlocal-response-kernel" src="/images/notes/electric-fields-and-electronic-response/nonlocal-response-kernel.svg" title="Figure 6. From a localized input to a spatially distributed response." alt="Figure 6. From a localized input to a spatially distributed response." caption="Finite Lehmann approximation using the first twelve excited states of the same one-dimensional harmonic oscillator. The heatmap uses input coordinate x′ horizontally and observation coordinate x vertically; rose is negative and purple positive. Move the center of a weak negative Gaussian potential (fixed depth 0.10 and width 0.42 in oscillator units). The right-hand response is the integral against the full Gaussian, not just a single column of the kernel. Green and rose show density gain and loss, which integrate to zero. This is a truncated analytic teaching model, not a molecular calculation or time trajectory." interactive=true label="Potential center (oscillator units)" progression="Parameter sweep, not physical time" %}

### Returning to the two-site model

We can calculate every entry of $\boldsymbol\chi$ without differentiation. The site density operators are $\hat n_A=|A\rangle\langle A|$ and $\hat n_B=|B\rangle\langle B|$. Therefore the only excited state in this model gives $T_1(A)=1/2$, $T_1(B)=-1/2$, and $\Delta E_1=2t$. Inserting these numbers into Eq. (7),

$$
\textcolor{#306c53}{\boldsymbol\chi=\frac1{4t}\begin{pmatrix}-1&1\\1&-1\end{pmatrix}.}\tag{9}
$$

{% include scientific-figure.html id="response-matrix" kind="response-matrix" src="/images/notes/electric-fields-and-electronic-response/response-matrix.svg" title="Figure 7. Local and constant potential changes." alt="Figure 7. Local and constant potential changes." caption="Exact two-site response matrix, displayed in units of 1/(4t). A potential lowering on A generates equal and opposite population changes. An equal shift at both sites is a null direction; zero row and column sums follow from gauge freedom and fixed electron number." %}

Acting with this matrix on $(-u,0)^{\mathsf T}$ reproduces Eq. (3). Acting on $(u,u)^{\mathsf T}$ gives zero. These are not accidental features of the model. They express more general constraints of static electronic response.

## 6. What can a density response function tell us?

First, electronic response is **nonlocal**: the off-diagonal entries of Eq. (9) are just as important as the diagonal ones. The continuum equivalent is that $\chi(\mathbf r,\mathbf r')$ can be nonzero when the two positions differ. Consequently the field at a single point is insufficient to predict the change in density there. Electron delocalization and interactions throughout the molecule can contribute to the response.

Second, at fixed electron number, both integrations of the kernel vanish:

$$
\int\chi(\mathbf r,\mathbf r')d^3\mathbf r=0,\qquad \int\chi(\mathbf r,\mathbf r')d^3\mathbf r'=0.
$$

The first follows from the zero integral of every transition density, and ensures $\int\delta n=0$. The second says that a spatially constant potential cannot alter the density. In the discrete model, these facts appear as zero column and row sums. In particular, the response matrix has a null direction and cannot generally be inverted as an ordinary nonsingular matrix.

Third, the kernel is symmetric, $\chi(\mathbf r,\mathbf r')=\chi(\mathbf r',\mathbf r)$, as we see by taking the real part of the conjugate product in Eq. (7). It is also *negative semidefinite*. To understand this, multiply the density response by the same real potential perturbation that generated it and integrate. The Lehmann expression gives

$$
\textcolor{#306c53}{\int\delta v(\mathbf r)\delta n(\mathbf r)d^3\mathbf r
=-2\sum_{m\ne0}\frac{\left|\int T_m^*(\mathbf r)\delta v(\mathbf r)d^3\mathbf r\right|^2}{\Delta E_m}\leq0.}\tag{10}
$$

All excitation energies in a nondegenerate ground state are positive, and each squared magnitude is nonnegative. This is a global statement about the response, not a requirement that every matrix entry be negative. A positive off-diagonal entry in Eq. (9) is perfectly consistent with it.

There is an energy interpretation of the same property. The first-order energy correction is the external potential averaged over the original density. The second-order correction accounts for the relaxation of the electronic state and is one half of the left-hand side of Eq. (10). Thus the electronic ground-state energy, regarded as a functional of the external electron potential energy, has the expansion

$$
E[v_0+\delta v]=E[v_0]+\int n_0\delta v+\frac12\iint\delta v(\mathbf r)\chi(\mathbf r,\mathbf r')\delta v(\mathbf r')\,d^3\mathbf r\,d^3\mathbf r'+\cdots.\tag{11}
$$

Here the single integral is over physical space. In this convention the density is the first derivative of the ground-state energy with respect to $v$, and $\chi$ is its second derivative, when these derivatives exist. The energy is concave in $v$ because the ground-state variational energy is the minimum over states of functions linear in $v$. Electronic relaxation can only lower the energy relative to keeping the original state fixed. This does not imply that the total energy necessarily decreases relative to the unperturbed system; the first-order term may have either sign. Note C derives the second-order term explicitly.

## 7. Connecting the response to an electric field

We started with an electric field, but the response formula takes a potential energy as its input. Using Eq. (2) converts between them directly:

$$
\textcolor{#306c53}{\delta n(\mathbf r)=-e\int\chi(\mathbf r,\mathbf r')\delta\phi(\mathbf r')d^3\mathbf r'.}\tag{12}
$$

For a uniform additional electric field $\mathbf E$, the electrostatic potential can be written as $\delta\phi(\mathbf r)=-\mathbf E\cdot\mathbf r+C$. The constant is irrelevant to the density. The perturbation becomes $\delta v=e\mathbf E\cdot\mathbf r$, and Eq. (12) reduces to

$$
\delta n(\mathbf r)=\boldsymbol\eta(\mathbf r)\cdot\mathbf E,\qquad
\boldsymbol\eta(\mathbf r)=e\int\chi(\mathbf r,\mathbf r')\mathbf r'\,d^3\mathbf r'.\tag{13}
$$

The vector $\boldsymbol\eta(\mathbf r)$ is the local density sensitivity to the three components of a uniform field. It can differ at different positions, even though the field is uniform. A shift of coordinate origin adds a constant to the potential and cannot change the result. These formulas are weak-field derivatives about the reference system. An ideal uniform field extending to infinity can ionize a Coulomb-bound molecule and need not admit a true bound ground state at nonzero field. In practice, molecular static response is understood in a localized weak-field regime, through zero-field derivatives or an appropriate finite or confined calculation.

For a nonuniform electrostatic field, we can recover its potential difference by integrating along any path within the electrostatic domain:

$$
\delta\phi(\mathbf r')-\delta\phi(\mathbf r_0)=-\int_{\mathbf r_0}^{\mathbf r'}\delta\mathbf E(\mathbf s)\cdot d\mathbf s.
$$

The reference point $\mathbf r_0$ is arbitrary. Because a constant potential has no density response, we obtain

$$
\delta n(\mathbf r)=e\int\chi(\mathbf r,\mathbf r')\left[\int_{\mathbf r_0}^{\mathbf r'}\delta\mathbf E(\mathbf s)\cdot d\mathbf s\right]d^3\mathbf r'.\tag{14}
$$

The inner integral gives a potential difference, and the outer integral describes the nonlocal response to it. This is why two fields having the same value at a particular bond or atom can still cause different electronic redistributions if their spatial distributions differ. A physical electrostatic field is conservative; this path-integral representation does not apply to arbitrary time-varying electromagnetic fields.

### An observable consequence: polarizability

Rather than inspecting an entire density field, we often measure a simpler quantity such as the dipole moment. At fixed nuclear positions, the molecular dipole is $\boldsymbol\mu=e\sum_A Z_A\mathbf R_A-e\int\mathbf r\,n(\mathbf r)d^3\mathbf r$. The electronic density change alters the dipole by $\delta\boldsymbol\mu=-e\int\mathbf r\,\delta n(\mathbf r)d^3\mathbf r$.

Inserting Eq. (13) leads to $\delta\mu_i=\sum_j\alpha_{ij}E_j$, defining the electronic *polarizability tensor* $\boldsymbol\alpha$. The indices $i,j$ now label Cartesian directions, not electrons. Its elements are

$$
\textcolor{#306c53}{\alpha_{ij}=-e^2\iint r_i\chi(\mathbf r,\mathbf r')r'_j\,d^3\mathbf r\,d^3\mathbf r'.}\tag{15}
$$

A molecule can be more easily polarized along one direction than another, which is why polarizability is generally a matrix. The minus sign and the negative semidefiniteness of $\chi$ ensure a nonnegative polarizability along any direction in this ground-state setting. In terms of the dipole operator $\hat\mu_i=e\sum_A Z_A R_{Ai}-e\sum_k r_{ki}$, Eq. (15) is equivalent to $\alpha_{ij}=2\operatorname{Re}\sum_{m\ne0}\langle\Psi_0|\hat\mu_i|\Psi_m\rangle\langle\Psi_m|\hat\mu_j|\Psi_0\rangle/\Delta E_m$.

Our one-dimensional oscillator offers an especially transparent example. In atomic units with unit mass and frequency, its Hamiltonian under a uniform field of signed strength $f$ is $-\tfrac12 d^2/dx^2+x^2/2+fx$. Completing the square gives a harmonic potential centered at $x=-f$, so the exact density is $n_f(x)=\pi^{-1/2}e^{-(x+f)^2}$. The electron shifts opposite the field, and the induced dipole is $\delta\mu=-\langle x\rangle=f$. The polarizability is one in these units. Equation (7) produces the same result at first order, with $\delta n(x)=-2fxn_0(x)$; only the first excited state couples to the linear potential (Note D).

{% include scientific-figure.html id="oscillator-polarization" kind="oscillator-polarization" src="/images/notes/electric-fields-and-electronic-response/oscillator-polarization.svg" title="Figure 8. The density shift and induced dipole." alt="Figure 8. The density shift and induced dipole." caption="Exact displaced harmonic-oscillator ground-state density, exact difference from zero field and its first-order approximation. The initial positive field is 0.35 in oscillator atomic units. Change the signed field to explore where the linear approximation breaks down. The induced dipole and energy change are analytic, not real molecular data. The GIF compares static ground states at different field strengths." interactive=true label="Signed field f (oscillator units)" progression="Parameter sweep, not physical time" gif="/images/notes/electric-fields-and-electronic-response/oscillator-polarization-sweep.gif" %}

The same polarizability appears in the molecular energy. Including the direct nuclear interaction with the field and using Eq. (11) gives, to second order at fixed nuclei,

$$
U(\mathbf E)=U(0)-\boldsymbol\mu_0\cdot\mathbf E-\frac12\mathbf E^{\mathsf T}\boldsymbol\alpha\mathbf E+\cdots.\tag{16}
$$

The first term involving the field describes its interaction with the permanent dipole, and the quadratic term is the energy gained by electronic relaxation. The factor $1/2$ matters: the induced dipole grows as the field is applied, rather than being present at its full strength from the beginning. Nuclear relaxation adds further contributions if the geometry is allowed to change. [2,3]

## 8. What if the field is not weak?

The response function is a derivative evaluated at a particular reference state, not a universal constant of the molecule. For the two-site model, the exact occupation approaches one as $u$ becomes large and positive. The linear approximation would eventually predict an occupation greater than one, which is impossible. The first-order formula is useful near the reference potential because its omitted higher-order terms are small, not because electronic response must always be linear.

We can also calculate the response without explicitly summing excited states. Suppose a known shape $b(\mathbf r)$ describes a potential-energy perturbation. Perform two ground-state electronic calculations, one with $v_0+\epsilon b$ and one with $v_0-\epsilon b$. The central finite difference

$$
\frac{n[v_0+\epsilon b](\mathbf r)-n[v_0-\epsilon b](\mathbf r)}{2\epsilon}
\longrightarrow\int\chi(\mathbf r,\mathbf r')b(\mathbf r')d^3\mathbf r'
$$

as $\epsilon\to0$ measures the response to that shape, assuming smoothness and converged electronic solutions. This does not reconstruct the entire kernel from one calculation pair. It gives the action of the kernel on a selected input. In practice, testing several perturbation amplitudes helps distinguish nonlinear effects from numerical noise.

Finally, we should distinguish static electronic response from changes that involve nuclear rearrangement, electron exchange with an environment, or real transitions induced by light. Those processes require additional physical variables or a frequency-dependent response description. Close to degeneracy, the simple nondegenerate expansion may fail even for small fields.

What we have gained is a precise answer to the question posed at the beginning. An external electrostatic potential changes the Hamiltonian; the change mixes the original electronic eigenstates; and their transition densities and excitation energies determine the resulting first-order density redistribution. The two-site model can also be extended to interacting electrons [5]. The [next article](/notes/physics/why-molecules-respond-differently/) will ask why the response itself changes when the molecule's geometry, chemical state, or internal electronic interactions change. That will bring us back to self-consistent density functional theory and the distinction between independent-electron and interacting response.

## Optional mathematical notes

<details markdown="1">
<summary>Note A — Exact solution and linear response of the two-site model</summary>

Write $H(u)=-uI/2-u\sigma_z/2-t\sigma_x$, where $\sigma_z=\operatorname{diag}(1,-1)$ and $\sigma_x$ exchanges A and B. The eigenvalues are $(-u\pm\sqrt{u^2+4t^2})/2$. The ground-state eigenvector has $\langle\sigma_z\rangle=u/\sqrt{u^2+4t^2}$, obtained by diagonalizing the two-by-two matrix. Since $n_A=(1+\langle\sigma_z\rangle)/2$, this yields the populations in Section 2. Expanding at zero gives

$$
n_A=\frac12+\frac{u}{4t}-\frac{u^3}{32t^3}+O((u/t)^5).
$$

For this symmetric reference the quadratic correction vanishes by symmetry. The exact normalized state differs from $|+\rangle+(u/4t)|-\rangle$ only at second order and beyond. For arbitrary small site shifts $\delta v_A,\delta v_B$, set $u=\delta v_B-\delta v_A$; their mean contributes only a constant to the Hamiltonian. This immediately recovers Eq. (9).

</details>

<details markdown="1">
<summary>Note B — Transition densities and the one-particle transition density matrix</summary>

With spin coordinate $x=(\mathbf r,s)$ and $X'=(x_2,\ldots,x_N)$, define the kernel

$$
\gamma^{m0}(x,x')=N\int\Psi_m(x,X')\Psi_0^*(x',X')\,dX'.
$$

It is the one-particle reduction of $|\Psi_m\rangle\langle\Psi_0|$, not of a density operator for a physical state. Taking its spin-summed position-space diagonal gives $T_m(\mathbf r)$. In a common orthonormal spin-orbital basis $\{\varphi_p\}$, write

$$
T_m(\mathbf r)=\sum_{p,q}D^{0m}_{pq}\sum_s\varphi_p^*(\mathbf r,s)\varphi_q(\mathbf r,s),\qquad D^{0m}_{pq}=\langle\Psi_0|\hat a_p^\dagger\hat a_q|\Psi_m\rangle.
$$

Here $\hat a_q$ removes an electron from orbital $q$ and $\hat a_p^\dagger$ inserts one into orbital $p$ with the fermionic sign convention. Their product is a one-electron operator in second-quantized notation. The expression follows by expanding the density operator in the orbital basis. This shows how the spatial shapes of orbitals and many-electron transition amplitudes both enter the response. For interacting systems, the index $m$ in Eq. (7) labels many-electron eigenstates, not individual virtual orbitals or orbital-energy differences.

</details>

<details markdown="1">
<summary>Note C — Second-order energy and the response kernel</summary>

At second order in $\lambda$ the Schrödinger equation gives

$$
(\hat H_0-E_0)|\Psi^{(2)}\rangle=(E^{(1)}-\hat V)|\Psi^{(1)}\rangle+E^{(2)}|\Psi_0\rangle.
$$

Project onto $\langle\Psi_0|$, use $\langle\Psi_0|\Psi^{(1)}\rangle=0$, and insert Eq. (4):

$$
E^{(2)}=\langle\Psi_0|\hat V|\Psi^{(1)}\rangle=-\sum_{m\ne0}\frac{|\langle\Psi_m|\hat V|\Psi_0\rangle|^2}{\Delta E_m}.
$$

For a local scalar potential this equals $\frac12\iint\delta v\chi\delta v$ when $\lambda$ is absorbed into $\delta v$. Equivalently the Hellmann–Feynman identity along a differentiable normalized ground-state branch gives $dE(\lambda)/d\lambda=\int n_\lambda(\mathbf r)\delta v(\mathbf r)d^3\mathbf r$ for the family $v_0+\lambda\delta v$. Integrating this identity and expanding $n_\lambda$ gives Eq. (11). The identity will be developed further in the [article on nuclear forces](/notes/physics/electrons-and-nuclear-forces/).

</details>

<details markdown="1">
<summary>Note D — A harmonic oscillator in a uniform field</summary>

For a one-dimensional oscillator with unit mass and frequency in atomic units, $x|0\rangle=|1\rangle/\sqrt2$ and $E_1-E_0=1$. The relation follows from $\psi_1(x)=\sqrt2 x\psi_0(x)$. Thus the perturbation $fx$ has $\langle1|fx|0\rangle=f/\sqrt2$ and no coupling to other excited states. The first-order correction is $|\delta\psi\rangle=-f|1\rangle/\sqrt2$. Its density change is

$$
\delta n(x)=2\psi_0(x)\delta\psi(x)=-2fxn_0(x).
$$

Independently, $x^2/2+fx=(x+f)^2/2-f^2/2$. Therefore the exact shifted ground-state density is $n_0(x+f)$, whose first-order Taylor expansion is $n_0(x)+fn'_0(x)=n_0(x)-2fxn_0(x)$. Its energy changes by $-f^2/2$ exactly, in agreement with the sum-over-states polarizability. Restoring units for a particle of charge $q$ in a trap of mass $m$ and frequency $\omega$, the center shifts by $qE/(m\omega^2)$ and the polarizability is $q^2/(m\omega^2)$. The harmonic trap is a solvable model, not a literal hydrogen atom.

</details>

## Further reading

[1] OpenStax, [University Physics, Volume 2: Determining Field from Potential](https://openstax.org/books/university-physics-volume-2/pages/7-4-determining-field-from-potential). Electrostatic potential and field conventions.

[2] MIT OpenCourseWare, [Quantum Theory I — Lecture Notes, Lecture 24](https://ocw.mit.edu/courses/8-321-quantum-theory-i-fall-2017/pages/lecture-notes/). Nondegenerate perturbation theory and the quadratic Stark effect.

[3] D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed., Cambridge University Press (2018), Chapter 7. Time-independent perturbation theory and polarizability.

[4] C. A. Ullrich, [Time-Dependent Density-Functional Theory: Concepts and Applications, Chapter 7 — The formal framework of linear-response TDDFT](https://doi.org/10.1093/acprof:oso/9780199563029.003.0007), Oxford University Press (2012). Lehmann representations and many-electron density response.

[5] D. J. Carrascal et al., [The Hubbard dimer: a density functional case study of a many-body problem](https://doi.org/10.1088/0953-8984/27/39/393001), *Journal of Physics: Condensed Matter* **27**, 393001 (2015). A useful extension of the two-site example to interacting electrons.
