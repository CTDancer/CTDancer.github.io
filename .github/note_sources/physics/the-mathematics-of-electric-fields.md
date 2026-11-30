---
title: "The Mathematics of Electric Fields"
category: Physics
learning_order: 8
date: 2026-11-30
tags: [Electrostatics, Laplace Equation, Spherical Harmonics, Complex Analysis, Physics-Constrained Learning]
summary: "From Laplace's equation to physically constrained representations"
figure_scripts:
  - /assets/js/qm-field-math-visualizations.js
---

Place four charges around an empty region of space: two positive charges along the horizontal axis and two negative charges along the vertical axis. At the center, their electric fields cancel. Move slightly away, however, and the cancellation disappears. A positive test charge is pushed toward the center along one direction and away from it along another. Although the region contains no charge of its own, the field inside it has a rich spatial structure.

<figure id="quadrupole" class="sf-figure" data-sf-kind="quadrupole" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/quadrupole.svg" alt="Electric potential and field of four external charges in the xy-plane" loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 1. Rich electric fields in empty space.</strong> The electric field of four point charges at $(\pm a,0,0)$ and $(0,\pm a,0)$. Color indicates the potential, and arrows indicate field direction and relative strength (compressed for readability). The dashed circle bounds a planar section of a source-free sphere. This is a slice of a three-dimensional Coulomb field, not a two-dimensional electrostatic model. The right panel compares the exact axial potentials with the leading quadratic expansion (dashed); the z-axis potential is identically zero. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/quadrupole.svg">Static figure</a></figcaption>
</figure>


In [Part IV](/notes/physics/electric-fields-and-electronic-response/), we saw how an electric potential changes a molecule's Hamiltonian. [Part VII](/notes/physics/electric-fields-and-chemical-catalysis/) showed why its spatial variation can matter to a chemical reaction. Here we put the molecule aside and ask a different question: **what shapes can an electrostatic field actually have, and how can we represent those shapes mathematically?**

The answer connects a partial differential equation to polynomials, spherical harmonics, tensors, complex analysis, and boundary integrals. These connections also suggest a way to build computational models that obey physical laws even before they are trained. We will need basic multivariable calculus and linear algebra; the more specialized ideas will be introduced as they become useful.

## 1. The constraint hidden inside empty space

Let $\mathbf r=(x,y,z)$ denote a position in space. For a stationary distribution of source charges, the electric potential $\phi(\mathbf r)$ is a scalar, while the electric field $\mathbf E(\mathbf r)$ is a vector. Their relationship, established in [Part IV](/notes/physics/electric-fields-and-electronic-response/), is

$$
\mathbf E=-\nabla\phi,\qquad \nabla\phi=(\partial_x\phi,\partial_y\phi,\partial_z\phi)^\top. \tag{1}
$$

The gradient points in the direction of fastest increase of a scalar function. The minus sign means that the electric field points downhill in potential. Adding a constant to $\phi$ leaves its gradient unchanged; this freedom to choose the zero of potential will be useful when solving boundary problems.

There are two local constraints on a static electric field. The first is its curl,

$$
\nabla\times\mathbf E=0,
$$

which describes the absence of local circulation. Imagine moving a positive test charge around a small loop: its electric work around the loop is zero. For a continuously differentiable field, Stokes' theorem relates this circulation to the curl. The gradient of any twice continuously differentiable scalar function has zero curl because the mixed partial derivatives commute. Thus Eq. (1) already enforces this constraint. Conversely, a smooth curl-free field on a simply connected region admits a scalar potential; on a region with holes one must also check circulation around noncontractible loops.

The other constraint follows from Gauss's law. The divergence of a vector field measures the net outward flux per unit volume in the limit of a shrinking volume:

$$
\nabla\cdot\mathbf E=\partial_xE_x+\partial_yE_y+\partial_zE_z=\frac{\rho}{\varepsilon_0}.
$$

Here $\rho$ is the source charge density and $\varepsilon_0$ is the vacuum permittivity. The flux through a closed surface measures the enclosed charge, not the magnitude of the field crossing it. A field can flow into one side of a charge-free region and out of another without having zero strength.

Substituting Eq. (1) into Gauss's law gives Poisson's equation, and in a region $\Omega$ that contains none of the sources, it reduces to Laplace's equation:

$$
\begin{aligned}
\Delta\phi&=-\rho/\varepsilon_0,\\
\Delta\phi&=\partial_x^2\phi+\partial_y^2\phi+\partial_z^2\phi=0\quad\text{in }\Omega.
\end{aligned} \tag{2}
$$

The symbol $\Delta$ denotes the Laplacian, the sum of the second spatial derivatives. Equation (2) does not say that each second derivative vanishes. The curvatures may be large, provided they cancel in the sum. For example,

$$
\phi(x,y,z)=A(x^2-y^2),\qquad \mathbf E=(-2Ax,2Ay,0),
$$

where $A$ has units of potential per squared length. The potential curves upward along $x$ and downward along $y$ if $A>0$. Its Laplacian is $2A-2A=0$, and the electric field is clearly nonuniform.

This is precisely the leading behavior of the four-charge arrangement in Figure 1 near its center. There, symmetry makes the constant and linear terms vanish, and the first nonzero term is quadratic. We will derive its coefficient later.

A twice continuously differentiable function satisfying $\Delta\phi=0$ is called a **harmonic function**. If we represent a harmonic potential and compute its negative gradient, the two electrostatic constraints hold simultaneously. Simply demanding that each component of a predicted electric field satisfy Laplace's equation is not enough: $\mathbf E=(x,0,0)$ has harmonic components but nonzero divergence, while $\mathbf E=(-y,x,0)$ has harmonic components but nonzero curl.

The source-free assumption matters. In molecular modeling, an external potential may be harmonic in the region where no external source charge is present, even though the molecule itself contains nuclei and electrons. Its *total* electrostatic potential need not be harmonic there. Likewise, a macroscopic dielectric with spatially varying permittivity generally requires $\nabla\cdot(\varepsilon\nabla\phi)=-\rho_{\mathrm{free}}$, rather than Eq. (2). And a time-varying magnetic field can generate a nonconservative electric field. Our discussion concerns static potentials in source-free regions of vacuum or a homogeneous dielectric, except where stated otherwise.

## 2. A harmonic function cannot change in isolation

Laplace's equation is local: it relates derivatives evaluated at a point. Yet its consequences extend far beyond that point. The first indication is that a harmonic potential is determined locally by an average.

Take a ball of radius $b$ centered at $\mathbf r_0$, entirely contained in $\Omega$. Let $M(b)$ be the average potential over its spherical surface:

$$
M(b)=\frac{1}{4\pi b^2}\int_{|\mathbf r-\mathbf r_0|=b}\phi(\mathbf r)\,dS.
$$

