(function(){
/* ===== Progress backup: export and import ===== */
const keys=()=>Object.keys(localStorage).filter(k=>/^(kq|sn)-/.test(k));
window.snExport=()=>{try{save()}catch(e){}const o={app:'supernova',v:1,at:new Date().toISOString(),data:{}};keys().forEach(k=>o.data[k]=localStorage.getItem(k));
 const blob=new Blob([JSON.stringify(o)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`supernova-progress-${o.at.slice(0,10)}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
 try{localStorage.setItem('sn-lastbackup',String(Date.now()))}catch(e){}toast('Progress saved to your Downloads folder')};
window.snImport=()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=()=>{const f=i.files[0];if(!f)return;f.text().then(t=>{let o;try{o=JSON.parse(t)}catch(e){toast('That file is not a Supernova backup');return}
 if(!o||o.app!=='supernova'||!o.data){toast('That file is not a Supernova backup');return}if(!confirm('Replace the progress in this browser with the backup from '+(o.at||'').slice(0,10)+'?'))return;
 Object.entries(o.data).forEach(([k,v])=>{if(/^(kq|sn)-/.test(k))localStorage.setItem(k,v)});location.reload()})};i.click()};
const panel=()=>{const last=+localStorage.getItem('sn-lastbackup')||0;return `<div class="snbk"><div><b>Back up your progress</b><span class="small">Progress is stored in this browser only. Save a backup file to move it to another computer or recover it if browser data is cleared.${last?` Last backup: ${new Date(last).toLocaleDateString()}.`:' No backup yet.'}</span></div><div class="snbkb"><button class="btn" onclick="snExport()">Save backup file</button><button class="btn alt" onclick="snImport()">Restore from file</button></div></div>`};
function deco(){if(typeof view==='undefined')return;const app=document.getElementById('app');if(!app)return;
 if(view.name==='profile'&&!app.querySelector('.snbk'))app.insertAdjacentHTML('beforeend',panel());
 if(view.name==='home'&&app.querySelector('.today')&&!app.querySelector('.snbkn')){const last=+localStorage.getItem('sn-lastbackup')||0,has=(P.answered||0)>20||Object.values(P.mm||{}).some(o=>Object.keys(o).length);if(has&&Date.now()-last>14*864e5)app.querySelector('.today').insertAdjacentHTML('beforeend',`<div class="snbkn small">Your progress lives only in this browser. <a onclick="snExport()">Save a backup file</a></div>`)}}
new MutationObserver(()=>{clearTimeout(window.__bkT);window.__bkT=setTimeout(deco,60)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
})();
