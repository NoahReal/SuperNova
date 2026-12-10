const CL_SOL={
"Pre-Course: Computer Science":`function sum(a){return a.reduce((x,y)=>x+y,0)}
function countVowels(s){return (s.match(/[aeiou]/gi)||[]).length}
function reverseWords(s){return s.split(' ').reverse().join(' ')}
function fizzBuzz(n){const o=[];for(let i=1;i<=n;i++)o.push(i%15==0?'FizzBuzz':i%3==0?'Fizz':i%5==0?'Buzz':i);return o}
function maxOf(a){return Math.max(...a)}
function unique(a){return [...new Set(a)]}
function wordFreq(s){const o={};s.toLowerCase().split(' ').filter(Boolean).forEach(w=>o[w]=(o[w]||0)+1);return o}
function isPalindrome(s){const t=s.toLowerCase().replace(/[^a-z0-9]/g,'');return t===[...t].reverse().join('')}
function flatten(a){return [].concat(...a)}
function range(a,b){const o=[];for(let i=a;i<b;i++)o.push(i);return o}`,
"Computer Science Fundamentals":`class Stack{constructor(){this.a=[]}push(x){this.a.push(x)}pop(){return this.a.pop()}peek(){return this.a[this.a.length-1]}size(){return this.a.length}}
class Queue{constructor(){this.a=[];this.h=0}enqueue(x){this.a.push(x)}dequeue(){if(this.h>=this.a.length)return undefined;return this.a[this.h++]}size(){return this.a.length-this.h}}
class MinHeap{constructor(){this.a=[]}push(x){const a=this.a;a.push(x);let i=a.length-1;while(i>0){const p=(i-1)>>1;if(a[p]<=a[i])break;[a[p],a[i]]=[a[i],a[p]];i=p}}pop(){const a=this.a;if(!a.length)return;const t=a[0],l=a.pop();if(a.length){a[0]=l;let i=0;for(;;){let m=i;const L=2*i+1,R=L+1;if(L<a.length&&a[L]<a[m])m=L;if(R<a.length&&a[R]<a[m])m=R;if(m===i)break;[a[m],a[i]]=[a[i],a[m]];i=m}}return t}size(){return this.a.length}}
function mergeSort(a){if(a.length<2)return a.slice();const m=a.length>>1,l=mergeSort(a.slice(0,m)),r=mergeSort(a.slice(m)),o=[];let i=0,j=0;while(i<l.length&&j<r.length)o.push(l[i]<=r[j]?l[i++]:r[j++]);while(i<l.length)o.push(l[i++]);while(j<r.length)o.push(r[j++]);return o}
function quickSort(a){a=a.slice();const st=[[0,a.length-1]];while(st.length){const[lo,hi]=st.pop();if(lo>=hi)continue;const p=a[(lo+hi)>>1];let i=lo,j=hi;while(i<=j){while(a[i]<p)i++;while(a[j]>p)j--;if(i<=j){[a[i],a[j]]=[a[j],a[i]];i++;j--}}st.push([lo,j],[i,hi])}return a}
function binarySearch(s,x){let l=0,h=s.length-1;while(l<=h){const m=(l+h)>>1;if(s[m]===x)return m;if(s[m]<x)l=m+1;else h=m-1}return -1}`,
"Software, Cloud & Cybersecurity":`function escapeHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function isSafeRedirect(u){return /^\\/(?![\\/\\\\])/.test(u)}
function safeUploadPath(n){const b=String(n).split(/[\\/\\\\]/).pop().replace(/\\.\\.+/g,'.');return 'uploads/'+b}
function tokensMatch(x,y){if(x.length!==y.length)return false;let d=0;for(let i=0;i<x.length;i++)d|=x.charCodeAt(i)^y.charCodeAt(i);return d===0}
function userQuery(u){return {text:'SELECT * FROM users WHERE name = $1',values:[u]}}`,
"How Modern Tech Works":`function ipToInt(ip){return ip.split('.').reduce((n,p)=>n*256+Number(p),0)}
function route(t,ip){const v=ipToInt(ip);let best=null,bl=-1;for(const r of t){const[p,l]=r.prefix.split('/');const L=+l;const m=L===0?0:Math.pow(2,32)-Math.pow(2,32-L);const pv=ipToInt(p);if(Math.floor(v/Math.pow(2,32-L))===Math.floor(pv/Math.pow(2,32-L))&&L>bl){bl=L;best=r.hop}}return best}
function locate(b){const[p1,p2,p3]=b;const A=2*(p2.x-p1.x),B=2*(p2.y-p1.y),C=p1.d**2-p2.d**2-p1.x**2+p2.x**2-p1.y**2+p2.y**2;const D=2*(p3.x-p1.x),E=2*(p3.y-p1.y),F=p1.d**2-p3.d**2-p1.x**2+p3.x**2-p1.y**2+p3.y**2;const det=A*E-B*D;return{x:(C*E-B*F)/det,y:(A*F-C*D)/det}}`,
"Technology & AI":`function scoreAnswer(a,r){const t=a.toLowerCase();if((r.mustNot||[]).some(p=>t.includes(p.toLowerCase())))return 0;if(r.maxWords&&a.trim().split(/\\s+/).length>r.maxWords)return 0;return r.must.filter(p=>t.includes(p.toLowerCase())).length/r.must.length}
function evaluate(as,r,pm){const s=as.map(a=>scoreAnswer(a,r));return{mean:s.reduce((x,y)=>x+y,0)/s.length,passRate:s.filter(v=>v>=pm).length/s.length,failures:s.map((v,i)=>v<pm?i:-1).filter(i=>i>=0)}}`,
"Neural Networks & Deep Learning":`class Net{constructor(sz){this.sz=sz;this.W=[];this.b=[];for(let l=1;l<sz.length;l++){this.W.push(Array.from({length:sz[l]},()=>Array.from({length:sz[l-1]},()=>(Math.random()*2-1)*Math.sqrt(1/sz[l-1]))));this.b.push(new Array(sz[l]).fill(0))}}
_f(x){const as=[x];let a=x;for(let l=0;l<this.W.length;l++){const last=l===this.W.length-1;a=this.W[l].map((w,j)=>{let z=this.b[l][j];for(let i=0;i<w.length;i++)z+=w[i]*a[i];return last?1/(1+Math.exp(-z)):Math.tanh(z)});as.push(a)}return as}
forward(x){const a=this._f(x);return a[a.length-1]}
train(X,Y,ep,lr){for(let e=0;e<ep;e++)for(let n=0;n<X.length;n++){const as=this._f(X[n]);let d=as[as.length-1].map((o,j)=>o-Y[n][j]);for(let l=this.W.length-1;l>=0;l--){const prev=as[l];const nd=new Array(prev.length).fill(0);for(let j=0;j<this.W[l].length;j++){for(let i=0;i<prev.length;i++){nd[i]+=this.W[l][j][i]*d[j];this.W[l][j][i]-=lr*d[j]*prev[i]}this.b[l][j]-=lr*d[j]}if(l>0)d=nd.map((v,i)=>v*(1-prev[i]*prev[i]))}}}}`}
;