Write a point on the sphere as $\mathbf r_0+b\mathbf n$, where $\mathbf n$ is a unit vector. Differentiating the angular average with respect to $b$ turns the integrand into the outward normal derivative, $\partial_n\phi=\nabla\phi\cdot\mathbf n$. The divergence theorem then gives

$$
\begin{aligned}
M'(b)&=\frac{1}{4\pi b^2}\int_{\partial B_b}\partial_n\phi\,dS\\
&=\frac{1}{4\pi b^2}\int_{B_b}\Delta\phi\,dV=0.
\end{aligned}
$$

So the average is independent of the radius. As $b$ approaches zero, continuity implies $M(b)\to\phi(\mathbf r_0)$. We have obtained the **mean-value property**:

$$
\boxed{\phi(\mathbf r_0)=\frac{1}{4\pi b^2}\int_{\partial B_b}\phi\,dS.} \tag{3}
$$

A harmonic function at any interior point equals the average of its values on every sufficiently small surrounding sphere. In the four-charge example, the central value is zero. The positive and negative contributions on each centered sphere cancel, even though the surrounding field is not zero.

An immediate consequence is the **maximum principle**. Suppose a harmonic function attains its maximum at an interior point. All values on sufficiently small surrounding spheres are at most that maximum. If any value were strictly lower, continuity would make the average strictly lower as well, contradicting Eq. (3). Hence the function must equal that maximum in a neighborhood. Applying this argument to the set of maximum points shows that a harmonic function attaining its domain-wide maximum inside a connected region is constant. The same argument applied to $-\phi$ gives the minimum principle.

This explains the saddle-like potential in Figure 1. An equilibrium of a free point charge occurs where $\mathbf E=0$, but stable confinement by a static potential would require a strict local minimum of its potential energy $q\phi$. A nonconstant harmonic function cannot have such a minimum in a source-free neighborhood. This is the electrostatic insight behind **Earnshaw's theorem**. Magnetic forces, time-dependent trapping, material constraints and other interactions lie outside this argument.

<figure id="mean-value" class="sf-figure" data-sf-kind="mean-value" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/mean-value.svg" alt="A quadratic harmonic potential on concentric spherical surfaces." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 2. The mean-value property.</strong> The full-sphere mean of the harmonic potential with constant term 0.3 is 0.3 for every radius. The surface extrema separate as the radius grows; the plotted heatmap is a slice, not a substitute for the spherical integral. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/mean-value.svg">Static figure</a></figcaption>
</figure>

The maximum principle also tells us how much information is required to specify a field. Consider two harmonic functions, $\phi_1$ and $\phi_2$, that are continuous on the closure of a bounded connected region and agree everywhere on its boundary. Their difference $w=\phi_1-\phi_2$ is harmonic and has zero boundary values. The maximum and minimum principles force $w=0$ inside. Thus a prescribed boundary potential uniquely determines the harmonic potential in the region, whenever the corresponding solution exists. This is the **Dirichlet uniqueness theorem**. An empty region does not need internal charges to have a complicated field; its boundary conditions encode the influence of the surroundings.

There is an even stronger connection between nearby points. Harmonic functions are real analytic: around each interior point they have a convergent Taylor series. Unlike a merely smooth function, which may have all derivatives zero at a point yet be nonzero nearby, an analytic function is determined by its Taylor coefficients locally. As a result, if two harmonic functions agree on any nonempty open subset of a connected domain, they agree throughout it. This is the **unique continuation property**. One can see the proof idea by continuing the convergent local expansions through overlapping neighborhoods.

Suppose we want to change a field inside one small subregion while leaving it *exactly* unchanged on another open subregion of the same connected source-free space. Unique continuation says this is impossible: each component of the field difference is harmonic, so vanishing on an open set forces it to vanish everywhere. It is possible to emphasize one region and make the disturbance small elsewhere, but not to cut off a nonzero harmonic perturbation with an arbitrary spatial mask. Indeed,

$$
\Delta(w\phi)=w\Delta\phi+2\nabla w\cdot\nabla\phi+\phi\Delta w,
$$

so multiplying a harmonic function by a general window $w(\mathbf r)$ destroys harmonicity. This is a physical restriction, not a weakness of a particular basis or neural network.

<figure id="harmonic-localization" class="sf-figure" data-sf-kind="harmonic-localization" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/harmonic-localization.svg" alt="Harmonic potential, smooth radial window product and its computed three-dimensional Laplacian." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 3. Why an arbitrary spatial mask destroys harmonicity.</strong> A twice continuously differentiable quintic radial window equals one inside radius 0.35 and zero outside radius 0.85. The residual is computed analytically in three dimensions and displayed in the xy slice. A different scale is used for the residual than for the potential. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/harmonic-localization.svg">Static figure</a></figcaption>
</figure>

Exact uniqueness is not the same as stable reconstruction. Measurements are available at finitely many points and contain noise; tiny uncertainties in a local observation can correspond to much larger uncertainties elsewhere. We will see a concrete example of that difficulty when we reconstruct an interior potential from its sources. For a systematic treatment of the properties in this section, see Axler, Bourdon and Ramey [1].

## 3. A field seen through its spatial derivatives

Imagine measuring the potential near the center of Figure 1. We may not know where its sources are, but we can describe the field by measuring how the potential changes with position. This is the purpose of a Taylor expansion.

Write $\mathbf u=\mathbf r-\mathbf r_0$. Near an expansion center $\mathbf r_0$, a harmonic potential has the form

$$
\phi(\mathbf r_0+\mathbf u)=c+\mathbf a\cdot\mathbf u+\frac12\mathbf u^\top B\mathbf u+\cdots, \tag{4}
$$

where $c=\phi(\mathbf r_0)$, $\mathbf a=\nabla\phi(\mathbf r_0)$, and $B_{ij}=\partial_i\partial_j\phi(\mathbf r_0)$ is the Hessian, the matrix of second derivatives. Taking a gradient gives $\mathbf E(\mathbf r_0+\mathbf u)=-\mathbf a-B\mathbf u+\cdots$. The linear potential term describes a uniform field, while the quadratic term describes the first spatial change of that field. Higher degrees describe successively finer variations.

Laplace's equation implies a remarkable simplification. The Hessian must be symmetric because mixed derivatives commute, and its trace must vanish:

$$
B=B^\top,\qquad \operatorname{tr}B=B_{xx}+B_{yy}+B_{zz}=\Delta\phi(\mathbf r_0)=0.
$$

