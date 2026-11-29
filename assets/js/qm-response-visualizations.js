/* Part IV: mathematics-driven static and interactive scientific figures.
 * All state comparisons are static parameter sweeps, never electron trajectories.
 * Uses the site's pinned ScientificFigure / MathJax renderer (3.2.1).
 */
function makeResponseVisuals(draw) {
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
  const psi0=x=>Math.PI**(-.25)*Math.exp(-x*x/2), psi1=x=>Math.SQRT2*x*psi0(x), n0=x=>psi0(x)**2, trans=x=>psi0(x)*psi1(x);
  const pop=u=>.5+u/(2*Math.sqrt(u*u+4));
  const pol=(x,f)=>n0(x+f), lin=(x,f)=>-2*f*x*n0(x);
  const integrate=(fn,a=-8,b=8,n=1600)=>{const h=(b-a)/n;let s=(fn(a)+fn(b))/2;for(let i=1;i<n;i++)s+=fn(a+i*h);return s*h};
  function field(){
    let s=title(380,25,'A uniform electric field and the electron');
    s+=m(380,53,T`\mathbf E=E\,\hat{\mathbf x},\quad E>0`,{color:C.ochre,size:17});
    // Spatial axis and force arrows; no trajectory is implied.
    s+=arrow(94,109,666,109,C.light,1.3)+m(679,114,T`x`,{size:15});
    for(const x of [145,275,405,535])s+=arrow(x,79,x+80,79,C.ochre,2.1);
    s+=circ(380,109,13,'#e7eff7',C.blue,2)+m(380,109,T`-e`,{size:14,color:C.blue,valign:'middle'});
    s+=arrow(361,109,247,109,C.blue,3)+m(302,137,T`\mathbf F_e=-e\mathbf E`,{color:C.blue,size:16});
    s+=line(28,151,732,151);
    const a=axes(95,182,575,97,-2,2,-2,2,[-2,-1,0,1,2],[-2,0,2],'',T`\phi\,/\,E`);
    const b=axes(95,345,575,97,-2,2,-2,2,[-2,-1,0,1,2],[-2,0,2],T`x`,T`v\,/\,(eE)`);
    s+=a.s+path(a.curve(x=>-x),C.ochre,3)+m(490,202,T`\phi(x)=-Ex`,{color:C.ochre,size:17});
    s+=label(96,321,'Electric potential decreases along the field.',{color:C.ochre,size:14});
    s+=b.s+path(b.curve(x=>x),C.blue,3)+m(263,365,T`v(x)=eEx`,{color:C.blue,size:17});
    s+=label(96,498,'Electron potential energy increases along the field.',{color:C.blue,size:14});
    return svg(518,'Uniform positive electric field. The electric potential slopes downward while the electron potential energy slopes upward; the electron force points left.',s);
  }
  function sites(u=.2){
    const na=pop(u),nb=1-na;
    let s=title(174,25,'Ground state at the selected potential')+title(542,25,'Exact versus first order');
    // Site-energy reference: common fixed scale for both sites.
    const yy=v=>135-v*12;
    s+=label(22,53,'Site energies (in units of t)');
    s+=line(40,yy(0),300,yy(0),C.light,1,'4 4');
    for(const [x,v,name] of [[99,-u,'A'],[244,0,'B']]){
      s+=line(x-42,yy(v),x+42,yy(v),C.ochre,3)+label(x,yy(v)-9,name,{anchor:'middle',size:14,color:C.ochre});
    }
    s+=m(172,216,T`\delta v_A/t=${f(-u)},\quad\delta v_B=0`,{size:15,color:C.ochre,maxWidth:296});
    s+=label(23,244,'Site occupation (one electron)');
    for(const [x,p,name] of [[99,na,'A'],[244,nb,'B']]){
      s+=rect(x-38,262,76,91,'#edf3ee')+rect(x-38,353-91*p,76,91*p,C.green)+line(x-38,353-45.5,x+38,353-45.5,'#fff',1.1,'4 3')+label(x,375,name,{anchor:'middle',size:14})+m(x,395,f(p,3),{color:C.green,size:17});
    }
    s+=m(172,423,T`n_A+n_B=1`,{size:16,color:C.green});
    const p=axes(374,62,350,290,-4,4,-.55,1.55,[-4,-2,0,2,4],[-.5,0,.5,1,1.5],T`u/t`,T`n_A,\ n_B`);
    s+=p.s+rect(p.X(-.5),p.Y(1.55),p.X(.5)-p.X(-.5),290,'#eef4ec')+line(p.X(-4),p.Y(0),p.X(4),p.Y(0),C.light,1,'3 4')+line(p.X(-4),p.Y(1),p.X(4),p.Y(1),C.light,1,'3 4');
    s+=path(p.curve(pop),C.green,2.8)+path(p.curve(x=>1-pop(x)),C.blue,2.8)+path(p.curve(x=>.5+x/4),C.green,1.6,'6 4')+path(p.curve(x=>.5-x/4),C.blue,1.6,'6 4');
    s+=line(p.X(u),p.Y(-.55),p.X(u),p.Y(1.55),C.purple,1.5,'4 4')+circ(p.X(u),p.Y(na),5,'#fff',C.green,2.5)+circ(p.X(u),p.Y(nb),5,'#fff',C.blue,2.5);
    s+=m(716,p.Y(pop(4))-12,T`n_A`,{color:C.green,size:15,anchor:'end'})+m(716,p.Y(1-pop(4))+20,T`n_B`,{color:C.blue,size:15,anchor:'end'});
    s+=legend(388,409,'exact',C.green)+legend(484,409,'linear tangent',C.green,'6 4');
    s+=m(550,435,T`n_A^{\rm lin}=${f(.5+u/4,4)},\quad n_A^{\rm exact}=${f(na,4)}`,{size:16,maxWidth:350});
    s+=label(550,455,'Shaded region: small perturbations',{anchor:'middle',size:12});
    return svg(471,'Ground-state occupations versus the site-A potential lowering, with exact curves and linear tangents. The linear formula can leave the physical interval for strong perturbations.',s);
  }
  function mixing(){
    let s=title(380,26,'Two ingredients control each basis coefficient');
    s+=label(24,55,'Illustrative real matrix elements and gaps (common energy unit)',{size:13});
    s+=title(136,89,'Reference eigenstates')+title(354,89,'Perturbation coupling')+title(612,89,'First-order coefficient');
    const levels=[{m:3,g:3,v:-.24},{m:2,g:2,v:0},{m:1,g:1,v:.12}];
    const gy=320,dy=66;
    s+=arrow(49,gy+8,49,104,C.muted,1.1)+m(48,101,T`E`,{size:15});
    s+=line(72,gy,191,gy,C.blue,3)+m(127,gy+24,T`|\Psi_0\rangle`,{color:C.blue,size:18})+m(219,gy+4,T`E_0`,{anchor:'start',size:14});
    for(const q of levels){const y=gy-dy*q.g,coef=-q.v/q.g;s+=line(72,y,191,y,C.blue,2.6)+m(130,y-10,T`|\Psi_${q.m}\rangle`,{color:C.blue,size:17});
      s+=m(206,y+4,T`\Delta E_${q.m}=${q.g}`,{size:14,anchor:'start'});
      s+=m(374,y+4,T`V_{${q.m}0}=${f(q.v)}`,{color:C.purple,size:17});
      s+=arrow(450,y,504,y,C.light,1.3);
      s+=line(610,y-13,610,y+13,C.light,1.4);
      const len=coef*550;if(coef!==0)s+=rect(Math.min(610,610+len),y-7,Math.abs(len),14,coef>0?C.blue:C.rose);else s+=circ(610,y,3,C.muted);
      s+=m(726,y+4,T`c_${q.m}=${f(coef)}`,{size:15,anchor:'end',color:coef<0?C.rose:coef>0?C.blue:C.muted});
    }
    s+=line(27,365,733,365);
    s+=m(380,394,T`c_m=-\frac{V_{m0}}{\Delta E_m}`,{color:C.purple,size:22});
    s+=m(380,432,T`|\Psi(\lambda)\rangle\approx|\Psi_0\rangle+\lambda\left(-0.12|\Psi_1\rangle+0.08|\Psi_3\rangle\right)`,{color:C.blue,size:19,maxWidth:700});
    s+=label(380,458,'The old excited states are basis directions, not populated levels of the new Hamiltonian.',{anchor:'middle',size:13});
    return svg(478,'Illustrative first-order coefficients determined by signed perturbation matrix elements divided by negative energy gaps. A symmetry-forbidden matrix element is zero despite a finite gap.',s);
  }
  function transition(){
    let s=title(380,25,'An off-diagonal density can be nonzero locally');
    const a=axes(56,76,286,135,-4,4,-.8,.8,[-4,-2,0,2,4],[-.75,0,.75],T`x`,T`\psi_0(x)`);
    const b=axes(420,76,286,135,-4,4,-.8,.8,[-4,-2,0,2,4],[-.75,0,.75],T`x`,T`\psi_1(x)`);
    s+=m(199,47,T`\psi_0=\pi^{-1/4}e^{-x^2/2}`,{color:C.blue,size:16})+m(563,47,T`\psi_1=\sqrt2\,x\psi_0`,{color:C.blue,size:16});
    s+=a.s+path(a.curve(psi0),C.blue)+b.s+signedArea(b,psi1,C.blue,C.rose)+path(b.curve(psi1),C.blue);
    s+=arrow(199,256,310,287,C.muted)+arrow(563,256,450,287,C.muted)+label(380,273,'multiply',{anchor:'middle'});
    const p=axes(178,332,404,126,-4,4,-.4,.4,[-4,-2,0,2,4],[-.4,0,.4],T`x`,T`T_1(x)`);
    s+=m(380,310,T`T_1=\psi_0\psi_1=\sqrt2\,x|\psi_0|^2`,{color:C.purple,size:19})+p.s+signedArea(p,trans)+path(p.curve(trans),C.purple,2.6);
    s+=label(248,p.Y(-.25)+7,'negative',{color:C.rose,anchor:'middle'})+label(512,p.Y(.25)-8,'positive',{color:C.purple,anchor:'middle'});
    s+=m(380,518,T`\int_{-\infty}^{\infty}T_1(x)\,dx=0`,{size:20,color:C.purple});
    return svg(536,'Normalized oscillator ground and first excited wavefunctions, with their signed product. The nonzero lobes of the transition density integrate to zero.',s);
  }
  function coupling(){
    const odd=x=>.5*x,even=x=>.25*x*x;
    let s=title(195,24,'Odd perturbation: allowed')+title(565,24,'Even perturbation: forbidden for state 1');
    for(const [j,v] of [odd,even].entries()){
      const xx=j?418:48, center=xx+145;
      const a=axes(xx,64,290,90,-3,3,-.4,.4,[],[-.4,0,.4],'',T`T_1(x)`);
      const b=axes(xx,190,290,105,-3,3,-2.5,2.5,[],[-2,0,2],'',T`\delta v(x)`);
      const p=axes(xx,331,290,106,-3,3,-.23,.23,[-3,0,3],[-.2,0,.2],T`x`,T`T_1(x)\delta v(x)`);
      s+=a.s+signedArea(a,trans)+path(a.curve(trans),C.purple,2.3)+b.s+path(b.curve(v),C.ochre,2.6)+p.s+signedArea(p,x=>trans(x)*v(x),C.purple,C.rose)+path(p.curve(x=>trans(x)*v(x)),C.purple,2.3);
      s+=m(center+70,183,j?T`x^2/4`:T`x/2`,{size:15,color:C.ochre});
      s+=m(center,490,j?T`V_{10}=\int T_1\delta v\,dx=0`:T`V_{10}=\int T_1\delta v\,dx=\frac{1}{2\sqrt2}`,{color:C.purple,size:17,maxWidth:318});
      s+=label(center,518,j?'Opposite signs cancel exactly.':'Both lobes contribute with the same sign.',{anchor:'middle',size:12});
    }
    s+=line(380,46,380,525,C.light,1);
    return svg(537,'Odd and even perturbations of a harmonic oscillator, compared on identical axes. The odd transition density couples to the odd potential, while the integral with an even potential vanishes for this state.',s);
  }
  // Normalized Hermite functions; energies relative to the ground are m.
  const M=12;
  function transVector(x){let a=psi0(x),b=psi1(x);const out=[a*b];for(let j=1;j<M;j++){const c=Math.sqrt(2/(j+1))*x*b-Math.sqrt(j/(j+1))*a;out.push(psi0(x)*c);a=b;b=c}return out;}
  const kernel=(a,b)=>-2*a.reduce((s,v,j)=>s+v*b[j]/(j+1),0);
  const perturb=(x,c)=>-.10*Math.exp(-.5*((x-c)/.42)**2);
  // Precomputed quadrature basis, with fixed quadrature and fixed color scale.
  const qx=seq(-8,8,801),dh=16/800,qT=qx.map(transVector);
  function coeff(center){return Array.from({length:M},(_,j)=>qT.reduce((sum,t,i)=>sum+t[j]*perturb(qx[i],center)*(i===0||i===qx.length-1?.5:1),0)*dh)}
  const response=(x,c)=>kernel(transVector(x),c);
  const rgb=h=>h.match(/[\da-f]{2}/gi).map(v=>parseInt(v,16));
  const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
  const signedColor=(v,max)=>mix('#ffffff',v<0?C.rose:C.purple,Math.min(1,Math.abs(v)/max));
  function heatmap(x,y,w,h){const N=66,ds=6/N,ts=seq(-3+ds/2,3-ds/2,N).map(transVector),map=new Map();let max=0;
    for(let i=0;i<N;i++)for(let j=0;j<N;j++)max=Math.max(max,Math.abs(kernel(ts[j],ts[i])));
    // round the fixed scale upward so no value is clipped
    max=Math.ceil(max*10)/10;
    for(let row=0;row<N;row++)for(let col=0;col<N;col++){const val=kernel(ts[N-1-row],ts[col]),bin=Math.round(36*val/max);if(bin===0)continue;const colr=signedColor(bin/36,1),dx=w/N,dy=h/N;const p=`M${(x+col*dx).toFixed(2)},${(y+row*dy).toFixed(2)}h${(dx+.03).toFixed(2)}v${(dy+.03).toFixed(2)}h-${(dx+.03).toFixed(2)}Z`;map.set(colr,(map.get(colr)||'')+p)}
    let s=rect(x,y,w,h,'#fff')+[...map].map(([col,d])=>`<path fill="${col}" d="${d}"/>`).join('')+rect(x,y,w,h,'none',C.light);
    for(const k of [-3,0,3]){s+=label(x+(k+3)*w/6,y+h+17,tick(k),{anchor:'middle',size:12})+label(x-8,y+(3-k)*h/6+4,tick(k),{anchor:'end',size:12})}
    for(let i=0;i<60;i++)s+=rect(x+i*w/60,y+h+54,w/60+.1,10,signedColor((2*i/59-1)*max,max));
    s+=label(x,y+h+80,tick(-max),{size:12})+label(x+w/2,y+h+80,'0',{size:12,anchor:'middle'})+label(x+w,y+h+80,tick(max),{size:12,anchor:'end'});
    return {s,max};
  }
  const heat=heatmap(59,76,277,277);
  function nonlocal(center=-1){const c=coeff(center),fn=x=>response(x,c);
    let s=title(197,25,'Two positions, one response kernel')+title(555,25,'A localized potential change');
    s+=m(197,52,T`\chi_{12}(x,x')=-2\sum_{m=1}^{12}\frac{T_m(x)T_m(x')}{m}`,{color:C.purple,size:16,maxWidth:343});
    s+=heat.s+m(338,389,T`x'`,{size:16,color:C.muted})+m(45,63,T`x`,{size:16,color:C.muted});
    const xc=59+(center+3)*277/6;s+=line(xc,76,xc,353,C.ochre,2.3,'5 3');
    s+=m(197,450,T`x'_{\rm center}=${f(center,1)}`,{size:15,color:C.ochre});
    const a=axes(414,78,309,112,-3,3,-.12,.02,[-3,0,3],[-.1,0],T`x'`,T`\delta v(x')`);
    const b=axes(414,270,309,127,-3,3,-.055,.055,[-3,0,3],[-.05,0,.05],T`x`,T`\delta n(x)`);
    s+=a.s+path(a.curve(x=>perturb(x,center)),C.ochre,2.7)+line(a.X(center),a.Y(-.12),a.X(center),a.Y(.02),C.ochre,1,'4 4');
    s+=m(570,247,T`\delta n(x)=\int\chi_{12}(x,x')\,\delta v(x')\,dx'`,{size:16,color:C.green,maxWidth:340});
    s+=b.s+signedArea(b,fn,C.green,C.rose)+path(b.curve(fn),C.green,2.6);
    s+=label(568,456,'Gain and loss extend beyond the center of the input.',{anchor:'middle',size:12});
    s+=m(380,488,T`\int \delta n(x)\,dx=0`,{size:18,color:C.green})+label(380,509,'12 excited-state terms; oscillator units; fixed Gaussian depth and width.',{anchor:'middle',size:12});
    return svg(526,'Truncated harmonic-oscillator static response kernel and its action on a localized Gaussian potential. Moving the input center changes the density pattern everywhere while conserving the electron number.',s);
  }
  function matrix(){
    let s=title(380,24,'The response is a matrix, not a local scalar');
    s+=title(136,56,'Input site')+title(493,56,'Two example inputs and outputs');
    const x=65,y=87,w=78;
    ['A','B'].forEach((v,i)=>{s+=label(x+(i+.5)*w,y-9,v,{anchor:'middle'})+label(x-13,y+(i+.5)*w+5,v,{anchor:'end'})});
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){const sign=i===j?-1:1;s+=rect(x+j*w,y+i*w,w,w,sign<0?'#f1c8ce':'#d9cbe8','#fff',2)+m(x+(j+.5)*w,y+(i+.5)*w+6,sign<0?'-1':'+1',{size:25,color:sign<0?'#8f3f4d':'#62408a'});}
    s+=label(24,165,'Output',{size:11,anchor:'middle'})+m(143,272,T`4t\,\boldsymbol\chi`,{size:19,color:C.purple});
    s+=m(493,84,T`\delta\mathbf n=\boldsymbol\chi\,\delta\mathbf v`,{size:20,color:C.green});
    const panels=[{y:129,name:'Lower site A only',input:T`\begin{pmatrix}-u\\0\end{pmatrix}`,output:T`\frac{u}{4t}\begin{pmatrix}1\\-1\end{pmatrix}`,note:'Gain at A and loss at B.'},{y:266,name:'Shift both sites equally',input:T`\begin{pmatrix}u\\u\end{pmatrix}`,output:T`\begin{pmatrix}0\\0\end{pmatrix}`,note:'No density change.'}];
    for(const p of panels){s+=label(284,p.y-20,p.name,{size:15,bold:true,color:C.ink});s+=m(365,p.y+25,p.input,{color:C.ochre,size:23,valign:'middle'})+arrow(418,p.y+25,478,p.y+25,C.purple,2)+m(586,p.y+25,p.output,{size:23,color:C.green,valign:'middle'});s+=label(493,p.y+74,p.note,{anchor:'middle'});}
    s+=line(270,226,732,226);
    s+=m(136,320,T`\boldsymbol\chi\begin{pmatrix}1\\1\end{pmatrix}=0`,{color:C.purple,size:17,maxWidth:235});
    s+=line(27,366,733,366)+m(380,397,T`\delta n_A+\delta n_B=0`,{color:C.green,size:21});
    s+=label(380,420,'Zero row and column sums; positive off-diagonals are allowed.',{anchor:'middle',size:13});
    return svg(438,'Exact two-site static response matrix. A local perturbation redistributes occupation between sites, whereas a constant energy shift is a null direction.',s);
  }
  function oscillator(fv=.35){const exact=x=>pol(x,fv)-n0(x),approx=x=>lin(x,fv);
    let s=title(380,25,'Polarization of a confined electron')+m(380,53,T`n_f(x)=\pi^{-1/2}e^{-(x+f)^2}`,{size:20,color:C.green});
    const p=axes(84,84,594,165,-4,4,0,.62,[-4,-2,0,2,4],[0,.3,.6],T`x`,T`n(x)`);
    s+=p.s+path(p.curve(n0),C.muted,2,'6 4')+path(p.curve(x=>pol(x,fv)),C.green,2.8)+line(p.X(0),p.Y(0),p.X(0),p.Y(n0(0)),C.light,1,'3 3')+line(p.X(-fv),p.Y(0),p.X(-fv),p.Y(n0(0)),C.green,1.2,'4 3');
    s+=circ(p.X(-fv),p.Y(n0(0)),4,'#fff',C.green,2)+m(p.X(-fv),p.Y(n0(0))-11,T`-f`,{size:15,color:C.green});
    if(Math.abs(fv)>.02)s+=arrow(p.X(0),p.Y(.10),p.X(-fv),p.Y(.10),C.green,1.8);
    s+=legend(90,297,'zero field',C.muted,'6 4')+legend(238,297,'exact displaced density',C.green);
    const b=axes(84,348,594,172,-4,4,-.54,.54,[-4,-2,0,2,4],[-.5,0,.5],T`x`,T`\delta n(x)`);
    s+=b.s+signedArea(b,exact,C.green,C.rose)+path(b.curve(exact),C.green,2.7)+path(b.curve(approx),C.purple,2,'6 4');
    s+=legend(90,568,'exact change',C.green)+legend(240,568,'linear approximation',C.purple,'6 4')+rect(456,558,12,12,'#d7e9d9')+label(473,568,'gain',{color:C.green,size:12})+rect(514,558,12,12,'#f3d9dd')+label(531,568,'loss',{color:C.rose,size:12});
    s+=m(380,609,T`f=${f(fv)}\qquad\delta\mu=f=${f(fv)}\qquad\Delta E=-f^2/2=${f(-fv*fv/2,3)}`,{color:C.ochre,size:18,maxWidth:690});
    s+=label(380,635,'Each frame is a different static ground state (oscillator units).',{anchor:'middle',size:13});
    return svg(651,'Exact and linear density responses of a harmonic oscillator to a uniform field. The normalized density shifts by minus f, induced dipole is f, and energy change is minus f squared over two.',s);
  }
  const specs={
    'field-and-potential':{render:field},
    'two-site-response':{render:sites,initial:.2,min:-4,max:4,step:.1,format:v=>f(v,1)},
    'state-mixing':{render:mixing},
    'transition-density':{render:transition},
    'spatial-coupling':{render:coupling},
    'nonlocal-response-kernel':{render:nonlocal,initial:-1,min:-2,max:2,step:.1,format:v=>f(v,1)},
    'response-matrix':{render:matrix},
    'oscillator-polarization':{render:oscillator,initial:.35,min:-1,max:1,step:.05,format:v=>f(v,2)}
  };
  function selfTest(){const ok=(b,m)=>{if(!b)throw Error(m)};
    for(const u of seq(-4,4,41)){ok(pop(u)>0&&pop(u)<1,'occupation range');ok(Math.abs(pop(-u)+pop(u)-1)<1e-12,'occupation symmetry')}
    ok(Math.abs((pop(.00001)-pop(-.00001))/.00002-.25)<1e-9,'weak derivative');
    ok(Math.abs(integrate(trans))<1e-10,'transition orthogonality');ok(Math.abs(integrate(x=>psi0(x)**2)-1)<1e-10,'ground norm');ok(Math.abs(integrate(x=>psi1(x)**2)-1)<1e-10,'excited norm');
    ok(Math.abs(integrate(x=>trans(x)*x/2)-1/(2*Math.SQRT2))<1e-10,'odd overlap');ok(Math.abs(integrate(x=>trans(x)*x*x/4))<1e-10,'even overlap');
    for(let j=0;j<M;j++)ok(Math.abs(integrate(x=>transVector(x)[j]))<1e-8,'zero integral mode '+j);
    for(const center of seq(-2,2,9)){const c=coeff(center);ok(Math.abs(integrate(x=>response(x,c)))<1e-9,'charge conservation');ok(integrate(x=>response(x,c)*perturb(x,center))<=1e-12,'negative semidefinite');ok(Math.max(...seq(-3,3,201).map(x=>Math.abs(response(x,c))))<.055,'kernel plot limits');}
    for(const v of [-1,-.35,0,.35,1]){ok(Math.abs(integrate(x=>pol(x,v))-1)<1e-10,'shifted norm');ok(Math.abs(integrate(x=>pol(x,v)*x)+v)<1e-10,'dipole');ok(Math.abs(integrate(x=>lin(x,v)))<1e-10,'linear integral');ok(Math.max(...seq(-4,4,201).map(x=>Math.abs(lin(x,v))))<.54,'linear plot bounds');}
    for(const [id,s] of Object.entries(specs)){for(const v of s.initial===undefined?[undefined]:[s.min,s.initial,s.max]){const out=s.render(v);ok(out.startsWith('<svg')&&out.includes('class="sf-math"')&&!/NaN|Infinity|data-mml-node="merror"|data-mjx-error/.test(out),'Invalid SVG '+id)}}
    return true;
  }
  return {specs,selfTest};
}
if(typeof module!=='undefined'&&module.exports){
  const SF=require('./scientific-figure.js');const figures=makeResponseVisuals(SF.create({typeset:SF.nodeTypesetter()}));module.exports=figures;
  if(require.main===module){const fs=require('node:fs'),p=require('node:path'),dir=p.resolve(__dirname,'../../images/notes/electric-fields-and-electronic-response');const write=process.argv.includes('--write');figures.selfTest();if(write)fs.mkdirSync(dir,{recursive:true});for(const [id,s] of Object.entries(figures.specs)){const filename=p.join(dir,id+'.svg'),image=s.render(s.initial);if(write)fs.writeFileSync(filename,image);else if(fs.readFileSync(filename,'utf8')!==image)throw Error('Stale SVG '+id);}console.log('Eight SVGs and all analytical response checks passed.');}
}else if(typeof document!=='undefined'){ScientificFigure.browserRenderer().then(draw=>ScientificFigure.mountAll(makeResponseVisuals(draw).specs)).catch(error=>console.warn('Static figures remain available.',error));}
