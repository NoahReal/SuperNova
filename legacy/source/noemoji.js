(function(){
 const RE=/(?:[\u{1F1E6}-\u{1F1FF}]{1,2})|(?:[#*0-9]️?⃣)|(?:(?![©®™])\p{Extended_Pictographic}(?:️|[\u{1F3FB}-\u{1F3FF}])*(?:‍\p{Extended_Pictographic}(?:️|[\u{1F3FB}-\u{1F3FF}])*)*)|[️‍⃣]|[\u2713-\u2718]|[\u{E0020}-\u{E007F}]/gu;
 const strip=s=>s.replace(RE,'').replace(/^[  ]+(?=\S)/,m=>m.length>1?' ':m).replace(/ {2,}/g,' ');
 window.kqStrip=s=>typeof s==='string'?s.replace(RE,'').replace(/\s{2,}/g,' ').trim():s;
 const ATTR=['title','placeholder','aria-label','alt','value','data-l'];
 const fixNode=n=>{if(n.nodeType===3){if(RE.test(n.data)){RE.lastIndex=0;const t=strip(n.data);if(t!==n.data)n.data=t}RE.lastIndex=0;return}
  if(n.nodeType!==1)return;if(n.tagName==='SCRIPT'||n.tagName==='STYLE')return;
  for(const a of ATTR){const v=n.getAttribute&&n.getAttribute(a);if(v&&RE.test(v)){RE.lastIndex=0;n.setAttribute(a,window.kqStrip(v))}RE.lastIndex=0}
  const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let x;
  while((x=w.nextNode())){if(x.nodeType===3){if(RE.test(x.data)){RE.lastIndex=0;const t=strip(x.data);if(t!==x.data)x.data=t}RE.lastIndex=0}
   else{if(x.tagName==='SCRIPT'||x.tagName==='STYLE')continue;for(const a of ATTR){const v=x.getAttribute(a);if(v&&RE.test(v)){RE.lastIndex=0;x.setAttribute(a,window.kqStrip(v))}RE.lastIndex=0}}}};
 const run=()=>{fixNode(document.body);if(RE.test(document.title)){RE.lastIndex=0;document.title=window.kqStrip(document.title)}RE.lastIndex=0};
 const mo=new MutationObserver(ms=>{mo.disconnect();for(const m of ms){if(m.type==='characterData')fixNode(m.target);else m.addedNodes.forEach(fixNode);if(m.type==='attributes')fixNode(m.target)}mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})});
 const start=()=>{run();mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
 const _t=window.toast;if(typeof _t==='function')window.toast=(m,...a)=>_t(window.kqStrip(m),...a);
})();