Any symmetric $3\times3$ matrix can be diagonalized using orthogonal axes. In its principal axes, the quadratic term becomes $\tfrac12(\lambda_1 u_1^2+\lambda_2 u_2^2+\lambda_3 u_3^2)$, where the eigenvalues satisfy $\lambda_1+\lambda_2+\lambda_3=0$. The curvature may differ along all three axes, but it cannot be positive along every axis unless the quadratic term vanishes. The field gradient $-B$ is itself symmetric and traceless: its symmetry expresses zero curl, while its trace expresses zero divergence.

A matrix with these two properties is a second-order **symmetric traceless tensor** (STT). Here a tensor is a geometric object whose components transform in a prescribed way under a change of coordinates. The word symmetric describes interchange of tensor indices, not symmetry of the shape of the electric field. A symmetric matrix has six independent components; removing its trace leaves five. A nonzero traceless matrix can have three distinct eigenvalues and arbitrarily oriented principal axes.

<figure id="harmonic-polynomials" class="sf-figure" data-sf-kind="harmonic-polynomials" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/harmonic-polynomials.svg" alt="First-, second-, and third-degree harmonic polynomial potentials" loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 4. Harmonic polynomials and symmetric traceless tensors.</strong> Planar sections of three harmonic polynomials. The linear term has a uniform field; the quadratic and cubic terms introduce increasingly complex spatial variation. All three examples are independent of the third coordinate and satisfy the three-dimensional Laplace equation. The additional Hessian panel connects the quadratic polynomial to its five-component symmetric traceless representation. Arrow length is normalized independently in each degree panel. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/harmonic-polynomials.svg">Static figure</a></figcaption>
</figure>


The same idea holds at higher order. Collect all derivatives of degree $\ell$ at the center into a tensor $T^{(\ell)}$ with $\ell$ indices. The corresponding homogeneous polynomial (every monomial has the same total degree) is

$$
P_\ell(\mathbf u)=\frac{1}{\ell!}\sum_{i_1,\ldots,i_\ell=1}^3 T^{(\ell)}_{i_1\cdots i_\ell}u_{i_1}\cdots u_{i_\ell}.
$$

For example, $P_3$ contains terms such as $x^3$ and $xyz$. A repeated derivative of a smooth scalar function is unchanged by permuting its derivative indices, so the tensor is fully symmetric. Taking the Laplacian contracts a pair of indices (sums over equal indices), giving

$$
\Delta P_\ell=\frac{1}{(\ell-2)!}\sum_{i_3,\ldots,i_\ell}\left(\sum_{j=1}^3T^{(\ell)}_{jji_3\cdots i_\ell}\right)u_{i_3}\cdots u_{i_\ell}.
$$

Because $\Delta\phi=0$, the derivative tensors of a harmonic potential have zero contraction over any pair of indices. Conversely, any symmetric traceless tensor generates a harmonic polynomial by this formula. These are two descriptions of the same mathematical object, not two unrelated approximations [2].

This gives us a simple construction of legal electric fields. For degree one, use $x,y,z$; for degree two, use $xy,xz,yz,x^2-y^2,2z^2-x^2-y^2$; for degree three, use functions such as $xyz$ and $x^3-3xy^2$. Every function in this list is harmonic. The coefficients can be arbitrary real numbers: the Laplacian is linear, so any fixed linear combination remains harmonic. Instead of finding parameters that happen to satisfy a differential equation, we have restricted the representation to functions that satisfy it automatically.

The four-charge example gives a concrete tensor. Let $k_e=1/(4\pi\varepsilon_0)$ and place charges $+q$ at $\pm a\mathbf e_x$ and $-q$ at $\pm a\mathbf e_y$. For $|\mathbf r|\ll a$, a Taylor expansion of the four Coulomb potentials gives

$$
\phi(\mathbf r)=\frac{3k_eq}{a^3}(x^2-y^2)+O\!\left(\frac{k_eq|\mathbf r|^4}{a^5}\right). \tag{5}
$$

The constant terms cancel because the net charge is zero, and the linear and all odd-degree terms cancel because each charge has an identical partner at the opposite position. Setting $A=3k_eq/a^3$, the Hessian at the center is $B=\operatorname{diag}(2A,-2A,0)$. That one matrix explains the saddle-shaped potential and why the electric field points inward along one axis and outward along another. It describes the leading local behavior without specifying four independent sources.

## 4. Why spherical harmonics appear, even without spherical symmetry

Listing harmonic polynomials by hand becomes increasingly inconvenient as their degree rises. Spherical harmonics provide a systematic way to enumerate them. The idea is to separate a function's dependence on distance from its dependence on direction.

Let $r=|\mathbf u|$, and let $\vartheta$ and $\varphi$ describe the polar and azimuthal angles of $\mathbf u$. In spherical coordinates the Laplacian can be written as

$$
\Delta=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right)+\frac{1}{r^2}\Delta_{S^2},
$$

where $\Delta_{S^2}$ is the angular Laplacian (the intrinsic Laplacian on the unit sphere). If we seek a product $R(r)Y(\vartheta,\varphi)$, dividing the Laplace equation by the product separates the radial and angular variables. The smooth angular eigenfunctions on the full unit sphere satisfy

$$
\Delta_{S^2}Y_{\ell m}=-\ell(\ell+1)Y_{\ell m},\qquad -\ell\leq m\leq\ell,\quad \ell=0,1,2,\ldots.
$$

These functions are the **spherical harmonics**. An eigenfunction is a function that an operator changes only by a constant factor. Here $\ell$ determines the angular degree; the $2\ell+1$ possible values of $m$ index independent angular patterns of the same degree. We may choose a real-valued basis, which is convenient for real electrostatic potentials.

