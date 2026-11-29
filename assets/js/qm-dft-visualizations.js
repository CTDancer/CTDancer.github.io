/* Part III: original DFT visual exposition. Models are analytical except the
 * explicitly illustrative fixed-point SCF iteration and fractional-energy example.
 * The shared ScientificFigure renderer produces portable MathJax SVG outlines.
 * Regenerate: NODE_PATH=<mathjax node_modules> node assets/js/qm-dft-visualizations.js --write
 */
function makeDFTVisuals(draw) {
  const {math,text,svg,palette:C}=draw, T=String.raw;
  const num=(x,n=2)=>Math.abs(x)<.5*10**-n?(0).toFixed(n):x.toFixed(n);
  const tick=x=>Number(x.toFixed(5)).toString();
  const range=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
  const line=(x,y,X,Y,c=C.light,w=1.2,dash='')=>`<line x1="${x.toFixed(2)}" y1="${y.toFixed(2)}" x2="${X.toFixed(2)}" y2="${Y.toFixed(2)}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const rect=(x,y,w,h,fill='none',stroke='none',sw=1)=>`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const dot=(x,y,r=4,col=C.ink,fill='#fff')=>`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r.toFixed(2)}" fill="${fill}" stroke="${col}" stroke-width="1.6"/>`;
  const path=(pts,col,w=2,dash='',fill='none',close=false)=>`<path d="${pts.map(([x,y],i)=>`${i?'L':'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}${close?' Z':''}" stroke="${col}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const arrow=(x,y,X,Y,col=C.muted,w=1.5)=>{const a=Math.atan2(Y-y,X-x),q=7;return line(x,y,X,Y,col,w)+path([[X,Y],[X-q*Math.cos(a-.45),Y-q*Math.sin(a-.45)],[X-q*Math.cos(a+.45),Y-q*Math.sin(a+.45)]],col,0,'',col,true)};
  const m=(x,y,s,o={})=>math(x,y,s,{size:17,anchor:'middle',...o});
  const label=(x,y,s,o={})=>text(x,y,s,{size:13,color:C.muted,...o});
  const title=(x,y,s,o={})=>text(x,y,s,{size:16,anchor:'middle',bold:true,...o});
  function plot(x,y,w,h,x0,x1,y0,y1,xt,yt,yl,xl){
    const X=v=>x+w*(v-x0)/(x1-x0),Y=v=>y+h*(y1-v)/(y1-y0);
    let s=line(x,y+h,x+w,y+h,C.muted)+line(x,y,x,y+h,C.muted);
    if(y0<0&&y1>0)s+=line(x,Y(0),x+w,Y(0),C.light,1,'3 4');
    for(const v of xt){const k=typeof v==='object'?v.v:v;s+=line(X(k),y+h,X(k),y+h+4,C.muted)+(typeof v==='object'?m(X(k),y+h+19,v.tex,{size:12,color:C.muted}):label(X(k),y+h+19,tick(k),{anchor:'middle',size:12}));}
    for(const v of yt){const k=typeof v==='object'?v.v:v;s+=line(x-4,Y(k),x,Y(k),C.muted)+(typeof v==='object'?m(x-7,Y(k)+4,v.tex,{size:12,color:C.muted,anchor:'end'}):label(x-7,Y(k)+4,tick(k),{anchor:'end',size:12}));}
    if(yl)s+=m(x,y-12,yl,{anchor:'start',size:13,color:C.muted,maxWidth:w});
    if(xl)s+=m(x+w,y+h+37,xl,{anchor:'end',size:13,color:C.muted,maxWidth:w});
    const pts=(fn,a=x0,b=x1,n=201)=>range(a,b,n).map(v=>[X(v),Y(fn(v))]);
    const curve=(fn,col,sw=2.3,dash='',a=x0,b=x1)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden">${path(pts(fn,a,b),col,sw,dash)}</svg>`;
    return {X,Y,s,curve,pts};
  }
  const legend=(x,y,s,c,dash='')=>line(x,y-4,x+24,y-4,c,2.3,dash)+m(x+31,y,s,{anchor:'start',size:13,color:C.muted});
  const qOf=d=>-d/Math.hypot(d,2), deltaOf=q=>-2*q/Math.sqrt(1-q*q);
  const internal=(q,theta=0)=>-Math.sqrt(Math.max(0,1-q*q))*Math.cos(theta);
  const total=(q,d)=>internal(q)+d*q/2;
  const exactEnergy=d=>-Math.hypot(d,2)/2;
  const prob=q=>[(1+q)/2,(1-q)/2];
  // Ground state of the one-electron lattice model, t = 1.
  function sameDensity(){
    let s=title(190,24,'Ground state')+title(570,24,'Excited state');
    const amp=1/Math.sqrt(2);
    for(const [j,sgn] of [1,-1].entries()){
      const center=j?570:190, xA=center-77,xB=center+77,y=96;
      s+=m(center,51,sgn===1?T`|+\rangle=\frac{|A\rangle+|B\rangle}{\sqrt2}`:T`|-\rangle=\frac{|A\rangle-|B\rangle}{\sqrt2}`,{size:18,maxWidth:320,color:C.blue});
      s+=line(xA,y,xB,y,C.light,2);
      s+=dot(xA,y,26,C.blue,'#e4eef7')+dot(xB,y,26,sgn===1?C.blue:C.rose,sgn===1?'#e4eef7':'#fae8e9');
      s+=m(xA,y,'+',{valign:'middle',size:26,color:C.blue})+m(xB,y,sgn===1?'+':'-',{valign:'middle',size:26,color:sgn===1?C.blue:C.rose});
      s+=m(xA,y+44,'A',{size:14})+m(xB,y+44,'B',{size:14});
      s+=m(center,166,T`|a|=|b|=1/\sqrt2`,{size:15,color:C.blue});
      s+=arrow(center,180,center,202,C.muted)+label(center+9,195,'square magnitudes',{size:11});
      const base=283;
      for(const [i,x] of [xA,xB].entries()){
        s+=rect(x-31,223,62,60,'#edf4ef')+rect(x-31,base-30,62,30,C.green)+m(x,base-38,'0.5',{color:C.green,size:16})+m(x,base+20,i?'n_B':'n_A',{size:14,color:C.green});
      }
      s+=m(center,337,sgn===1?'E=-t':'E=+t',{color:C.ochre,size:24});
    }
    s+=line(380,27,380,334,C.light,1)+line(35,356,725,356,C.light)+m(380,381,T`n_A=n_B=\tfrac12\qquad\text{but}\qquad E_+\ne E_-`,{size:19,color:C.ink});
    return svg(398,'Two orthogonal states of the same two-site Hamiltonian have identical populations, different relative signs and different energies. Amplitude signs are not charges.',s);
  }
  function inverse(d=-1.5){
    let s=title(210,25,'Ground-state density is an invertible map')+title(593,25,'The corresponding ground state');
    const p=plot(59,61,344,226,-6,6,-1.08,1.08,[-6,-3,0,3,6],[-1,-.5,0,.5,1],T`q=n_A-n_B`,T`\Delta/t`), q=qOf(d),[a,b]=prob(q);
    s+=p.s+line(p.X(-6),p.Y(1),p.X(6),p.Y(1),C.light,1,'4 4')+line(p.X(-6),p.Y(-1),p.X(6),p.Y(-1),C.light,1,'4 4');
    s+=p.curve(qOf,C.green,2.8)+line(p.X(d),p.Y(q),p.X(d),p.Y(0),C.rose,1.7,'4 3')+line(p.X(0),p.Y(q),p.X(d),p.Y(q),C.green,1.7,'4 3')+dot(p.X(d),p.Y(q),5,C.green);
    s+=m(231,349,T`q=-\frac{\Delta}{\sqrt{\Delta^2+4t^2}}`,{size:21,color:C.green});
    s+=m(231,388,T`\Delta=-\frac{2tq}{\sqrt{1-q^2}}`,{size:18,color:C.rose});
    const xA=502,xB=660, centerY=134,dy=12.5;
    s+=line(453,centerY,711,centerY,C.light,1,'4 4');
    s+=line(xA-36,centerY-d/2*dy,xA+36,centerY-d/2*dy,C.rose,3)+line(xB-36,centerY+d/2*dy,xB+36,centerY+d/2*dy,C.rose,3);
    s+=m(xA,centerY-d/2*dy-12,T`v_A/t=${num(d/2)}`,{size:15,color:C.rose})+m(xB,centerY+d/2*dy-12,T`v_B/t=${num(-d/2)}`,{size:15,color:C.rose});
    s+=label(582,56,'Site energies (mean zero)',{anchor:'middle'});
    const y=296;
    for(const [i,v] of [a,b].entries()){
      const x=i?xB:xA;s+=rect(x-35,y-83,70,83,'#edf4ef')+rect(x-35,y-83*v,70,83*v,C.green)+m(x,y-83*v-10,num(v),{size:17,color:C.green})+m(x,y+23,i?'n_B':'n_A',{size:16,color:C.green});
    }
    s+=m(582,352,T`\Delta/t=${num(d)}\qquad q=${num(q)}`,{size:18,color:C.ink,maxWidth:268});
    s+=label(582,377,'Fixed coupling; one electron; ground state',{size:12,anchor:'middle'});
    return svg(413,'Strictly decreasing population difference versus site-energy difference in the exact one-electron ground state, at fixed positive hopping. The energy zero is arbitrary.',s);
  }
  function constrained(d=1.5){
    let s=title(205,25,'1. Minimize over states at fixed density')+title(570,25,'2. Minimize over densities');
    const p=plot(54,63,304,220,-1,1,-1.15,1.15,[-1,-.5,0,.5,1],[-1,-.5,0,.5,1],T`\langle H_0\rangle/t`,T`q`);
    s+=p.s;
    for(const th of [Math.PI,2*Math.PI/3,Math.PI/2,Math.PI/3])s+=p.curve(q=>internal(q,th),C.purple,1.55,'4 3');
    const q=-.6, y1=p.Y(internal(q,Math.PI)), y2=p.Y(internal(q));
    s+=line(p.X(q),y1,p.X(q),y2,C.purple,1.5)+arrow(p.X(q),p.Y(.25),p.X(q),y2-3,C.purple,2);
    for(const th of [Math.PI,2*Math.PI/3,Math.PI/2,Math.PI/3])s+=dot(p.X(q),p.Y(internal(q,th)),3,C.purple);
    s+=p.curve(q=>internal(q),C.green,3)+dot(p.X(q),y2,5,C.green);
    s+=m(p.X(q)+10,88,T`q=-0.6`,{anchor:'start',size:13,color:C.purple});
    s+=m(205,340,T`F(q)=\min_\theta\langle H_0\rangle=-t\sqrt{1-q^2}`,{size:16,maxWidth:326,color:C.green});
    s+=label(205,367,'Dashed curves: other relative phases',{anchor:'middle',size:12});
    const e=plot(425,63,302,220,-1,1,-2.1,1.8,[-1,-.5,0,.5,1],[-2,-1,0,1],T`E/t`,T`q`),q0=qOf(d),E=exactEnergy(d);
    s+=e.s+e.curve(q=>internal(q),C.green,1.9,'5 4')+e.curve(q=>d*q/2,C.rose,1.55,'3 4')+e.curve(q=>total(q,d),C.ochre,2.8);
    s+=line(e.X(q0),e.Y(E),e.X(q0),e.Y(-2.1),C.green,1.5,'4 3')+dot(e.X(q0),e.Y(E),5,C.ochre);
    s+=m(576,340,T`E_\Delta(q)=F(q)+\Delta q/2`,{size:18,color:C.ochre});
    s+=m(576,367,T`q_0=${num(q0)}\qquad E_0/t=${num(E)}`,{size:17,color:C.ochre});
    s+=legend(424,396,T`F(q)`,C.green,'5 4')+legend(524,396,T`\Delta q/2`,C.rose,'3 4')+legend(630,396,T`E_\Delta(q)`,C.ochre);
    s+=m(380,427,T`\Delta/t=${num(d)}\quad\text{(the internal functional stays unchanged)}`,{size:17,maxWidth:675});
    return svg(447,'Exact Levy-style constrained search in the one-electron lattice model. The lower envelope is the minimum over relative phases at fixed population difference. Adding the external potential tilts the energy and changes the minimizing density.',s);
  }
  const hubbardEnergy=u=>-8/(u+Math.hypot(u,4));
  const doubleOcc=u=>(1-u/Math.hypot(u,4))/2;
  const frozen=u=>-2+u/2;
  function hubbard(u=4){
    const d=doubleOcc(u), e=hubbardEnergy(u);
    let s=title(380,23,'Same density, different pair probabilities');
    for(const [i,x] of [176,584].entries()){
      s+=m(x,49,i?T`n_A=n_B=1\quad(\mathrm{KS\ reference})`:T`n_A=n_B=1\quad(\mathrm{interacting})`,{size:16,color:C.green,maxWidth:332});
      const y=83; s+=line(x-52,y,x+52,y,C.purple,2)+dot(x-52,y,19,C.blue,'#e4eef7')+dot(x+52,y,19,C.blue,'#e4eef7')+m(x-52,y,'1',{valign:'middle',color:C.green,size:19})+m(x+52,y,'1',{valign:'middle',color:C.green,size:19})+m(x,y-10,'t',{size:15,color:C.purple});
      s+=m(x-52,y+32,'A',{size:13})+m(x+52,y+32,'B',{size:13});
      const same=i?.5:d, probs=[same/2,(1-same)/2,(1-same)/2,same/2], start=x-117;
      for(const [k,v] of probs.entries()){
        const xx=start+60*k;s+=rect(xx,146,49,43,'#edf4ef')+rect(xx,189-86*v,49,86*v,k===0||k===3?C.purple:C.green)+m(xx+24.5,189-86*v-7,num(v,3),{size:11,color:C.ink})+m(xx+24.5,207,['AA','AB','BA','BB'][k],{size:13});
      }
      s+=m(x,233,T`P_D=${num(same,3)}`,{size:17,color:C.purple});
    }
    s+=line(380,42,380,235,C.light,1);
    s+=title(209,262,'Interacting energy')+title(578,262,'Double occupation');
    const p=plot(57,302,304,165,0,12,-2.2,4.2,[0,4,8,12],[-2,0,2,4],T`E/t`,T`U/t`);
    s+=p.s+p.curve(hubbardEnergy,C.ochre,2.8)+p.curve(frozen,C.ochre,1.6,'5 4')+line(p.X(u),p.Y(-2.2),p.X(u),p.Y(4.2),C.light,1,'3 4')+dot(p.X(u),p.Y(e),4.5,C.ochre)+dot(p.X(u),p.Y(frozen(u)),3.5,C.ochre);
    const q=plot(423,302,304,165,0,12,0,.55,[0,4,8,12],[0,.25,.5],T`P_D`,T`U/t`);
    s+=q.s+q.curve(doubleOcc,C.purple,2.8)+q.curve(()=>.5,C.light,1.8,'5 4')+line(q.X(u),q.Y(0),q.X(u),q.Y(.55),C.light,1,'3 4')+dot(q.X(u),q.Y(d),4.5,C.purple);
    s+=legend(57,525,T`E_0/t`,C.ochre)+legend(167,525,T`-2+U/(2t)`,C.ochre,'5 4')+legend(423,525,T`P_D`,C.purple)+legend(543,525,T`P_D\ (\mathrm{KS})`,C.light,'5 4');
    s+=label(209,549,'Dashed: frozen-orbital interacting expectation',{anchor:'middle',size:11});
    s+=m(380,578,T`U/t=${num(u)}\qquad E_0/t=${num(e,3)}\qquad P_D=${num(d,3)}`,{size:18,maxWidth:697});
    return svg(596,'Exact symmetric two-electron Hubbard dimer ground state versus the noninteracting symmetric reference. Site populations remain one each. Joint probabilities and interacting energies differ; the dashed energy is the frozen-reference expectation, not a KS total energy.',s);
  }
  // Demonstration of self-consistency only: a repulsive scalar feedback map,
  // not a fitted or ab initio KS functional. q and Delta/t as in the earlier model.
  const scfOut=q=>qOf(1.5+4*q);
  function scfSequence(eta,n=15){let q=.8;const seq=[];for(let k=0;k<n;k++){const out=scfOut(q),next=(1-eta)*q+eta*out;seq.push({k,q,out,next,res:Math.abs(out-q)});q=next;}return seq;}
  const direct=scfSequence(1), mixed=scfSequence(.25);
  function scf(k=14){
    k=Math.round(Math.max(0,Math.min(mixed.length-1,k))); const a=mixed[k];
    let s=title(205,24,'The density–potential loop')+title(580,24,'Why density mixing can help');
    // The cycle is unboxed, with color and explicit mathematical transformations.
    s+=m(191,60,T`n_{\mathrm{in}}^{(k)}\ (\int n=N)`,{size:20,color:C.green})+label(191,80,'trial density',{anchor:'middle'});
    s+=arrow(191,91,191,119,C.muted)+m(191,144,T`v_s=v+v_{\mathrm H}[n]+v_{\mathrm{xc}}[n]`,{size:16,color:C.rose,maxWidth:328})+label(191,163,'build the effective potential',{anchor:'middle'});
    s+=arrow(191,174,191,202,C.muted)+m(191,227,T`\hat h_s\varphi_i=\epsilon_i\varphi_i`,{size:20,color:C.blue})+label(191,247,'solve, then occupy orbitals',{anchor:'middle'});
    s+=arrow(191,258,191,285,C.muted)+m(191,310,T`n_{\mathrm{out}}^{(k)}=\sum_i f_i|\varphi_i|^2`,{size:19,color:C.green,maxWidth:332});
    s+=arrow(191,323,191,345,C.muted)+m(191,366,T`\|n_{\mathrm{out}}-n_{\mathrm{in}}\|<\varepsilon\ ?`,{size:17,maxWidth:324});
    s+=arrow(191,378,191,403,C.green)+label(204,396,'yes',{color:C.green,size:12})+label(191,425,'Self-consistent solution',{anchor:'middle',color:C.green,bold:true});
    // Return path is intentionally on the outside of the cycle.
    s+=path([[56,363],[21,363],[21,59],[63,59]],C.purple,1.5)+arrow(21,59,63,59,C.purple)+label(27,350,'no',{color:C.purple,size:12})+`<g transform="translate(39 221) rotate(-90)">${label(0,0,'mix and repeat',{anchor:'middle',color:C.purple,size:12})}</g>`;
    s+=m(191,450,T`n^{(k+1)}=(1-\eta)n_{\mathrm{in}}+\eta n_{\mathrm{out}}`,{size:14,color:C.purple,maxWidth:333});
    const p=plot(444,70,285,215,0,14,-6,1,[0,4,8,12,14],[{v:-6,tex:'10^{-6}'},{v:-4,tex:'10^{-4}'},{v:-2,tex:'10^{-2}'},{v:0,tex:'1'}],T`|q_{\mathrm{out}}-q_{\mathrm{in}}|`,T`k`);
    s+=p.s;
    function hist(seq,col,dash){const pts=seq.slice(0,k+1).map(v=>[p.X(v.k),p.Y(Math.log10(Math.max(1e-6,v.res)))]);let a=path(pts,col,2.4,dash);for(const [x,y] of pts)a+=dot(x,y,2.6,col,col);return a;}
    s+=hist(direct,C.rose,'4 3')+hist(mixed,C.green,'')+dot(p.X(k),p.Y(Math.log10(Math.max(1e-6,a.res))),4.5,C.green);
    s+=legend(445,335,T`\eta=1`,C.rose,'4 3')+legend(584,335,T`\eta=0.25`,C.green);
    s+=m(582,362,T`d_s=1.5+4q_{\mathrm{in}},\quad q_{\mathrm{out}}=-d_s/\sqrt{d_s^2+4}`,{size:14,color:C.ink,maxWidth:287});
    s+=label(582,382,'Illustrative two-site feedback; not molecular DFT',{anchor:'middle',size:11});
    s+=m(582,410,T`k=${k}:\quad q_{\mathrm{in}}=${num(a.q,4)},\quad q_{\mathrm{out}}=${num(a.out,4)}`,{size:15,color:C.green,maxWidth:288});
    s+=m(582,433,T`q_{\mathrm{next}}=${num(a.next,4)}`,{size:16,color:C.green});
    s+=label(582,457,'Vertical scale logarithmic; values below 10⁻⁶ clipped.',{anchor:'middle',size:11});
    return svg(478,'Schematic Kohn–Sham self-consistency loop and a calculated two-site fixed-point iteration. Undamped feedback oscillates; density mixing converges in the displayed example. Iterations are not physical time.',s);
  }
  const hartree=r=>r===0?1:-Math.expm1(-2*r)/r-Math.exp(-2*r);
  function hydrogen(){
    let s=title(203,26,'Spurious Hartree potential cancels')+title(573,26,'The effective potential is hydrogenic');
    const p=plot(60,65,296,202,0,6,-1.1,1.1,[0,2,4,6],[-1,-.5,0,.5,1],T`v\ (\mathrm{hartree})`,T`r/a_0`);
    s+=p.s+p.curve(hartree,C.purple,2.8)+p.curve(r=>-hartree(r),C.green,2.8)+p.curve(()=>0,C.ochre,2.0,'5 4');
    s+=legend(60,317,T`v_{\mathrm H}`,C.purple)+legend(159,317,T`v_{\mathrm{xc}}`,C.green)+legend(253,317,T`v_{\mathrm H}+v_{\mathrm{xc}}`,C.ochre,'5 4');
    const q=plot(433,65,292,202,.2,6,-5.2,.2,[1,2,4,6],[-5,-3,-1,0],T`v\ (\mathrm{hartree})`,T`r/a_0`);
    s+=q.s+q.curve(r=>-1/r,C.rose,4)+q.curve(r=>-1/r+hartree(r)-hartree(r),C.ochre,2.1,'5 4');
    s+=legend(433,317,T`v=-1/r`,C.rose)+legend(590,317,T`v_s=v`,C.ochre,'5 4');
    s+=label(578,339,'Nuclear singularity excluded from plot',{size:11,anchor:'middle'});
    s+=line(30,354,730,354,C.light,1);
    s+=title(380,380,'The same cancellation occurs in the energy');
    const mid=380, h=26,w=135;
    s+=line(mid,395,mid,452,C.light,1)+rect(mid,403,w,h,C.purple)+rect(mid-w,403,w,h,C.green);
    s+=m(mid+w/2,421,T`E_{\mathrm H}=5/16`,{color:'#fff',size:17})+m(mid-w/2,421,T`E_{\mathrm{xc}}=-5/16`,{color:'#fff',size:16});
    s+=m(mid,470,T`E_{\mathrm H}+E_{\mathrm{xc}}=0\qquad E=-1/2\ \mathrm{hartree}`,{size:19,color:C.ochre,maxWidth:700});
    return svg(489,'Analytical potentials for the exact hydrogen 1s density. In a gauge with zero potential at infinity the Hartree and exchange–correlation potentials cancel pointwise. Their energy contributions also cancel exactly.',s);
  }
  const exactFrac=x=>x<=0?-.9*x:-.3*x;
  const approxFrac=x=>{const a=x<=0?x+1:x;return exactFrac(x)-.3*a*(1-a)};
  function fractional(){
    let s=title(380,26,'Fractional particle number is an ensemble average');
    const p=plot(76,66,430,255,-1,1,-.42,1.0,[{v:-1,tex:'N-1'},{v:0,tex:'N'},{v:1,tex:'N+1'}],[-.4,0,.4,.8],T`E-E(N)\ (\mathrm{illustrative})`,T`\langle N_e\rangle`);
    s+=p.s;
    for(const [a,b] of [[-1,0],[0,1]])s+=path([...p.pts(exactFrac,a,b,100),...p.pts(approxFrac,a,b,100).reverse()],'none',0,'','#eee4f2',true);
    s+=p.curve(exactFrac,C.ochre,3)+p.curve(approxFrac,C.purple,2.5,'5 4');
    for(const x of [-1,0,1])s+=dot(p.X(x),p.Y(exactFrac(x)),4.7,C.ochre);
    s+=legend(78,376,T`E_{\mathrm{exact}}`,C.ochre)+legend(245,376,T`E_{\mathrm{approx}}`,C.purple,'5 4');
    s+=m(293,410,T`E(N+\alpha)=(1-\alpha)E(N)+\alpha E(N+1)`,{size:18,color:C.ochre,maxWidth:450});
    s+=title(630,70,'Between two integers');
    s+=m(630,101,T`\alpha=\tfrac12`,{size:18});
    s+=rect(550,122,160,24,'#e3eee5')+rect(550,122,80,24,C.blue)+line(630,122,630,146,'#fff',2);
    s+=m(590,139,T`\tfrac12`,{size:15,color:'#fff'})+m(670,139,T`\tfrac12`,{size:15,color:C.green});
    s+=m(590,166,'N',{size:15,color:C.blue})+m(670,166,'N+1',{size:15,color:C.green});
    s+=label(630,190,'50% of preparations each',{anchor:'middle',size:12});
    s+=line(542,209,719,209,C.light);
    s+=m(630,241,T`\delta E=-c\alpha(1-\alpha)`,{size:17,color:C.purple,maxWidth:185});
    s+=label(630,266,'Illustrative convex error',{anchor:'middle',size:12,color:C.purple})+label(630,285,'below the exact straight line',{anchor:'middle',size:12,color:C.purple});
    s+=m(630,321,T`c=0.30`,{size:15,color:C.purple});
    s+=label(630,345,'Arbitrary energy units',{anchor:'middle',size:11});
    return svg(429,'The exact ensemble energy is linear between neighboring integer electron numbers and has a slope discontinuity at the central integer. An illustrative convex approximate energy lies below the straight segments even with identical integer endpoints.',s);
  }
  const specs={
    'same-density':{render:sameDensity},
    'inverse-mapping':{render:inverse,initial:-1.5,min:-6,max:6,step:.05,format:v=>num(v,2)},
    'constrained-search':{render:constrained,initial:1.5,min:-3,max:3,step:.05,format:v=>num(v,2)},
    'hubbard-dimer':{render:hubbard,initial:4,min:0,max:12,step:.1,format:v=>num(v,1)},
    'scf-loop':{render:scf},
    'hydrogen-cancellation':{render:hydrogen},
    'fractional-charge':{render:fractional}
  };
  function selfTest(){
    const ok=(v,s)=>{if(!v)throw Error(s)};
    for(const d of range(-6,6,121)){
      const q=qOf(d),[a,b]=prob(q);ok(Math.abs(deltaOf(q)-d)<1e-10,'inverse density map');ok(Math.abs(a+b-1)<1e-12&&a>=0&&b>=0,'normalization');ok(Math.abs(total(q,d)-exactEnergy(d))<1e-12,'variational minimum');
      for(const x of range(-1,1,41))ok(total(x,d)>=exactEnergy(d)-1e-12,'variational lower bound');
    }
    ok(Math.abs(qOf(-1.5)-.6)<1e-12,'article inverse example');
    for(const u of range(0,12,121)){
      const d=doubleOcc(u),h=.00001;ok(d>=0&&d<=.5,'double occupation');ok(hubbardEnergy(u)<=frozen(u)+1e-12,'variational bound');ok(Math.abs((hubbardEnergy(u+h)-hubbardEnergy(u-h))/(2*h)-d)<1e-8,'Hellmann-Feynman derivative');
      ok(Math.abs(d/2+(1-d)/2-.5)<1e-12,'same site marginal');
    }
    ok(doubleOcc(0)===.5&&hubbardEnergy(0)===-2,'noninteracting endpoint');
    ok(mixed.at(-1).res<1e-6&&direct.at(-1).res>1,'SCF mixing comparison');
    for(const seq of [direct,mixed])for(let k=1;k<seq.length;k++)ok(Math.abs(seq[k].q-seq[k-1].next)<1e-12,'SCF recurrence');
    // Quadrature check of Hartree energy of normalized hydrogen density.
    let en=0;const h=.001;for(let i=0;i<=20000;i++){const r=i*h;en+=(i===0||i===20000?.5:1)*2*r*r*Math.exp(-2*r)*hartree(r)*h;}
    ok(Math.abs(en-5/16)<1e-9,'hydrogen Hartree energy');ok(Math.abs(hartree(1e-7)-1)<1e-8,'finite nuclear limit');
    for(const x of [-1,0,1])ok(Math.abs(approxFrac(x)-exactFrac(x))<1e-12,'integer endpoints');
    for(const x of range(-1,1,101))ok(approxFrac(x)<=exactFrac(x)+1e-12,'convex delocalization model');
    for(const [key,s] of Object.entries(specs))for(const v of s.initial===undefined?[undefined]:[s.min,s.initial,s.max]){const out=s.render(v);ok(out.startsWith('<svg')&&out.includes('class="sf-math"')&&!/NaN|Infinity|data-mml-node="merror"/.test(out),'Invalid figure '+key);}
    return true;
  }
  return {specs,selfTest,scfSequence};
}
if(typeof module!=='undefined'&&module.exports){
 const SF=require('./scientific-figure.js'),model=makeDFTVisuals(SF.create({typeset:SF.nodeTypesetter()}));module.exports=model;
 if(require.main===module){const fs=require('node:fs'),path=require('node:path'),dir=path.resolve(__dirname,'../../images/notes/electron-density-and-dft'),write=process.argv.includes('--write');model.selfTest();if(write)fs.mkdirSync(dir,{recursive:true});for(const [id,s] of Object.entries(model.specs)){const f=path.join(dir,id+'.svg'),expected=s.render(s.initial);if(write)fs.writeFileSync(f,expected);else if(fs.readFileSync(f,'utf8')!==expected)throw Error('Stale SVG: '+id);}console.log('Seven self-contained DFT SVGs and analytical invariants verified.');}
}else if(typeof document!=='undefined'){ScientificFigure.browserRenderer().then(draw=>ScientificFigure.mountAll(makeDFTVisuals(draw).specs)).catch(error=>console.warn('Static figures remain available.',error));}
