window.MMH={R:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick:a=>a[Math.floor(Math.random()*a.length)],
N:(p,a,o={})=>({kind:'num',p,a,tol:o.tol??0.01,back:o.back,why:o.why||'',unit:o.unit||''}),
M:(p,opts,o={})=>({kind:'mc',p,opts,back:o.back,why:o.why||''}),
O:(p,items,o={})=>({kind:'ord',p,items,back:o.back,why:o.why||''}),
/* compact mc: first option is correct */
C:(p,right,wrongs,o={})=>({kind:'mc',p,opts:[[right,true],...wrongs.map(w=>[w,false])].sort(()=>Math.random()-.5),back:o.back,why:o.why||''})};
window.MMDATA=window.MMDATA||{};
