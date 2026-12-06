const CL_TASKS={
"Pre-Course: Computer Science":{title:"Ten small functions",
readme:"# Ten small functions\n\nFill in every function in `solution.js`. Each one has a comment that says exactly what it must return.\n\nPress **Run tests**. Each failing test shows the exact call it made, what it expected, what your code returned, and a button that jumps to the function.\n\nCommit as you go so you can roll back.",
files:{"solution.js":`// 1. Return the sum of all numbers in arr. sum([1,2,3]) -> 6
function sum(arr) {
  // your code
}

// 2. Return how many vowels (a, e, i, o, u, any case) are in s. countVowels("Hello") -> 2
function countVowels(s) {
}

// 3. Reverse the order of words. reverseWords("one two three") -> "three two one"
function reverseWords(s) {
}

// 4. Return an array 1..n where multiples of 3 are "Fizz", of 5 "Buzz", of both "FizzBuzz".
function fizzBuzz(n) {
}

// 5. Return the largest number in arr (arr is never empty).
function maxOf(arr) {
}

// 6. Return a new array without duplicates, keeping first-seen order. unique([1,2,1,3]) -> [1,2,3]
function unique(arr) {
}

// 7. Count words (lowercase, split on spaces). wordFreq("a b a") -> {a: 2, b: 1}
function wordFreq(s) {
}

// 8. True if s reads the same backwards, ignoring case, spaces and punctuation.
function isPalindrome(s) {
}

// 9. Flatten one level of nesting. flatten([1,[2,3],[4]]) -> [1,2,3,4]
function flatten(arr) {
}

// 10. Return the integers from a up to but not including b. range(2,5) -> [2,3,4]
function range(a, b) {
}
`},
tests:`
T("sum adds every number",{fn:"sum",hint:"Loop over arr (or use reduce) and add each number to a running total that starts at 0."},()=>{chk("sum([1,2,3])",()=>sum([1,2,3]),6);chk("sum([])",()=>sum([]),0);chk("sum([-5,5,10])",()=>sum([-5,5,10]),10)});
T("countVowels counts a, e, i, o, u",{fn:"countVowels",hint:"Lower-case the string first, then count characters that are in 'aeiou'."},()=>{chk('countVowels("Hello")',()=>countVowels("Hello"),2);chk('countVowels("AEIOU xyz")',()=>countVowels("AEIOU xyz"),5);chk('countVowels("")',()=>countVowels(""),0)});
T("reverseWords flips word order",{fn:"reverseWords",hint:"split(' '), reverse(), then join(' ')."},()=>{chk('reverseWords("one two three")',()=>reverseWords("one two three"),"three two one");chk('reverseWords("solo")',()=>reverseWords("solo"),"solo")});
T("fizzBuzz builds the list",{fn:"fizzBuzz",hint:"Check divisibility by 15 first, then 3, then 5; otherwise push the number itself."},()=>{chk("fizzBuzz(5)",()=>fizzBuzz(5),[1,2,"Fizz",4,"Buzz"]);chk("fizzBuzz(15)[14]",()=>fizzBuzz(15)[14],"FizzBuzz")});
T("maxOf finds the largest",{fn:"maxOf",hint:"Start from arr[0] (not 0) so all-negative arrays still work."},()=>{chk("maxOf([3,9,2])",()=>maxOf([3,9,2]),9);chk("maxOf([-4,-2,-9])",()=>maxOf([-4,-2,-9]),-2)});
T("unique removes duplicates",{fn:"unique",hint:"A Set keeps first-seen order: [...new Set(arr)]."},()=>{chk("unique([1,2,1,3,2])",()=>unique([1,2,1,3,2]),[1,2,3]);chk("unique([])",()=>unique([]),[])});
T("wordFreq counts words",{fn:"wordFreq",hint:"Lower-case, split on spaces, then add 1 to obj[word] for each word."},()=>{chk('wordFreq("a b a")',()=>wordFreq("a b a"),{a:2,b:1});chk('wordFreq("The the")',()=>wordFreq("The the"),{the:2})});
T("isPalindrome ignores case and punctuation",{fn:"isPalindrome",hint:"Remove everything except letters and digits, lower-case it, then compare with its reverse."},()=>{chk('isPalindrome("A man, a plan, a canal: Panama")',()=>isPalindrome("A man, a plan, a canal: Panama"),true);chk('isPalindrome("hello")',()=>isPalindrome("hello"),false)});
T("flatten removes one level of nesting",{fn:"flatten",hint:"[].concat(...arr) or arr.flat()."},()=>{chk("flatten([1,[2,3],[4]])",()=>flatten([1,[2,3],[4]]),[1,2,3,4]);chk("flatten([])",()=>flatten([]),[])});
T("range counts from a up to b",{fn:"range",hint:"A for loop from a while i < b, pushing i."},()=>{chk("range(2,5)",()=>range(2,5),[2,3,4]);chk("range(3,3)",()=>range(3,3),[])});
`},
"Computer Science Fundamentals":{title:"Data structures and sorting",
readme:"# Data structures and sorting\n\nImplement in `structures.js`:\n\n- `class Stack` with `push(x)`, `pop()`, `peek()`, `size()` (pop and peek on an empty stack return `undefined`)\n- `class Queue` with `enqueue(x)`, `dequeue()`, `size()`; dequeue must be fast, not O(n)\n- `class MinHeap` with `push(x)`, `pop()` (smallest first), `size()`\n\nImplement in `sorting.js`:\n\n- `mergeSort(arr)` and `quickSort(arr)`: return a new sorted array without calling `.sort()`\n- `binarySearch(sorted, x)`: index of x, or -1\n\nHidden tests check correctness **and speed** (100,000 numbers in under 1 second).",
files:{"structures.js":`class Stack {
  constructor() {}
  push(x) {}
  pop() {}
  peek() {}
  size() {}
}

class Queue {
  constructor() {}
  enqueue(x) {}
  dequeue() {}
  size() {}
}

class MinHeap {
  constructor() {}
  push(x) {}
  pop() {}
  size() {}
}
`,"sorting.js":`function mergeSort(arr) {
}

function quickSort(arr) {
}

function binarySearch(sorted, x) {
}
`},
tests:`
const NOSORT=Array.prototype.sort;let sortUsed=false;Array.prototype.sort=function(...a){sortUsed=true;return NOSORT.apply(this,a)};
T("Stack: last in, first out",{fn:"Stack",hint:"Keep an array; push adds to the end, pop and peek read the end."},()=>{const s=new Stack();s.push(1);s.push(2);chk("after push(1), push(2): s.peek()",()=>s.peek(),2);chk("s.pop()",()=>s.pop(),2);chk("s.size()",()=>s.size(),1);chk("s.pop()",()=>s.pop(),1);chk("s.pop() on an empty stack",()=>s.pop(),undefined)});
T("Queue: first in, first out",{fn:"Queue",hint:"Keep an array plus a head index; dequeue returns arr[head++]."},()=>{const q=new Queue();[1,2,3].forEach(x=>q.enqueue(x));chk("after enqueue 1,2,3: q.dequeue()",()=>q.dequeue(),1);chk("q.dequeue()",()=>q.dequeue(),2);chk("q.size()",()=>q.size(),1)});
T("Queue: fast with 100,000 items",{fn:"Queue",hint:"Array.shift() is O(n): 100,000 shifts is far too slow. Track a head index instead."},()=>{const q=new Queue(),t=Date.now();for(let i=0;i<1e5;i++)q.enqueue(i);for(let i=0;i<1e5;i++)q.dequeue();const ms=Date.now()-t;need(ms<500,"100,000 enqueues and dequeues took "+ms+" ms; the limit is 500 ms");chk("q.size() at the end",()=>q.size(),0)});
T("MinHeap: pops smallest first",{fn:"MinHeap",hint:"Push: add at the end and swap up while smaller than the parent. Pop: move the last item to the top and swap down."},()=>{const h=new MinHeap();[5,1,4,2,3].forEach(x=>h.push(x));const o=[];let n=0;while(h.size()&&n++<10)o.push(h.pop());chk("pop order after pushing 5,1,4,2,3",()=>o,[1,2,3,4,5])});
const R=n=>Array.from({length:n},()=>Math.floor(Math.random()*1e6)),OK=a=>Array.isArray(a)&&a.every((v,i)=>i===0||a[i-1]<=v);
T("mergeSort sorts correctly",{fn:"mergeSort",hint:"Split in half, sort each half recursively, then merge the two sorted halves."},()=>{sortUsed=false;const a=R(1000),b=mergeSort(a.slice());need(Array.isArray(b),"mergeSort returned "+fmt(b)+", not an array");need(b.length===1000,"returned "+b.length+" items; expected 1000");need(OK(b),"the result is not in ascending order");need(!sortUsed,"you called .sort(); write the merge yourself")});
T("quickSort sorts correctly",{fn:"quickSort",hint:"Pick a pivot, partition into smaller and larger, then sort each side."},()=>{sortUsed=false;const a=R(1000),b=quickSort(a.slice());need(Array.isArray(b),"quickSort returned "+fmt(b)+", not an array");need(b.length===1000,"returned "+b.length+" items; expected 1000");need(OK(b),"the result is not in ascending order");need(!sortUsed,"you called .sort(); write the partition yourself")});
T("Both sorts handle 100,000 numbers in 1 second",{fn:"quickSort",hint:"Avoid copying arrays inside loops, and avoid recursion that goes 100,000 deep."},()=>{const a=R(1e5),t=Date.now();const b=mergeSort(a.slice()),c=quickSort(a.slice());const ms=Date.now()-t;need(OK(b)&&OK(c),"one of the sorts gave a wrong result on 100,000 numbers");need(ms<1000,"took "+ms+" ms; the limit is 1000 ms")});
T("binarySearch finds the index",{fn:"binarySearch",hint:"Keep lo and hi; look at the middle; move lo or hi toward x until they cross."},()=>{const a=[1,3,5,7,9,11];chk("binarySearch([1,3,5,7,9,11], 7)",()=>binarySearch(a,7),3);chk("binarySearch([1,3,5,7,9,11], 4)",()=>binarySearch(a,4),-1);chk("binarySearch([], 1)",()=>binarySearch([],1),-1)});
Array.prototype.sort=NOSORT;
`},
"Software, Cloud & Cybersecurity":{title:"Fix five security bugs",
readme:"# Fix five security bugs\n\n`app.js` is a small web helper library with **five planted security bugs**. Each function has a comment saying what it must do safely.\n\nFind and fix every bug. Hidden tests attack each function the way a real attacker would, and each failing test shows the attack it used.",
files:{"app.js":`// 1. Escape text so it is safe to put inside HTML (including inside attributes).
function escapeHtml(s) {
  return String(s).replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 2. Only allow redirects to paths on our own site, like "/account".
function isSafeRedirect(url) {
  return url.startsWith("/");
}

// 3. Turn a user-supplied file name into a safe path inside the uploads folder.
function safeUploadPath(name) {
  return "uploads/" + name;
}

// 4. Compare a submitted token to the real one without leaking timing information.
function tokensMatch(a, b) {
  return a === b;
}

// 5. Build a SQL query for a user lookup that cannot be injected.
//    Return {text, values} for a parameterised query, using $1 as the placeholder.
function userQuery(username) {
  return { text: "SELECT * FROM users WHERE name = '" + username + "'", values: [] };
}
`},
tests:`
T("1. escapeHtml is safe inside attributes",{fn:"escapeHtml",hint:"Also escape & (first), double quotes and single quotes: &amp; &quot; &#39;"},()=>{const o=escapeHtml('<img src=x onerror="a">\\'&');need(!/[<>"']/.test(o.replace(/&(lt|gt|quot|#39|#x27|amp);/g,'')),'escapeHtml(\\'<img src=x onerror="a">\\\\\\'&\\') returned '+fmt(o)+' : quotes are still raw, so an attacker can break out of an attribute');need(o.includes('&amp;'),'& must become &amp;');chk('escapeHtml("hi")',()=>escapeHtml('hi'),'hi')});
T("2. isSafeRedirect blocks other sites",{fn:"isSafeRedirect",hint:"'//evil.com' starts with '/' but browsers treat it as another site. Require '/' followed by something that is not / or \\\\."},()=>{chk('isSafeRedirect("/account")',()=>isSafeRedirect('/account'),true);chk('isSafeRedirect("//evil.com")',()=>isSafeRedirect('//evil.com'),false);chk('isSafeRedirect("/\\\\\\\\evil.com")',()=>isSafeRedirect('/\\\\evil.com'),false);chk('isSafeRedirect("https://evil.com")',()=>isSafeRedirect('https://evil.com'),false)});
T("3. safeUploadPath blocks path traversal",{fn:"safeUploadPath",hint:"Keep only the last part of the name after any / or \\\\, and never allow '..'."},()=>{const a=safeUploadPath('../../etc/passwd');need(a.startsWith('uploads/')&&!a.includes('..')&&!a.slice(8).includes('/'),'safeUploadPath("../../etc/passwd") returned '+fmt(a)+' : that escapes the uploads folder');const b=safeUploadPath('..\\\\..\\\\win.ini');need(!b.includes('..'),'safeUploadPath("..\\\\\\\\..\\\\\\\\win.ini") returned '+fmt(b));chk('safeUploadPath("photo.png")',()=>safeUploadPath('photo.png'),'uploads/photo.png')});
T("4. tokensMatch runs in constant time",{fn:"tokensMatch",hint:"=== stops at the first different character, which leaks timing. Compare every character with XOR and OR the results together."},()=>{chk('tokensMatch("abc","abc")',()=>tokensMatch('abc','abc'),true);chk('tokensMatch("abc","abd")',()=>tokensMatch('abc','abd'),false);chk('tokensMatch("abc","ab")',()=>tokensMatch('abc','ab'),false);need(!/\\ba\\s*[!=]==?\\s*b\\b|\\bb\\s*[!=]==?\\s*a\\b/.test(String(tokensMatch)),"your function still compares the whole strings with == or ===, which stops early and leaks timing")});
T("5. userQuery is parameterised",{fn:"userQuery",hint:"Never put the username into the SQL text. Use 'WHERE name = $1' and return values: [username]."},()=>{const q=userQuery("x' OR '1'='1");need(!q.text.includes("x'"),'the attack string "x\\' OR \\'1\\'=\\'1" ended up inside the SQL text: '+fmt(q.text));need(/\\$1/.test(q.text),"the SQL text has no $1 placeholder");chk("userQuery(attack).values",()=>q.values,["x' OR '1'='1"])});
`},
"How Modern Tech Works":{title:"A router and a GPS solver",
readme:"# A router and a GPS solver\n\nTwo small models of real technology, in `tech.js`:\n\n1. `route(table, ip)`: `table` is a list of `{prefix: \"10.1.0.0/16\", hop: \"B\"}`. Return the `hop` of the **longest matching prefix** for the IPv4 address, or `null`. This is what every internet router does.\n2. `locate(beacons)`: three `{x, y, d}` objects, each a known position and a measured distance. Return `{x, y}`, the receiver's position, within 0.01. This is 2D trilateration, the idea behind GPS.",
files:{"tech.js":`function ipToInt(ip) {
  // helper: "10.0.0.1" -> 167772161
  return ip.split(".").reduce((n, p) => n * 256 + Number(p), 0);
}

function route(table, ip) {
}

function locate(beacons) {
}
`},
tests:`
const tb=[{prefix:"0.0.0.0/0",hop:"default"},{prefix:"10.0.0.0/8",hop:"A"},{prefix:"10.1.0.0/16",hop:"B"},{prefix:"10.1.2.0/24",hop:"C"}];
T("route picks the longest matching prefix",{fn:"route",hint:"For each entry, compare the first L bits of the address and the prefix (L = number after /). Keep the match with the biggest L."},()=>{chk('route(table, "10.1.2.9")',()=>route(tb,"10.1.2.9"),"C");chk('route(table, "10.1.9.9")',()=>route(tb,"10.1.9.9"),"B");chk('route(table, "10.9.9.9")',()=>route(tb,"10.9.9.9"),"A")});
T("route falls back to the default, or null",{fn:"route",hint:"A /0 prefix matches everything. With no /0 entry and no match, return null."},()=>{chk('route(table, "8.8.8.8")',()=>route(tb,"8.8.8.8"),"default");chk('route(table without 0.0.0.0/0, "8.8.8.8")',()=>route(tb.slice(1),"8.8.8.8"),null)});
const L=(px,py)=>[[0,0],[10,0],[0,10]].map(([x,y])=>({x,y,d:Math.hypot(px-x,py-y)}));const near=(p,x,y)=>p&&Math.abs(p.x-x)<0.01&&Math.abs(p.y-y)<0.01;
T("locate finds a point inside the beacons",{fn:"locate",hint:"Subtract the circle equations pairwise to get two straight-line equations, then solve the 2x2 system."},()=>{chk("locate(beacons around (3, 4))",()=>locate(L(3,4)),{x:3,y:4},{test:p=>near(p,3,4),want:"{x: 3, y: 4} within 0.01"})});
T("locate works outside the beacons too",{fn:"locate",hint:"Your method must not assume the point is inside the triangle."},()=>{chk("locate(beacons around (-7.5, 12.25))",()=>locate(L(-7.5,12.25)),{x:-7.5,y:12.25},{test:p=>near(p,-7.5,12.25),want:"{x: -7.5, y: 12.25} within 0.01"})});
`},
"Technology & AI":{title:"An AI answer evaluator",
readme:"# An AI answer evaluator\n\nTeams that use AI models test them with an evaluation harness. Build one in `evals.js`:\n\n- `scoreAnswer(answer, rubric)`: `rubric` is `{must: [...], mustNot: [...], maxWords?: n}`. Score = share of `must` phrases present (case-insensitive). Score 0 if any `mustNot` phrase appears, or if the answer has more than `maxWords` words.\n- `evaluate(answers, rubric, passMark)`: returns `{mean, passRate, failures}`; `failures` lists the indexes of answers scoring below `passMark`.",
files:{"evals.js":`function scoreAnswer(answer, rubric) {
}

function evaluate(answers, rubric, passMark) {
}
`},
tests:`
const rb={must:["photosynthesis","sunlight","glucose"],mustNot:["I am not sure"],maxWords:40};const close=(a,b)=>typeof a==='number'&&Math.abs(a-b)<1e-9;
T("scoreAnswer gives partial credit",{fn:"scoreAnswer",hint:"Count how many must-phrases appear in the lower-cased answer, divided by must.length."},()=>{chk('scoreAnswer("Photosynthesis uses sunlight.", rubric)',()=>scoreAnswer("Photosynthesis uses sunlight.",rb),2/3,{test:v=>close(v,2/3),want:"0.6667 (2 of 3 phrases)"})});
T("scoreAnswer ignores letter case",{fn:"scoreAnswer",hint:"Lower-case both the answer and each phrase before comparing."},()=>{chk('scoreAnswer("SUNLIGHT drives photosynthesis to make Glucose", rubric)',()=>scoreAnswer("SUNLIGHT drives photosynthesis to make Glucose",rb),1)});
T("scoreAnswer: a banned phrase scores 0",{fn:"scoreAnswer",hint:"Check mustNot before anything else and return 0 if one appears."},()=>{chk('scoreAnswer("I am not sure, photosynthesis sunlight glucose", rubric)',()=>scoreAnswer("I am not sure, photosynthesis sunlight glucose",rb),0)});
T("scoreAnswer: too long scores 0",{fn:"scoreAnswer",hint:"Split on whitespace to count words; over maxWords returns 0."},()=>{chk("scoreAnswer(a 60-word answer, rubric)",()=>scoreAnswer(("photosynthesis sunlight glucose ").repeat(20),rb),0)});
T("evaluate summarises a batch",{fn:"evaluate",hint:"Score every answer, then mean = average, passRate = share at or above passMark, failures = indexes below it."},()=>{const r=evaluate(["photosynthesis sunlight glucose","sunlight","nothing"],rb,0.5);need(r&&typeof r==='object',"evaluate returned "+fmt(r)+", not an object");chk("result.mean",()=>r.mean,4/9,{test:v=>close(v,4/9),want:"0.4444"});chk("result.passRate",()=>r.passRate,1/3,{test:v=>close(v,1/3),want:"0.3333"});chk("result.failures",()=>r.failures,[1,2])});
`},
"Neural Networks & Deep Learning":{title:"A neural network from scratch",
readme:"# A neural network from scratch\n\nIn `net.js`, build a small fully connected neural network **with no libraries**:\n\n- `new Net(sizes)`, e.g. `new Net([2, 16, 1])`: random small weights\n- `forward(x)`: returns the output array for one input (tanh or ReLU in hidden layers, sigmoid at the output)\n- `train(X, Y, epochs, lr)`: gradient descent with backpropagation\n\nThe hidden test trains your network on a **two-moons** dataset and checks accuracy on points it never saw. You pass at **90%** or better, trained in under 8 seconds.",
files:{"net.js":`class Net {
  constructor(sizes) {
    this.sizes = sizes;
    // create weights and biases here
  }

  forward(x) {
    // return the output layer as an array
  }

  train(X, Y, epochs, lr) {
    // X: array of inputs, Y: array of target arrays, e.g. [[1], [0], ...]
  }
}
`},
tests:`
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const moons=n=>{const X=[],Y=[];for(let i=0;i<n;i++){const t=rnd()*Math.PI,c=i%2;const x=c?1-Math.cos(t):Math.cos(t),y=c?0.5-Math.sin(t):Math.sin(t);X.push([x+(rnd()-0.5)*0.2,y+(rnd()-0.5)*0.2]);Y.push([c])}return[X,Y]};
T("forward returns one probability",{fn:"forward",hint:"Multiply by each layer's weights, add biases, apply the activation; the last layer uses sigmoid so the output is between 0 and 1."},()=>{const n=new Net([2,4,1]);chk("new Net([2,4,1]).forward([0.1, 0.2])",()=>n.forward([0.1,0.2]),null,{test:o=>Array.isArray(o)&&o.length===1&&o[0]>0&&o[0]<1,want:"an array with one number between 0 and 1"})});
T("learns two moons to 90% on unseen points",{fn:"train",hint:"For each example: forward pass, output error = output - target, then push the error back layer by layer (multiply by the tanh derivative 1 - a²) and update weights by lr × error × input."},()=>{const[X,Y]=moons(400),[Xt,Yt]=moons(200);const n=new Net([2,16,1]);const t=Date.now();n.train(X,Y,300,0.1);const ms=Date.now()-t;need(ms<=8000,"training took "+ms+" ms; the limit is 8000 ms");let ok=0;Xt.forEach((x,i)=>{const o=n.forward(x);if((o&&o[0]>0.5?1:0)===Yt[i][0])ok++});const acc=ok/Xt.length;LOG("accuracy on unseen points: "+(acc*100).toFixed(1)+"%");need(acc>=0.9,"accuracy on unseen points was "+(acc*100).toFixed(1)+"%; you need 90%")});
`}
};
