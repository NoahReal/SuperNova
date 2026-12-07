(function(){
/* ===== AI tutor: grades explanations, answers questions, writes fresh practice, reviews applied work =====
   Uses Claude through the page when it runs inside Claude; on localhost it uses the learner's own
   Anthropic API key, stored only in this browser. */
let SAMPLE=null;
(async()=>{try{if(window.claude&&claude.use)SAMPLE=await claude.use('sample')}catch(e){SAMPLE=null}})();
const KEY='sn-tutor-key',MODEL='sn-tutor-model';
const get=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}};
window.tutorReady=()=>!!SAMPLE||!!get(KEY);
async function ask(prompt,system){
 if(SAMPLE){const r=await SAMPLE((system?system+'\n\n':'')+prompt,{modelTier:'default'});return r.text||''}
 const key=get(KEY);if(!key)throw{code:'no_key',message:'Add an API key in Profile to use the tutor.'};
 const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
  body:JSON.stringify({model:get(MODEL)||'claude-haiku-5-5',max_tokens:900,system:system||undefined,messages:[{role:'user',content:prompt}]})});
 if(!res.ok){let m='';try{m=(await res.json()).error.message}catch(e){}throw{code:'http_'+res.status,message:m||('Request failed ('+res.status+')')}}
 const j=await res.json();return (j.content||[]).map(c=>c.text||'').join('')}
async function askJSON(prompt,system){const t=await ask(prompt+'\n\nReply with JSON only, no other text.',system);const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw{code:'bad_json',message:'The tutor reply could not be read.'};return JSON.parse(t.slice(a,b+1))}
window.tutorAsk=ask;window.tutorJSON=askJSON;
const SYS='You are a patient, precise tutor inside Supernova, a study app for a university student. Use plain words, short sentences, and concrete examples. Never invent facts; if unsure, say so.';
const ideaText=n=>`Idea: ${n.t}\nWhy it matters: ${n.why}\nBasic: ${n.basic}\nHow it works: ${n.work}\nGoing deeper: ${n.deep}`;
const cur=()=>{try{return MMDATA[view.m].nodes.find(x=>x.id===view.n)}catch(e){return null}};
const errMsg=e=>esc((e&&e.message)||'The tutor is not available right now.');
/* 1. grade an explanation inside a check */
window.tutorGrade=async i=>{const N=window.__mmQ&&__mmQ(),n=cur();if(!N||!N.res||!n)return;const q=N.qs[i],text=String(N.ans[i]||'');const box=document.getElementById('tg'+i);if(box)box.innerHTML='<span class="small">The tutor is reading your explanation…</span>';
 try{const j=await askJSON(`${ideaText(n)}\n\nA learner was asked: "${q.p}"\nTheir answer: "${text}"\n\nJudge whether the answer shows they understand the core of the idea (not wording). Return {"covered": true or false, "feedback": "two or three sentences to the learner: what they got right and what is missing or wrong", "missing": ["short point", ...]}`,SYS);
  N.res[i].tf=String(j.feedback||'').slice(0,600);mmSelf(i,!!j.covered)}catch(e){if(box)box.innerHTML=`<span class="small">${errMsg(e)} You can mark it yourself instead.</span>`}};
/* 2. ask the tutor + 3. fresh practice question, on idea pages */
function block(){return `<div class="tut"><div class="sph"><b>Ask the tutor</b><span class="small">${SAMPLE?'Answers come from Claude.':'Uses your API key from Profile.'} Ask anything about this idea.</span></div>
 <div class="tutrow"><input id="tutq" placeholder="For example: why does this matter for a business?" onkeydown="if(event.key==='Enter')tutorChat()"><button class="btn" onclick="tutorChat()">Ask</button><button class="btn alt" onclick="tutorFresh()">Give me a new practice question</button></div><div id="tuta"></div></div>`}
window.tutorChat=async()=>{const n=cur(),el=document.getElementById('tutq'),out=document.getElementById('tuta');if(!n||!el||!el.value.trim())return;const qtext=el.value.trim();out.innerHTML='<p class="small">Thinking…</p>';
 try{const t=await ask(`${ideaText(n)}\n\nThe learner asks: "${qtext}"\n\nAnswer in under 150 words, building on what the learner already sees above. End with one short question that checks they understood.`,SYS);out.innerHTML=`<div class="tutans">${esc(t).replace(/\n/g,'<br>')}</div>`}catch(e){out.innerHTML=`<p class="small">${errMsg(e)}</p>`}};