Substituting this angular equation into the radial part gives $(r^2R')'=\ell(\ell+1)R$. Trying $R=r^p$ yields $p(p+1)=\ell(\ell+1)$, with solutions $p=\ell$ and $p=-\ell-1$. Therefore there are two radial behaviors for each angular mode:

$$
\underbrace{r^\ell Y_{\ell m}}_{\text{regular solid harmonic}},\qquad\underbrace{r^{-\ell-1}Y_{\ell m}}_{\text{irregular solid harmonic}}. \tag{6}
$$

The regular solution is smooth at the origin and is a homogeneous harmonic polynomial of degree $\ell$. The irregular solution has a singularity at the origin and decays as we move away. It describes the angular structure of an exterior multipole potential, outside the source region. For an interior ball containing no source we use regular harmonics, not irregular ones centered inside the ball.

<figure id="spherical-harmonics" class="sf-figure" data-sf-kind="spherical-harmonics" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/spherical-harmonics.svg" alt="Angular patterns of real spherical harmonics" loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 5. Spherical and solid harmonics.</strong> Selected real spherical harmonics on the unit sphere, shown as color on an angular map. The first degree includes dipole-like patterns; degree two includes quadrupolar patterns. These are examples of angular basis functions, not shapes imposed on the complete field. Color represents the signed function value, normalized separately in each panel. All nine real modes through degree two are shown in longitude–latitude maps. The lower panel compares the radial factors of the same degree-two mode on the interior and exterior sides of a reference radius. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/spherical-harmonics.svg">Static figure</a></figcaption>
</figure>


Why are there exactly $2\ell+1$ independent modes? A homogeneous polynomial in three variables of degree $\ell$ has $\binom{\ell+2}{2}$ coefficients, one for every monomial. The standard harmonic decomposition separates such polynomials into a harmonic degree-$\ell$ term and $r^2$ times a polynomial of degree $\ell-2$. Subtracting the dimension of the latter gives $\binom{\ell+2}{2}-\binom{\ell}{2}=2\ell+1$ (with the second count zero for degrees zero and one). This is also the dimension of the space of fully symmetric traceless tensors of rank $\ell$. The angular functions, homogeneous harmonic polynomials and STTs are three equivalent coordinate systems for this finite-dimensional space [1,2].

If a potential is harmonic in a ball of radius $b$ about $\mathbf r_0$, it has a convergent expansion inside that ball:

$$
\phi(\mathbf r_0+\mathbf u)=\sum_{\ell=0}^\infty\sum_{m=-\ell}^{\ell}c_{\ell m}r^\ell Y_{\ell m}(\vartheta,\varphi). \tag{7}
$$

Keeping degrees through $L$ requires only $(L+1)^2$ real coefficients, including one constant. For $L=2$, there are nine coefficients: one constant, three field components and five field-gradient components. It is often useful to scale $r$ by a reference length so that coefficients of different degrees can be compared numerically. This interior expansion is closely related to the classical multipole expansion. Outside a bounded charge distribution, the irregular terms in Eq. (6) organize its potential by net charge, dipole moment, quadrupole moment and higher moments. Inside a source-free ball, the regular terms organize the spatial variation imposed by external sources. The angular mathematics is shared; the radial behavior and physical interpretation are different.

The choice of a sphere is a choice of coordinates and convergence region, not a demand that the field be spherically symmetric. A superposition of different angular modes can be highly asymmetric. Indeed, a rotation mixes modes of the same degree, rather than leaving every individual mode unchanged. This leads to a useful distinction between invariance and equivariance.

### How a field transforms under rotation

A rotation is represented by a matrix $Q$ satisfying $Q^\top Q=I$ and $\det Q=1$. Such matrices form the group $SO(3)$; allowing a translation $\mathbf t$ as well gives the group of rigid motions $SE(3)$. A group is a set of transformations closed under composition, with an identity and inverses. If the entire source configuration $X$ and the observation point are moved together by $g=(Q,\mathbf t)$, then in free space

$$
\phi_{gX}(Q\mathbf r+\mathbf t)=\phi_X(\mathbf r),\qquad \mathbf E_{gX}(Q\mathbf r+\mathbf t)=Q\mathbf E_X(\mathbf r). \tag{8}
$$

The first expression says that potential is an invariant scalar under this simultaneous transformation (with the same potential reference). The second says that the field is an equivariant vector: its components rotate along with the geometry. Neither requires a particular fixed configuration to possess rotational symmetry.

<figure id="rotation" class="sf-figure" data-sf-kind="rotation" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/rotation.svg" alt="Rotation of a quadrupolar potential and electric field vector" loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-rotation">Rotation angle: <output for="sf-control-rotation">35</output></label>
    <input type="range" id="sf-control-rotation" min="0" max="360" step="1" value="35">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Parameter sweep, not physical time</span></div>
  </div>
  <figcaption><strong>Figure 6. Rotation invariance and equivariance.</strong> A quadratic harmonic potential, then the same potential after a rigid rotation of its sources and query points. The color pattern rotates, and the highlighted electric field vector transforms with it. The values of the potential at corresponding points are unchanged. The angle control simultaneously updates the scalar pattern, corresponding point, vector and the rotated Hessian. The field vector is given in the displayed xy plane, with zero z component. The colour scale is held fixed. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/rotation.svg">Static figure</a> · <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/rotation-sweep.gif">GIF animation</a></figcaption>
</figure>


In Eq. (4), let the expansion center move with the system. Then $\mathbf u'=Q\mathbf u$, $\mathbf a'=Q\mathbf a$, and $B'=QBQ^\top$. It follows that $(\mathbf u')^\top B'\mathbf u'=\mathbf u^\top B\mathbf u$, and that $\operatorname{tr}B'=\operatorname{tr}B=0$. The higher-order tensors transform by applying $Q$ to each index. In the spherical-harmonic description, the $2\ell+1$ coefficients mix within each degree according to a rotation matrix of dimension $2\ell+1$ (a real form of the Wigner $D$ matrix). This is called an irreducible representation of $SO(3)$: there is no smaller nontrivial linear subspace invariant under all rotations within that degree. It is the reason these functions appear so frequently in geometric machine learning.

A harmonic decoder built from such objects is not automatically an $SE(3)$-equivariant model. Its coefficients and its expansion center must transform correctly as well; fixed laboratory-frame sources or boundaries must be transformed as part of the input, or they break the assumed symmetry. Laplace's equation and equivariance are distinct constraints.

### What a finite expansion cannot do

A single center and a finite maximum degree may be inadequate for fields with fine spatial structure. Consider just one positive charge at distance $a$ from the origin. Along the line joining the origin to the charge, the potential is proportional to $1/(a-x)$. Its Taylor expansion for $|x|<a$ is

$$
\frac{1}{a-x}=\frac{1}{a}\sum_{\ell=0}^{\infty}\left(\frac{x}{a}\right)^\ell.
$$

The full three-dimensional version is the expansion of $1/|\mathbf r-a\mathbf e_x|$ into regular solid harmonics (the Legendre modes when the polar axis points toward the charge). At $x=0.2a$ a few terms suffice. Near $x=0.95a$, the geometric factor decays much more slowly, so a low-degree approximation misses the rapid increase. The expansion cannot be continued as that same convergent series through the charge singularity.

<figure id="convergence" class="sf-figure" data-sf-kind="convergence" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/convergence.svg" alt="Convergence of truncated interior expansions toward a charge" loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-convergence">Maximum degree L: <output for="sf-control-convergence">15</output></label>
    <input type="range" id="sf-control-convergence" min="1" max="60" step="1" value="15">
    <label for="sf-position-convergence">Observation coordinate x/a: <output id="sf-position-output" for="sf-position-convergence">0.85</output></label>
    <input type="range" id="sf-position-convergence" min="0" max="0.99" step="0.01" value="0.85">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Parameter sweep, not physical time</span></div>
  </div>
  <figcaption><strong>Figure 7. Convergence and field error.</strong> Left: the exact potential of a point charge along the expansion axis and three truncated series (initially degrees $L=2,5,15$). Right: the relative potential error on the positive axis, $(x/a)^{L+1}$, and the field error for the selected degree. The same low-degree representation that is excellent near the center becomes poor close to the source. The exact potential is plotted on a logarithmic vertical scale. The right-panel curves initially compare errors at degree 15; the two sliders vary the degree and observation position. The field-error formula follows by differentiating the truncated geometric sum. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/convergence.svg">Static figure</a></figcaption>
