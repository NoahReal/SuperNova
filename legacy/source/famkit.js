(function(){
/* ===== Family design system: one colour + one icon per family ===== */
const I=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const FAM={
'Computing & AI':['#2563eb',I('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>')],
'Mathematics & Quantitative':['#7c3aed',I('<path d="M4 20 20 4"/><path d="M4 4h6M7 1v6M14 17h6M15 13l4 4M19 13l-4 4"/>')],
'Logic, Reasoning & Argument':['#4f46e5',I('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5l3 8M16 7.5l-3 8M8.5 6h7"/>')],
'Business, Finance & Accounting':['#059669',I('<path d="M3 20h18"/><path d="M6 16v-5M11 16V8M16 16v-8M20 16V5"/>')],
'Industries & Infrastructure':['#b45309',I('<path d="M2 20h20M4 20V10l5 3V10l5 3V6h6v14"/><path d="M17 9h1M17 13h1"/>')],
'Physical & Life Sciences':['#0891b2',I('<path d="M9 2h6M10 2v6L4 19a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3L14 8V2"/><path d="M7 15h10"/>')],
'Health & Mind':['#db2777',I('<path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/><path d="M3 12h4l2-3 3 6 2-3h7"/>')],
'History & Civics':['#a16207',I('<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-7 10 7z"/>')],
'Law & Global Affairs':['#475569',I('<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-3 7a3 3 0 0 0 6 0zM20 7l-3 7a3 3 0 0 0 6 0z"/>')],
'Geography & World':['#16a34a',I('<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3.5 3 15.5 0 19M12 2.5c-3 3.5-3 15.5 0 19"/>')],
'Arts, Literature & Culture':['#c026d3',I('<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7" r="1.2"/>')],
'Languages & Writing':['#0d9488',I('<path d="M4 5h8M8 3v2M5.5 5c1 4 4 7 6.5 8M10.5 5c-1 4-3.5 7-6.5 8"/><path d="M13 21l4-10 4 10M14.5 17.5h5"/>')],
'Sports':['#dc2626',I('<circle cx="12" cy="12" r="9.5"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/><path d="M12 7V2.5M16 10l4.5-1.5M14.5 14.5l3 4M9.5 14.5l-3 4M8 10L3.5 8.5"/>')],
'Games & Strategy':['#9333ea',I('<path d="M8 21h8M9 18h6l-1-6h-4z"/><path d="M10 12V9H8V6h2V4h4v2h2v3h-2v3"/>')],
'Life Skills':['#ea580c',I('<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>')],
'General Knowledge':['#64748b',I('<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7v.5M12 17h.01"/>')]};
window.FAM=FAM;
const famOf=s=>{const m=typeof PK_SUB!=='undefined'&&s&&PK_SUB[s.name];return m&&FAM[m[0]]?m[0]:null};window.kqFamOf=famOf;
window.kqFamChip=s=>{const f=famOf(s);if(!f)return'';return `<span class="famchip" style="--fam:${FAM[f][0]}"><i>${FAM[f][1]}</i>${esc(f)}</span>`};
const SCOPED=['subject','deck','flash','lesson','learn','quiz','task','project','codelab','mtest','timeline','read','test','match'];
function decorate(){try{
 const s=view&&view.s!=null&&KB[view.s];let f=s&&SCOPED.includes(view.name)?famOf(s):null;if(!f&&view&&(view.name==='mindmap'||view.name==='mmnode')&&window.MMDATA&&MMDATA[view.m])f=MMDATA[view.m].fam;
 const root=document.documentElement;if(f){root.style.setProperty('--fam',FAM[f][0]);root.dataset.fam=f}else{root.style.removeProperty('--fam');delete root.dataset.fam}
 if(f&&view.name==='subject'){const h=document.querySelector('.shead h1');if(h&&!document.querySelector('.shead .famchip'))h.insertAdjacentHTML('beforebegin',kqFamChip(s))}
 if(f&&['task','project','codelab','mtest'].includes(view.name)){const hd=document.querySelector('.clhd,.tkhd,.pkhd')||document.querySelector('#app h1');if(hd&&!document.querySelector('#app .famchip'))hd.insertAdjacentHTML('beforebegin',`<div style="margin:4px 0 6px">${kqFamChip(s)}</div>`)}
 document.querySelectorAll('[onclick*="go(\'subject\',{s:"]').forEach(el=>{if(el.dataset.famd)return;const m=el.getAttribute('onclick').match(/go\('subject',\{s:(\d+)/);if(!m)return;const ss=KB[+m[1]],ff=famOf(ss);el.dataset.famd=1;if(!ff||el.classList.contains('crumb')||el.classList.contains('btn'))return;el.style.setProperty('--fam',FAM[ff][0]);el.classList.add('famt');if(el.offsetHeight>40&&!el.querySelector('.famic'))el.insertAdjacentHTML('afterbegin',`<span class="famic" title="${esc(ff)}">${FAM[ff][1]}</span>`)});
 document.querySelectorAll('.br26').forEach(el=>{if(el.dataset.famd)return;el.dataset.famd=1;const t=el.innerText||'';const k=Object.keys(FAM).find(x=>t.toLowerCase().includes(x.split(/[ ,&]/)[0].toLowerCase()));if(k){el.style.setProperty('--fam',FAM[k][0]);el.classList.add('famt')}});
}catch(e){}}
window.kqFamDecorate=decorate;
const _rr=rerender;rerender=function(){const r=_rr.apply(this,arguments);decorate();return r};
const _go=go;go=function(){const r=_go.apply(this,arguments);setTimeout(decorate,0);return r};
new MutationObserver(()=>{clearTimeout(window.__famT);window.__famT=setTimeout(decorate,60)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
setTimeout(decorate,300);
})();
