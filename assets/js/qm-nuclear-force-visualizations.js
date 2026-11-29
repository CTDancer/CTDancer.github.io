/* Part VI: reproducible analytic nuclear-force illustrations. */
function makeNuclearForceVisuals(draw) {
  const {text,math,svg,palette:C}=draw, T=String.raw;
  const f=(v,n=2)=>Math.abs(v)<0.5*10**(-n)?(0).toFixed(n):v.toFixed(n);
  const seq=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
  const line=(x1,y1,x2,y2,col=C.light,w=1.2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const rect=(x,y,w,h,fill,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const circ=(x,y,r,fill,stroke=fill,sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const arrow=(x1,y1,x2,y2,col=C.muted,w=1.8)=>{const z=Math.atan2(y2-y1,x2-x1),q=8;return line(x1,y1,x2,y2,col,w)+`<path d="M${x2},${y2}L${x2-q*Math.cos(z-.45)},${y2-q*Math.sin(z-.45)}L${x2-q*Math.cos(z+.45)},${y2-q*Math.sin(z+.45)}Z" fill="${col}"/>`};
  const path=(pts,col,w=2.4,dash='')=>`<path d="${pts.map(([x,y],i)=>(i?'L':'M')+x.toFixed(3)+','+y.toFixed(3)).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const label=(x,y,s,o={})=>text(x,y,s,{size:13,color:C.muted,...o});
  const title=(x,y,s,o={})=>text(x,y,s,{size:16,bold:true,anchor:'middle',...o});
  const m=(x,y,s,o={})=>math(x,y,s,{size:17,anchor:'middle',...o});
  const tick=v=>Math.abs(v)<1e-10?'0':String(Number(v.toFixed(3)));
  function axes(x,y,w,h,x0,x1,y0,y1,xt=[],yt=[],xl='',yl=''){
    const X=v=>x+(v-x0)/(x1-x0)*w,Y=v=>y+(y1-v)/(y1-y0)*h;
    let s=line(x,y+h,x+w,y+h,C.muted)+line(x,y,x,y+h,C.muted);
    if(y0<0&&y1>0)s+=line(x,Y(0),x+w,Y(0),C.light,1,'4 4');
    for(const v of xt)s+=line(X(v),y+h,X(v),y+h+4,C.muted)+label(X(v),y+h+18,tick(v),{size:12,anchor:'middle'});
    for(const v of yt)s+=line(x-4,Y(v),x,Y(v),C.muted)+label(x-8,Y(v)+4,tick(v),{size:12,anchor:'end'});
    if(xl)s+=m(x+w,y+h+34,xl,{size:13,anchor:'end',color:C.muted});
    if(yl)s+=m(x,y-9,yl,{size:14,anchor:'start',color:C.muted});
    return {X,Y,s,curve:(fn,a=x0,b=x1,n=201)=>seq(a,b,n).map(v=>[X(v),Y(fn(v))]),x0,x1,y0,y1};
  }
  const legend=(x,y,s,col,dash='')=>line(x,y-4,x+23,y-4,col,2.4,dash)+label(x+30,y,s,{size:12});
  function signedArea(p,fn,pos=C.purple,neg=C.rose){
    // Two continuous regions, with zero-clipping at the common baseline.
    const xs=seq(p.x0,p.x1,241);
    return [1,-1].map(sign=>{const pts=xs.map(x=>[p.X(x),p.Y(sign*Math.max(0,sign*fn(x)))]);return `<path d="M${p.X(p.x0)},${p.Y(0)} ${pts.map(([x,y])=>`L${x.toFixed(3)},${y.toFixed(3)}`).join(' ')} L${p.X(p.x1)},${p.Y(0)}Z" fill="${sign>0?pos:neg}" opacity=".19"/>`}).join('');
  }
  const t=1,g=1.4,k=1.2,d=1;
  const delta=(x,e)=>g*x-d*e;
  const om=(x,e)=>Math.hypot(delta(x,e),2*t);
  const q=(x,e)=>-delta(x,e)/om(x,e);
  const U=(x,e)=>k*x*x/2-om(x,e)/2;
  const F=(x,e)=>-k*x-g*q(x,e)/2;
  const mu=(x,e)=>d*q(x,e)/2;
  const B=(x,e)=>-2*g*d*t*t/om(x,e)**3;
  const K=k-g*g/(4*t), B0=-g*d/(4*t), alpha=d*d/(4*t);
  const eq=e=>{let lo=-1,hi=1;for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(F(mid,e)>0)lo=mid;else hi=mid;}return (lo+hi)/2;};
  const morse=x=>(1-Math.exp(-x))**2-1, mf=x=>-2*Math.exp(-x)*(1-Math.exp(-x));
  const surf=(x,y)=>(x*x-1)**2/4+y*y/2;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const num=(v,n=3)=>f(v,n);
  const area=(x,y,w,h,col,opacity=.12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" opacity="${opacity}"/>`;
  const dashed=(x1,y1,x2,y2,c=C.light)=>line(x1,y1,x2,y2,c,1.3,'4 4');
  const vbar=(x,y,w,h,v,col)=>area(x,y,w,h,col,.1)+rect(x,y+h-h*v,w,h*v,col);
  const hbar=(x,y,w,h,v,col)=>area(x,y,w,h,col,.1)+rect(x,y,w*v,h,col);
  function energyForce(){
    let s=title(380,25,'Force is the negative slope of the energy');
    const a=axes(75,65,640,145,-.55,2.5,-1.1,0,[],[-1,-.5,0],'',T`U/D_e`), b=axes(75,265,640,150,-.55,2.5,-.65,2.6,[-.5,0,.5,1,1.5,2,2.5],[-.5,0,1,2],T`a(R-R_e)`,T`F_R/(aD_e)`);
    for(const p of [a,b]){s+=area(p.X(-.55),p===a?65:265,p.X(0)-p.X(-.55),p===a?145:150,C.rose,.06)+area(p.X(0),p===a?65:265,p.X(2.5)-p.X(0),p===a?145:150,C.green,.035)+p.s+dashed(p.X(0),p===a?65:265,p.X(0),p===a?210:415,C.muted);}
    s+=path(a.curve(morse),C.ochre,2.8)+path(b.curve(mf),C.green,2.8)+circ(a.X(0),a.Y(-1),4.5,C.ochre,'#fff')+circ(b.X(0),b.Y(0),4.5,C.green,'#fff');
    s+=label(88,87,'Compressed',{color:C.rose})+label(704,87,'Stretched',{color:C.green,anchor:'end'});
    s+=arrow(a.X(-.4),a.Y(-.2),a.X(-.1),a.Y(-.2),C.rose,2.2)+arrow(a.X(1.35),a.Y(-.2),a.X(.8),a.Y(-.2),C.green,2.2);
    s+=label(a.X(0)+12,a.Y(-1)-10,'minimum',{color:C.ochre})+label(b.X(0)+12,b.Y(0)-10,'zero force',{color:C.green});
    s+=m(380,481,T`F_R=-\frac{dU}{dR}`,{size:23,color:C.green});
    return svg(501,'Analytical Morse potential and its negative derivative in scaled units. Compression gives a positive generalized force; stretching gives a negative force.',s);
  }
  function hellmann(){
    let s=title(185,25,'Normalized state')+title(558,25,'Three terms in the derivative');
    const cx=171,cy=173,r=105,z=.72,px=cx+r*Math.cos(z),py=cy-r*Math.sin(z),vx=-Math.sin(z),vy=-Math.cos(z);
    s+=circ(cx,cy,r,'#fff',C.light,1.6)+dashed(cx-r,cy,cx+r,cy)+dashed(cx,cy-r,cx,cy+r)+circ(cx,cy,2.5,C.muted);
    s+=arrow(cx,cy,px,py,C.blue,3)+arrow(px,py,px+vx*73,py+vy*73,C.purple,3);
    const ux=Math.cos(z),uy=-Math.sin(z);s+=path([[px-12*ux,py-12*uy],[px-12*ux+12*vx,py-12*uy+12*vy],[px+12*vx,py+12*vy]],C.muted,1.3);
    s+=m(218,149,T`|\Psi\rangle`,{color:C.blue,size:19})+m(120,48,T`\partial_\lambda|\Psi\rangle`,{color:C.purple,size:18})+m(171,297,T`\langle\Psi|\Psi\rangle=1`,{size:18});
    s+=label(171,319,'Real two-dimensional illustration',{anchor:'middle',size:12});
    s+=m(550,69,T`\frac{dE}{d\lambda}=`,{size:23});
    s+=m(550,112,T`E\langle\partial_\lambda\Psi|\Psi\rangle`,{color:C.purple,size:22,maxWidth:345});
    s+=m(550,150,T`+\,E\langle\Psi|\partial_\lambda\Psi\rangle`,{color:C.purple,size:22,maxWidth:345});
    s+=m(550,188,T`=E\,\partial_\lambda\langle\Psi|\Psi\rangle=0`,{color:C.purple,size:19,maxWidth:350});
    s+=label(550,210,'The two state-derivative terms cancel.',{anchor:'middle',color:C.muted});
    s+=line(390,229,724,229,C.light)+m(550,270,T`\frac{dE}{d\lambda}=\left\langle\Psi\middle|\frac{\partial\hat H}{\partial\lambda}\middle|\Psi\right\rangle`,{size:22,color:C.green,maxWidth:350});
    s+=label(550,304,'Only the explicit Hamiltonian derivative remains.',{anchor:'middle',size:12});
    s+=line(35,343,725,343)+m(380,376,T`2\operatorname{Re}\langle\Psi|\partial_\lambda\Psi\rangle=0`,{size:19,color:C.purple});
    s+=label(380,400,'In a complex Hilbert space, the real part is zero; the state can still change.',{anchor:'middle',size:12});
    return svg(418,'For normalized eigenstates, the two state-derivative terms cancel. The unit circle is a real two-dimensional illustration, not a restriction on complex states.',s);
  }
  function densityForce(){
    let s=title(380,25,'Electronic attraction and nuclear repulsion');
    const A=[191,175], BB=[568,175];
    // Schematic density field, not an electronic-structure result.
    s+=`<defs><radialGradient id="cloud"><stop offset="0" stop-color="${C.green}" stop-opacity=".24"/><stop offset="1" stop-color="${C.green}" stop-opacity="0"/></radialGradient></defs><ellipse cx="380" cy="170" rx="301" ry="133" fill="url(#cloud)"/>`;
    s+=dashed(...A,...BB)+circ(...A,15,'#fff6e3',C.ochre,2)+circ(...BB,15,'#fff6e3',C.ochre,2)+m(A[0],A[1],T`A`,{valign:'middle',size:18,color:C.ochre})+m(BB[0],BB[1],T`B`,{valign:'middle',size:18,color:C.ochre});
    for(const [xx,yy,n] of [[300,90,1],[390,240,1],[108,246,1]]){const dx=xx-A[0],dy=yy-A[1],dist=Math.hypot(dx,dy),L=65*(115/dist)**2;s+=dashed(...A,xx,yy,C.green)+rect(xx-7,yy-7,14,14,'#d8ecdc',C.green)+arrow(A[0],A[1],A[0]+dx/dist*L,A[1]+dy/dist*L,C.green,2.8);}
    s+=arrow(173,175,65,175,C.rose,3)+label(65,158,'Nuclear repulsion',{color:C.rose})+m(308,71,T`n(\mathbf r)\,d^3\mathbf r`,{size:17,color:C.green});
    s+=m(380,303,T`d\mathbf F_A^e=Z_A\,n(\mathbf r)d^3\mathbf r\,\frac{\mathbf r-\mathbf R_A}{|\mathbf r-\mathbf R_A|^3}`,{size:22,color:C.green,maxWidth:680});
    s+=line(34,328,726,328)+title(190,355,'Distance weighting')+title(565,355,'Angular cancellation');
    s+=circ(73,403,10,'#fff6e3',C.ochre)+rect(163,397,12,12,'#d8ecdc',C.green)+rect(259,397,12,12,'#d8ecdc',C.green)+dashed(84,403,263,403)+arrow(73,403,142,403,C.green,3)+arrow(73,425,90,425,C.green,2.6);
    s+=m(169,385,T`r`,{size:15})+m(265,385,T`2r`,{size:15})+m(187,455,T`|F(r)|:|F(2r)|=4:1`,{size:18,color:C.green});
    s+=circ(565,407,11,'#fff6e3',C.ochre)+rect(468,401,12,12,'#d8ecdc',C.green)+rect(650,401,12,12,'#d8ecdc',C.green)+arrow(554,407,495,407,C.green,2.8)+arrow(576,407,635,407,C.green,2.8)+m(565,455,T`\mathbf F_L+\mathbf F_R=0`,{size:18,color:C.green});
    s+=label(380,482,'Selected force contributions, not a calculated net molecular force.',{anchor:'middle',size:12});
    return svg(498,'Schematic density and selected electronic attraction vectors on nucleus A, together with nuclear repulsion from B. Equal electronic charges give inverse-square weighting and cancel when opposite at equal distance.',s);
  }
  function forcePaths(){
    let s=m(380,42,T`\delta\phi(\mathbf r)`,{size:26,color:C.ochre})+label(380,65,'Prescribed electrostatic potential',{anchor:'middle'});
    s+=path([[380,75],[380,90],[192,90]],C.light,1.8)+arrow(192,90,192,112,C.muted,1.8)+line(380,90,568,90,C.light,1.8)+arrow(568,90,568,112,C.muted,1.8);
    s+=title(192,140,'Direct nuclear term',{color:C.ochre})+title(568,140,'Density-mediated term',{color:C.purple});
    s+=m(192,182,T`\delta\boldsymbol{\mathcal E}=-\nabla\delta\phi`,{size:21,color:C.ochre})+m(568,182,T`\delta v=-\delta\phi`,{size:22,color:C.ochre});
    s+=arrow(192,197,192,238,C.muted)+arrow(568,197,568,224,C.purple);
    s+=m(192,269,T`Z_A\delta\boldsymbol{\mathcal E}(\mathbf R_A)`,{size:21,color:C.ochre})+m(568,254,T`\delta n=\chi\,\delta v`,{size:22,color:C.green})+arrow(568,264,568,295,C.green)+m(568,325,T`\delta\mathbf F_A^{\rm ind}=\int\mathbf g_A\,\delta n`,{size:20,color:C.green,maxWidth:335});
    s+=path([[192,285],[192,365],[380,365]],C.muted,1.6)+path([[568,340],[568,365],[380,365]],C.muted,1.6)+arrow(380,365,380,390,C.muted);
    s+=m(380,426,T`\delta\mathbf F_A=Z_A\delta\boldsymbol{\mathcal E}+\delta\mathbf F_A^{\rm ind}`,{size:23,color:C.green,maxWidth:680});
    s+=line(35,450,725,450)+title(380,477,'The induced force needs two couplings');
    s+=m(380,518,T`\delta\mathbf F_A^{\rm ind}=-2\operatorname{Re}\sum_{m\ne0}\frac{\mathbf b_{Am}V_{m0}}{\Delta E_m}`,{size:23,color:C.green,maxWidth:690});
    s+=m(136,565,T`V_{m0}`,{size:20,color:C.purple})+m(380,565,T`\mathbf b_{Am}`,{size:20,color:C.green})+m(622,565,T`\Delta E_m`,{size:20,color:C.ochre});
    s+=label(136,586,'Field–state coupling',{anchor:'middle'})+label(380,586,'State–force coupling',{anchor:'middle'})+label(622,586,'Excitation gap',{anchor:'middle'});
    return svg(607,'Direct and density-mediated changes in force at the same geometry. The weak-field Lehmann form needs both coupling to the external perturbation and coupling to the force operator.',s);
  }
  function mixedResponse(){
    let s=title(380,26,'Two derivatives of the same energy');
    s+=m(380,69,T`U(\mathbf R,\boldsymbol{\mathcal E})`,{size:25,color:C.ochre});
    s+=path([[380,80],[380,102],[191,102]],C.light,1.8)+arrow(191,102,191,125,C.muted)+path([[380,102],[569,102]],C.light,1.8)+arrow(569,102,569,125,C.muted);
    s+=m(191,158,T`F_{A\alpha}=-\partial_{R_{A\alpha}}U`,{size:21,color:C.green})+m(569,158,T`\mu_\beta=-\partial_{\mathcal E_\beta}U`,{size:21,color:C.blue});
    s+=arrow(191,173,191,216,C.purple)+arrow(569,173,569,216,C.purple)+m(232,198,T`\partial_{\mathcal E_\beta}`,{size:17,color:C.purple})+m(610,198,T`\partial_{R_{A\alpha}}`,{size:17,color:C.purple});
    s+=m(191,252,T`\frac{\partial F_{A\alpha}}{\partial\mathcal E_\beta}`,{size:25,color:C.green})+m(569,252,T`\frac{\partial\mu_\beta}{\partial R_{A\alpha}}`,{size:25,color:C.green})+m(380,250,T`=`,{size:24,color:C.green});
    s+=label(380,290,'Total molecular force and dipole, including the direct nuclear term.',{anchor:'middle',size:13});
    s+=line(35,315,725,315)+title(380,345,'Electronic contribution: external potential energy');
    s+=m(191,386,T`F_{A\alpha}^{e}=-\partial_{R_{A\alpha}}E_e`,{size:20,color:C.green})+m(569,386,T`n(\mathbf s)=\frac{\delta E_e}{\delta v(\mathbf s)}`,{size:20,color:C.blue});
    s+=arrow(191,400,191,443,C.purple)+arrow(569,400,569,443,C.purple)+m(239,425,T`\delta/\delta v`,{size:15,color:C.purple})+m(617,425,T`\partial_{R_{A\alpha}}`,{size:15,color:C.purple});
    s+=m(191,482,T`\frac{\delta F_{A\alpha}^{\rm ind}}{\delta v(\mathbf s)}`,{size:25,color:C.green})+m(380,480,T`=-`,{size:25,color:C.green})+m(569,482,T`\frac{\partial n(\mathbf s)}{\partial R_{A\alpha}}`,{size:25,color:C.green});
    s+=label(380,520,'Smooth mixed derivatives commute; the minus sign comes from the force definition.',{anchor:'middle',size:12});
    return svg(539,'Reciprocity of mixed energy derivatives. Total force versus uniform field equals dipole derivative versus displacement; electronic force versus electron potential energy is minus the density derivative versus displacement.',s);
  }
  function coupled(e=.6){
    const xeq=eq(e),pA=(1+q(0,e))/2,pe=(1+q(xeq,e))/2;
    let s=title(380,25,'A field changes the force before the nuclei move');
    const a=axes(70,69,654,171,-1.5,1.5,-1.7,.4,[-1.5,-1,-.5,0,.5,1,1.5],[-1.5,-1,-.5,0],T`x`,T`U(x,\mathcal E)`);
    s+=a.s+path(a.curve(x=>U(x,0)),C.light,2,'5 4')+path(a.curve(x=>U(x,e)),C.ochre,2.8)+dashed(a.X(0),69,a.X(0),240,C.muted)+dashed(a.X(xeq),69,a.X(xeq),240,C.green);
    s+=circ(a.X(0),a.Y(U(0,e)),4.8,'#fff',C.purple,2.3)+circ(a.X(xeq),a.Y(U(xeq,e)),5,C.green,'#fff');
    s+=legend(148,58,'Zero field',C.light,'5 4')+legend(278,58,'Applied field',C.ochre)+legend(422,58,'Old geometry',C.purple)+legend(577,58,'New minimum',C.green);
    const b=axes(70,320,654,130,-1.5,1.5,-2.4,2.4,[-1.5,-1,-.5,0,.5,1,1.5],[-2,-1,0,1,2],T`x`,T`F_x`);
    s+=b.s+path(b.curve(x=>-k*x),C.light,1.8,'5 4')+path(b.curve(x=>-g*q(x,e)/2),C.purple,2)+path(b.curve(x=>F(x,e)),C.green,2.7)+dashed(b.X(0),320,b.X(0),450,C.muted)+circ(b.X(0),b.Y(F(0,e)),4.5,'#fff',C.purple,2)+circ(b.X(xeq),b.Y(0),5,C.green,'#fff');
    s+=legend(128,307,'Restoring force',C.light,'5 4')+legend(270,307,'Electronic force',C.purple)+legend(493,307,'Total force',C.green);
    s+=line(35,502,725,502)+title(194,531,'At the original geometry')+title(565,531,'At the relaxed geometry');
    for(const [xx,p] of [[194,pA],[565,pe]]){s+=m(xx-132,564,T`n_A`,{size:16,color:C.blue})+hbar(xx-108,549,183,18,p,C.blue)+m(xx+111,564,num(p),{size:16,color:C.blue});s+=m(xx-132,596,T`n_B`,{size:16,color:C.blue})+hbar(xx-108,581,183,18,1-p,C.blue)+m(xx+111,596,num(1-p),{size:16,color:C.blue});}
    s+=m(194,633,T`F_x(0,\mathcal E)=${num(F(0,e))}`,{size:19,color:C.purple})+m(565,633,T`x_{\rm eq}=${num(xeq)},\quad F_x=0`,{size:19,color:C.green,maxWidth:320});
    s+=m(380,666,T`\mathcal E=${num(e,2)}\qquad t=1,\;g=1.4,\;k=1.2,\;d=1`,{size:17,maxWidth:700});
    return svg(685,'Exact two-site model in scaled units. Field changes the energy, electronic and restoring forces, and populations at the original and newly minimized geometries. This is a static parameter comparison.',s);
  }
  function relaxation(stiff=.71){
    const ar=alpha+B0*B0/stiff;
    let s=title(380,25,'Structural relaxation increases the weak-field response');
    const a=axes(72,78,414,224,-.4,.4,-.32,.32,[-.4,-.2,0,.2,.4],[-.3,0,.3],T`\mathcal E`,T`\delta\mu`);
    s+=a.s+path(a.curve(e=>alpha*e),C.blue,2.5)+path(a.curve(e=>ar*e),C.green,2.8);
    s+=legend(115,60,'Clamped nuclei',C.blue)+legend(285,60,'Relaxed nuclei',C.green);
    s+=m(615,90,T`K=${num(stiff,2)}`,{size:23,color:C.ochre})+m(615,132,T`\alpha_{\rm el}=${num(alpha)}`,{size:21,color:C.blue})+m(615,173,T`\frac{B^2}{K}=${num(B0*B0/stiff)}`,{size:21,color:C.green})+m(615,217,T`\alpha_{\rm rel}=${num(ar)}`,{size:22,color:C.green})+m(615,260,T`B=-0.35`,{size:16,color:C.purple});
    s+=line(35,351,725,351)+label(380,377,'Contributions on a fixed scale',{anchor:'middle'});
    s+=area(117,391,526,24,C.light,.25)+rect(117,391,526*alpha/.8,24,C.blue)+rect(117+526*alpha/.8,391,526*(B0*B0/stiff)/.8,24,C.green);
    s+=legend(117,441,'Electronic',C.blue)+legend(346,441,'Structural',C.green)+m(380,480,T`\alpha_{\rm relaxed}=\alpha_{\rm el}+\frac{B^2}{K}`,{size:25,color:C.green});
    return svg(499,'Weak-field local harmonic approximation. Varying effective stiffness changes the structural contribution B squared over K while keeping electronic parameters fixed. No thermal or rotational contributions.',s);
  }
  function landscape(h=.9){
    const a=axes(53,67,350,270,-1.5,1.5,-1.2,1.2,[-1,0,1],[-1,0,1],T`x`,T`y`),b=axes(457,67,266,270,-1,1,0,1.1,[-1,0,1],[0,.25,.5,.75,1],T`x`,T`U`);
    let s=title(228,25,'Energy surface and force vectors')+title(590,25,'Energy along the paths');
    // Analytic contour curves U=c; solve y=±sqrt(2c-(x²-1)²/2).
    for(const c of [.05,.15,.25,.4,.65,.95,1.3]){let pts=[];for(const x of seq(-1.5,1.5,301)){const z=2*c-(x*x-1)**2/2;const yy=z>=0?Math.sqrt(z):NaN;if(Number.isFinite(yy)&&yy<=1.2){pts.push([a.X(x),a.Y(yy)]);}else if(pts.length){s+=path(pts,'#d1ba8d',1.1)+path(pts.map(([x,y])=>[x,2*a.Y(0)-y]),'#d1ba8d',1.1);pts=[];}}if(pts.length)s+=path(pts,'#d1ba8d',1.1)+path(pts.map(([x,y])=>[x,2*a.Y(0)-y]),'#d1ba8d',1.1);}
    for(const x of seq(-1.35,1.35,9))for(const y of seq(-1,1,6)){const fx=x*(1-x*x),fy=-y,scale=13;if(Math.hypot(fx,fy)>.05)s+=arrow(a.X(x),a.Y(y),a.X(x)+scale*fx,a.Y(y)-scale*fy,C.muted,1);}
    s+=a.s+path(seq(-1,1,141).map(x=>[a.X(x),a.Y(0)]),C.green,2.8)+path(seq(-1,1,141).map(x=>[a.X(x),a.Y(h*(1-x*x))]),C.purple,2.8,'5 3');
    for(const x of [-1,1])s+=circ(a.X(x),a.Y(0),5,C.green,'#fff');
    s+=circ(a.X(0),a.Y(0),5,C.rose,'#fff')+label(a.X(0)+9,a.Y(0)+20,'Saddle',{color:C.rose,size:12});
    s+=b.s+path(b.curve(x=>surf(x,0)),C.green,2.8)+path(b.curve(x=>surf(x,h*(1-x*x))),C.purple,2.8,'5 3')+circ(b.X(0),b.Y(.25),4,C.green,'#fff')+circ(b.X(0),b.Y(.25+h*h/2),4,C.purple,'#fff');
    s+=legend(56,394,'Direct path',C.green)+legend(251,394,'Curved path',C.purple,'5 3')+m(590,394,T`h=${num(h,2)}`,{size:17,color:C.purple});
    s+=m(380,436,T`\Delta U=0\qquad U_{\max}^{\rm direct}=0.25\qquad U_{\max}^{\rm curved}=${num(.25+h*h/2)}`,{size:18,maxWidth:690,color:C.green});
    s+=m(190,474,T`K_{\rm min}=\operatorname{diag}(2,1)`,{size:18,color:C.green})+m(567,474,T`K_{\rm saddle}=\operatorname{diag}(-1,1)`,{size:18,color:C.rose});
    s+=label(380,504,'Only the stationary saddle is a transition-state candidate; an arbitrary path maximum need not be.',{anchor:'middle',size:12});
    return svg(523,'Analytic double-well energy surface with negative-gradient vectors, two paths joining the same minima, and their energy profiles. Path maxima differ even though endpoint work is identical.',s);
  }
  const osc=(tau,r)=>Math.cos(2*Math.PI*tau/r);
  function motion(tau=.75){
    let s=title(380,25,'Different masses, same harmonic potential');
    const rows=[{y:96,r:1,col:C.blue,name:T`\mathrm{H}_2`},{y:192,r:Math.SQRT2,col:C.purple,name:T`\mathrm{D}_2`}];
    for(const o of rows){const z=osc(tau,o.r),a=140-24*z,b=336+24*z; s+=m(43,o.y+6,o.name,{size:22,color:o.col})+dashed(140,o.y-33,140,o.y+33)+dashed(336,o.y-33,336,o.y+33);
      const spring=seq(a+15,b-15,25).map((x,i)=>[x,o.y+(i===0||i===24?0:i%2?7:-7)]);s+=path(spring,C.light,2)+circ(a,o.y,14,'#fff',o.col,2.7)+circ(b,o.y,14,'#fff',o.col,2.7);
      if(Math.abs(z)>.04){s+=arrow(a,o.y-22,a+36*z,o.y-22,C.green,2.2)+arrow(b,o.y-22,b-36*z,o.y-22,C.green,2.2);}
      s+=m(550,o.y-22,T`x/x_0=${num(z,2)}`,{size:19,color:o.col});
      s+=area(445,o.y-2,226,16,C.light,.25)+rect(445,o.y-2,226*z*z,16,C.ochre)+rect(445+226*z*z,o.y-2,226*(1-z*z),16,C.blue)+m(558,o.y+35,T`E/E_{\rm initial}=1`,{size:15,color:C.muted});}
    s+=legend(446,246,'Potential',C.ochre)+legend(570,246,'Kinetic',C.blue)+legend(87,246,'Restoring force',C.green);
    const p=axes(70,309,650,145,0,3,-1.1,1.1,[0,1,2,3],[-1,0,1],T`\tau/T_{\rm H_2}`,T`x/x_0`);
    s+=p.s+path(p.curve(x=>osc(x,1)),C.blue,2.3)+path(p.curve(x=>osc(x,Math.SQRT2)),C.purple,2.3)+dashed(p.X(tau),309,p.X(tau),454,C.muted)+circ(p.X(tau),p.Y(osc(tau,1)),4.7,C.blue,'#fff')+circ(p.X(tau),p.Y(osc(tau,Math.SQRT2)),4.7,C.purple,'#fff');
    s+=legend(138,295,'Lighter oscillator',C.blue)+legend(340,295,'Twice the reduced mass',C.purple);
    s+=m(380,510,T`\tau/T_{\rm H_2}=${num(tau,2)}\qquad\omega_{\rm D_2}=\omega_{\rm H_2}/\sqrt2`,{size:20,color:C.green});
    return svg(530,'Classical harmonic motion for two reduced masses, with the same initial displacement and spring stiffness. Both conserve total energy and the heavier oscillator has period sqrt(2) times longer.',s);
  }
  const specs={
    'energy-force':{render:energyForce}, 'hellmann-feynman':{render:hellmann}, 'density-force':{render:densityForce}, 'force-paths':{render:forcePaths}, 'mixed-response':{render:mixedResponse},
    'coupled-model':{render:coupled,initial:.6,min:-1,max:1,step:.05,format:v=>num(v,2)},
    'relaxation':{render:relaxation,initial:.71,min:.25,max:2,step:.01,format:v=>num(v,2)},
    'landscape':{render:landscape,initial:.9,min:0,max:1.2,step:.05,format:v=>num(v,2)},
    'nuclear-motion':{render:motion,initial:.75,min:0,max:3,step:.025,playOnce:true,format:v=>num(v,3)}
  };
  function selfTest(){const ok=(b,m)=>{if(!b)throw Error(m)},h=1e-5;
    for(const x of seq(-1.5,1.5,31)){ok(Math.abs(mf(x)+(morse(x+h)-morse(x-h))/(2*h))<2e-8,'Morse derivative');for(const e of [-1,0,.6,1]){ok(Math.abs(F(x,e)+(U(x+h,e)-U(x-h,e))/(2*h))<1e-8,'force derivative');ok(Math.abs(mu(x,e)+(U(x,e+h)-U(x,e-h))/(2*h))<1e-8,'dipole derivative');ok(Math.abs((F(x,e+h)-F(x,e-h))/(2*h)-B(x,e))<1e-8,'force response');ok(Math.abs((mu(x+h,e)-mu(x-h,e))/(2*h)-B(x,e))<1e-8,'mixed reciprocity');}}
    for(const e of seq(-1,1,41)){const x=eq(e);ok(Math.abs(F(x,e))<1e-12,'equilibrium force');ok(U(x,e)<=U(0,e)+1e-12,'minimization');}
    ok(Math.abs(K-.71)<1e-12&&Math.abs(B0+.35)<1e-12&&Math.abs(alpha-.25)<1e-12,'reference parameters');ok(Math.abs((mu(eq(h),h)-mu(eq(-h),-h))/(2*h)-(alpha+B0*B0/K))<1e-8,'relaxed polarizability');
    for(const a of seq(0,1.2,25)){ok(Math.abs(surf(0,a)-(.25+a*a/2))<1e-12&&surf(-1,0)===surf(1,0),'path energy');}
    for(const r of [1,Math.SQRT2])for(const z of seq(0,3,121)){ok(Math.abs(osc(z,r)**2+Math.sin(2*Math.PI*z/r)**2-1)<1e-12,'harmonic energy');}
    for(const [id,s] of Object.entries(specs))for(const v of s.initial===undefined?[undefined]:[s.min,s.initial,s.max]){const out=s.render(v);ok(out.startsWith('<svg')&&out.includes('class="sf-math"')&&!/NaN|Infinity|data-mml-node="merror"|data-mjx-error/.test(out),'Invalid SVG '+id);}return true;
  }
  return {specs,selfTest};
}
if(typeof module!=='undefined'&&module.exports){
 const SF=require('./scientific-figure.js'),figures=makeNuclearForceVisuals(SF.create({typeset:SF.nodeTypesetter()}));module.exports=figures;
 if(require.main===module){const fs=require('node:fs'),p=require('node:path'),dir=p.resolve(__dirname,'../../images/notes/electrons-and-nuclear-forces'),write=process.argv.includes('--write');figures.selfTest();if(write)fs.mkdirSync(dir,{recursive:true});for(const [id,s] of Object.entries(figures.specs)){const file=p.join(dir,id+'.svg'),out=s.render(s.initial);if(write)fs.writeFileSync(file,out);else if(fs.readFileSync(file,'utf8')!==out)throw Error('Stale SVG '+id);}console.log('Nine SVGs and analytic nuclear-force checks passed.');}
}else if(typeof document!=='undefined'){ScientificFigure.browserRenderer().then(draw=>ScientificFigure.mountAll(makeNuclearForceVisuals(draw).specs)).catch(error=>console.warn('Static figures remain available.',error));}
