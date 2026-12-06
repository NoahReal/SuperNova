(function(){
/* ===== Mind maps: connected concepts with gated checks ===== */
const CW=200,RH=96,NW=180,NH=54,PX=24,PY=24;
const st=()=>{P.mm=P.mm||{};return P.mm};
const prog=(m)=>{const s=st();s[m]=s[m]||{};return s[m]};
const mastered=(m,id)=>!!(prog(m)[id]&&prog(m)[id].ok);
const byId=m=>{const o={};MMDATA[m].nodes.forEach(n=>o[n.id]=n);return o};
const kids=(m,id)=>MMDATA[m].nodes.filter(n=>n.pre.includes(id));
const state=(m,n)=>mastered(m,n.id)?'done':n.pre.every(p=>mastered(m,p))?'open':'locked';
window.mmState=state;
let XL=null;function xlIndex(){if(XL)return XL;XL={};const add=(m,id,m2,id2)=>{const k=m+'.'+id;XL[k]=XL[k]||[];if(!XL[k].some(x=>x[0]===m2&&x[1]===id2))XL[k].push([m2,id2])};
 Object.keys(MMDATA).forEach(m=>MMDATA[m].nodes.forEach(n=>(n.xl||[]).forEach(([m2,id2])=>{if(MMDATA[m2]&&MMDATA[m2].nodes.find(x=>x.id===id2)){add(m,n.id,m2,id2);add(m2,id2,m,n.id)}})));return XL}
window.mmXL=xlIndex;
const xchip=(m2,id2)=>{const n=MMDATA[m2].nodes.find(x=>x.id===id2);return `<button class="mmchip x" onclick="go('mmnode',{m:'${m2}',n:'${id2}'})"><span>${esc(MMDATA[m2].name)}</span>${esc(n.t)}</button>`};
const LAY={};
function layout(m){if(LAY[m])return LAY[m];const ns=MMDATA[m].nodes,B=byId(m),dep={};
 const d=id=>dep[id]!=null?dep[id]:(dep[id]=B[id].pre.length?1+Math.max(...B[id].pre.map(d)):0);ns.forEach(n=>d(n.id));
 const cols=[];ns.forEach(n=>{(cols[dep[n.id]]=cols[dep[n.id]]||[]).push(n.id)});
 const row={};cols[0].forEach((id,i)=>row[id]=i);
 for(let pass=0;pass<4;pass++)for(let c=1;c<cols.length;c++){cols[c].sort((a,b)=>{const av=x=>B[x].pre.reduce((s,p)=>s+(row[p]??0),0)/B[x].pre.length;return av(a)-av(b)});cols[c].forEach((id,i)=>row[id]=i)}
 for(let pass=0;pass<3;pass++)for(let c=cols.length-2;c>=0;c--){cols[c].sort((a,b)=>{const av=x=>{const ks=ns.filter(n=>n.pre.includes(x));return ks.length?ks.reduce((s,k)=>s+row[k.id],0)/ks.length:row[x]};return av(a)-av(b)});cols[c].forEach((id,i)=>row[id]=i)}
 const maxR=Math.max(...cols.map(c=>c.length)),pos={};
 cols.forEach((c,ci)=>{const off=(maxR-c.length)/2;c.forEach((id,i)=>pos[id]={x:PX+(off+i)*CW,y:PY+ci*RH})});
 return LAY[m]={pos,W:PX*2+(maxR-1)*CW+NW,H:PY*2+(cols.length-1)*RH+NH}}
let MV={z:null,hover:null};
function wrap(t,w){if(t.length<=w)return[t];const ws=t.split(' ');let a='',b='';for(const x of ws){if(!b&&(a+' '+x).trim().length<=w)a=(a+' '+x).trim();else b=(b+' '+x).trim()}if(b.length>w+2)b=b.slice(0,w)+'…';return[a,b]}
function mapSVG(m){const L=layout(m),B=byId(m),ns=MMDATA[m].nodes;let e='',g='';
 const anc=new Set(),desc=new Set();if(MV.hover){const up=id=>B[id].pre.forEach(p=>{if(!anc.has(p)){anc.add(p);up(p)}});up(MV.hover);const dn=id=>kids(m,id).forEach(k=>{if(!desc.has(k.id)){desc.add(k.id);dn(k.id)}});dn(MV.hover)}
 ns.forEach(n=>n.pre.forEach(p=>{const a=L.pos[p],b=L.pos[n.id];const x1=a.x+NW/2,y1=a.y+NH,x2=b.x+NW/2,y2=b.y,my=(y1+y2)/2;
  const hot=MV.hover&&((anc.has(p)||p===MV.hover)&&(anc.has(n.id)||n.id===MV.hover)||(desc.has(n.id)&&(desc.has(p)||p===MV.hover)));
  const done=mastered(m,p);e+=`<path d="M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}" fill="none" stroke="${hot?'var(--fam,#7c3aed)':done?'#16a34a':'currentColor'}" stroke-opacity="${hot?1:done?.55:.18}" stroke-width="${hot?3:2}"/>`}));
 ns.forEach(n=>{const p=L.pos[n.id],s=state(m,n),dim=MV.hover&&MV.hover!==n.id&&!anc.has(n.id)&&!desc.has(n.id);
  const title=wrap(n.t,22);
  g+=`<g class="mmn ${s}" transform="translate(${p.x},${p.y})" opacity="${dim?.3:1}" onclick="go('mmnode',{m:'${m}',n:'${n.id}'})" onmouseenter="mmHover('${n.id}')" onmouseleave="mmHover(null)"><rect width="${NW}" height="${NH}" rx="12"/>${s==='done'?`<circle cx="${NW-14}" cy="14" r="7" class="mmok"/><path d="M${NW-17.5},14 l2.5,2.5 l4.5,-5" stroke="#fff" stroke-width="2" fill="none"/>`:s==='locked'?`<path d="M${NW-19},12 h10 v8 h-10z M${NW-17},12 v-3 a3,3 0 0 1 6,0 v3" class="mmlock"/>`:''}${title.map((t,i)=>`<text x="12" y="${NH/2+5+(i-(title.length-1)/2)*15}" font-size="13" font-weight="700">${esc(t)}</text>`).join('')}</g>`});
 return `<svg viewBox="0 0 ${L.W} ${L.H}" width="${L.W*MV.z}" height="${L.H*MV.z}" class="mmsvg">${e}${g}</svg>`}
window.mmHover=id=>{MV.hover=id;const w=document.querySelector('.mmwrap');if(w)w.innerHTML=mapSVG(view.m)};
window.mmZoom=d=>{MV.z=Math.max(.5,Math.min(1.6,MV.z+d));const w=document.querySelector('.mmwrap');if(w)w.innerHTML=mapSVG(view.m)};
function levelList(m){const L=layout(m),ns=MMDATA[m].nodes,rows={};ns.forEach(n=>{const y=L.pos[n.id].y;(rows[y]=rows[y]||[]).push(n)});
 return `<div class="mmlevels">${Object.keys(rows).map(Number).sort((a,b)=>a-b).map((y,i)=>`<div class="mmlev"><span class="mmlevn">Level ${i+1}</span><div>${rows[y].map(n=>`<button class="mmchip ${state(m,n)}" onclick="go('mmnode',{m:'${m}',n:'${n.id}'})">${esc(n.t)}</button>`).join('')}</div></div>`).join('')}</div>`}
function mapPage(){const m=view.m||'math',D=MMDATA[m];if(!D)return go('home');if(MV.z==null){const L=layout(m),w=Math.min(1120,window.innerWidth-60);MV.z=Math.max(.6,Math.min(1,w/L.W))}const ns=D.nodes,done=ns.filter(n=>mastered(m,n.id)).length,open=ns.filter(n=>state(m,n)==='open');
 setFam(D.fam);
 const xs=[];ns.forEach(n=>(xlIndex()[m+'.'+n.id]||[]).forEach(x=>xs.push([n,x])));
 $('#app').innerHTML=`<div class="crumb" onclick="go('mindmaps')">← All mind maps</div>
 <div class="clhd"><div><div class="pkfam">Mind map · ${done} of ${ns.length} mastered</div><h1>${esc(D.name)}</h1><p class="small">${esc(D.sub)}. Start at the top. Each idea is built on the ones above it. Pass an idea's check to unlock what it leads to.</p></div><div class="mmzoom"><button class="btn alt" onclick="mmZoom(-.15)">−</button><button class="btn alt" onclick="mmZoom(.15)">+</button></div></div>
 <div class="mmprog"><div style="width:${done/ns.length*100}%"></div></div>
 ${open.length?`<div class="mmnext"><b>Ready for you now</b>${open.slice(0,6).map(n=>`<button onclick="go('mmnode',{m:'${m}',n:'${n.id}'})">${esc(n.t)}</button>`).join('')}</div>`:`<div class="mmnext"><b>Every idea mastered.</b> Retention checks will bring ideas back to keep them fresh.</div>`}
 <div class="mmleg"><span class="k done"></span>Mastered <span class="k open"></span>Ready to learn <span class="k locked"></span>Locked: master what it is built on first <span class="small">Hover an idea to trace what it depends on and what it unlocks.</span></div>
 ${window.innerWidth<700&&!window.__mmDiag?levelList(m)+`<button class="btn alt" onclick="window.__mmDiag=1;go('mindmap',{m:'${m}'})">Show as a diagram</button>`:`<div class="mmwrap">${mapSVG(m)}</div>`}
 ${xs.length?`<h3>Bridges to other maps</h3><p class="small">The same idea seen from another subject. Following these is how separate facts become one picture.</p><div class="mmbridges">${xs.map(([n,x])=>`<div class="mmbr"><button class="mmchip ${state(m,n)}" onclick="go('mmnode',{m:'${m}',n:'${n.id}'})">${esc(n.t)}</button><span class="mmarrow">connects to</span>${xchip(x[0],x[1])}</div>`).join('')}</div>`:''}`}
function setFam(f){if(window.FAM&&FAM[f]){document.documentElement.style.setProperty('--fam',FAM[f][0]);document.documentElement.dataset.fam=f}}
/* ---------- node page ---------- */
let NQ=null;
const chip=(m,id)=>{const B=byId(m),n=B[id],s=state(m,n);return `<button class="mmchip ${s}" onclick="go('mmnode',{m:'${m}',n:'${id}'})">${esc(n.t)}</button>`};
function nodePage(){const m=view.m,D=MMDATA[m],B=byId(m),n=B[view.n];if(!n)return go('mindmap',{m});setFam(D.fam);const s=state(m,n),k=kids(m,n.id),pr=prog(m)[n.id]||{};
 if(!NQ||NQ.id!==n.id)NQ={id:n.id,lvl:0,qs:null,ans:{},res:null};
 const lv=[['The basic idea',n.basic],['How it works',n.work],['Going deeper',n.deep]];
 const links=(n.links||[]).map(nm=>{const i=KB.findIndex(x=>x.name===nm);return i<0?'':`<button class="mmchip open" onclick="go('subject',{s:${KB[i].id}})">${esc(nm)}</button>`}).join('');
 let check='';
 if(s==='locked')check=`<div class="mmlockbox"><b>Check locked.</b> Master these first: ${n.pre.filter(p=>!mastered(m,p)).map(p=>chip(m,p)).join(' ')}<p class="small">You can still read everything above. The check opens once the ideas it is built on are solid.</p></div>`;
 else if(!NQ.qs)check=`<div class="mmcheck"><b>${s==='done'?'Mastered':'Check your understanding'}</b><p class="small">${s==='done'?'You passed this check. Take it again any time to keep it fresh.':'Three questions that use the idea, not just recall it. Get all three right to master it and unlock what comes next.'}</p><button class="btn" onclick="mmStart()">${s==='done'?'Retake the check':'Take the check'}</button>${pr.tries?`<span class="small"> · ${pr.tries} attempt${pr.tries>1?'s':''} so far</span>`:''}</div>`;
 else{check=`<div class="mmcheck"><b>Check: ${esc(n.t)}</b>${NQ.qs.map((q,i)=>{const r=NQ.res&&NQ.res[i];return `<div class="mmq ${r?(r.ok?'ok':'bad'):''}"><div class="mmqp">${i+1}. ${esc(q.p)}</div>${q.kind==='ord'?ordHTML(q,i):q.kind==='num'?`<input id="mmq${i}" inputmode="decimal" value="${esc(NQ.ans[i]??'')}" ${NQ.res?'disabled':''} placeholder="Your answer${q.unit?' ('+q.unit+')':''}" onkeydown="if(event.key==='Enter')mmSubmit()">`:`<div class="mmopts">${q.opts.map((o,j)=>`<button class="tkopt ${NQ.ans[i]===j?'sel':''} ${NQ.res?(o[1]?'right':NQ.ans[i]===j?'wrong':''):''}" ${NQ.res?'disabled':''} onclick="mmPick(${i},${j})">${esc(o[0])}</button>`).join('')}</div>`}
  ${r?`<div class="mmfb">${r.ok?'<b>Correct.</b>':`<b>Not quite.</b> The answer is <b>${esc(r.right)}</b>.`} ${esc(q.why||'')}${!r.ok&&q.back&&B[q.back]?`<div class="mmback">This builds on <b>${esc(B[q.back].t)}</b>. ${chip(m,q.back)}</div>`:''}</div>`:''}</div>`}).join('')}
  ${NQ.res?(NQ.res.every(r=>r.ok)?`<div class="mmpass"><b>Mastered.</b> ${k.length?`Unlocked: ${k.filter(x=>state(m,x)!=='locked').map(x=>chip(m,x.id)).join(' ')||'nothing new yet (other ideas still needed)'}`:'This is a peak of the map.'}</div><button class="btn" onclick="go('mindmap',{m:'${m}'})">Back to the map</button>`:`<button class="btn" onclick="mmStart()">Try a fresh set</button> <span class="small">You need all three. Review the ideas linked above if a gap shows up.</span>`):`<button class="btn" onclick="mmSubmit()">Check answers</button>`}</div>`}
 $('#app').innerHTML=`<div class="crumb" onclick="go('mindmap',{m:'${m}'})">← ${esc(D.name)} mind map</div>
 <div class="mmhead"><div class="pkfam">${s==='done'?'Mastered':s==='open'?'Ready to learn':'Locked'}</div><h1>${esc(n.t)}</h1></div>
 <div class="mmwhy"><b>Why this matters</b><p>${esc(n.why)}</p></div>
 <div class="mmrel"><div><span class="small">Built on</span>${n.pre.length?n.pre.map(p=>chip(m,p)).join(''):'<span class="small"> the starting point</span>'}</div><div><span class="small">Leads to</span>${k.length?k.map(x=>chip(m,x.id)).join(''):'<span class="small"> the edge of this map</span>'}</div>${links?`<div><span class="small">Used in</span>${links}</div>`:''}${(xlIndex()[m+'.'+n.id]||[]).length?`<div><span class="small">Connects to</span>${xlIndex()[m+'.'+n.id].map(x=>xchip(x[0],x[1])).join('')}</div>`:''}</div>
 <div class="mmlv">${lv.map((l,i)=>`<button class="${NQ.lvl===i?'on':''}" onclick="mmLvl(${i})">${i+1}. ${l[0]}</button>`).join('')}</div>
 <div class="mmtext">${esc(lv[NQ.lvl][1])}${NQ.lvl<2?`<div><button class="btn alt" onclick="mmLvl(${NQ.lvl+1})">Next: ${lv[NQ.lvl+1][0]}</button></div>`:''}</div>
 ${n.vz&&window.vzHTML?vzHTML(n.vz):''}
 ${check}`}
function ordHTML(q,i){const ch=NQ.ans[i]||[],done=!!NQ.res;return `<div class="mmord">${q.sh.map(k=>{const pos=ch.indexOf(k);return `<button class="tkopt ${pos>=0?'sel':''}" ${done||pos>=0?'disabled':''} onclick="mmOrd(${i},${k})">${pos>=0?`<span class="mmon">${pos+1}</span>`:''}${esc(q.items[k])}</button>`}).join('')}</div>${!done&&ch.length?`<button class="btn alt" style="margin-top:6px" onclick="mmOrdReset(${i})">Start this order again</button>`:''}${!done?'<div class="small">Tap the items in order, earliest first.</div>':''}`}
window.mmOrd=(i,k)=>{const a=NQ.ans[i]||[];if(!a.includes(k))a.push(k);NQ.ans[i]=a;nodePage()};
window.mmOrdReset=i=>{NQ.ans[i]=[];nodePage()};
window.mmLvl=i=>{NQ.lvl=i;nodePage()};
window.mmStart=()=>{const n=byId(view.m)[view.n];NQ.qs=n.checks.map(f=>{const q=f();if(q.kind==='ord'){let sh;do{sh=q.items.map((_,k)=>k).sort(()=>Math.random()-.5)}while(sh.every((v,k)=>v===k));q.sh=sh}return q});NQ.ans={};NQ.res=null;nodePage();setTimeout(()=>{const c=document.querySelector('.mmcheck');if(c)c.scrollIntoView({block:'start',behavior:'smooth'})},30)};
window.mmPick=(i,j)=>{NQ.ans[i]=j;nodePage()};
const parse=v=>{v=String(v||'').replace(/[$,%\s]/g,'').replace('−','-');if(/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(v)){const[a,b]=v.split('/');return +a/+b}return v===''?NaN:+v};
window.mmSubmit=()=>{NQ.qs.forEach((q,i)=>{if(q.kind==='num'){const el=document.getElementById('mmq'+i);if(el)NQ.ans[i]=el.value}});
 if(NQ.qs.some((q,i)=>NQ.ans[i]==null||NQ.ans[i]===''||(q.kind==='ord'&&NQ.ans[i].length<q.items.length))){toast('Answer all three first');return}
 NQ.res=NQ.qs.map((q,i)=>{if(q.kind==='ord')return{ok:NQ.ans[i].every((v,k)=>v===k),right:q.items.join(' → ')};if(q.kind==='num'){const v=parse(NQ.ans[i]);const tol=Math.max(q.tol,Math.abs(q.a)*1e-9);return{ok:Math.abs(v-q.a)<=tol+1e-9,right:(Math.round(q.a*1e4)/1e4).toLocaleString()+(q.unit||'')}}const c=q.opts.findIndex(o=>o[1]);return{ok:NQ.ans[i]===c,right:q.opts[c][0]}});
 const p=prog(view.m),r=p[view.n]=p[view.n]||{};r.tries=(r.tries||0)+1;const IVD=[1,3,7,16,35,90];if(NQ.res.every(x=>x.ok)){const wasDue=r.ok&&r.next&&r.next<=Date.now();r.lvl=r.ok?(wasDue?Math.min(5,(r.lvl||0)+1):(r.lvl||0)):0;r.next=Date.now()+IVD[r.lvl]*864e5;if(!r.ok)r.ok=Date.now();r.last=Date.now()}if(!NQ.res.every(x=>x.ok)&&r.ok){r.lvl=0;r.next=Date.now()}save();nodePage()};
function atlasPage(){const ms=Object.keys(MMDATA),X=xlIndex();document.documentElement.style.setProperty('--fam','#7c3aed');delete document.documentElement.dataset.fam;
 const cnt={};Object.keys(X).forEach(k=>{const m=k.split('.')[0];X[k].forEach(([m2])=>{if(m<m2){const key=m+'|'+m2;cnt[key]=(cnt[key]||0)+1}})});
 const W=900,H=640,cx=W/2,cy=H/2,P={},ring=ms.filter(m=>m!=='big');ring.forEach((m,i)=>{const a=-Math.PI/2+i*2*Math.PI/ring.length;P[m]=[cx+330*Math.cos(a),cy+250*Math.sin(a)]});if(MMDATA.big)P.big=[cx,cy];
 const hot=window.__atH||null;let g='';Object.entries(cnt).forEach(([k,c])=>{const[a,b]=k.split('|');const on=hot&&(a===hot||b===hot);g+=`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${on?'var(--fam,#7c3aed)':'currentColor'}" stroke-opacity="${hot?(on?.85:.05):.16}" stroke-width="${1+c*1.2}"/>`});
 ms.forEach(m=>{const D=MMDATA[m],col=window.FAM&&FAM[D.fam]?FAM[D.fam][0]:'#7c3aed',done=D.nodes.filter(n=>mastered(m,n.id)).length,nm=wrap(D.name.replace(' & ',' & '),14);const rr=m==='big'?66:52;g+=`<g style="cursor:pointer" onclick="go('mindmap',{m:'${m}'})" onmouseenter="window.__atH='${m}';atlasPage()" onmouseleave="window.__atH=null;atlasPage()"><circle cx="${P[m][0]}" cy="${P[m][1]}" r="${rr}" fill="var(--panel,#fff)"/><circle cx="${P[m][0]}" cy="${P[m][1]}" r="${rr}" fill="${col}" fill-opacity="${hot&&hot!==m&&!cnt[[m,hot].sort().join('|')]?.05:.16}" stroke="${col}" stroke-width="3"/>${nm.map((t,i)=>`<text x="${P[m][0]}" y="${P[m][1]-6+(i-(nm.length-1)/2)*14}" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">${esc(t)}</text>`).join('')}<text x="${P[m][0]}" y="${P[m][1]+22}" font-size="11" text-anchor="middle" fill="currentColor" opacity=".7">${done} / ${D.nodes.length}</text></g>`});
 const total=ms.reduce((s,m)=>s+MMDATA[m].nodes.length,0),links=Object.values(cnt).reduce((a,b)=>a+b,0);
 $('#app').innerHTML=`<div class="crumb" onclick="go('home')">← Home</div><div class="clhd"><div><div class="pkfam">Mind maps · ${total} ideas · ${links} bridges between subjects</div><h1>How it all connects</h1><p class="small">Each circle is a subject map. Lines join maps that share ideas, like compound interest in maths and finance, or the social contract in philosophy and the American Revolution in history. Thicker lines mean more shared ideas.</p></div></div>
 <p class="small">Hover a subject to see which maps it links to. The Big Picture in the middle tells the story that ties them together.</p><div class="mmatlas"><svg viewBox="0 0 ${W} ${H}">${g}</svg></div><div class="mmgrid">${ms.map(card).join('')}</div>`}
const _rr=rerender;rerender=function(f){if(KB.length&&view.name==='mindmaps')return atlasPage();if(KB.length&&view.name==='mindmap')return mapPage();if(KB.length&&view.name==='mmnode')return nodePage();return _rr(f)};
/* ---------- entry points ---------- */
const banner=m=>{const D=MMDATA[m],ns=D.nodes,done=ns.filter(n=>mastered(m,n.id)).length;return `<div class="mment" onclick="go('mindmap',{m:'${m}'})"><div><b>${esc(D.name)} mind map</b><span class="small">${ns.length} connected ideas, ${esc(D.sub.toLowerCase())}. ${done} mastered.</span></div><div class="mmmini">${mini(m)}</div></div>`};
const card=m=>{const D=MMDATA[m],ns=D.nodes,done=ns.filter(n=>mastered(m,n.id)).length,col=window.FAM&&FAM[D.fam]?FAM[D.fam][0]:'#7c3aed';return `<div class="mmcard" style="--fam:${col}" onclick="go('mindmap',{m:'${m}'})"><div class="mmcardic">${window.FAM&&FAM[D.fam]?FAM[D.fam][1]:''}</div><b>${esc(D.name)}</b><span class="small">${ns.length} ideas · ${done} mastered</span><div class="mmcardbar"><div style="width:${done/ns.length*100}%"></div></div></div>`};
function mini(m){const L=layout(m),B=byId(m);let e='',g='';MMDATA[m].nodes.forEach(n=>{const b=L.pos[n.id];n.pre.forEach(p=>{const a=L.pos[p];e+=`<line x1="${a.x+NW/2}" y1="${a.y+NH}" x2="${b.x+NW/2}" y2="${b.y}" stroke="currentColor" stroke-opacity=".25" stroke-width="5"/>`});g+=`<rect class="mmn ${state(m,n)}" x="${b.x}" y="${b.y}" width="${NW}" height="${NH}" rx="14"/>`});return `<svg viewBox="0 0 ${L.W} ${L.H}">${e}${g}</svg>`}
const _sub=subject;subject=function(){const r=_sub.apply(this,arguments);try{const s=KB[view.s],f=s&&typeof PK_SUB!=='undefined'&&PK_SUB[s.name]&&PK_SUB[s.name][0];if(f&&!document.querySelector('.mment')){const m=Object.keys(MMDATA).find(k=>MMDATA[k].fam===f);if(m){const a=document.querySelector('.tlent')||document.querySelector('.vzgalw')||document.querySelector('.pkpanel')||document.querySelector('.shead');if(a)a.insertAdjacentHTML('afterend',banner(m))}}}catch(e){}return r};
function homeHook(){try{const g=document.querySelector('.brg26');if(g&&!document.querySelector('.mmhome')){g.insertAdjacentHTML('beforebegin',`<div class="mmhome"><h3>Mind maps</h3><p class="small">Not random facts: every idea linked to what it is built on and what it unlocks, with a check before you move on.</p><button class="btn alt" onclick="go('mindmaps')">See how all the maps connect</button><div class="mmgrid">${Object.keys(MMDATA).map(card).join('')}</div></div>`)}}catch(e){}}
new MutationObserver(()=>{clearTimeout(window.__mmT);window.__mmT=setTimeout(homeHook,80)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
window.mmLayout=layout;window.mmResetLayout=()=>{for(const k in LAY)delete LAY[k]};window.mmProg=prog;window.atlasPage=atlasPage;window.__mmQ=()=>NQ;
})();
