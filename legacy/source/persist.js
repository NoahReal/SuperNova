(function(){
/* ===== Keep every feature's progress across reloads (the base merge only keeps its own keys) ===== */
const BASE=new Set(['xp','streak','last','answered','correct','best','missions','lv','due','seen','st','qt','spd','lvl','exams','badges']);
const empty=v=>v==null||v===''||v===0||(Array.isArray(v)&&!v.length)||(typeof v==='object'&&!Array.isArray(v)&&!Object.keys(v).length);
const plain=v=>v&&typeof v==='object'&&!Array.isArray(v);
function deep(dst,src,depth){for(const k in src){if(empty(dst[k]))dst[k]=src[k];else if(depth<3&&plain(dst[k])&&plain(src[k]))deep(dst[k],src[k],depth+1)}}
function restore(o){if(!o||typeof P==='undefined')return;let n=0;for(const k in o){if(BASE.has(k))continue;if(empty(P[k])){if(!empty(o[k])){P[k]=o[k];n++}}else if(plain(P[k])&&plain(o[k])){deep(P[k],o[k],1);n++}}if(n)try{save()}catch(e){}}
restore(window.__snStash);
if(typeof merge==='function'){const _m=merge;merge=function(o){_m.apply(this,arguments);restore(o)}}
})();