</figure>


Field accuracy may be worse than potential accuracy because differentiation amplifies higher-degree contributions. Fine angular patterns also affect an entire sphere, not just a small patch. Adding many modes increases computational cost and may make the coefficients difficult to infer from noisy local measurements. Different centers or alternative source-based representations can improve approximation on elongated or irregular domains. However, local expansions cannot be patched together using arbitrary blending functions while retaining exact harmonicity. And even an exactly harmonic polynomial may grow without bound if extrapolated far beyond its intended domain. These limitations motivate a different way to create harmonic functions: complex analysis offers nonlinear composition, and source-based methods offer natural spatial geometries.

## 5. A surprisingly different route: complex analysis

A function can be harmonic without being a polynomial. To see how a much broader class arises, return to the simple quadratic potential $A(x^2-y^2)$. There is a curious way to generate it. Introduce a complex coordinate $\zeta=x+iy$, where $i^2=-1$, and square it:

$$
\zeta^2=(x^2-y^2)+i(2xy).
$$

Both the real and imaginary parts are harmonic. This is not a coincidence, and it holds far beyond the square function.

Let $f(\zeta)=u(x,y)+iv(x,y)$ be a complex-valued function on an open part of the complex plane. We call $f$ **holomorphic** if its complex derivative

$$
f'(\zeta)=\lim_{h\to0}\frac{f(\zeta+h)-f(\zeta)}{h}
$$

exists at every point of that region. This is a stronger requirement than differentiability of its two real components. The increment $h$ can approach zero from any direction in the complex plane, and the limit must be independent of the direction. Approaching along the real axis gives $u_x+iv_x$; approaching along the imaginary axis gives $(u_y+iv_y)/i=v_y-iu_y$. Equating real and imaginary parts yields the **Cauchy–Riemann equations**:

$$
u_x=v_y,\qquad u_y=-v_x. \tag{9}
$$

Holomorphic functions are analytic and have smooth derivatives. Differentiating Eq. (9), and using equality of mixed derivatives, gives

$$
\Delta_{2D}u=u_{xx}+u_{yy}=v_{yx}-v_{xy}=0,
$$

and the same argument gives $\Delta_{2D}v=0$. Thus both components of a holomorphic function are automatically harmonic. Conversely, on a simply connected planar domain, every real harmonic function has a harmonic conjugate: a function $v$ such that $u+iv$ is holomorphic. The conjugate may fail to be globally single-valued on domains with holes.

Why does the complex derivative impose so much structure? Multiplication by a nonzero complex number is a rotation followed by a uniform scaling. At points where $f'\ne0$, a holomorphic map therefore preserves angles between infinitesimal curves, a property called *conformality*. In real coordinates its local Jacobian has the form

$$
\begin{pmatrix}u_x&u_y\\v_x&v_y\end{pmatrix}=\begin{pmatrix}a&-b\\b&a\end{pmatrix},
$$

where $a=u_x$ and $b=v_x$. The two columns are orthogonal and have the same length. The mapping can distort a large grid considerably while preserving the angles at its regular points.

Equation (9) also gives a direct electrostatic interpretation: $\nabla v$ is $\nabla u$ rotated by $90^\circ$. If $u$ is our potential, its equipotential curves are tangent to the perpendicular direction to $\nabla u$. The curves $v=\mathrm{constant}$, on the other hand, are tangent to $\nabla u$ and hence trace electric field lines wherever the field is nonzero.

<figure id="complex-analysis" class="sf-figure" data-sf-kind="complex-analysis" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/complex-analysis.svg" alt="Equipotential lines, field lines, and a conformal mapping" loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-complex-analysis">Map parameter lambda: <output for="sf-control-complex-analysis">0.3</output></label>
    <input type="range" id="sf-control-complex-analysis" min="0" max="0.3" step="0.01" value="0.3">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Parameter sweep, not physical time</span></div>
  </div>
  <figcaption><strong>Figure 8. Harmonic conjugates and conformal maps.</strong> Left: the two families of contours of $f(\zeta)=\zeta^2$, corresponding to equipotentials and field lines. They intersect orthogonally away from the critical point at the origin. Right: a rectangular grid transformed by the holomorphic map $f(\zeta)=\zeta+0.3\zeta^2$; local right angles are preserved wherever its derivative is nonzero. The right panel varies the coefficient of the quadratic term from 0 to 0.3. The marked orthogonal tangent vectors are plotted with equal horizontal and vertical scales. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/complex-analysis.svg">Static figure</a> · <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/conformal-sweep.gif">GIF animation</a></figcaption>
</figure>


This relationship holds for a two-dimensional electrostatic problem, or a three-dimensional potential independent of one coordinate. It does not mean a general three-dimensional electric field must be described by a single complex variable. To obtain genuinely three-dimensional variation, we need more directions.

Choose an angle $\alpha$ and project the three-dimensional point onto the plane spanned by $(\cos\alpha,\sin\alpha,0)$ and $(0,0,1)$. Its complex coordinate in that plane is

$$
\zeta_\alpha=x\cos\alpha+y\sin\alpha+iz.
$$

For a function $f$ holomorphic in its first argument, $\operatorname{Re} f(\zeta_\alpha,\alpha)$ is harmonic in three dimensions: the two projected axes are perpendicular and have unit length, and the potential is constant along their perpendicular direction. Equivalently, the three second derivatives sum to the two-dimensional Laplacian of its real part. A sum or integral of these functions over $\alpha$ therefore remains harmonic. The classical **Whittaker integral representation** uses this idea:

$$
\phi(x,y,z)=\operatorname{Re}\int_0^{2\pi} f(\zeta_\alpha,\alpha)\,d\alpha. \tag{10}
$$

When the generator is holomorphic in $\zeta_\alpha$ and sufficiently regular to differentiate under the integral, Eq. (10) produces a harmonic potential. Representation results allow suitable three-dimensional harmonic functions to be expressed this way, at least locally; a single choice of regular generator over all projected coordinates should not be assumed to cover every domain and singularity structure. In a computation, replacing the integral by a finite weighted sum preserves harmonicity term by term, even though the approximation to the target field may be imperfect. The three-dimensional sum is not itself a conformal map; it is a scalar potential. This construction will become especially useful when we introduce neural networks.

