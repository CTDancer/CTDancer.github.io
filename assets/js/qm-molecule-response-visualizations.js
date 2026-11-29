/* Part V: analytic static-response figures using the shared ScientificFigure renderer. */
function makeMoleculeResponseVisuals(draw) {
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
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const omega=(t,d)=>Math.hypot(d,2*t), td=(t,d)=>t/omega(t,d), kappa=(t,d)=>4*t*t/omega(t,d)**3;
  const radial=(r,z)=>4*z**3*r*r*Math.exp(-2*z*r), alpha=z=>4.5/z**4;
  const hub=u=>{const root=Math.hypot(u,4), w=8/(root*(root+u)), E=-8/(root+u);return {w,E,k:4*w/(u-E),gap:u-E}};
  const q=d=>-d/Math.hypot(d,2), sec=e=>-1/Math.hypot(e,2);
  const fmt=(v,n=2)=>f(v,n);
  const shade=(x,y,w,h,c,opacity=.08)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${opacity}"/>`;
  const ellipse=(x,y,rx,ry,col,rot=0,opacity=.15,dash='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${col}" fill-opacity="${opacity}" stroke="${col}" stroke-width="1.5"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  function anisotropy(deg=35){
    const a=deg*Math.PI/180, ex=Math.cos(a),ey=Math.sin(a),dx=4*ex,dy=ey, L=48, ox=224,oy=203;
    let s=title(380,25,'The field direction and induced dipole need not agree');
    s+=arrow(28,oy,425,oy,C.light,1)+arrow(ox,320,ox,79,C.light,1)+m(430,oy+7,T`x`,{size:15})+m(ox+12,80,T`y`,{size:15});
    s+=ellipse(ox,oy,4*L,L,C.green,0,.05)+circ(ox,oy,2.5,C.ink);
    // Both vectors share a graphical scale, normalized to their own reference units.
    s+=arrow(ox,oy,ox+L*ex,oy-L*ey,C.ochre,3)+arrow(ox,oy,ox+L*dx,oy-L*dy,C.green,3.5);
    s+=circ(ox+L*dx,oy-L*dy,3.2,C.green)+line(ox+L*dx,oy-L*dy,ox+L*dx,oy,C.green,1,'3 4');
    s+=m(ox+L*ex,oy-L*ey-12,T`\mathbf E`,{size:17,color:C.ochre})+m(ox+L*dx,oy-L*dy+19,T`\delta\boldsymbol\mu`,{size:17,color:C.green});
    s+=label(224,344,'Ellipse: locus of induced dipoles for unit fields',{anchor:'middle',size:12});
    s+=m(596,86,T`\boldsymbol\alpha=\begin{pmatrix}4&0\\0&1\end{pmatrix}`,{size:23,color:C.green});
    s+=m(596,137,T`\mathbf E=\begin{pmatrix}\cos\theta\\\sin\theta\end{pmatrix}`,{size:20,color:C.ochre});
    s+=m(596,190,T`\delta\boldsymbol\mu=\begin{pmatrix}4\cos\theta\\\sin\theta\end{pmatrix}`,{size:20,color:C.green});
    s+=m(596,247,T`\theta=${deg}^{\circ}`,{size:19,color:C.ochre});
    s+=m(596,285,T`|\delta\boldsymbol\mu|=${fmt(Math.hypot(dx,dy))}`,{size:21,color:C.green});
    s+=label(596,317,'Illustrative tensor; no molecular shape assumed.',{size:12,anchor:'middle'});
    return svg(364,'Two-dimensional diagonal polarizability tensor with a unit applied field. The ellipse is the locus of induced dipoles, not an orbital or molecular surface.',s);
  }
  function torsion(){
    let s=title(380,25,'Relative orientation changes the idealized hopping');
    const angles=[0,45,90];
    for(let i=0;i<3;i++){
      const x=138+i*242,y=121,d=angles[i];
      s+=m(x,55,T`\theta=${d}^{\circ}`,{size:20});
      // End-on projection of two p axes: filled = A; dashed outline = B.
      s+=ellipse(x,y-29,15,28,C.blue,0,.19)+ellipse(x,y+29,15,28,C.rose,0,.19);
      const a=d*Math.PI/180, px=29*Math.sin(a),py=-29*Math.cos(a);
      s+=ellipse(x+px,y+py,17,29,C.blue,d,0,'5 3')+ellipse(x-px,y-py,17,29,C.rose,d,0,'5 3');
      s+=line(x,y-61,x,y+61,C.blue,1.4)+line(x-61*Math.sin(a),y+61*Math.cos(a),x+61*Math.sin(a),y-61*Math.cos(a),C.purple,1.6,'4 3')+circ(x,y,3,C.ink);
      s+=m(x,209,T`t/t_0=${fmt(Math.cos(a))}`,{size:20,color:C.green});
    }
    s+=line(34,231,726,231);
    s+=label(36,255,'View along the bond axis: solid lobes = orbital A; dashed = orbital B.',{size:13});
    s+=rect(36,270,14,11,'#d7e4f0',C.blue)+label(57,280,'positive amplitude')+rect(218,270,14,11,'#f0d6dc',C.rose)+label(239,280,'negative amplitude');
    s+=m(380,320,T`t(\theta)=t_0\cos\theta`,{size:23,color:C.green});
    s+=label(380,345,'Model for two p orbitals, not a general equality between overlap and hopping.',{anchor:'middle',size:13});
    return svg(365,'End-on schematic of relative p orbital orientation, with phase signs and projected axes. Cosine hopping is an illustrative two-orbital approximation.',s);
  }
  function coupling(t=.65,d=.6){
    const ds=[0,d,1.2], cols=[C.blue,C.green,C.purple];
    let s=title(380,25,'Coupling changes both the gap and the transition density');
    const p=axes(70,65,403,230,.1,1.5,0,5.1,[.1,.5,1,1.5],[0,1,2,3,4,5],T`t/E_*`,T`E_*|\kappa|`);
    s+=p.s;for(let i=0;i<3;i++){
      s+=path(p.curve(x=>kappa(x,ds[i])),cols[i],i===1?3:2,i===0?'6 4':'');
      if(i && ds[i]>0){const peak=ds[i]/Math.SQRT2;if(peak>=.1&&peak<=1.5)s+=circ(p.X(peak),p.Y(kappa(peak,ds[i])),4,'#fff',cols[i],1.6);}
      s+=circ(p.X(t),p.Y(kappa(t,ds[i])),4.3,'#fff',cols[i],2);
    }
    s+=line(p.X(t),p.Y(0),p.X(t),p.Y(5.1),C.muted,1,'4 4');
    for(let i=0;i<3;i++)s+=line(72+139*i,342,95+139*i,342,cols[i],2.4,i===0?'6 4':'')+m(101+139*i,346,T`\Delta/E_*=${ds[i]}`,{size:14,anchor:'start',color:cols[i]});
    s+=title(604,59,'At the selected coupling');
    s+=m(604,89,T`\Delta/E_*=${fmt(d)}`,{size:16,color:C.green});
    s+=m(604,133,T`\Omega/E_*=${fmt(omega(t,d),3)}`,{size:19,color:C.ochre});
    s+=label(604,151,'excitation gap',{anchor:'middle'});
    s+=m(604,187,T`|T_1(A)|^2=${fmt(td(t,d)**2,3)}`,{size:19,color:C.purple});
    s+=label(604,205,'squared transition density',{anchor:'middle'});
    s+=m(604,247,T`E_*|\kappa|=${fmt(kappa(t,d),3)}`,{size:21,color:C.green});
    s+=m(604,279,T`|\kappa|=\frac{4|T_1(A)|^2}{\Omega}`,{size:18,color:C.green,maxWidth:240});
    s+=m(604,323,d===0?T`|\kappa|=1/(2t)`:T`t_{\rm max}=|\Delta|/\sqrt2`,{size:17,color:C.muted});
    s+=label(604,343,'Open circles mark maxima (nonzero bias).',{anchor:'middle',size:11});
    s+=line(26,370,734,370)+label(380,393,'Degenerate point excluded; near degeneracy, the linear-response window shrinks.',{anchor:'middle',size:13});
    return svg(411,'Exact one-electron two-site susceptibility for three fixed biases. A common coupling sweep highlights all three curves and decomposes the selected bias curve into gap and transition density.',s);
  }
  function hydrogenic(){
    let s=title(380,25,'Stronger nuclear attraction confines the electron');
    const p=axes(65,67,400,245,0,5,0,1.75,[0,1,2,3,4,5],[0,.5,1,1.5],T`r\ (a_0)`,T`P_Z(r)\ (a_0^{-1})`),cols=[C.blue,C.green,C.purple];s+=p.s;
    for(let z=1;z<=3;z++){s+=path(p.curve(r=>radial(r,z)),cols[z-1],2.7)+circ(p.X(1/z),p.Y(radial(1/z,z)),4,'#fff',cols[z-1],1.7)+legend(342,81+(z-1)*22,`Z = ${z}`,cols[z-1]);}
    s+=title(610,57,'Exact polarizability');
    for(let z=1;z<=3;z++){
      const y=91+(z-1)*72;
      s+=m(500,y-9,T`Z=${z}`,{size:16,anchor:'start'})+m(731,y-9,fmt(alpha(z),5),{anchor:'end',color:cols[z-1],size:17});
      s+=rect(500,y+2,230,17,'#edf0f2')+rect(500,y+2,230*alpha(z)/4.5,17,cols[z-1]);
    }
    s+=m(614,315,T`\alpha(Z)=\frac{9}{2Z^4}`,{size:23,color:C.green})+label(614,340,'Atomic units of polarizability',{anchor:'middle',size:12});
    s+=line(25,366,735,366)+m(380,404,T`\alpha\sim\frac{|\langle 0|\hat\mu|m\rangle|^2}{\Delta E_m}\sim\frac{Z^{-2}}{Z^2}=Z^{-4}`,{size:22,color:C.ochre,maxWidth:680})+label(380,432,'Exact one-electron Coulomb model, fixed nucleus; not a general protonation trend.',{anchor:'middle',size:12});
    return svg(449,'Normalized radial probability distributions for hydrogenic ions Z=1,2,3 and exact clamped-nucleus dipole polarizabilities, illustrating Z to the minus fourth scaling.',s);
  }
  function hubbard(u=4){
    const {w,k,gap}=hub(u);let s=title(380,25,'Equal site populations do not imply equal charge response');
    s+=title(161,59,'Reference ground state')+title(531,59,'Exact and bare susceptibilities');
    for(const [x,name] of [[88,'A'],[232,'B']]){s+=circ(x,106,27,'#e4f0e6',C.green,1.7)+m(x,106,T`1`,{size:23,color:C.green,valign:'middle'})+label(x,150,`Site ${name}`,{anchor:'middle'});}
    s+=m(160,177,T`n_A=n_B=1`,{size:19,color:C.green});
    s+=label(36,205,'Configuration weights',{size:14,bold:true,color:C.ink});
    for(const [i,val,name,col] of [[0,1-w,T`|S\rangle`,C.blue],[1,w,T`|D_+\rangle`,C.purple]]){let y=228+i*52;s+=m(38,y+15,name,{size:16,anchor:'start',color:col})+rect(108,y,155,20,'#edf0f2')+rect(108,y,155*val,20,col)+m(282,y+15,fmt(val,3),{size:15,anchor:'end',color:col});}
    s+=m(160,342,T`\hat Q|S\rangle=0`,{size:17,color:C.muted})+m(160,379,T`\hat Q|D_+\rangle=2|D_-\rangle`,{size:17,color:C.purple,maxWidth:292});
    s+=label(160,404,'Only the double-occupation component couples.',{anchor:'middle',size:11});
    const p=axes(353,88,370,230,0,12,0,1.05,[0,3,6,9,12],[0,.25,.5,.75,1],T`U/t`,T`t|\kappa|,\ w`);
    s+=p.s+line(p.X(0),p.Y(1),p.X(12),p.Y(1),C.blue,2,'6 4')+path(p.curve(x=>hub(x).k),C.green,3)+path(p.curve(x=>hub(x).w),C.purple,2.2);
    s+=line(p.X(u),p.Y(0),p.X(u),p.Y(1.05),C.muted,1,'4 4')+circ(p.X(u),p.Y(k),4.5,'#fff',C.green,2)+circ(p.X(u),p.Y(w),4.5,'#fff',C.purple,2);
    s+=legend(360,365,'bare KS susceptibility',C.blue,'6 4')+legend(360,387,'exact interacting susceptibility',C.green)+legend(360,409,'double occupation probability',C.purple);
    s+=line(26,433,734,433)+m(380,468,T`t|\kappa_U|=\frac{4w}{(U-E_0)/t}=${fmt(k,4)}\qquad (U-E_0)/t=${fmt(gap,3)}`,{size:20,color:C.green,maxWidth:690})+label(380,492,'Changing U changes the interaction; the low-energy spin triplet is charge-forbidden.',{anchor:'middle',size:12});
    return svg(510,'Exact symmetric Hubbard dimer. As U increases, the marginal populations remain one, while double occupation and interacting susceptibility decline. The bare Kohn-Sham response stays fixed.',s);
  }
  function feedback(){
    let s=title(380,25,'Self-consistency of the first-order density change');
    s+=m(120,99,T`\delta v_{\rm ext}`,{size:24,color:C.ochre})+label(120,122,'Applied potential',{anchor:'middle'});
    s+=arrow(194,93,250,93,C.ochre,2.5)+circ(265,93,13,'#fff',C.muted)+m(265,93,'+',{size:21,valign:'middle'});
    s+=arrow(279,93,336,93,C.muted,2)+m(397,99,T`\delta v_{\rm KS}`,{size:24,color:C.ochre})+label(397,122,'Effective perturbation',{anchor:'middle'});
    s+=arrow(461,93,510,93,C.muted,2)+rect(512,69,104,48,'#e8eff7',C.blue,1.6)+m(564,94,T`\chi_s`,{size:24,color:C.blue,valign:'middle'});
    s+=label(564,137,'Bare orbital response',{anchor:'middle',size:12})+arrow(618,93,660,93,C.blue,2)+m(705,99,T`\delta n`,{size:25,color:C.green});
    s+=line(706,111,706,210,C.purple,2)+line(706,210,499,210,C.purple,2)+m(414,216,T`K\,\delta n`,{size:23,color:C.purple})+arrow(331,210,265,210,C.purple,2)+arrow(265,210,265,109,C.purple,2);
    s+=label(414,241,'Induced potential (Hartree + XC)',{anchor:'middle',size:13})+m(414,266,T`K=v_c+f_{\rm xc}`,{size:19,color:C.purple});
    s+=line(26,292,734,292)+m(380,326,T`\delta n=\chi_s(\delta v_{\rm ext}+K\delta n)`,{size:22,color:C.ink});
    s+=m(380,368,T`\chi=\chi_s+\chi_sK\chi`,{size:25,color:C.green});
    s+=label(380,398,'Algebraic feedback relation; not a sequence of physical events.',{anchor:'middle',size:13});
    return svg(415,'Self-consistent linear response. The induced Hartree and exchange-correlation potentials feed the density response back into the effective perturbation. Arrows denote mathematical dependencies, not physical time.',s);
  }
  function screening(b=1){
    const ratio=1/(1+b),dd=.12, dq=-dd*ratio;
    let s=title(380,25,'Feedback changes the curvature and the response');
    const p=axes(66,70,312,226,-1,4,0,5.2,[-1,0,1,2,3,4],[0,1,2,3,4,5],T`ak`,T`|\kappa|/a`);
    s+=p.s+shade(p.X(-1),p.Y(5.2),p.X(0)-p.X(-1),226,C.rose,.07)+line(p.X(-1),p.Y(0),p.X(-1),p.Y(5.2),C.rose,1.5,'4 3')+line(p.X(-1),p.Y(1),p.X(4),p.Y(1),C.blue,1.8,'5 4');
    s+=path(p.curve(x=>1/(1+x),-.8,4),C.green,3)+line(p.X(b),p.Y(0),p.X(b),p.Y(ratio),C.muted,1,'4 4')+circ(p.X(b),p.Y(ratio),5,'#fff',C.green,2.4);
    s+=label(82,94,'pole at −1',{size:11,color:C.rose})+label(170,p.Y(1)-8,'bare response',{size:12,color:C.blue});
    s+=label(66,350,'Enhancement (−1 < ak < 0)',{size:11,color:C.rose})+label(377,350,'Screening (ak > 0)',{size:11,color:C.green,anchor:'end'});
    // a=1 in reference units, dd positive; same fixed axes across frames.
    const e=x=>.25*(1+b)*x*x+dd*x/2, bare=x=>.25*x*x+dd*x/2;
    const r=axes(443,70,282,226,-.8,.35,-.025,.25,[-.8,-.4,0,.3],[0,.1,.2],T`\delta q`,T`\Delta\mathcal E/E_*`);
    const clip='screening-energy-clip';s+=r.s+`<defs><clipPath id="${clip}"><rect x="443" y="70" width="282" height="226"/></clipPath></defs><g clip-path="url(#${clip})">`+path(r.curve(bare),C.blue,1.8,'5 4')+path(r.curve(e),C.ochre,2.7)+'</g>';
    s+=circ(r.X(dq),r.Y(e(dq)),5,'#fff',C.green,2)+circ(r.X(-dd),r.Y(bare(-dd)),3.5,'#fff',C.blue,1.8)+legend(449,350,'bare energy',C.blue,'5 4')+legend(570,350,'with feedback',C.ochre);
    s+=line(25,369,735,369)+m(380,407,T`\frac{|\kappa|}{a}=\frac1{1+ak}=${fmt(ratio,3)}\qquad\delta q=${fmt(dq,3)}`,{size:23,color:C.green,maxWidth:680});
    s+=label(380,435,'Curvature panel: a = 1/E*, applied difference = 0.12 E*; local quadratic model.',{anchor:'middle',size:12})+label(380,454,'Stable branch only; approaching a pole warns of loss of linear regularity.',{anchor:'middle',size:12});
    return svg(472,'Stable scalar screening model. The response decreases or increases as feedback stiffness changes, and the corresponding local quadratic energy minimum moves. The pole is excluded.',s);
  }
  function finiteField(){
    let s=title(380,25,'Choose a perturbation that resolves the derivative');
    const p=axes(64,69,310,224,-3,3,-1,1,[-3,-1,0,1,3],[-1,-.5,0,.5,1],T`\Delta/t`,T`q`), eta=1;
    s+=p.s+path(p.curve(q),C.green,2.8)+line(p.X(-eta),p.Y(q(-eta)),p.X(eta),p.Y(q(eta)),C.purple,2.5)+line(p.X(-1.65),p.Y(.825),p.X(1.65),p.Y(-.825),C.blue,1.7,'5 4');
    for(const x of [-eta,eta])s+=circ(p.X(x),p.Y(q(x)),5,'#fff',C.purple,2)+line(p.X(x),p.Y(q(x)),p.X(x),p.Y(-1),C.light,1,'3 3');
    s+=legend(66,342,'exact q',C.green)+legend(157,342,'central secant',C.purple)+legend(282,342,'tangent',C.blue,'5 4');
    // Stable analytic truncation-error expression avoids cancellation at tiny h.
    const err=h=>h*h/(2*Math.hypot(h,2)*(Math.hypot(h,2)+2));
    const noise=h=>1e-6/h;
    const r=axes(443,69,280,224,-5,0,-12,0,[-5,-4,-3,-2,-1,0],[-12,-9,-6,-3,0],T`\log_{10}(\eta/t)`,T`\log_{10}(t\times\mathrm{error})`);
    s+=r.s+path(r.curve(x=>Math.log10(err(10**x))),C.green,2.5)+path(r.curve(x=>Math.log10(noise(10**x))),C.purple,2,'5 4')+path(r.curve(x=>Math.log10(err(10**x)+noise(10**x))),C.ochre,2.5);
    s+=legend(448,340,'truncation error',C.green)+legend(448,361,'noise bound (assumed)',C.purple,'5 4')+legend(448,382,'sum of bounds',C.ochre);
    s+=m(219,379,T`\kappa_{\eta}=-\frac1{\sqrt{\eta^2+4t^2}}`,{size:19,color:C.purple,maxWidth:302});
    s+=line(25,401,735,401)+label(380,423,'Two-site model at zero reference bias; assumed population-difference error bound 10⁻⁶.',{size:12,anchor:'middle'})+label(380,443,'The noise term is illustrative, not measured DFT convergence data.',{size:12,anchor:'middle'});
    return svg(460,'Central finite difference of the exact symmetric one-electron dimer and log-log error comparison with an assumed population-difference error bound. One perturbation measures one response direction.',s);
  }
  const specs={
    'anisotropy':{render:anisotropy,initial:35,min:0,max:90,step:1,format:v=>v+'°'},
    'torsion':{render:torsion},
    'coupling-response':{render:coupling,initial:.65,min:.1,max:1.5,step:.05,format:v=>fmt(v)},
    'hydrogenic':{render:hydrogenic},
    'hubbard-response':{render:hubbard,initial:4,min:0,max:12,step:.1,format:v=>fmt(v,1)},
    'feedback':{render:feedback},
    'screening':{render:screening,initial:1,min:-.8,max:4,step:.05,format:v=>fmt(v)},
    'finite-field-response':{render:finiteField}
  };
  function selfTest(){const ok=(b,m)=>{if(!b)throw Error(m)};
    for(const d of [0,.6,1.2])for(const t of seq(.1,1.5,29)){const h=1e-6, Q=d=>-d/omega(t,d);ok(Math.abs(-(Q(d+h)-Q(d-h))/(2*h)-kappa(t,d))<1e-7,'dimer derivative');ok(Math.abs(4*td(t,d)**2/omega(t,d)-kappa(t,d))<1e-10,'spectral decomposition');}
    for(const d of [.6,1.2]){let x=d/Math.SQRT2;ok(kappa(x,d)>kappa(x*.99,d)&&kappa(x,d)>kappa(x*1.01,d),'peak');}
    for(let z=1;z<=3;z++){let sum=0;for(let i=0;i<20000;i++)sum+=radial((i+.5)*.001,z)*.001;ok(Math.abs(sum-1)<1e-8,'radial normalization');}
    ok(Math.abs(hub(0).k-1)<1e-12,'noninteracting limit');let prev=1.01;for(const u of seq(0,12,61)){let v=hub(u);ok(v.k<prev&&v.w<=.5&&v.w>0,'Hubbard response');prev=v.k;}
    for(const b of seq(-.8,4,49)){let dq=-.12/(1+b);ok(Math.abs(dq+.12+b*dq)<1e-12,'feedback residual');}
    for(const eta of [.001,.01,.1,1])ok(Math.abs((q(eta)-q(-eta))/(2*eta)-sec(eta))<1e-12,'finite difference');
    for(const [id,s] of Object.entries(specs))for(const v of s.initial===undefined?[undefined]:[s.min,s.initial,s.max]){const out=s.render(v);ok(out.startsWith('<svg')&&out.includes('class="sf-math"')&&!/NaN|Infinity|data-mml-node="merror"|data-mjx-error/.test(out),'Invalid SVG '+id);}
    return true;
  }
  return {specs,selfTest};
}
if(typeof module!=='undefined'&&module.exports){
 const SF=require('./scientific-figure.js'),figures=makeMoleculeResponseVisuals(SF.create({typeset:SF.nodeTypesetter()}));module.exports=figures;
 if(require.main===module){const fs=require('node:fs'),p=require('node:path'),dir=p.resolve(__dirname,'../../images/notes/why-molecules-respond-differently'),write=process.argv.includes('--write');figures.selfTest();if(write)fs.mkdirSync(dir,{recursive:true});for(const [id,s] of Object.entries(figures.specs)){const file=p.join(dir,id+'.svg'),out=s.render(s.initial);if(write)fs.writeFileSync(file,out);else if(fs.readFileSync(file,'utf8')!==out)throw Error('Stale SVG '+id);}console.log('Eight SVGs and analytical response checks passed.');}
}else if(typeof document!=='undefined'){
 ScientificFigure.browserRenderer().then(draw=>{
  const {specs}=makeMoleculeResponseVisuals(draw);
  const figure=document.querySelector('figure[data-sf-kind="coupling-response"]');
  if(figure){
    const controls=figure.querySelector('.sf-controls'),primary=controls&&controls.querySelector('input[type=range]');
    if(primary){
      let bias=.6;
      const id='sf-bias-coupling-response',label=document.createElement('label'),out=document.createElement('output'),slider=document.createElement('input');
      label.htmlFor=id;label.textContent='Reference site-energy difference Δ/E*: ';out.textContent=bias.toFixed(2);label.append(out);
      slider.type='range';slider.id=id;slider.min='0';slider.max='1.5';slider.step='0.05';slider.value=String(bias);slider.setAttribute('aria-valuetext',bias.toFixed(2));
      primary.after(label,slider);
      const render=specs['coupling-response'].render;
      specs['coupling-response']={...specs['coupling-response'],render:t=>render(t,bias)};
      slider.addEventListener('input',()=>{bias=Number(slider.value);out.textContent=bias.toFixed(2);slider.setAttribute('aria-valuetext',out.textContent);primary.dispatchEvent(new Event('input',{bubbles:true}));});
      const reset=controls.querySelector('[data-sf-reset]');
      if(reset)reset.addEventListener('click',()=>{bias=.6;slider.value='0.6';out.textContent='0.60';slider.setAttribute('aria-valuetext','0.60');});
    }
  }
  ScientificFigure.mountAll(specs);
 }).catch(error=>console.warn('Static figures remain available.',error));
}

