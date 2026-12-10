const BR26=[
['Sports','🏆','Football (Soccer)',[
 ['Team sports',['Football (Soccer)','American Football','Baseball','Basketball','Hockey']],
 ['Combat, racing & individual sports',['Fighting & Martial Arts','Motorsport & Racing','Olympics, Tennis & Golf']],
 ['The business of sport',['Sports & Entertainment Business']]]],
['History','🏛️','History',[
 ['World history',['History','History II','Non-Western History & Power','Great Inventions, Discoveries & Biographies','History of Economic & Technological Shifts']],
 ['Canadian history',['Canadian History, Government & Geography','Canadian Prime Ministers','Canadian Civics Deep Dive'],[['History','Canada PMs'],['History','Canada History'],['Politics, Law & World Affairs','Canadian Government']]],
 ['American history',['US History & Civics'],[['History','US Presidents'],['History','US History'],['Politics, Law & World Affairs','US Government']]],
 ['War & the military',['Military History & Strategy','Military Logistics & Basing'],[['History','Wars'],['History II','Military History']]],
 ['Religious history',['Church History & Ecumenical Councils']]]],
['Biology, Health & Medicine','🧬','Molecular Biology, Genetics & Immunology',[
 ['Biology & life',['Molecular Biology, Genetics & Immunology','Ecology & Environmental Science','Stratigraphy, Paleontology & Evolutionary Milestones'],[['Math & Science','Biology'],['Space, Animals & Nature','Animal Kingdom'],['Space, Animals & Nature','Notable Animals'],['Space, Animals & Nature','Plants & Ecosystems']]],
 ['The human body & health',['Human Anatomy & Physiology','Body, Medicine & Psychology','Nutrition, Fitness & Sleep Science']],
 ['Medicine & first aid',['Medicine & Clinical Reasoning','First Aid & Wilderness Survival']]]],
['Physical Sciences & Space','🔭','Astronomy, Astrophysics & Cosmology',[
 ['Space & astronomy',['Astronomy, Astrophysics & Cosmology','Space, Animals & Nature']],
 ['Chemistry & physics',['Everyday Chemistry & Physics','Organic, Polymer & Industrial Chemistry'],[['Math & Science','Physics'],['Math & Science','Chemistry'],['Math & Science','Key Elements']]],
 ['Earth & climate',['Atmospheric Science, Oceanography & Climate Dynamics']],
 ['General science & engineering',['Math & Science','Engineering Fundamentals']]]],
['Math, Logic & Reasoning','📐','Discrete Math, Combinatorics & Graph Theory',[
 ['Mathematics',['Calculus & Linear Algebra Concepts','Discrete Math, Combinatorics & Graph Theory','Number Theory, Algebra & Geometry Concepts'],[['Math & Science','Math Concepts'],['Math & Science','Mathematicians']]],
 ['Probability & decisions',['Probability, Statistics & Decision Science','Decision Theory, Game Theory & Risk']],
 ['Logic & reasoning',['Logic & Critical Thinking','Logic & IQ Training','Debate & Rhetoric']]]],
['Technology & AI','💻','Neural Networks & Deep Learning',[
 ['AI & neural networks',['Neural Networks & Deep Learning','Technology & AI']],
 ['Computing & software',['Computer Science Fundamentals','Software, Cloud & Cybersecurity','How Modern Tech Works']]]],
['Geography & World','🌍','World Countries & Capitals',[
 ['Countries, flags & capitals',['World Countries & Capitals','Flags, Currencies & Transit']],
 ['Regions of the world',['North America','Europe','Asia, Middle East & Oceania','Africa & South America']],
 ['Cities',['International Cities']],
 ['Geopolitics',['Geographic Constraints & Resource Economics','Maritime & International Law','Trade & Sanctions']]]],
['Business, Economics & Finance','💼','Business, Economics & Finance',[
 ['Economics',['Micro & Macroeconomics','Business, Economics & Finance','Adult Essentials: Economy & News Literacy']],
 ['Finance & accounting',['Corporate Finance & Valuation','Financial Accounting','Audit & Investment Banking','Personal Finance & Taxes']],
 ['Industries',['Retail & Grocery Margins','Hospitality & Real Estate','Pharma & Healthcare Systems','Energy & Commodities','Agriculture, Forestry & Fisheries']],
 ['Transport & infrastructure',['Aviation & Airline Economics','Maritime Shipping & Chokepoints','Rail & Trucking','Power Grids & Mega-Projects','Food & Agricultural Supply Chains','Urban Planning & Construction']]]],
['Politics, Law & Society','⚖️','Politics, Law & World Affairs',[
 ['Politics & government',['Politics, Law & World Affairs','Political Ideologies & Systems of Government','World Civics Snapshots']],
 ['Law',['Law & Contracts']],
 ['Media & statecraft',['Journalism, Diplomacy & Intelligence']]]],
['Philosophy, Religion & Mind','🧠','Philosophy & Great Thinkers',[
 ['Philosophy & ethics',['Philosophy & Great Thinkers','Morality & Ethics']],
 ['Religion',['Philosophy & Religion'],[['Church History & Ecumenical Councils','Early Church & the First Seven Councils']]],
 ['Psychology',['Psychology & Cognitive Science'],[['Body, Medicine & Psychology','Psychology'],['Body, Medicine & Psychology','Psychologists']]]]],
['Arts, Literature & Culture','🎭','Arts, Music & Theatre',[
 ['Art & music',['Arts, Music & Theatre','Art History & Music']],
 ['Literature & mythology',['Literature & Mythology','World Literature & Classics']],
 ['Film, TV & comedy',['Film, TV & Video Games','Comedy']],
 ['Architecture & design',['Architecture, Fashion & Design']]]],
['Popular Games','♟️','Chess: Rules, Pieces & Openings',[
 ['Board & card games',['Chess: Rules, Pieces & Openings','Poker & Card Games']],
 ['Video games',[],[['Film, TV & Video Games','Video Games'],['Film, TV & Video Games','Gaming Industry']]]]],
['Languages','🗣️','French Vocabulary & Idioms',[
 ['English mastery',['English Mastery: Advanced Vocabulary (C1-C2)','English Mastery: Phrasal Verbs & Idioms','English Mastery: Usage, Collocations & Grammar Precision','English Mastery: Speaking, Register & Rhetoric']],
 ['World languages',['French Vocabulary & Idioms','Spanish, Italian & German Essentials','Language Starter: Mandarin, Japanese & Arabic'],[['General Knowledge','Languages']]],
 ['Words & writing systems',['Etymology, Latin & Greek Roots','World Writing Systems & Alphabets']]]],
['Life Skills','🧰','Culinary & Food Science',[
 ['Everyday skills',['Culinary & Food Science','Home & Auto Maintenance','Negotiation & Body Language']]]],
['General Knowledge','💡','General Knowledge',[
 ['Trivia & essentials',['General Knowledge','Core General Knowledge (250)']]]],
['Pre-Course Foundations','🎓','Pre-Course: Accounting',[['Foundations',null]]]
];
(function(){
 const byN=n=>KB.find(s=>s.name===n);
 const brSubs=b=>{const out=[];b[3].forEach(([nm,list])=>{(list||KB.filter(s=>/^Pre-Course/.test(s.name)).map(s=>s.name)).forEach(n=>{const s=byN(n);if(s&&!out.includes(s))out.push(s)})});return out};
 window.brSubs26=brSubs;
 let BRI=-1;window.brOpen26=i=>{BRI=i;orgDraw23();const e=document.getElementById('subjects-all');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})};
 const cover=b=>{const m=(window.KQMAP||{})['subj::'+b[2]];return m&&m.imageUrl?`<img ${KQSRC(m.imageUrl)} alt="">`:''};
 const tile=(b,i)=>{const subs=brSubs(b);let n=0,mm=0;subs.forEach(s=>{const x=subjStats(s);n+=x.n;mm+=x.m});const p=n?Math.round(mm/n*100):0;
  return `<button class="br26" onclick="brOpen26(${i})"><span class="brc">${cover(b)}<span class="bri">${b[1]}</span></span><span class="brb"><b>${esc(b[0])}</b><small>${subs.length} subjects · ${n.toLocaleString()} cards</small><span class="brs">${b[3].map(x=>esc(x[0])).join(' · ')}</span><span class="pbar"><i style="width:${p}%"></i></span></span></button>`};
 const rel=list=>list&&list.length?`<div class="brrel"><span>Related decks in other courses:</span>${list.map(([sn,dn])=>{const s=byN(sn);if(!s)return'';const d=s.decks.findIndex(x=>x.name===dn);return d<0?'':`<button onclick="go('lesson',{s:${s.id},d:${d},p:0})">${esc(s.ic||'')} ${esc(sn)} › ${esc(dn)}</button>`}).join('')}</div>`:'';
 const _ob=orgBody23;
 orgBody23=function(){if(ORG23!=='br')return _ob();const q=(ORGQ23||'').trim();
  if(q){const L=KB.filter(s=>matchS(s,q));if(!L.length)return `<div class="empty"><b>No subjects match</b>Try a different word.</div>`;return BR26.map(b=>orgSec23(b[1]+'  '+b[0],brSubs(b).filter(s=>L.includes(s)))).join('')}
  if(BRI<0||!BR26[BRI])return `<div class="brg26">${BR26.map(tile).join('')}</div>`;
  const b=BR26[BRI];
  return `<div class="brhd"><button class="brback" onclick="brOpen26(-1)">← All branches</button><h2>${b[1]} ${esc(b[0])}</h2></div>`+b[3].map(([nm,list,r])=>{const subs=(list||KB.filter(s=>/^Pre-Course/.test(s.name)).map(s=>s.name)).map(byN).filter(Boolean);return (subs.length?orgSec23(nm,subs):`<div class="pgrp">${esc(nm)}</div>`)+rel(r)}).join('')};
 if(!ORGS23.some(x=>x[0]==='br'))ORGS23.unshift(['br','Branches']);
 try{if(!localStorage.getItem('kq-br26')){localStorage.setItem('kq-br26','1');ORG23='br';localStorage.setItem('kq-org','br')}}catch(e){ORG23='br'}
 const _ta=tabAct;tabAct=function(k){if(k==='learn'){BRI=-1;go('home');setTimeout(()=>{const e=document.getElementById('subjects-all');if(e)e.scrollIntoView({behavior:'smooth'})},80);return}return _ta(k)};
 window.brCheck26=()=>{const used=new Set();BR26.forEach(b=>brSubs(b).forEach(s=>used.add(s.name)));return KB.filter(s=>!used.has(s.name)).map(s=>s.name)};
})();