<figure id="whittaker-projection" class="sf-figure" data-sf-kind="whittaker-projection" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/whittaker-projection.svg" alt="Two orthonormal projected planes, three slices of the combined potential and its Hessian." loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-whittaker-projection">Second plane angle: <output for="sf-control-whittaker-projection">90</output></label>
    <input type="range" id="sf-control-whittaker-projection" min="0" max="180" step="1" value="90">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Parameter sweep, not physical time</span></div>
  </div>
  <figcaption><strong>Figure 9. Combining projected holomorphic potentials.</strong> A weighted sum of two quadratic holomorphic generators. The second projected plane rotates about the z axis. The three maps are orthogonal slices of one three-dimensional potential and share a fixed colour scale; the Hessian trace is exactly zero. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/whittaker-projection.svg">Static figure</a></figcaption>
</figure>

## 6. Fields from sources and boundaries

Rather than describing the potential by its shape, we could construct it directly from something that produces a field. This brings us back to the four charges in Figure 1, but with a more general mathematical language.

The potential due to a single point source at $\mathbf s$ is proportional to the function

$$
G(\mathbf r,\mathbf s)=\frac{1}{4\pi|\mathbf r-\mathbf s|}.
$$

For $\mathbf r\ne\mathbf s$, this function satisfies Laplace's equation. At the source, it is singular. In the sense of distributions it satisfies $-\Delta_{\mathbf r}G=\delta^{(3)}(\mathbf r-\mathbf s)$, where the Dirac delta represents a unit point source: integrating it over a region containing $\mathbf s$ gives one. This is why $G$ is called a **fundamental solution** of the negative Laplacian, or a free-space Green's function. It is the potential response to a point source, apart from the permittivity factor.

Poisson's equation is linear, so the potential of a general localized charge distribution in free space, with zero potential at infinity, is a superposition of such responses:

$$
\phi(\mathbf r)=\frac{1}{\varepsilon_0}\int G(\mathbf r,\mathbf s)\rho(\mathbf s)\,d^3\mathbf s. \tag{11}
$$

Applying $-\Delta_{\mathbf r}$ to Eq. (11) recovers $\rho(\mathbf r)/\varepsilon_0$ because the delta selects the source at the observation point. For discrete point charges, the integral becomes $\sum_j q_jG(\mathbf r,\mathbf s_j)/\varepsilon_0$. For a charge distribution supported on a surface $\Gamma$, it becomes a surface integral,

$$
\phi(\mathbf r)=\frac{1}{\varepsilon_0}\int_\Gamma G(\mathbf r,\mathbf s)\sigma(\mathbf s)\,dS(\mathbf s), \tag{12}
$$

where $\sigma$ is charge per unit area. This is known as a **single-layer potential**. If all its sources lie outside the open region of interest, the integral is harmonic inside. Neither the surface nor the field needs to be spherical or uniform.

<figure id="sources" class="sf-figure" data-sf-kind="sources" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/sources.svg" alt="Point sources and equivalent surface or volume source representations" loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 10. Equivalent exterior source representations.</strong> Three ways to represent a potential inside a source-free region. Point sources, a continuous surface layer and an exterior volume distribution all use the same Coulomb kernel. The source regions are schematic; their densities must be chosen to reproduce a specified interior potential. In the scaled example, the continuous surface density is proportional to the real degree-two mode on a sphere of radius 1.35. A volume density with the same angular dependence is placed in the shell from radius 1.25 to 1.55. Their analytic interior potentials equal the target quadratic. A 160-node spherical quadrature approximates the surface layer with discrete point sources; the plot reports the computed maximum axial error. The displayed exterior source locations are schematic, not the actual three-dimensional quadrature node positions. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/sources.svg">Static figure</a></figcaption>
</figure>


Why might we deliberately replace real sources with a fictitious surface? Suppose the physical sources are unknown, but we know the potential on a closed surface enclosing a source-free region. The uniqueness theorem says that reproducing this boundary potential is sufficient to reproduce the interior potential. We do not need to recover the true external charges. An appropriate distribution on the surface can be used as an equivalent mathematical source (for the usual smooth closed surfaces in three dimensions). Its density is not necessarily the actual charge on any physical material.

### Boundary values become an integral

There is a precise identity behind this observation. Denote the boundary of $\Omega$ by $\partial\Omega$ and the outward unit normal there by $\mathbf n$. For smooth functions $u$ and $v$ on a smooth bounded region, the divergence theorem applied to $u\nabla v-v\nabla u$ gives Green's second identity:

$$
\int_\Omega(u\Delta v-v\Delta u)\,dV=\int_{\partial\Omega}(u\partial_n v-v\partial_n u)\,dS.
$$

Substitute $u=\phi$ and $v=G(\mathbf r,\cdot)$, with the observation point $\mathbf r$ fixed in the interior. For harmonic $\phi$, using the point-source identity of $G$ (or excluding a shrinking sphere around its singularity) gives

$$
\boxed{\phi(\mathbf r)=\int_{\partial\Omega}\left[G(\mathbf r,\mathbf s)\partial_n\phi(\mathbf s)-\phi(\mathbf s)\partial_{n_{\mathbf s}}G(\mathbf r,\mathbf s)\right]dS(\mathbf s).} \tag{13}
$$

The first contribution is a single layer; the second is a double-layer contribution, involving the normal derivative of the kernel. This is a **boundary integral representation** of a harmonic function: the potential throughout a three-dimensional region can be reconstructed from information on its two-dimensional boundary.

Equation (13) contains both the potential and its normal derivative. They are not two independently prescribed arbitrary functions. A Dirichlet problem specifies $\phi=g$ on the boundary. A Neumann problem specifies $\partial_n\phi=h$ instead, corresponding to the negative normal electric field. In a bounded connected source-free region, the Neumann data must satisfy $\int_{\partial\Omega}h\,dS=0$, and the solution, if it exists, is determined only up to an additive constant. In either case, a boundary-value problem determines the missing information. For example, a domain-specific Dirichlet Green's function vanishes on the boundary and eliminates the first contribution in Eq. (13), leaving an integral of the known boundary potential against a kernel called the Poisson kernel.

For a ball of radius $b$ centered at the origin, the Poisson kernel has an explicit form. For $|\mathbf r|<b$ and $|\mathbf s|=b$,

$$
P_b(\mathbf r,\mathbf s)=\frac{b^2-|\mathbf r|^2}{4\pi b|\mathbf r-\mathbf s|^3},\qquad \phi(\mathbf r)=\int_{|\mathbf s|=b}P_b(\mathbf r,\mathbf s)g(\mathbf s)\,dS.
$$

At the center, $P_b=1/(4\pi b^2)$: we recover the mean-value property. As the observation point approaches the surface, the kernel increasingly emphasizes nearby boundary values. This is one way of seeing how local spatial detail becomes more pronounced near its sources or boundary, even when the governing equation remains unchanged.

