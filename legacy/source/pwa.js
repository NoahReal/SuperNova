(function(){
/* ===== Install as an app and work offline (only where a service worker can run: localhost or GitHub Pages) ===== */
const h=location.hostname;if(!('serviceWorker' in navigator)||!(h==='localhost'||h==='127.0.0.1'||h.endsWith('github.io')))return;
if(!document.querySelector('link[rel=manifest]')){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.appendChild(l);const t=document.createElement('meta');t.name='theme-color';t.content='#0f172a';document.head.appendChild(t);const i=document.createElement('link');i.rel='apple-touch-icon';i.href='icon-192.png';document.head.appendChild(i)}
window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
let ev=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
window.pwaInstall=async()=>{if(ev){ev.prompt();ev=null}else toast('Use your browser menu: Install app, or Share then Add to Home Screen')};
function deco(){if(typeof view==='undefined'||view.name!=='profile')return;const app=document.getElementById('app');if(!app||app.querySelector('.pwaset'))return;const a=app.querySelector('.snbk');if(a)a.insertAdjacentHTML('beforebegin',`<div class="snbk pwaset"><div style="flex:1"><b>Use it like an app</b><span class="small">Install Supernova on this computer or phone. It opens in its own window and keeps working offline once loaded.</span></div><div class="snbkb"><button class="btn alt" onclick="pwaInstall()">Install</button></div></div>`)}
new MutationObserver(()=>{clearTimeout(window.__pwT);window.__pwT=setTimeout(deco,140)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
})();
