/* Part II: mathematical illustrations, built with the shared ScientificFigure API.
 * Recreate SVGs: NODE_PATH=<mathjax node_modules> node assets/js/qm-bond-visualizations.js --write
 * All models, parameters and scientific tests are contained below. */
function makeBondVisuals(draw) {
  const {math,text,svg,palette:C}=draw, T=String.raw;
  const num=(n,d=2)=>Math.abs(n)<.5*10**-d?(0).toFixed(d):n.toFixed(d);
  const tick=n=>Number(n.toFixed(3)).toString();
  const range=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
  const L=(x,y,X,Y,col=C.light,w=1.2,dash='')=>`<line x1="${x.toFixed(2)}" y1="${y.toFixed(2)}" x2="${X.toFixed(2)}" y2="${Y.toFixed(2)}" stroke="${col}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const R=(x,y,w,h,fill='none',stroke='none',sw=1)=>`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const dot=(x,y,r=4,col=C.ink,fill='#fff')=>`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="1.6"/>`;
  const path=(points,col,w=2,dash='')=>`<path d="${points.map(([x,y],i)=>`${i?'L':'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const arrow=(x,y,X,Y,col=C.muted,w=1.4)=>{const a=Math.atan2(Y-y,X-x),q=7;return L(x,y,X,Y,col,w)+`<path d="M${X},${Y}L${X-q*Math.cos(a-.44)},${Y-q*Math.sin(a-.44)}L${X-q*Math.cos(a+.44)},${Y-q*Math.sin(a+.44)}Z" fill="${col}"/>`;};
  const double=(x,y,X,Y,col=C.muted)=>arrow(x,y,X,Y,col)+arrow(X,Y,x,y,col);
  const m=(x,y,s,o={})=>math(x,y,s,{size:17,anchor:'middle',...o});
  const label=(x,y,s,o={})=>text(x,y,s,{size:13,color:C.muted,...o});
  const title=(x,y,s,o={})=>text(x,y,s,{size:17,anchor:'middle',bold:true,...o});
  function plot(x,y,w,h,x0,x1,y0,y1,xt,yt,yl,xl){
    const X=v=>x+w*(v-x0)/(x1-x0),Y=v=>y+h*(y1-v)/(y1-y0);
    let s=L(x,y+h,x+w,y+h,C.muted)+L(x,y,x,y+h,C.muted);
    for(const v of xt)s+=L(X(v),y+h,X(v),y+h+4,C.muted)+label(X(v),y+h+19,tick(v),{anchor:'middle',size:12});
    for(const v of yt)s+=L(x-4,Y(v),x,Y(v),C.muted)+label(x-7,Y(v)+4,tick(v),{anchor:'end',size:12});
    if(yl)s+=m(x,y-13,yl,{anchor:'start',size:13,color:C.muted,maxWidth:w});
    if(xl)s+=m(x+w,y+h+35,xl,{anchor:'end',size:13,color:C.muted,maxWidth:w});
    const pts=(fn,a=x0,b=x1,n=180)=>range(a,b,n).map(v=>[X(v),Y(fn(v))]);
    const curve=(fn,col,sw=2.3,dash='',a=x0,b=x1)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden">${path(pts(fn,a,b),col,sw,dash)}</svg>`;
    return {X,Y,s,curve,pts};
  }
  const rgb=h=>h.match(/[\da-f]{2}/gi).map(s=>parseInt(s,16));
  function mix(a,b,t){const aa=rgb(a),bb=rgb(b);return '#'+aa.map((v,i)=>Math.round(v+(bb[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('');}
  const shade=(v,max,signed=true)=>mix('#ffffff',v<0?C.rose:signed?C.blue:C.green,Math.abs(v)/max);
  // Quantized field sampling, run-length encoded in SVG. Same absolute scale within a comparison.
  function heat(x,y,w,h,x0,x1,z0,z1,fn,max,nx=100,ny=60){
    let buckets=new Map();const dx=w/nx,dy=h/ny;
    for(let j=0;j<ny;j++){
      const z=z1-(j+.5)*(z1-z0)/ny;let prev=0,start=0;
      const emit=(i)=>{if(!prev)return;const col=shade(prev,24);const xx=x+start*dx,yy=y+j*dy,ww=(i-start)*dx+.055;const p=`M${xx.toFixed(1)},${yy.toFixed(1)}h${ww.toFixed(2)}v${(dy+.055).toFixed(2)}h-${ww.toFixed(2)}Z`;buckets.set(col,(buckets.get(col)||'')+p);};
      for(let i=0;i<=nx;i++){
        const n=i===nx?0:Math.round(Math.max(-1,Math.min(1,fn(x0+(i+.5)*(x1-x0)/nx,z)/max))*24);
        if(n!==prev){emit(i);prev=n;start=i;}
      }
    }
    return R(x,y,w,h,'#fff')+Array.from(buckets,([col,d])=>`<path d="${d}" fill="${col}"/>`).join('')+R(x,y,w,h,'none',C.light);
  }
  function scale(x,y,w,max,unit=''){
    let s='';for(let i=0;i<64;i++)s+=R(x+i*w/64,y,w/64+.1,10,shade((i/63*2-1)*max,max));
    return s+m(x,y+25,T`-${tick(max)}`,{size:12,anchor:'start',color:C.muted})+label(x+w/2,y+25,'0',{size:12,anchor:'middle'})+m(x+w,y+25,T`${tick(max)}${unit}`,{size:12,anchor:'end',color:C.muted});
  }
  const S=r=>Math.exp(-r)*(1+r+r*r/3);
  const J=r=>1/r-(1+1/r)*Math.exp(-2*r);
  const K=r=>(1+r)*Math.exp(-r);
  const U=(r,sign=1)=>-.5-(J(r)+sign*K(r))/(1+sign*S(r))+1/r;
  const Tplus=r=>(.5+K(r)-S(r)/2)/(1+S(r));
  function minimum(fn,a,b){for(let i=0;i<100;i++){const x=a+(b-a)/3,y=b-(b-a)/3;if(fn(x)<fn(y))b=y;else a=x;}return (a+b)/2;}
  const req=minimum(r=>U(r,1),1.4,5), emin=U(req), depth=-.5-emin;
  const phi=(x,z,center)=>Math.exp(-Math.hypot(x-center,z))/Math.sqrt(Math.PI);
  const psi=(x,z,r,sign)=> (phi(x,z,-r/2)+sign*phi(x,z,r/2))/Math.sqrt(2*(1+sign*S(r)));
  function interference(){
    const rr=2.5,x0=-4.5,x1=4.5,z0=-2.5,z1=2.5;
    let s=m(380,23,T`\mathrm{H}_2^+\qquad R=2.5\,a_0`,{size:20,color:C.ink});
    for(const [i,sgn] of [1,-1].entries()){
      const x=i?413:47,y=64,w=300,h=167,X=v=>x+w*(v-x0)/(x1-x0),Y=v=>y+h*(z1-v)/(z1-z0);
      s+=title(x+w/2,49,i?'Antibonding':'Bonding');
      s+=heat(x,y,w,h,x0,x1,z0,z1,(a,b)=>psi(a,b,rr,sgn),.57);
      s+=L(x,Y(0),x+w,Y(0),C.muted,1,'3 4');
      if(i)s+=L(X(0),y,X(0),y+h,C.rose,1.6,'5 4')+label(X(0)+7,y+15,'node',{size:12,color:C.rose});
      for(const [q,n] of [[-rr/2,'A'],[rr/2,'B']])s+=dot(X(q),Y(0),4)+m(X(q),Y(0)+19,n,{size:13});
      s+=m(x+w/2,253,i?T`\psi_-=(\phi_A-\phi_B)/\sqrt{2(1-S)}`:T`\psi_+=(\phi_A+\phi_B)/\sqrt{2(1+S)}`,{size:17,maxWidth:300,color:i?C.rose:C.blue});
      const p=plot(x,329,w,135,x0,x1,0,.35,[-4,-2,0,2,4],[0,.1,.2,.3],T`|\psi_${i?'-':'+'}|^2\ (a_0^{-3})`,T`x/a_0`);
      const den=q=>psi(q,0,rr,sgn)**2;
      s+=p.s+p.curve(den,C.green,2.6)+L(p.X(0),p.Y(0),p.X(0),p.Y(.35),C.light,1,'4 4');
      s+=dot(p.X(0),p.Y(den(0)),4,C.green)+m(x+w/2,516,T`|\psi_${i?'-':'+'}(0)|^2=${num(den(0),3)}`,{size:15,color:C.green});
    }
    s+=scale(260,271,240,.57,T`\,a_0^{-3/2}`);
    return svg(536,'Normalized fixed-exponent H2+ wavefunctions: signed amplitudes and nonnegative axial densities at the same separation. The antibonding midpoint is a node.',s);
  }
  function energies(rr=2.5){
    let s=title(380,25,'A bond exists when the energy falls below dissociation');
    const p=plot(65,65,410,282,1,10,-.61,.6,[1,2,4,6,8,10],[-.6,-.5,-.25,0,.25,.5],T`U\ (\mathrm{hartree})`,T`R/a_0`);
    s+=p.s+L(p.X(1),p.Y(-.5),p.X(10),p.Y(-.5),C.muted,1.3,'5 4')+p.curve(r=>U(r,1),C.ochre,2.8)+p.curve(r=>U(r,-1),C.purple,2.5);
    s+=m(92,81,T`U_-`,{color:C.purple,size:17})+m(353,331,T`U_+`,{color:C.ochre,size:17})+label(470,p.Y(-.5)-7,'H + p limit',{anchor:'end',size:12});
    s+=L(p.X(rr),65,p.X(rr),347,C.light,1,'4 4')+dot(p.X(rr),p.Y(U(rr,1)),4.5,C.ochre)+dot(p.X(rr),p.Y(U(rr,-1)),4.5,C.purple);
    const q=plot(532,90,194,225,1.5,6,-.58,-.49,[2,4,6],[-.58,-.56,-.54,-.52,-.5],T`U_+\ (\mathrm{hartree})`,T`R/a_0`);
    s+=title(629,45,'Bonding well (zoom)',{size:14})+q.s+L(q.X(1.5),q.Y(-.5),q.X(6),q.Y(-.5),C.muted,1.2,'5 4')+q.curve(r=>U(r),C.ochre,2.8);
    const x=q.X(req),y=q.Y(emin);s+=L(x,y,q.X(4.4),y,C.light,1,'3 3')+L(x,y,x,315,C.muted,1,'3 3')+dot(x,y,4,C.ochre)+double(q.X(4.4),q.Y(-.5),q.X(4.4),y,C.ochre)+m(q.X(4.4)+8,(q.Y(-.5)+y)/2,T`D_e`,{anchor:'start',color:C.ochre,size:15});
    s+=m(629,370,T`R_e=${num(req,3)}\,a_0`,{size:15})+m(629,396,T`D_e=${num(depth,4)}\,E_h=${num(depth*27.211386,2)}\,\mathrm{eV}`,{size:14,color:C.ochre,maxWidth:225});
    if(rr>=1.5&&rr<=6)s+=L(q.X(rr),90,q.X(rr),315,C.light,1,'3 3')+dot(q.X(rr),q.Y(U(rr)),3.8,C.ochre);
    s+=L(28,415,732,415,C.light)+m(380,446,T`R=${num(rr,2)}\,a_0\qquad U_+=${num(U(rr),4)}\,E_h\qquad U_-=${num(U(rr,-1),4)}\,E_h`,{size:17,maxWidth:680});
    return svg(468,'Analytical fixed hydrogen 1s LCAO energies. A bonding minimum lies below minus one half hartree, while the antibonding branch is unbound in this model. The right panel magnifies the bonding well.',s);
  }
  function sigmaPi(){
    let s=title(380,26,'Two symmetries of orbital overlap');
    const rr=2.8,x0=-4.6,x1=4.6,z0=-3,z1=3;
    const ss=(x,z)=>phi(x,z,-rr/2)+phi(x,z,rr/2);
    // Idealized perpendicular p-like Slater functions; geometry only, no energy inference.
    const pp=(x,z)=>z*(Math.exp(-Math.hypot(x+rr/2,z))+Math.exp(-Math.hypot(x-rr/2,z)));
    const peak=fn=>Math.max(...range(x0,x1,100).flatMap(x=>range(z0,z1,81).map(z=>Math.abs(fn(x,z)))));
    for(const [i,fn] of [ss,pp].entries()){
      const x=i?408:38,y=77,w=314,h=205,X=v=>x+w*(v-x0)/(x1-x0),Y=v=>y+h*(z1-v)/(z1-z0),pk=peak(fn);
      s+=m(x+w/2,55,i?T`\pi\ \text{bonding}`:T`\sigma\ \text{bonding}`,{size:22});
      s+=heat(x,y,w,h,x0,x1,z0,z1,(a,b)=>fn(a,b)/pk,1,110,68);
      s+=L(x,Y(0),x+w,Y(0),i?C.rose:C.muted,i?1.7:1.1,'5 4');
      for(const [v,n] of [[-rr/2,'A'],[rr/2,'B']])s+=dot(X(v),Y(0),4)+m(X(v),Y(0)+18,n,{size:13});
      s+=label(x+w/2,308,i?'Side-on overlap':'Head-on overlap',{anchor:'middle',size:15,color:C.ink});
      s+=label(x+w/2,332,i?'Nodal plane contains the bond axis':'No nodal plane containing the axis',{anchor:'middle',size:13,color:C.muted});
      if(i)s+=m(x+w-9,Y(0)-9,T`\psi=0`,{color:C.rose,size:14,anchor:'end'});
    }
    s+=scale(260,356,240,1)+label(380,400,'Signed amplitude / peak magnitude in each panel',{anchor:'middle',size:12});
    return svg(418,'Cross sections of idealized sigma and pi bonding combinations, with each panel scaled by its own peak amplitude. Positive and negative amplitudes are not charges.',s);
  }
  function polar(q=0){const a=q/Math.sqrt(1+q*q);return {a:(1-a)/2,b:(1+a)/2,c:1/(2*Math.sqrt(1+q*q)),e:-Math.sqrt(1+q*q)};}
  function polarity(q=0){
    const d=polar(q);let s=m(380,23,T`H=\begin{pmatrix}\Delta/2&-t\\-t&-\Delta/2\end{pmatrix}\qquad \Delta/(2t)=${num(q,2)}`,{size:18,maxWidth:650});
    s+=title(174,74,'Ground-state populations')+title(535,74,'Sharing versus localization');
    // Abstract sites, not charges or spatial orbital shapes.
    const a=91,b=251,y=183;
    s+=L(a,y,b,y,C.purple,2+9*d.c)+dot(a,y,5,C.ink)+dot(b,y,5,C.ink);
    for(const [x,p,n] of [[a,d.a,'A'],[b,d.b,'B']]){
      s+=`<circle cx="${x}" cy="${y}" r="${(55*Math.sqrt(p)).toFixed(2)}" fill="${mix('#ffffff',C.green,.68)}" fill-opacity=".88" stroke="${C.green}" stroke-width="1.3"/>`+dot(x,y,4,C.ink)+m(x,254,n,{size:18})+m(x,280,num(p,3),{size:20,color:C.green});
    }
    s+=m(171,130,T`P_{AB}=${num(d.c,3)}`,{size:16,color:C.purple})+label(171,315,'Circle area ∝ site occupation',{anchor:'middle',size:12});
    const p=plot(379,111,337,199,0,5,0,1,[0,1,2,3,4,5],[0,.25,.5,.75,1],T`\text{population or coherence}`,T`\Delta/(2t)`);
    s+=p.s+p.curve(v=>polar(v).b,C.green,2.6)+p.curve(v=>polar(v).a,C.blue,2.6)+p.curve(v=>polar(v).c,C.purple,2.6,'6 4')+L(p.X(q),111,p.X(q),310,C.light,1,'4 4');
    s+=dot(p.X(q),p.Y(d.a),4,C.blue)+dot(p.X(q),p.Y(d.b),4,C.green)+dot(p.X(q),p.Y(d.c),4,C.purple);
    s+=m(712,125,T`p_B`,{size:16,color:C.green,anchor:'end'})+m(710,282,T`P_{AB}`,{size:14,color:C.purple,anchor:'end'})+m(710,303,T`p_A`,{size:14,color:C.blue,anchor:'end'});
    s+=L(28,364,732,364,C.light)+m(380,395,T`p_A+p_B=1\qquad P_{AB}=\frac{1}{2\sqrt{1+(\Delta/2t)^2}}`,{size:18,color:C.purple,maxWidth:690});
    return svg(419,'Exact one-electron orthonormal two-site model. As site B is lowered relative to site A, occupation polarizes continuously and off-diagonal coherence decreases.',s);
  }
  function dissociation(){
    let s=title(380,24,'Equal average site populations, different pair configurations');
    const states=[{name:'Doubly occupied bonding orbital',arr:[[.25,.25],[.25,.25]],formula:T`\Phi_{g^2}=g(1)g(2)`,occ:T`(f_g,f_u)=(2,0)`,ionic:.5},{name:'Neutral Heitler–London singlet',arr:[[0,.5],[.5,0]],formula:T`\Phi_{\mathrm{HL}}=\frac{A(1)B(2)+B(1)A(2)}{\sqrt2}`,occ:T`(f_g,f_u)=(1,1)`,ionic:0}];
    for(const [i,o] of states.entries()){
      const x=i?449:91,y=125,cell=88,cx=x+cell;
      s+=title(cx,56,o.name,{size:15})+m(cx,83,o.formula,{size:17,maxWidth:330});
      s+=label(cx,106,'Coordinate 2',{anchor:'middle',size:12});
      ['A','B'].forEach((v,k)=>{s+=m(x+(k+.5)*cell,y-2,v,{size:14})+m(x-13,y+(k+.5)*cell+5,v,{size:14});});
      s+=`<text x="${x-52}" y="${y+cell}" transform="rotate(-90 ${x-52} ${y+cell})" fill="${C.muted}" font-size="12" text-anchor="middle">Coordinate 1</text>`;
      for(let a=0;a<2;a++)for(let b=0;b<2;b++){
        const v=o.arr[a][b],xx=x+b*cell,yy=y+a*cell;s+=R(xx,yy,cell,cell,shade(v,.6,false),'#d5dce0')+m(xx+cell/2,yy+cell/2, v===0?'0':v===.5?T`\frac12`:T`\frac14`,{size:22,valign:'middle',color:v>=.5?'#fff':C.ink});
        if(a===b)s+=R(xx+2,yy+2,cell-4,cell-4,'none',C.rose,2);
      }
      s+=m(cx,338,T`P(AA\ \mathrm{or}\ BB)=${o.ionic===0?'0':T`\frac12`}`,{size:17,color:C.rose,maxWidth:300});
      s+=m(cx,365,T`\langle n_A\rangle=\langle n_B\rangle=1`,{size:17,color:C.green});
      s+=m(cx,395,o.occ,{size:16,color:C.purple});
    }
    s+=L(380,52,380,404,C.light)+label(380,430,'Rose outlines identify ionic configurations; all entries are probabilities.',{anchor:'middle',size:13});
    return svg(448,'Exact large-separation two-orbital limit: joint probabilities differ despite identical mean site populations. Ionic configurations vanish in the neutral singlet.',s);
  }
  const De=1, Re=2, MU=40, morse=(r,a)=>De*(1-Math.exp(-a*(r-Re)))**2-De;
  const stiff=a=>2*De*a*a;
  // For the chosen illustrative reduced mass, the exact Morse ground-level energy relative to minimum.
  const omega=a=>Math.sqrt(stiff(a)/MU), zpe=a=>omega(a)/2-omega(a)**2/(16*De);
  function properties(a=1){
    let s=title(380,23,'Depth and curvature are independent properties');
    const p=plot(65,65,412,265,1.25,6.5,-1.13,.35,[1.5,2,3,4,5,6],[-1,-.75,-.5,-.25,0,.25],T`U\ (\text{model energy})`,T`R\ (\text{model length})`);
    s+=p.s+L(p.X(1.25),p.Y(0),p.X(6.5),p.Y(0),C.muted,1.2,'5 4')+p.curve(r=>morse(r,a),C.ochre,2.7)+dot(p.X(Re),p.Y(-De),4.3,C.ochre);
    s+=L(p.X(Re),p.Y(-De),p.X(Re),330,C.muted,1,'4 3')+m(p.X(Re)+4,321,T`R_e`,{size:13,anchor:'start'});
    const ground=-De+zpe(a),dzX=p.X(2.42),dx=p.X(5.45);
    // Classically allowed vibrational line endpoints computed from the same Morse well.
    const v=Math.sqrt(zpe(a)/De),left=Re-Math.log(1+v)/a,right=Re-Math.log(1-v)/a;
    s+=L(p.X(left),p.Y(ground),p.X(right),p.Y(ground),C.purple,2.4)+m(p.X(right)+8,p.Y(ground)-9,T`v=0`,{size:13,anchor:'start',color:C.purple});
    s+=double(dx,p.Y(0),dx,p.Y(-De),C.ochre)+m(dx+9,(p.Y(0)+p.Y(-De))/2,T`D_e`,{size:16,color:C.ochre,anchor:'start'});
    s+=double(p.X(4.65),p.Y(0),p.X(4.65),p.Y(ground),C.purple)+m(p.X(4.65)-7,(p.Y(0)+p.Y(ground))/2,T`D_0`,{size:15,color:C.purple,anchor:'end'});
    const q=plot(540,83,186,209,-.28,.28,0,.22,[-.2,0,.2],[0,.1,.2],T`U-U(R_e)`,T`q=R-R_e`);
    s+=title(633,49,'Near the minimum',{size:14})+q.s+q.curve(v=>morse(Re+v,a)+De,C.ochre,2.5)+q.curve(v=>.5*stiff(a)*v*v,C.blue,1.6,'5 4');
    s+=m(633,351,T`\frac12 kq^2`,{size:15,color:C.blue})+m(633,378,T`k=2D_ea^2=${num(stiff(a),2)}`,{size:15,color:C.blue,maxWidth:200});
    s+=L(28,391,732,391,C.light)+m(380,421,T`D_e=1.00\qquad D_0=${num(De-zpe(a),3)}\qquad E_{\mathrm{ZPE}}=${num(zpe(a),3)}`,{size:17,maxWidth:680});
    return svg(441,'Illustrative Morse potential. Vary inverse-length parameter a at fixed equilibrium distance and well depth. Curvature and vibrational zero-point energy change. The dashed near-minimum curve is the harmonic approximation.',s);
  }
  function reaction(){
    // A schematic with endpoints and one interior maximum for the concerted profile.
    const P=plot(66,87,430,253,0,1,-.35,1.25,[],[],T`U\ (\text{schematic})`,T`\text{path progress}`);
    const ease=t=>t*t*(3-2*t);
    const cleavage=t=>.96*(1-Math.exp(-4*t))/(1-Math.exp(-4));
    const concert=t=>t<=.46?.49*ease(t/.46):.49+(-.23-.49)*ease((t-.46)/.54);
    let s=title(380,26,'Cleaving a bond and reacting follow different paths');
    s+=P.s+L(P.X(0),P.Y(0),P.X(1),P.Y(0),C.light,1,'4 4')+P.curve(cleavage,C.muted,2,'6 4')+P.curve(concert,C.ochre,2.8);
    s+=dot(P.X(0),P.Y(0),4,C.ink)+dot(P.X(.46),P.Y(.49),4.5,C.ochre)+dot(P.X(1),P.Y(-.23),4.5,C.ochre)+dot(P.X(1),P.Y(.96),4,C.muted);
    s+=label(P.X(.46),P.Y(.49)-13,'Transition state',{anchor:'middle',color:C.ochre,size:13})+label(495,P.Y(.96)-12,'Isolated cleavage limit',{anchor:'end',size:12})+label(494,P.Y(-.23)-12,'Products',{anchor:'end',size:13,color:C.ochre})+label(73,P.Y(0)+23,'Reactants',{size:13});
    s+=double(P.X(.23),P.Y(0),P.X(.23),P.Y(.49),C.ochre)+m(P.X(.23)-7,(P.Y(0)+P.Y(.49))/2,T`\Delta U^{\ddagger}`,{anchor:'end',size:15,color:C.ochre});
    s+=double(P.X(.84),P.Y(0),P.X(.84),P.Y(-.23),C.green)+m(P.X(.84)-7,(P.Y(0)+P.Y(-.23))/2,T`\Delta U_{\mathrm{rxn}}`,{anchor:'end',size:14,color:C.green});
    // Distances along the alternative geometry path, not a simulated trajectory.
    const x=535;
    s+=title(638,73,'Concerted substitution',{size:14});
    for(const [i,st] of [[0,'Reactant'],[1,'Transition region'],[2,'Product']]){
      const yy=120+91*i,xx=x+105,ol=[73,49,31][i],br=[31,49,73][i];
      s+=label(xx,yy-26,st,{anchor:'middle',size:12});
      if(i!==2)s+=L(xx+11,yy,xx+br-12,yy,C.rose,2,i===1?'4 4':'');
      if(i!==0)s+=L(xx-ol+12,yy,xx-11,yy,C.green,2,i===1?'4 4':'');
      s+=dot(xx-ol,yy,11,C.green,'#f0f7f1')+dot(xx,yy,11,C.ink,'#fff')+dot(xx+br,yy,11,C.rose,'#fff6f5');
      s+=m(xx-ol,yy,'O',{size:12,color:C.green,valign:'middle'})+m(xx,yy,'C',{size:12,valign:'middle'})+m(xx+br,yy,T`\mathrm{Br}`,{size:10,color:C.rose,valign:'middle'});
    }
    s+=label(638,340,'C–O forms as C–Br breaks',{anchor:'middle',size:12})+label(638,359,'Reactive centers only; H atoms omitted',{anchor:'middle',size:11});
    s+=L(28,390,732,390,C.light)+m(380,420,T`\Delta U^{\ddagger}=U_{\mathrm{TS}}-U_{\mathrm R}\qquad \Delta U_{\mathrm{rxn}}=U_{\mathrm P}-U_{\mathrm R}`,{size:18,maxWidth:690});
    s+=label(380,446,'Illustrative only: curve heights and structures are not calculated energies or geometries.',{anchor:'middle',size:12});
    return svg(464,'Schematic comparison using the same initial reactants including the nucleophile. An isolated homolytic or heterolytic cleavage channel must be specified; the displayed limit is illustrative. A concerted substitution has a distinct barrier and endpoint energy.',s);
  }
  const specs={
    'bond-interference':{render:interference},
    'h2plus-energy':{render:energies,initial:2.5,min:1,max:10,step:.05,format:v=>num(v,2)+' bohr'},
    'sigma-pi':{render:sigmaPi},
    'bond-polarity':{render:polarity,initial:0,min:0,max:5,step:.05,format:v=>num(v,2)},
    'bond-dissociation':{render:dissociation},
    'bond-properties':{render:properties,initial:1,min:.65,max:1.65,step:.025,format:v=>num(v,3)+' per model length'},
    'reaction-paths':{render:reaction}
  };
  function selfTest(){
    const ok=(v,msg)=>{if(!v)throw Error(msg);};
    ok(Math.abs(req-2.493)<.005,'LCAO minimum');ok(Math.abs(emin+.5648)<.0001,'LCAO minimum energy');ok(Math.abs(depth*27.211386-1.76)<.01,'well depth');ok(Math.abs(Tplus(req)-.383)<.002,'kinetic energy');
    for(const r of range(1,30,150)){ok(U(r,-1)>-.50000000001,'antibonding limit');ok(Math.abs(psi(0,0,r,-1))<1e-12,'node');ok(S(r)>0&&S(r)<1,'overlap');}
    for(const q of range(0,5,101)){const d=polar(q);ok(Math.abs(d.a+d.b-1)<1e-12,'trace');ok(Math.abs(d.a*d.b-d.c*d.c)<1e-12,'pure projector');ok(Math.abs(q*d.a-d.c-d.e*d.a)<1e-12,'ground eigenprojector');}
    for(const a of range(.65,1.65,11)){const h=.0001;ok(Math.abs((morse(Re+h,a)-2*morse(Re,a)+morse(Re-h,a))/h**2-stiff(a))<1e-5,'Morse curvature');ok(zpe(a)>0&&zpe(a)<De,'Morse bound ground level');}
    for(const [key,s] of Object.entries(specs)){for(const v of s.initial===undefined?[undefined]:[s.min,s.initial,s.max]){const out=s.render(v);ok(out.startsWith('<svg')&&out.includes('class="sf-math"')&&!/NaN|Infinity|data-mml-node="merror"/.test(out),'Invalid SVG '+key);}}
    return true;
  }
  return {specs,selfTest};
}
if(typeof module!=='undefined'&&module.exports){
  const SF=require('./scientific-figure.js'),model=makeBondVisuals(SF.create({typeset:SF.nodeTypesetter()}));module.exports=model;
  if(require.main===module){const fs=require('node:fs'),path=require('node:path'),dir=path.resolve(process.env.BOND_FIGURE_OUTPUT||path.resolve(__dirname,'../../images/notes/chemical-bonds')),write=process.argv.includes('--write');model.selfTest();if(write)fs.mkdirSync(dir,{recursive:true});for(const [id,s] of Object.entries(model.specs)){const file=path.join(dir,id+'.svg'),image=s.render(s.initial);if(write)fs.writeFileSync(file,image);else if(fs.readFileSync(file,'utf8')!==image)throw Error('Stale fallback: '+id);}console.log('Seven mathematical SVGs and model invariants verified.');}
}else if(typeof document!=='undefined'){ScientificFigure.browserRenderer().then(draw=>ScientificFigure.mountAll(makeBondVisuals(draw).specs)).catch(e=>console.warn('Static figures remain available.',e));}