<figure id="poisson-kernel" class="sf-figure" data-sf-kind="poisson-kernel" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/poisson-kernel.svg" alt="Poisson kernel on a sphere for interior points approaching its boundary" loading="lazy" decoding="async"></div>
  <div class="sf-controls" hidden>
    <label for="sf-control-poisson-kernel">Observation radius r/b: <output for="sf-control-poisson-kernel">0.65</output></label>
    <input type="range" id="sf-control-poisson-kernel" min="0" max="0.9" step="0.01" value="0.65">
    <div class="sf-buttons"><button type="button" data-sf-play aria-pressed="false">Play sweep</button><button type="button" data-sf-reset>Reset</button><span>Parameter sweep, not physical time</span></div>
  </div>
  <figcaption><strong>Figure 11. Poisson kernel and boundary weights.</strong> The Poisson kernel for a unit ball, evaluated as a function of the angle from the observation axis. At the center every direction has equal weight; near the boundary the kernel concentrates around the closest surface point. The graph shows kernel values per unit surface area, not probabilities per unit angle. The plotted value is the kernel multiplied by four pi, so the center reference equals one. The ring is a planar slice of the sphere. The reported 30-degree cap weight integrates over the full spherical cap using its surface area element. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/poisson-kernel.svg">Static figure</a> · <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/poisson-kernel-sweep.gif">GIF animation</a></figcaption>
</figure>


### From an integral to a numerical model

A common numerical technique, the **boundary element method** (BEM), discretizes a boundary integral equation into a system for unknown surface quantities. For a single-layer representation, one may partition the surface into small panels, approximate its density by basis functions on those panels, and solve for their coefficients by imposing the boundary conditions. The interior potential is then evaluated from the integral. This reduces the dimension of the discretized geometry, although the interactions between panels generally make the resulting matrices dense [3].

A related approach, the **method of fundamental solutions** (MFS), represents the potential by a finite sum of fundamental solutions whose singularities are placed outside the region of interest:

$$
\phi_N(\mathbf r)=\sum_{j=1}^N a_jG(\mathbf r,\mathbf s_j).
$$

Here $a_j$ are fitted source strengths. They can be mathematical parameters rather than physical charges. Placing the sources on an auxiliary surface is convenient, but not mandatory. The arrangement affects approximation accuracy and numerical conditioning: very distant sources may produce nearly indistinguishable interior patterns, while sources near the domain can produce strong gradients and require careful resolution. Source-based representations accommodate irregular domains without insisting that the field be described around one center. They still require choices about the permitted source region and distance to the points at which the field is evaluated.

Finally, the forward and inverse problems should not be confused. Given all the sources and a potential reference, the forward Coulomb calculation is direct. Given only a finite set of potential measurements, the source distribution generally cannot be recovered uniquely. Even if the exact potential inside a whole region is known, different exterior distributions can be equivalent there. In an interior harmonic expansion, a boundary mode of degree $\ell$ on a sphere of radius $b$ is attenuated by $(r/b)^\ell$ at radius $r<b$. Recovering that boundary mode from an interior measurement requires dividing by this small factor. High-degree noise can therefore be greatly amplified. This is a simple example of an ill-conditioned inverse problem. Regularization, such as penalizing overly large source strengths or rapidly varying surface densities, can favor stable solutions, but it adds assumptions rather than recovering otherwise missing information.

<figure id="inverse-conditioning" class="sf-figure" data-sf-kind="inverse-conditioning" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/inverse-conditioning.svg" alt="Boundary mode attenuation and its reciprocal, on logarithmic scales." loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 12. Attenuation and inverse amplification.</strong> Analytic degree-dependent attenuation on a sphere and its reciprocal. At radius ratio 0.2, recovering a degree-ten boundary mode requires amplification by about 9.77 million. The same factor amplifies error in the measured mode coefficient. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/inverse-conditioning.svg">Static figure</a></figcaption>
</figure>

## 7. Can a model obey physics before it is trained?

Suppose we have measured potentials at a set of spatial locations and want a computational model that predicts the potential throughout a source-free region. A conventional neural network $\phi_\theta(\mathbf r)$ takes coordinates as input and returns a scalar. Nothing about a generic network forces its output to be harmonic. One approach, widely used in physics-informed neural networks (PINNs), is to include the differential equation in the training objective [4]:

$$
\mathcal L(\theta)=\mathcal L_{\mathrm{data}}+\lambda\frac{1}{N_c}\sum_{j=1}^{N_c}|\Delta\phi_\theta(\mathbf r_j)|^2.
$$

The data loss may include boundary conditions; $\mathbf r_j$ are interior collocation points and $\lambda$ controls the weight of the residual. With a suitable differentiable network, automatic differentiation computes the second derivatives. This is a soft constraint: a small residual at the selected points encourages harmonicity but does not imply an exact zero throughout the continuum.

The mathematical constructions we have studied offer a different option. A model can predict coefficients $c_k$ for a collection of harmonic functions $h_k$, then return

$$
\phi_\theta(\mathbf r)=\sum_k c_k(\theta)h_k(\mathbf r),\qquad \mathbf E_\theta=-\nabla\phi_\theta.
$$

The coefficients may depend on the input configuration or boundary data, but for each fixed problem they must not vary with the query coordinate $\mathbf r$. The potential is then harmonic for every choice of coefficients. Regular solid harmonics and exterior Green's-function sources are both examples of such hard constraints. A neural network can learn a map from boundary data to their coefficients, or one can simply fit the coefficients without a neural network. A finite basis limits expressiveness, but not the exactness of the PDE constraint.

Complex analysis offers another construction. Holomorphic functions are closed under composition. Therefore a neural network with complex affine transformations and holomorphic activation functions, such as the complex exponential or sine, remains holomorphic. The activation must be holomorphic on the relevant domain; applying a real ReLU separately to the real and imaginary parts does not qualify. In a one-input complex network, write

$$
z_0=\zeta,\qquad z_{k+1}=a_k(W_kz_k+b_k),\qquad f_\theta(\zeta)=W_oz_K+b_o,
$$

where $W_k,b_k$ are complex parameters, $a_k$ is applied componentwise, and the final output is scalar and complex. Its real part is a harmonic potential in two dimensions, regardless of the training outcome. Taking a gradient yields a source-free electrostatic field. Neural networks specifically constructed for harmonic problems have been investigated by Ghosh and colleagues [5].

