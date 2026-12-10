(function(){
/* ===== FSRS spaced-repetition scheduler (FSRS-4.5 default parameters) =====
   Times each review to the learner's own forgetting instead of fixed intervals.
   Ratings: 1 Again, 2 Hard, 3 Good, 4 Easy. Target retention 90%. */
const w=[0.4872,1.4003,3.7145,13.8206,5.1618,1.2298,0.8975,0.031,1.6474,0.1367,1.0461,2.1072,0.0793,0.3246,1.587,0.2272,2.8755];
const DECAY=-0.5,FACTOR=19/81,RET=0.9,DAY=864e5,MAXI=365;
const clampD=d=>Math.min(10,Math.max(1,d));
const D0=g=>clampD(w[4]-(g-3)*w[5]);
const R=(t,s)=>Math.pow(1+FACTOR*t/s,DECAY);
const interval=s=>Math.min(MAXI,Math.max(1,Math.round(s/FACTOR*(Math.pow(RET,1/DECAY)-1))));
function next(st,g,now){now=now||Date.now();
 if(!st||!st.s){const s=w[g-1],d=D0(g);const ivl=g===1?0:interval(s);return{s,d,last:now,reps:1,lapses:g===1?1:0,due:now+(g===1?10*6e4:ivl*DAY)}}
 const t=Math.max(0,(now-st.last)/DAY),r=R(t,st.s);
 let d=clampD(w[7]*D0(4)+(1-w[7])*(st.d-w[6]*(g-3)));let s;
 if(g===1)s=w[11]*Math.pow(st.d,-w[12])*(Math.pow(st.s+1,w[13])-1)*Math.exp(w[14]*(1-r));
 else s=st.s*(Math.exp(w[8])*(11-st.d)*Math.pow(st.s,-w[9])*(Math.exp(w[10]*(1-r))-1)*(g===2?w[15]:1)*(g===4?w[16]:1)+1);
 s=Math.max(0.1,s);const ivl=g===1?0:interval(s);
 return{s,d,last:now,reps:(st.reps||0)+1,lapses:(st.lapses||0)+(g===1?1:0),due:now+(g===1?10*6e4:ivl*DAY)}}
window.FSRS={next,R,interval,DAY};
/* cards: whenever the app grades a card, re-time it with FSRS */
let snap=null;
function snapshot(){snap={};for(const k in (P.lv||{}))snap[k]=[P.lv[k],P.due[k]]}
function apply(){if(!snap){snapshot();return}const now=Date.now();P.fs=P.fs||{};
 for(const k in P.lv){const was=snap[k],lvN=P.lv[k],dueN=P.due[k];if(was&&was[0]===lvN&&was[1]===dueN)continue;if(dueN==null)continue;
  const failed=dueN<=now+1000&&(!was||lvN<=was[0]);const g=failed?1:3;const st=next(P.fs[k],g,now);P.fs[k]=st;if(!failed)P.due[k]=st.due}
 snapshot()}
window.fsrsApply=apply;
const _save=save;save=function(){try{apply()}catch(e){}return _save.apply(this,arguments)};
setTimeout(()=>{try{snapshot()}catch(e){}},0);
/* ideas: the check engine calls this */
window.fsrsIdea=(r,pass)=>{const st=next(r.fs,pass?3:1);r.fs=st;return st.due};
})();
