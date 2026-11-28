/* Original analytical visualizations for the revised molecular quantum mechanics article.
 * ScientificFigure supplies mathematical SVG outlines and shared playback controls.
 * Regenerate static assets with NODE_PATH=<mathjax node_modules> node assets/js/qm-v3-visualizations.js --write
 */
function makeQMv3(draw) {
  const {math, text, svg, palette:C}=draw;
  const T=String.raw;
  const f=n=>Math.abs(n)<0.0005?'0.00':n.toFixed(2);
  const l=(x1,y1,x2,y2,c=C.light,w=1.3,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const r=(x,y,w,h,fill='none',stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const c=(x,y,rad,fill,stroke=fill,sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const a=(x1,y1,x2,y2,col=C.muted,w=1.7)=>{const z=Math.atan2(y2-y1,x2-x1),q=8;return l(x1,y1,x2,y2,col,w)+`<path d="M${x2},${y2}L${x2-q*Math.cos(z-.45)},${y2-q*Math.sin(z-.45)}L${x2-q*Math.cos(z+.45)},${y2-q*Math.sin(z+.45)}Z" fill="${col}"/>`;};
  const p=(points,col,w=2)=>`<path d="${points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(3)+','+y.toFixed(3)).join(' ')}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const label=(x,y,s,o={})=>text(x,y,s,{size:13,color:C.muted,...o});
  const title=(x,y,s)=>text(x,y,s,{size:16,bold:true,anchor:'middle'});
  const m=(x,y,s,o={})=>math(x,y,s,{size:17,anchor:'middle',...o});
  const beam=(x,y)=>`<path d="M${x-9},${y+9}L${x+9},${y-9}" stroke="${C.purple}" stroke-width="4" stroke-linecap="round"/>`;
  const prob=d=>[(1+Math.cos(d*Math.PI/180))/2,(1-Math.cos(d*Math.PI/180))/2];
  function interference(deg=0){
    const th=deg*Math.PI/180, [P0,P1]=prob(deg);
    let s=title(210,26,'Two paths, no which-path record')+title(585,26,'Amplitudes add at detector 0');
    // Schematic balanced splitter/recombiner in the real Hadamard convention.
    s+=a(24,125,88,125,C.blue,2)+c(23,125,4,C.blue)+label(25,111,'input');
    s+=p([[100,125],[148,65],[270,65],[318,125]],C.blue,2.4)+p([[100,125],[148,185],[270,185],[318,125]],C.purple,2.4)+beam(100,125)+beam(318,125);
    s+=a(318,125,382,65,C.green,2)+a(318,125,382,185,C.green,2);
    s+=r(197,169,34,32,'#f1eaf6',C.purple)+m(214,190,T`e^{i\theta}`,{size:14,color:C.purple});
    s+=m(210,52,T`\frac{1}{\sqrt2}`,{color:C.blue,size:16})+m(272,215,T`\frac{e^{i\theta}}{\sqrt2}`,{color:C.purple,size:16});
    s+=label(100,244,'split',{anchor:'middle'})+label(318,244,'recombine',{anchor:'middle'});
    s+=l(100,139,100,230,C.light,1,'3 3')+l(318,139,318,230,C.light,1,'3 3');
    s+=m(386,55,T`D_0`,{size:15,color:C.green})+m(386,211,T`D_1`,{size:15,color:C.green});
    s+=c(386,65,5,'#fff',C.green)+c(386,185,5,'#fff',C.green);
    // Same axes and scale for all phases; phasors of length 1/2.
    const x=550,y=132,L=63,ex=x+L+L*Math.cos(th),ey=y-L*Math.sin(th);
    s+=a(419,y,713,y,C.light,1)+a(x,219,x,49,C.light,1)+label(713,y+16,'Re',{anchor:'end'})+label(x+8,49,'Im');
    if(Math.hypot(ex-x,ey-y)>.1)s+=a(x,y,ex,ey,C.green,5);
    s+=a(x,y,x+L,y,C.blue,3.5)+a(x+L,y,ex,ey,C.purple,2);
    if(Math.hypot(ex-x,ey-y)<=.1)s+=c(x,y,4,C.green);
    s+=m(x+L/2,y+25,T`\frac12`,{color:C.blue,size:16})+m(644,47,T`\frac{e^{i\theta}}2`,{color:C.purple,size:15});
    s+=m(585,237,T`a_0=\frac{1+e^{i\theta}}2`,{color:C.green,size:19});
    s+=l(24,266,736,266,C.light);
    s+=m(194,291,T`P_0=\frac{1+\cos\theta}{2}`,{color:C.green,size:17})+m(566,291,T`P_1=\frac{1-\cos\theta}{2}`,{color:C.green,size:17});
    for(const [i,P] of [P0,P1].entries()){const xx=i?420:48;s+=r(xx,309,292,18,'#e5eee7')+r(xx,309,292*P,18,C.green)+m(xx+146,350,f(P),{size:18,color:C.green});}
    s+=m(380,384,T`\theta=${deg}^{\circ}\qquad P_0+P_1=1`,{size:17});
    return svg(400,'Ideal balanced two-path interferometer. Changing relative phase changes the detector probabilities while preserving total probability.',s);
  }
  function hamiltonian(){
    let s=title(380,25,'Five contributions, no explicit bond term');
    s+=l(26,44,734,44,C.light);
    const panels=[{x:26,w:348,kind:'kin'},{x:394,w:340,kind:'en'}];
    // Kinetic terms are operators on wavefunctions, not classical paths.
    s+=title(200,71,'Kinetic energy')+title(564,71,'Electron–nucleus attraction');
    const xs=Array.from({length:101},(_,i)=>i/100);
    s+=p(xs.map(t=>[50+130*t,127-24*Math.sin(2*Math.PI*t)*Math.sin(Math.PI*t)]),C.blue,2.6)+l(50,127,180,127,C.light,1,'3 3');
    s+=p(xs.map(t=>[221+130*t,127-24*Math.sin(2*Math.PI*t)*Math.sin(Math.PI*t)]),C.ochre,2.6)+l(221,127,351,127,C.light,1,'3 3');
    s+=label(115,165,'electron coordinate',{anchor:'middle',color:C.blue})+label(286,165,'nuclear coordinate',{anchor:'middle',color:C.ochre});
    s+=m(115,199,T`-\frac12\sum_i\nabla_i^2`,{size:17,color:C.blue})+m(286,199,T`-\sum_A\frac{\nabla_A^2}{2\mathcal M_A}`,{size:17,color:C.ochre,maxWidth:154});
    // A single illustrative configuration: two electrons and two nuclei.
    const n1=[479,137],n2=[649,137],e1=[530,96],e2=[598,163];
    for(const n of [n1,n2])for(const e of [e1,e2])s+=l(...n,...e,C.purple,2);
    function nucleus(q){return c(...q,13,'#faefda',C.ochre,2)+m(q[0],q[1],'+Z',{size:13,valign:'middle',color:C.ochre});}
    function electron(q){return c(...q,9,'#e5eef7',C.blue,2)+m(q[0],q[1],'-1',{size:11,valign:'middle',color:C.blue});}
    s+=nucleus(n1)+nucleus(n2)+electron(e1)+electron(e2);
    s+=m(564,199,T`-\sum_{i,A}\frac{Z_A}{|\mathbf r_i-\mathbf R_A|}`,{color:C.purple,size:18});
    s+=l(26,219,734,219,C.light)+l(380,52,380,391,C.light);
    s+=title(200,248,'Electron–electron repulsion')+title(564,248,'Nucleus–nucleus repulsion');
    const q1=[125,295],q2=[275,295],q3=[489,295],q4=[639,295];
    s+=l(...q1,...q2,C.purple,2)+l(...q3,...q4,C.purple,2)+electron(q1)+electron(q2)+nucleus(q3)+nucleus(q4);
    s+=a(112,295,76,295,C.rose,2)+a(288,295,324,295,C.rose,2)+a(473,295,437,295,C.rose,2)+a(655,295,691,295,C.rose,2);
    s+=m(200,349,T`+\sum_{i<j}\frac{1}{|\mathbf r_i-\mathbf r_j|}`,{color:C.purple,size:18})+m(564,349,T`+\sum_{A<B}\frac{Z_AZ_B}{|\mathbf R_A-\mathbf R_B|}`,{color:C.purple,size:18});
    s+=label(380,412,'Conceptual particle configuration; the curves illustrate spatial variation, not trajectories.',{anchor:'middle',size:12});
    return svg(430,'The two kinetic operators and three types of Coulomb interactions in the molecular Hamiltonian. The sample positions do not represent a measured molecular configuration.',s);
  }
  const mix=(a,b,t)=>'#'+a.slice(1).match(/../g).map((x,i)=>Math.round(parseInt(x,16)*(1-t)+parseInt(b.slice(1).match(/../g)[i],16)*t).toString(16).padStart(2,'0')).join('');
  const valColor=v=>mix('#ffffff',v<0?C.rose:C.blue,Math.min(1,Math.abs(v)*2));
  function matrix(x,y,arr,size=54,labels=['A','B'],highlight=false){let s='';for(let i=0;i<arr.length;i++){s+=label(x+(i+.5)*size,y-7,labels[i],{anchor:'middle',size:12})+label(x-8,y+(i+.5)*size+4,labels[i],{anchor:'end',size:12});for(let j=0;j<arr.length;j++){const v=arr[i][j];s+=r(x+j*size,y+i*size,size,size,valColor(v),C.light)+m(x+(j+.5)*size,y+(i+.5)*size,f(v),{size:16,valign:'middle',color:Math.abs(v)>.36?'#fff':C.ink});if(highlight&&i===j)s+=r(x+j*size+2,y+i*size+2,size-4,size-4,'none',C.green,2.3);}}return s;}
  function coherence(deg=0){const th=deg*Math.PI/180,re=.5*Math.cos(th),im=.5*Math.sin(th),energy=-Math.cos(th);let s=m(380,29,T`|\psi_\theta\rangle=\frac{|A\rangle+e^{i\theta}|B\rangle}{\sqrt2}`,{color:C.blue,size:20});
    s+=m(115,74,T`\operatorname{Re}\rho`,{size:18})+m(310,74,T`\operatorname{Im}\rho`,{size:18});
    s+=matrix(57,97,[[.5,re],[re,.5]],58,['A','B'],true)+matrix(252,97,[[0,-im],[im,0]],58,['A','B']);
    // Fixed energy curve and current parameter marker.
    const x=465,y=97,w=260,h=116,X=d=>x+w*d/360,Y=v=>y+h*(1-v)/2;
    s+=l(x,y,x,y+h,C.muted)+l(x,y+h,x+w,y+h,C.muted)+l(x,Y(0),x+w,Y(0),C.light,1,'4 4');
    for(const d of [0,90,180,270,360])s+=l(X(d),y+h,X(d),y+h+4,C.muted)+m(X(d),y+h+20,T`${d}^{\circ}`,{size:11,color:C.muted});
    for(const v of [-1,0,1])s+=label(x-9,Y(v)+4,String(v),{anchor:'end',size:12});
    s+=m(595,74,T`\langle H\rangle/\tau=-\cos\theta`,{color:C.ochre,size:17})+p(Array.from({length:181},(_,i)=>[X(2*i),Y(-Math.cos(2*i*Math.PI/180))]),C.ochre,2.6)+l(X(deg),y,X(deg),y+h,C.light,1,'4 3')+c(X(deg),Y(energy),4.5,'#fff',C.ochre,2);
    s+=m(595,264,T`\langle H\rangle/\tau=${f(energy)}`,{color:C.ochre,size:17});
    s+=label(115,243,'unchanged diagonal',{anchor:'middle',color:C.green})+m(115,267,T`p_A=p_B=\frac12`,{size:17,color:C.green});
    s+=label(310,243,'phase-dependent coherences',{anchor:'middle'})+m(310,267,T`\rho_{AB}=\frac12e^{-i\theta}`,{size:17,color:C.blue});
    const bx=258,by=288,bw=244;for(let i=0;i<48;i++)s+=r(bx+bw*i/48,by,bw/48+.15,9,valColor(-.5+i/47));
    s+=label(bx,by+24,'−0.5',{anchor:'middle',size:11})+label(bx+bw/2,by+24,'0',{anchor:'middle',size:11})+label(bx+bw,by+24,'0.5',{anchor:'middle',size:11});
    s+=m(380,345,T`\theta=${deg}^{\circ}\qquad\operatorname{Tr}(\rho)=1`,{size:17});
    return svg(363,'One-electron two-site density operator. The relative phase changes the off-diagonal entries and the energy, while site populations are fixed.',s);
  }
  function partialTrace(){
    let s=title(145,25,'Full density matrix')+m(145,55,T`\rho_{12}`,{color:C.blue,size:21})+title(502,25,'Trace over the second index');
    const x=45,y=92,d=50,basis=['AA','AB','BA','BB'];const full=[[.5,0,0,.5],[0,0,0,0],[0,0,0,0],[.5,0,0,.5]];
    s+=matrix(x,y,full,d,basis,false);
    const colors=[C.green,C.purple];for(let j=0;j<2;j++)for(let i=0;i<2;i++)for(let k=0;k<2;k++){const rr=2*i+j,cc=2*k+j;s+=r(x+cc*d+2,y+rr*d+2,d-4,d-4,'none',colors[j],2.5);}
    s+=a(262,151,322,112,C.green,1.8)+a(262,231,322,252,C.purple,1.8);
    s+=m(396,66,T`j=A`,{color:C.green,size:18})+matrix(344,88,[[.5,0],[0,0]],52)+m(396,228,T`j=B`,{color:C.purple,size:18})+matrix(344,250,[[0,0],[0,.5]],52);
    s+=a(457,138,553,202,C.green,1.6)+a(457,302,553,224,C.purple,1.6)+m(515,210,'+',{size:24});
    s+=m(634,153,T`\rho_1`,{size:20,color:C.green})+matrix(576,174,[[.5,0],[0,.5]],58,['A','B'],true);
    s+=m(380,396,T`(\rho_1)_{ik}=\sum_{j\in\{A,B\}}(\rho_{12})_{ij,kj}`,{size:19,color:C.green,maxWidth:680});
    s+=label(145,319,'Unselected cross-index coherence',{anchor:'middle',size:11})+label(145,335,'is not retained in this reduction.',{anchor:'middle',size:11});
    return svg(420,'Exact partial trace of the normalized two-degree-of-freedom state (AA + BB)/sqrt(2). Sum the two same-second-index submatrices to obtain the reduced matrix.',s);
  }
  function hierarchy(){
    let s=title(380,24,'One state, different levels of retained information');
    s+=m(380,61,T`|\Psi\rangle`,{size:25,color:C.blue})+label(380,82,'many-electron quantum state',{anchor:'middle'});
    s+=a(380,89,380,119,C.muted)+m(380,151,T`\hat\rho=|\Psi\rangle\langle\Psi|`,{size:23,color:C.blue})+label(380,171,'full density operator (trace 1)',{anchor:'middle'});
    s+=a(353,183,198,233,C.purple)+a(407,183,562,233,C.purple);
    s+=m(247,201,T`N\operatorname{Tr}_{2,\ldots,N}`,{size:14,color:C.purple})+m(516,201,T`N(N-1)\operatorname{Tr}_{3,\ldots,N}`,{size:14,color:C.purple,maxWidth:219});
    s+=m(189,263,T`\gamma(x,x')`,{size:24,color:C.blue})+m(571,263,T`\Gamma(x_1,x_2;x'_1,x'_2)`,{size:23,color:C.blue,maxWidth:303});
    s+=label(189,286,'1-RDM · one-particle observables',{anchor:'middle'})+label(571,286,'2-RDM · two-particle observables',{anchor:'middle'});
    s+=a(189,295,189,338,C.muted)+a(571,295,571,338,C.muted);
    s+=label(203,321,'diagonal + spin sum',{size:11})+label(585,321,'diagonal + spin sum',{size:11});
    s+=m(189,369,T`n(\mathbf r)`,{size:24,color:C.green})+m(571,369,T`n_2(\mathbf r,\mathbf r')`,{size:24,color:C.green});
    s+=label(189,393,'local one-electron density',{anchor:'middle'})+label(571,393,'local ordered pair density',{anchor:'middle'});
    s+=m(189,422,T`\int n=N`,{size:16,color:C.green})+m(571,422,T`\iint n_2=N(N-1)`,{size:16,color:C.green});
    s+=l(26,445,734,445,C.light);
    s+=m(380,476,T`U_0(\mathbf R)=T_e[\gamma]+V_{en}[n;\mathbf R]+V_{ee}[n_2]+V_{nn}(\mathbf R)`,{size:19,color:C.ochre,maxWidth:700});
    return svg(496,'Information reductions from the many-electron state: full density operator to one- and two-particle reduced matrices, then spin-summed diagonals. The fixed-geometry ground-state energy is accessible from these quantities.',s);
  }
  const specs={
    'interference-v3':{render:interference,initial:0,min:0,max:360,step:5,format:v=>v+'°'},
    'hamiltonian-v3':{render:hamiltonian},
    'coherence-v3':{render:coherence,initial:0,min:0,max:360,step:5,format:v=>v+'°'},
    'partial-trace-v3':{render:partialTrace},
    'hierarchy-v3':{render:hierarchy}
  };
  function selfTest(){for(let d=0;d<=360;d+=5){const [p0,p1]=prob(d);if(Math.abs(p0+p1-1)>1e-12||Math.min(p0,p1)<0||Math.max(p0,p1)>1)throw Error('Probability normalization');}if(prob(0)[0]!==1||prob(180)[0]!==0)throw Error('Interference endpoints');for(const [name,spec] of Object.entries(specs)){for(const v of spec.initial===undefined?[undefined]:[0,90,180,270,360]){const image=spec.render(v);if(!image.startsWith('<svg')||!image.includes('class="sf-math"')||/NaN|Infinity|data-mml-node="merror"/.test(image))throw Error('Invalid figure: '+name);}}return true;}
  return {specs,selfTest};
}
if(typeof module!=='undefined'&&module.exports){
 const SF=require('./scientific-figure.js'), models=makeQMv3(SF.create({typeset:SF.nodeTypesetter()}));module.exports=models;
 if(require.main===module){const fs=require('node:fs'),path=require('node:path'),dir=path.resolve(__dirname,'../../images/notes/quantum-mechanics-v3'),write=process.argv.includes('--write');models.selfTest();if(write)fs.mkdirSync(dir,{recursive:true});for(const [id,spec] of Object.entries(models.specs)){const file=path.join(dir,id+'.svg'),value=spec.render(spec.initial);if(write)fs.writeFileSync(file,value);else if(fs.readFileSync(file,'utf8')!==value)throw Error('Stale fallback: '+id);}console.log('Five new mathematical SVGs verified.');}
}else if(typeof document!=='undefined'){ScientificFigure.browserRenderer().then(draw=>ScientificFigure.mountAll(makeQMv3(draw).specs)).catch(error=>console.warn('Static figures remain available.',error));}