let FQ=null;
window.tutorFresh=async()=>{const n=cur(),out=document.getElementById('tuta');if(!n)return;out.innerHTML='<p class="small">Writing a new question…</p>';
 try{const j=await askJSON(`${ideaText(n)}\n\nWrite one new multiple-choice question that makes the learner APPLY this idea to a fresh, concrete situation (not recall a definition). Return {"question": "...", "options": ["...","...","...","..."], "answer": index 0-3, "explanation": "one or two sentences"}`,SYS);
  if(!Array.isArray(j.options)||j.options.length<2)throw{message:'The tutor returned an unusable question.'};FQ=j;renderFresh(null)}catch(e){out.innerHTML=`<p class="small">${errMsg(e)}</p>`}};
function renderFresh(pick){const out=document.getElementById('tuta');if(!out||!FQ)return;out.innerHTML=`<div class="tutq"><b>${esc(FQ.question)}</b><div class="mmopts">${FQ.options.map((o,i)=>`<button class="tkopt ${pick==null?'':i===FQ.answer?'right':i===pick?'wrong':''}" ${pick!=null?'disabled':''} onclick="tutorPick(${i})">${esc(o)}</button>`).join('')}</div>${pick!=null?`<p>${pick===FQ.answer?'<b>Correct.</b>':'<b>Not quite.</b>'} ${esc(FQ.explanation||'')}</p><button class="btn alt" onclick="tutorFresh()">Another one</button>`:''}</div>`}
window.tutorPick=i=>renderFresh(i);
function deco(){if(typeof view==='undefined'||view.name!=='mmnode')return;const app=document.getElementById('app');if(!app||app.querySelector('.tut')||!tutorReady())return;const a=app.querySelector('.spcards')||app.querySelector('.mmcheck,.mmlockbox');if(a)a.insertAdjacentHTML('beforebegin',block())}
new MutationObserver(()=>{clearTimeout(window.__tuT);window.__tuT=setTimeout(deco,80)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
/* settings on Profile */
window.tutorSave=()=>{const k=document.getElementById('tutkey'),m=document.getElementById('tutmodel');try{if(k&&k.value.trim())localStorage.setItem(KEY,k.value.trim());if(m)localStorage.setItem(MODEL,m.value)}catch(e){}toast('Tutor settings saved');go('profile')};
window.tutorForget=()=>{try{localStorage.removeItem(KEY)}catch(e){}toast('API key removed from this browser');go('profile')};
window.tutorTest=async()=>{const o=document.getElementById('tuttest');if(o)o.textContent='Testing…';try{const t=await ask('Reply with exactly: Tutor ready.');if(o)o.textContent=t.trim().slice(0,80)}catch(e){if(o)o.textContent=(e&&e.message)||'Failed'}};
window.tutorPanel=()=>{const has=!!get(KEY);return `<div class="snbk tutset"><div><b>AI tutor</b><span class="small">${SAMPLE?'Running inside Claude: the tutor works without a key.':has?'Using your Anthropic API key, stored only in this browser. Charges go to your Anthropic account (a check costs a fraction of a cent on Haiku).':'Add an Anthropic API key (console.anthropic.com) to let the tutor grade explanations, answer questions and review applied work. The key stays in this browser.'}</span>
 ${SAMPLE?'':`<div class="tutrow"><input id="tutkey" type="password" placeholder="${has?'Key saved. Paste a new one to replace it':'sk-ant-…'}"><select id="tutmodel"><option value="claude-haiku-5-5">Haiku 5.5 (fast, cheapest)</option><option value="claude-sonnet-5-5" ${get(MODEL)==='claude-sonnet-5-5'?'selected':''}>Sonnet 5.5 (stronger)</option></select></div>`}</div>
 <div class="snbkb">${SAMPLE?'':'<button class="btn" onclick="tutorSave()">Save</button>'}${has||SAMPLE?'<button class="btn alt" onclick="tutorTest()">Test</button>':''}${has&&!SAMPLE?'<button class="btn alt" onclick="tutorForget()">Remove key</button>':''}<span id="tuttest" class="small"></span></div></div>`};
})();