For three dimensions, Eq. (10) supplies a useful generalization. In a public 2026 study, Ballini, Engsig-Karup and Andriollo use the Whittaker representation with complex networks that remain holomorphic in the projected coordinate while depending on the real angular parameter [6]. Numerical quadrature combines the different planes. The resulting trial functions satisfy the interior Laplace equation by construction, allowing the training objective to focus on matching boundary conditions. Their study examines Laplace and linear-elasticity boundary-value problems; it is not a demonstration of molecular electrostatic modeling. The same mathematical guarantee would apply to a source-free electrostatic potential, provided the modeling assumptions are satisfied.

<figure id="constraints" class="sf-figure" data-sf-kind="constraints" markdown="0">
  <div class="sf-graphic"><img src="/images/notes/the-mathematics-of-electric-fields/constraints.svg" alt="Soft PDE residual versus hard harmonic parameterization" loading="lazy" decoding="async"></div>
  <figcaption><strong>Figure 13. Soft and hard physical constraints.</strong> A generic differentiable scalar network can be trained using a PDE residual at collocation points. A harmonic representation instead restricts the model to valid potentials before training. Both need information, such as boundary values or measurements, to select an appropriate solution. The explicit counterexample adds a sine term to a harmonic quadratic. Its Laplacian vanishes on the marked collocation lines but not between them. The hard-constrained example has zero residual throughout. The lower function-space diagrams are schematic, not actual training trajectories. <a class="sf-full" href="/images/notes/the-mathematics-of-electric-fields/constraints.svg">Static figure</a></figcaption>
</figure>


There are important limits to this guarantee. The Laplacian can vanish exactly while the predicted potential is inaccurate because its coefficients or boundary values are wrong. A field can be mathematically harmonic yet require implausibly large external sources. Rotation covariance must be built in or learned separately, and interfaces or overlapping charge densities may require a different governing equation. In an actual implementation, numerical differentiation and finite-precision arithmetic introduce additional errors. Hard constraints remove one source of error, not every source of error.

The choice of representation therefore depends on the problem. Low-degree solid harmonics and their tensor equivalents offer a compact description of smooth local fields. Exterior source kernels work well when source geometry and boundaries are central. Holomorphic networks exploit nonlinear function composition, with an additional representation needed for genuine three-dimensional problems. PINNs remain useful when the governing equation is more general or an exact solution structure is unavailable. Each approach expresses a different kind of prior knowledge about the potential.

We started with four charges surrounding an empty region. Its field has no local source, yet it changes in both strength and direction. We can now describe that same field by its curvature tensor, by angular modes of the Laplacian, by local complex harmonic patterns, or by equivalent sources on a surface. These representations are related because they describe the same solution space of a physical differential equation. The central lesson is that physical laws restrict not only which numerical values are possible, but how those values can fit together across space. A computational model that respects this structure begins with a more meaningful search space than one that treats every prediction as independent.

## Optional mathematical notes

<details>
<summary>A. Deriving the quadrupole coefficient and the interior multipole expansion</summary>

For a unit vector $\mathbf n$ and $r=|\mathbf r|<a$, the generating function for Legendre polynomials gives

$$
\frac{1}{|a\mathbf n-\mathbf r|}=\frac1a\sum_{\ell=0}^{\infty}(r/a)^\ell P_\ell(\mathbf n\cdot\widehat{\mathbf r}).
$$

The first three polynomials are $P_0(t)=1$, $P_1(t)=t$, and $P_2(t)=(3t^2-1)/2$. The pair at $\pm a\mathbf e_x$ contributes $2/a+(3x^2-r^2)/a^3+O(r^4/a^5)$ before multiplication by $k_eq$. Subtracting the corresponding pair along $y$ gives Eq. (5). All odd degrees cancel. The same formula explains the interior convergence restriction $r<a$. Outside all sources, expanding the denominator in powers of source distance divided by observation distance instead yields the inverse radial powers in Eq. (6).

</details>

<details>
<summary>B. Projecting a matrix onto the symmetric traceless space</summary>

Given an arbitrary real matrix $M$, the orthogonal projection under the Frobenius inner product is

$$
B=\tfrac12(M+M^\top)-\tfrac13\operatorname{tr}(M)I.
$$

The first term removes the antisymmetric part. The second removes the isotropic component; the resulting trace is zero. Since both operations commute with $M\mapsto QMQ^\top$, the projection is rotation-equivariant. Higher-order analogues first symmetrize over all indices and then remove all traces. They produce the coefficient tensors of homogeneous harmonic polynomials.

</details>

<details>
<summary>C. The three-dimensional holomorphic construction by the chain rule</summary>

Let $\mathbf a,\mathbf b$ be real orthogonal unit vectors and set $\zeta=(\mathbf a+i\mathbf b)\cdot\mathbf r$. For a holomorphic function $f$,

$$
\Delta_{3D}\operatorname{Re} f(\zeta)=\operatorname{Re}\left[f''(\zeta)\sum_{j=1}^3(a_j+ib_j)^2\right].
$$

The sum is $|\mathbf a|^2-|\mathbf b|^2+2i\mathbf a\cdot\mathbf b=0$. This gives a direct proof that each projected holomorphic term is harmonic. The dot product in that complex sum is bilinear, not a Hermitian norm. An unconstrained complex projection would not have this property.

</details>

## References and further reading

1. S. Axler, P. Bourdon, W. Ramey. *Harmonic Function Theory*, 2nd ed., Springer (2001). [Author-hosted book and resources](https://axler.net/HFT.html). Chapters 1 and 5 cover the main properties and homogeneous expansions.
2. J. Applequist. [Traceless cartesian tensor forms for spherical harmonic functions: new theorems and applications to electrostatics of dielectric media](https://doi.org/10.1088/0305-4470/22/20/011). *Journal of Physics A: Mathematical and General* **22**, 4303 (1989).
3. [The Bempp Book](https://bempp.com/handbook/), especially [Potential Operators](https://bempp.com/handbook/api/potential_operators.html). Numerical boundary integral methods and single- and double-layer potentials.
4. M. Raissi, P. Perdikaris, G. E. Karniadakis. [Physics-informed neural networks: A deep learning framework for solving forward and inverse problems involving nonlinear partial differential equations](https://doi.org/10.1016/j.jcp.2018.10.045). *Journal of Computational Physics* **378**, 686–707 (2019).
5. A. Ghosh et al. [Harmonic Neural Networks](https://proceedings.mlr.press/v202/ghosh23b.html). *Proceedings of the 40th International Conference on Machine Learning*, PMLR **202**, 11340–11359 (2023).
6. E. Ballini, A. P. Engsig-Karup, T. Andriollo. [A holomorphic neural network framework for 3D boundary value problems governed by harmonic potentials](https://arxiv.org/abs/2605.31231). arXiv:2605.31231 (2026).
7. D. J. Griffiths. *Introduction to Electrodynamics*, 4th ed., Cambridge University Press (2017). Chapters 2–3 give an accessible treatment of electrostatics, boundary-value problems and multipole expansions.
