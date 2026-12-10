(function(){
 const coverOf=s=>{const M=window.KQMAP||{};let m=M['subj::'+s.name];if(m&&m.imageUrl)return [m.imageUrl,s.name];
  if(typeof BR26!=='undefined'&&window.brSubs26){for(const b of BR26){if(brSubs26(b).includes(s)){const h=M['subj::'+b[2]];if(h&&h.imageUrl)return [h.imageUrl,b[0]]}}}return null};
 window.kqCoverOf=coverOf;
 /* ===== Generated visual for any card without its own picture ===== */
 const fld=(c,re)=>{const f=(c.f||[]).find(x=>re.test(x[0])&&typeof x[1]==='string');return f?f[1]:''};
 const fmtY=y=>y<0?`${-y} BC`:String(y);
 const wrapT=(t,n)=>{const w=t.split(' '),L=[];let cur='';w.forEach(x=>{if((cur+' '+x).trim().length>n){if(cur)L.push(cur);cur=x}else cur=(cur+' '+x).trim()});if(cur)L.push(cur);return L.slice(0,3)};
 const NUM=/(^|\s)(-?\d[\d,.]*\s?(%|km|m|kg|g|°C|°F|million|billion|trillion|years?|people|km²|mph|km\/h|metres|meters|feet|ft|\$)?)/i;
 function stat(c){for(const x of (c.f||[])){if(typeof x[1]!=='string'||/^(answer|description|why|key facts|mechanism|example|note|tip|hint)/i.test(x[0]))continue;const v=x[1].trim();if(v.length<=22&&/\d/.test(v)&&!/^\d{3,4}(\s?(BC|BCE|AD|CE))?$/.test(v)&&!/–|-\s?\d{4}/.test(v))return[x[0],v]}return null}
 function hash(t){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
 function motif(seed,col){let x=seed;const rnd=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return ((x>>>0)%10000)/10000};const P=[];for(let i=0;i<16;i++)P.push([rnd()*480,rnd()*320,2+rnd()*5]);let g='';
  P.forEach((p,i)=>{P.slice(i+1).forEach(q=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<130)g+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${col}" stroke-opacity="${(0.32*(1-d/130)).toFixed(2)}" stroke-width="1.5"/>`})});
  P.forEach(p=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${col}" fill-opacity=".35"/>`);return g}
 const READ=['lesson','card','search','subject','timeline','mmnode'];
 function kqAuto(c,cls){const s=KB[c.d&&c.d.s!==undefined?c.d.s:-1];if(!s)return null;const fam=window.kqFamOf?kqFamOf(s):null;const F=window.FAM&&fam&&FAM[fam]?FAM[fam]:['#7c3aed',''];const col=F[0],ic=F[1];
  const title=cleanT(c.t),deck=(s.decks[c.d.d]||{}).name||s.name,W=480,H=320,reading=typeof view!=='undefined'&&READ.includes(view.name);
  const place=[title,fld(c,/^(country|nation|location|where)$/i)].find(n=>typeof MAPS!=='undefined'&&MAPS&&MAPS[n]);
  const bg=`<rect width="${W}" height="${H}" fill="${col}" fill-opacity=".09"/>${motif(hash(title+deck),col)}`;
  const label=`<text x="${W/2}" y="226" font-size="17" font-weight="800" letter-spacing="1.5" text-anchor="middle" fill="${col}">${esc(deck.toUpperCase().slice(0,34))}</text>`;
  let mid=`<g transform="translate(${W/2-36},104) scale(3)" color="${col}">${ic.replace('<svg','<svg x="0" y="0" width="24" height="24"')}</g>`;
  if(place&&typeof mapSVG==='function')return `<figure class="art kqauto kqauto-map ${cls||''}" style="--fam:${col}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${bg}</svg><div class="kqa-map">${mapSVG(place,100)}</div></figure>`;
  if(reading){let yr=null;if(window.tlYearOf){const r=tlYearOf(c);if(r)yr=r.y}
   if(yr!=null){const ev=window.tlEvents?tlEvents(s):[];let lo=ev.length?ev[0].y:yr-100,hi=ev.length?ev[ev.length-1].y:yr+100;if(hi-lo<20){lo=yr-50;hi=yr+50}const x=60+(yr-lo)/(hi-lo)*(W-120);
    mid=`<line x1="60" y1="190" x2="${W-60}" y2="190" stroke="${col}" stroke-opacity=".4" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="190" r="13" fill="${col}"/><text x="${W/2}" y="160" font-size="64" font-weight="800" text-anchor="middle" fill="${col}">${fmtY(yr)}</text><text x="60" y="224" font-size="15" fill="currentColor" opacity=".55">${fmtY(lo)}</text><text x="${W-60}" y="224" font-size="15" text-anchor="end" fill="currentColor" opacity=".55">${fmtY(hi)}</text>`;
    return `<figure class="art kqauto ${cls||''}" style="--fam:${col}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${H}" fill="var(--panel,#fff)"/>${bg}${mid}</svg></figure>`}
   const sv=stat(c);if(sv)return `<figure class="art kqauto ${cls||''}" style="--fam:${col}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${H}" fill="var(--panel,#fff)"/>${bg}<text x="${W/2}" y="178" font-size="${sv[1].length>10?46:66}" font-weight="800" text-anchor="middle" fill="${col}">${esc(sv[1])}</text><text x="${W/2}" y="214" font-size="17" font-weight="700" text-anchor="middle" fill="currentColor" opacity=".6">${esc(sv[0])}</text></svg></figure>`}
  return `<figure class="art kqauto ${cls||''}" style="--fam:${col}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${H}" fill="var(--panel,#fff)"/>${bg}<circle cx="${W/2}" cy="140" r="56" fill="var(--panel,#fff)" stroke="${col}" stroke-opacity=".5" stroke-width="3"/>${mid}${label}</svg></figure>`}
 window.kqAuto=kqAuto;
 const _a=art;
 art=function(c,cls,hideFlag,iconOnly,noImg){
  try{const v=c&&c.v||{};
   const plain=c&&!iconOnly&&!noImg&&!c.imageUrl&&!c.kqTeam&&!v.col&&!(v.fl&&typeof FLG!=='undefined'&&FLG&&FLG.map&&FLG.map[v.fl])&&!PH.has(c.id)&&!c.fen&&!c.hand&&!v.poster;
   if(plain){const h=kqAuto(c,cls);if(h)return h}
  }catch(e){}
  return _a.apply(this,arguments)};
})();
