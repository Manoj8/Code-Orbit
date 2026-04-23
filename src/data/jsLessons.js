export const jsLessons = [
{id:'js-vars',cat:'js',icon:'📦',title:'let, const & var',time:'25 min',desc:'Block scope vs function scope — why var is dangerous and const is your default choice.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>📦 Three Ways to Declare Variables</h2>
<p>JavaScript has three keywords for creating variables. Understanding the difference is one of the most common interview questions.</p>

<h3>const — Your Default Choice</h3>
<p><code class="il">const</code> means the variable <strong>cannot be reassigned</strong> after creation. This doesn't mean the value is frozen — objects and arrays can still be modified internally.</p>
<div class="ce"><pre><span class="kw">const</span> name = <span class="str">"Alice"</span>;
name = <span class="str">"Bob"</span>; <span class="cm">// ❌ TypeError: Assignment to constant variable</span>

<span class="cm">// BUT — objects/arrays CAN be modified!</span>
<span class="kw">const</span> user = { name: <span class="str">"Alice"</span> };
user.name = <span class="str">"Bob"</span>;  <span class="cm">// ✅ Fine — modifying property, not reassigning variable</span>
user = {};          <span class="cm">// ❌ Error — can't reassign the variable itself</span>

<span class="kw">const</span> arr = [<span class="num">1</span>, <span class="num">2</span>];
arr.<span class="fn">push</span>(<span class="num">3</span>);  <span class="cm">// ✅ Fine — [1, 2, 3]</span>
arr = [];     <span class="cm">// ❌ Error</span></pre></div>

<h3>let — For Values That Change</h3>
<p><code class="il">let</code> allows reassignment. Use it for loop counters, toggles, and values that genuinely need to change.</p>
<div class="ce"><pre><span class="kw">let</span> count = <span class="num">0</span>;
count = <span class="num">1</span>;   <span class="cm">// ✅ Fine</span>
count++;     <span class="cm">// ✅ Fine — now 2</span>

<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < <span class="num">5</span>; i++) {
  <span class="cm">// i changes each iteration — let is correct here</span>
}</pre></div>

<h3>var — Never Use This</h3>
<p><code class="il">var</code> is function-scoped (not block-scoped), gets hoisted as <code class="il">undefined</code>, and leaks out of blocks. It's a legacy keyword that causes bugs.</p>
<div class="ce"><pre><span class="cm">// var leaks out of blocks!</span>
<span class="kw">if</span> (<span class="kw">true</span>) {
  <span class="kw">var</span> leaked = <span class="str">"oops"</span>;
  <span class="kw">let</span> safe = <span class="str">"ok"</span>;
}
console.<span class="fn">log</span>(leaked); <span class="cm">// "oops" — var escaped the block!</span>
console.<span class="fn">log</span>(safe);   <span class="cm">// ❌ ReferenceError — let stays in its block</span></pre></div>

<div class="kbox"><h4>📌 Key Points</h4>
<ul><li>Default to <code class="il">const</code> — only use <code class="il">let</code> when you need to reassign</li>
<li>Never use <code class="il">var</code> — it has unpredictable scoping</li>
<li><code class="il">const</code> objects can be mutated — only the binding is constant</li>
<li>In React: <code class="il">const [count, setCount] = useState(0)</code> uses const because you never reassign the variable</li></ul></div></div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">variables.js</span><button class="rbtn" onclick="runJS('vars')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-vars">// Try changing const to let and see what happens
const name = "Alice";
console.log("Name:", name);

// const objects CAN be modified
const user = { name: "Alice", age: 28 };
user.age = 29;  // This works!
console.log("User:", user);

// let for things that change
let count = 0;
for (let i = 0; i < 5; i++) {
  count += i;
}
console.log("Count:", count);

// var leaks out of blocks
if (true) {
  var leaked = "I escaped!";
  let contained = "I stayed!";
}
console.log("var leaked:", leaked);
try { console.log(contained); } catch(e) { console.log("let contained: ReferenceError"); }</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-vars"></div></div></div></div></div>

<div class="itip"><strong>🏢 Interview:</strong> "What's the difference between let, const, and var?" → const can't be reassigned (but objects can be mutated). let is block-scoped and reassignable. var is function-scoped, hoisted as undefined, and should never be used in modern code.<div class="viz"><div class="viz-title">🔍 var vs let vs const</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px;text-align:center"><strong style="color:#ff6b6b">var ❌</strong><br>Function-scoped<br>Hoisted as undefined<br>Can redeclare<br>Leaks from blocks</div><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px;text-align:center"><strong style="color:#667eea">let ✅</strong><br>Block-scoped<br>TDZ error<br>Can reassign<br>Loop counters</div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px;text-align:center"><strong style="color:#51cf66">const ✅✅</strong><br>Block-scoped<br>TDZ error<br>Cannot reassign<br>DEFAULT choice</div></div></div></div>`}
]
},

{id:'js-arrows',cat:'js',icon:'➡️',title:'Arrow Functions & Template Literals',time:'30 min',desc:'Concise function syntax, backtick strings with expressions, default params, rest/spread.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>➡️ Arrow Functions</h2>
<p>Arrow functions are a shorter syntax for writing functions. They also handle <code class="il">this</code> differently (lexical binding), which is why React uses them everywhere.</p>

<h3>Basic Syntax</h3>
<div class="ce"><pre><span class="cm">// Traditional function</span>
<span class="kw">function</span> <span class="fn">add</span>(a, b) {
  <span class="kw">return</span> a + b;
}

<span class="cm">// Arrow function — concise</span>
<span class="kw">const</span> <span class="fn">add</span> = (a, b) => a + b;  <span class="cm">// implicit return (no braces)</span>

<span class="cm">// With body — needs { } and explicit return</span>
<span class="kw">const</span> <span class="fn">greet</span> = (name) => {
  <span class="kw">const</span> msg = <span class="str">\`Hello, \${name}!\`</span>;
  <span class="kw">return</span> msg;
};

<span class="cm">// Returning an object — wrap in ()</span>
<span class="kw">const</span> <span class="fn">makeUser</span> = (name) => ({ name, role: <span class="str">"dev"</span> });

<span class="cm">// Single param — parentheses optional</span>
<span class="kw">const</span> <span class="fn">double</span> = x => x * <span class="num">2</span>;</pre></div>

<h3>Default Parameters</h3>
<div class="ce"><pre><span class="kw">const</span> <span class="fn">greet</span> = (name = <span class="str">"World"</span>) => <span class="str">\`Hello, \${name}!\`</span>;
<span class="fn">greet</span>();         <span class="cm">// "Hello, World!"</span>
<span class="fn">greet</span>(<span class="str">"Alice"</span>); <span class="cm">// "Hello, Alice!"</span></pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🔤 Template Literals</h2>
<p>Template literals use backtick characters and allow embedding any JavaScript expression inside the string with dollar-brace syntax. They also support multi-line strings without escape characters.</p>
<div class="ce"><pre><span class="kw">const</span> name = <span class="str">"Alice"</span>, age = <span class="num">28</span>;

<span class="cm">// String interpolation</span>
<span class="kw">const</span> msg = <span class="str">"Hello "</span> + name + <span class="str">", you are "</span> + age;
<span class="cm">// With template literal:</span>
<span class="cm">// const msg = &#96;Hello \${name}, you are \${age}&#96;;</span>

<span class="cm">// Multi-line strings</span>
<span class="kw">const</span> html = <span class="str">"&lt;div&gt;\n"</span> +
  <span class="str">"  &lt;h2&gt;"</span> + title + <span class="str">"&lt;/h2&gt;\n"</span> +
  <span class="str">"&lt;/div&gt;"</span>;
<span class="cm">// vs template literal: cleaner, readable, embedded expressions</span></pre></div>

<h3>Default Parameters</h3>
<div class="ce"><pre><span class="kw">const</span> <span class="fn">greet</span> = (name = <span class="str">"World"</span>) =&gt; <span class="str">"Hello "</span> + name;
<span class="fn">greet</span>();         <span class="cm">// "Hello World"</span>
<span class="fn">greet</span>(<span class="str">"Alice"</span>); <span class="cm">// "Hello Alice"</span></pre></div>, age = <span class="num">28</span>;

<span class="cm">// String interpolation</span>
<span class="kw">const</span> msg = <span class="str">\`Hello \${name}, you are \${age}!\`</span>;
<span class="cm">// Any expression works: \${age + 1}, \${arr.length}, \${condition ? 'yes' : 'no'}</span>

<span class="cm">// Multi-line strings</span>
<span class="kw">const</span> html = <span class="str">\`
  &lt;div class="card"&gt;
    &lt;h2&gt;\${name}&lt;/h2&gt;
    &lt;p&gt;Age: \${age}&lt;/p&gt;
  &lt;/div&gt;
\`</span>;</pre></div></div>`},
{tab:'🎯 ... Rest & Sprea…',html:`<div class="ls"><h2>... Rest & Spread</h2>
<p>The <code class="il">...</code> operator does two things depending on context:</p>
<div class="ce"><pre><span class="cm">// REST — collect arguments into an array</span>
<span class="kw">const</span> <span class="fn">sum</span> = (...nums) => nums.<span class="fn">reduce</span>((a,b) => a+b, <span class="num">0</span>);
<span class="fn">sum</span>(<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>);  <span class="cm">// 6</span>

<span class="cm">// SPREAD — expand array/object</span>
<span class="kw">const</span> arr = [<span class="num">1</span>, <span class="num">2</span>];
<span class="kw">const</span> arr2 = [...arr, <span class="num">3</span>, <span class="num">4</span>];  <span class="cm">// [1, 2, 3, 4]</span>

<span class="kw">const</span> obj = { name: <span class="str">"Alice"</span> };
<span class="kw">const</span> obj2 = { ...obj, age: <span class="num">28</span> };  <span class="cm">// { name: "Alice", age: 28 }</span></pre></div>
<div class="itip"><strong>⚛️ React:</strong> Spread is how you update state immutably: <code class="il">setUser(prev => ({...prev, name: "new"}))</code>. Arrow functions avoid <code class="il">this</code> binding issues in event handlers.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Arrow functions have no own <code class="il">this</code> — inherits from parent</li><li>Single expression = implicit return (no braces needed)</li><li>Returning objects: wrap in <code class="il">() => ({...})</code></li><li>Use ...rest for variable arguments, ...spread to copy/merge</li></ul></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try Arrows</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">arrows.js</span><button class="rbtn" onclick="runJS('arw')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-arw">// Arrow syntax
const add = (a, b) => a + b;
console.log("add:", add(2, 3));

// Implicit return
const double = x => x * 2;
console.log("double:", double(5));

// Return object (wrap in parens)
const makeUser = (n) => ({ name: n, role: "dev" });
console.log("user:", makeUser("Alice"));

// Default params
const greet = (name = "World") => "Hello " + name;
console.log(greet());
console.log(greet("Alice"));

// Rest + Spread
const sum = (...nums) => nums.reduce((a,b) => a+b, 0);
console.log("sum:", sum(1,2,3,4,5));

const arr = [1, 2];
const arr2 = [...arr, 3, 4];
console.log("spread:", arr2);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-arw"></div></div></div></div><div class="viz"><div class="viz-title">⚖️ Regular vs Arrow</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">Regular function</strong><br>Own this (dynamic)<br>Has arguments object<br>Can be constructor<br><code>function add(a,b){return a+b}</code></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">Arrow function</strong><br>Parent this (lexical)<br>No arguments<br>Cannot be constructor<br><code>const add = (a,b) => a+b</code></div></div></div></div>`}]
},

{id:'js-scope',cat:'js',icon:'🔭',title:'Scope & Scope Chain',time:'30 min',desc:'Where variables live — lexical scope, block scope, and how JavaScript resolves variable names.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🔭 What Is Scope?</h2><p>Scope determines <strong>where a variable can be accessed</strong> in your code. JavaScript uses <strong>lexical (static) scope</strong> — the scope is determined by where you write the code, not where it runs.</p><h3>Three Types of Scope</h3><ul><li><strong>Global scope</strong> — variables declared outside any function. Accessible everywhere.</li><li><strong>Function scope</strong> — variables declared inside a function. Only accessible inside that function.</li><li><strong>Block scope</strong> — variables declared with let/const inside { }. Only accessible inside that block.</li></ul><div class="ce"><pre>const global = "everywhere";

function outer() {
  const outerVar = "in outer";
  
  function inner() {
    const innerVar = "in inner";
    console.log(global);    // ✅ sees global
    console.log(outerVar);  // ✅ sees parent
    console.log(innerVar);  // ✅ sees own
  }
  inner();
  console.log(innerVar);  // ❌ ReferenceError
}</pre></div></div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 Scope Chain Visualization</h2><div class="viz"><div class="viz-title">🔍 How JavaScript Resolves Variables</div><div style="font-family:sans-serif;font-size:.88rem"><div style="background:#667eea15;border:2px solid #667eea;border-radius:14px;padding:16px"><strong style="color:#667eea;font-size:1rem">🌍 Global Scope</strong><br><code style="font-size:.82rem">const global = "everywhere"</code><div style="background:#a777e315;border:2px solid #a777e3;border-radius:12px;padding:14px;margin-top:10px"><strong style="color:#a777e3">📦 outer() Function Scope</strong><br><code style="font-size:.82rem">const outerVar = "in outer"</code><div style="background:#51cf6615;border:2px solid #51cf66;border-radius:10px;padding:12px;margin-top:10px"><strong style="color:#51cf66">🔒 inner() Function Scope</strong><br><code style="font-size:.82rem">const innerVar = "in inner"</code><br><br><span style="font-size:.82rem">When inner() uses a variable, JS searches:<br>1️⃣ inner scope → 2️⃣ outer scope → 3️⃣ global scope<br>Not found anywhere? → <span style="color:#ff6b6b">ReferenceError</span></span></div></div></div></div></div><h3>Block Scope (let/const vs var)</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:14px;font-family:sans-serif;font-size:.85rem"><strong style="color:#ff6b6b">var — function scoped</strong><div class="ce" style="margin-top:8px"><pre>if (true) {
  var x = 1; // leaks!
}
console.log(x); // 1 ✅</pre></div></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:14px;font-family:sans-serif;font-size:.85rem"><strong style="color:#51cf66">let/const — block scoped</strong><div class="ce" style="margin-top:8px"><pre>if (true) {
  let x = 1; // contained
}
console.log(x); // ❌ Error</pre></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Inner scopes can see outer — outer CANNOT see inner</li><li>let/const are block-scoped, var is function-scoped</li><li>The scope chain is the foundation of closures</li></ul></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">scp.js</span><button class="rbtn" onclick="runJS('scp')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-scp">// Scope chain demo
const global = "I'm global";

function outer() {
  const outerVar = "I'm in outer";
  
  function inner() {
    const innerVar = "I'm in inner";
    console.log(global);    // ✅ sees global
    console.log(outerVar);  // ✅ sees parent
    console.log(innerVar);  // ✅ sees own
  }
  inner();
  // console.log(innerVar); // ❌ would error
}
outer();</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-scp"></div></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "What is lexical scope?" — Scope determined by where code is written, not where it runs. Inner functions can see outer variables. This is the foundation of closures.</div></div>`}]
},

{id:'js-closures',cat:'js',icon:'🔒',title:'Closures',time:'45 min',desc:'Functions that remember outer variables — the #1 most tested JavaScript interview concept.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🔒 What Is a Closure?</h2>
<p>A closure happens when a function <strong>remembers and accesses variables</strong> from its outer scope, even after that outer function has finished executing. The inner function "closes over" those variables.</p>
<p>Think of it like a backpack: the inner function carries the outer variables with it wherever it goes.</p>

<div class="ce"><pre><span class="kw">function</span> <span class="fn">createCounter</span>() {
  <span class="kw">let</span> count = <span class="num">0</span>;  <span class="cm">// this variable persists!</span>

  <span class="kw">return</span> <span class="kw">function</span>() {
    count++;
    <span class="kw">return</span> count;
  };
}

<span class="kw">const</span> counter = <span class="fn">createCounter</span>();
<span class="cm">// createCounter has finished, but count lives on!</span>

counter();  <span class="cm">// 1</span>
counter();  <span class="cm">// 2</span>
counter();  <span class="cm">// 3 — count is remembered between calls!</span>

<span class="cm">// Each call creates a SEPARATE closure</span>
<span class="kw">const</span> counter2 = <span class="fn">createCounter</span>();
counter2();  <span class="cm">// 1 — independent count</span></pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🐛 The Classic Bug: var in a Loop</h2>
<p>This is the #1 closure interview question. With <code class="il">var</code>, all iterations share the same variable:</p>
<div class="ce"><pre><span class="cm">// ❌ Bug with var — all share one variable</span>
<span class="kw">for</span> (<span class="kw">var</span> i = <span class="num">0</span>; i < <span class="num">3</span>; i++) {
  <span class="fn">setTimeout</span>(() => console.<span class="fn">log</span>(i), <span class="num">100</span>);
}
<span class="cm">// Output: 3, 3, 3  — i is 3 after the loop ends!</span>

<span class="cm">// ✅ Fix with let — each iteration gets its own copy</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < <span class="num">3</span>; i++) {
  <span class="fn">setTimeout</span>(() => console.<span class="fn">log</span>(i), <span class="num">100</span>);
}
<span class="cm">// Output: 0, 1, 2  ✓</span></pre></div></div>`},
{tab:'💼 Patterns',html:`<div class="ls"><h2>💼 Practical Use Cases</h2>
<h3>1. Data Privacy</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">createBankAccount</span>(initialBalance) {
  <span class="kw">let</span> balance = initialBalance;  <span class="cm">// private!</span>
  <span class="kw">return</span> {
    <span class="fn">deposit</span>(amount)  { balance += amount; },
    <span class="fn">withdraw</span>(amount) { <span class="kw">if</span>(amount <= balance) balance -= amount; },
    <span class="fn">getBalance</span>()     { <span class="kw">return</span> balance; }
  };
}
<span class="kw">const</span> acct = <span class="fn">createBankAccount</span>(<span class="num">1000</span>);
acct.<span class="fn">deposit</span>(<span class="num">500</span>);
acct.<span class="fn">getBalance</span>(); <span class="cm">// 1500 — balance is private, can't be accessed directly</span></pre></div>

<h3>2. Function Factories</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">createMultiplier</span>(factor) {
  <span class="kw">return</span> (n) => n * factor;  <span class="cm">// factor is "closed over"</span>
}
<span class="kw">const</span> double = <span class="fn">createMultiplier</span>(<span class="num">2</span>);
<span class="kw">const</span> triple = <span class="fn">createMultiplier</span>(<span class="num">3</span>);
<span class="fn">double</span>(<span class="num">5</span>);  <span class="cm">// 10</span>
<span class="fn">triple</span>(<span class="num">5</span>);  <span class="cm">// 15</span></pre></div></div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Closure Lab</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">closures.js</span><button class="rbtn" onclick="runJS('cls')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-cls">// Counter closure
function createCounter() {
  let count = 0;
  return () => ++count;
}

const c1 = createCounter();
const c2 = createCounter();

console.log("c1:", c1(), c1(), c1());  // 1, 2, 3
console.log("c2:", c2());  // 1 — separate closure!

// Function factory
function multiplier(factor) {
  return (n) => n * factor;
}
const double = multiplier(2);
const triple = multiplier(3);
console.log("double(5):", double(5));
console.log("triple(5):", triple(5));

// The var loop bug
console.log("\nvar loop bug:");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 50);
}
// Wait then show let fix
setTimeout(() => {
  console.log("\nlet loop fix:");
  for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j), 50);
  }
}, 200);</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-cls"></div></div></div></div></div>

<div class="itip"><strong>🏢 MS Interview:</strong> Be ready to: (1) define a closure, (2) explain the var loop bug + let fix, (3) give a practical example (counter, factory, data privacy). React hooks ARE closures internally — useState "closes over" the state value.<div class="viz"><div class="viz-title">🎒 Closure = Function + Backpack</div><div style="font-family:sans-serif;font-size:.85rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:12px;padding:16px"><strong style="color:#667eea">createCounter() runs and returns a function</strong><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px;margin-top:8px"><strong style="color:#a777e3">Returned function carries a "backpack":</strong><br><code style="font-size:.82rem">let count = 0</code> ← lives in the backpack!<br><br>counter() → count becomes 1<br>counter() → count becomes 2<br>counter() → count becomes 3<br><br><span style="color:#888;font-size:.8rem">The variable persists between calls because the inner function "closes over" it</span></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Closure = function that remembers outer variables</li><li>Variables persist even after outer function returns</li><li>Each closure instance has its own copy of the variables</li><li>Classic bug: var in loops (fix with let)</li></ul></div></div>`}
]
},

{id:'js-hoisting',cat:'js',icon:'⬆️',title:'Hoisting',time:'25 min',desc:'How JavaScript moves declarations to the top — var→undefined, functions→fully hoisted, let/const→TDZ error.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>⬆️ What Is Hoisting?</h2><p>Before running your code, JavaScript scans through it and "hoists" (lifts) declarations to the top of their scope. But <strong>different things hoist differently</strong>.</p><h3>var — Hoisted as undefined</h3><p>The declaration is hoisted, but the value stays in place.</p><div class="ce"><pre>console.log(x);  // undefined (not an error!)
var x = 5;
console.log(x);  // 5

// JS sees this as:
// var x;           ← hoisted
// console.log(x);  ← undefined
// x = 5;           ← assignment stays</pre></div><h3>Function Declarations — Fully Hoisted</h3><div class="ce"><pre>greet();  // ✅ works!
function greet() { console.log("Hi!"); }

// But function EXPRESSIONS are NOT:
sayHi();  // ❌ TypeError
var sayHi = function() { console.log("Hi"); };</pre></div><h3>let/const — Temporal Dead Zone (TDZ)</h3><div class="ce"><pre>console.log(y);  // ❌ ReferenceError
let y = 5;
// The zone between scope start and declaration = TDZ</pre></div></div>`},
{tab:'🎯 Cheat Sheet',html:`<div class="ls"><h2>🎯 Hoisting Visual</h2><div class="viz"><div class="viz-title">📊 What Gets Hoisted?</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.88rem"><thead><tr style="background:#667eea;color:#fff"><th style="padding:10px 14px;text-align:left">Declaration</th><th style="padding:10px 14px;text-align:left">Hoisted?</th><th style="padding:10px 14px;text-align:left">Value Before Declaration</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:10px 14px"><code>var x = 5</code></td><td style="padding:10px 14px">✅ Yes</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">undefined</td></tr><tr style="border-bottom:1px solid #eee;background:#51cf6608"><td style="padding:10px 14px"><code>function f() {}</code></td><td style="padding:10px 14px">✅ Fully</td><td style="padding:10px 14px;color:#51cf66;font-weight:bold">The function itself ✓</td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:10px 14px"><code>var f = function(){}</code></td><td style="padding:10px 14px">✅ var only</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">undefined (not the fn)</td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:10px 14px"><code>let / const</code></td><td style="padding:10px 14px">⚠️ TDZ</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">ReferenceError ❌</td></tr><tr style="background:#ff6b6b08"><td style="padding:10px 14px"><code>class C {}</code></td><td style="padding:10px 14px">⚠️ TDZ</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">ReferenceError ❌</td></tr></tbody></table></div><div class="itip"><strong>🏢 Interview:</strong> In "what's the output?" questions — always check hoisting first. Mentally move var up as undefined, check if functions are declarations or expressions.</div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">hst.js</span><button class="rbtn" onclick="runJS('hst')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-hst">// Hoisting demo
console.log("--- var hoisting ---");
console.log("x before:", typeof x); // undefined
var x = 5;
console.log("x after:", x);

console.log("\n--- function hoisting ---");
greet(); // works!
function greet() { console.log("Hello! (fully hoisted)"); }

console.log("\n--- let TDZ ---");
try {
  console.log(y);
} catch(e) {
  console.log("let y:", e.message);
}
let y = 10;</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-hst"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>var hoists as undefined</li><li>Function declarations fully hoist</li><li>let/const have TDZ — ReferenceError before declaration</li><li>Function expressions follow var/let/const rules</li></ul></div></div>`}]
},

{id:'js-this',cat:'js',icon:'👉',title:'"this" Keyword',time:'40 min',desc:'Regular functions: this = whoever calls it. Arrow functions: this = parent scope. call/apply/bind.',
sections:[
{tab:'📖 Rules',html:`<div class="ls"><h2>👉 How "this" Works</h2><p><code class="il">this</code> refers to the context where a function executes. Its value depends on <strong>how the function is called</strong>, not where it's written.</p><h3>Rule 1: Method → this = the object</h3><div class="ce"><pre>const user = {
  name: "Alice",
  greet() { console.log(this.name); }
};
user.greet();  // "Alice" — this = user (left of dot)</pre></div><h3>Rule 2: Regular call → this = undefined/window</h3><div class="ce"><pre>const fn = user.greet;
fn();  // undefined — no dot = no object!</pre></div><h3>Rule 3: Arrow → this = parent scope</h3><div class="ce"><pre>const obj = {
  name: "Bob",
  greet: () => console.log(this.name)
};
obj.greet();  // undefined — arrow doesn't bind this!</pre></div><h3>Rule 4: call/apply/bind → manual this</h3><div class="ce"><pre>function hi() { console.log(this.name); }
hi.call({name:"Alice"});    // "Alice" — invoke now
hi.apply({name:"Bob"});     // "Bob" — args as array  
const fn = hi.bind({name:"Carol"});  // returns new fn
fn();  // "Carol"</pre></div></div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 "this" Decision Tree</h2><div class="viz"><div class="viz-title">🔍 How to determine "this"</div><div style="font-family:sans-serif;font-size:.88rem;text-align:center"><div style="background:#667eea;color:#fff;padding:12px;border-radius:10px;display:inline-block;font-weight:bold">How was the function called?</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;text-align:left"><div style="background:#a777e315;border:2px solid #a777e3;border-radius:10px;padding:14px"><strong style="color:#a777e3">obj.method()</strong><br><code>this = obj</code><br><span style="font-size:.8rem;color:#666">The object before the dot</span></div><div style="background:#ff6b6b15;border:2px solid #ff6b6b;border-radius:10px;padding:14px"><strong style="color:#ff6b6b">standalone()</strong><br><code>this = undefined</code><br><span style="font-size:.8rem;color:#666">No dot = no context</span></div><div style="background:#51cf6615;border:2px solid #51cf66;border-radius:10px;padding:14px"><strong style="color:#51cf66">arrow function</strong><br><code>this = parent scope</code><br><span style="font-size:.8rem;color:#666">Inherits from where defined</span></div><div style="background:#ffe66d30;border:2px solid #ffe66d;border-radius:10px;padding:14px"><strong style="color:#a07800">call/apply/bind</strong><br><code>this = first argument</code><br><span style="font-size:.8rem;color:#666">Manually set</span></div></div></div></div><div class="itip"><strong>⚛️ React:</strong> Arrow functions don't have own this — that's why React uses them for event handlers. No more .bind(this) needed!</div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">ths.js</span><button class="rbtn" onclick="runJS('ths')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-ths">const user = {
  name: "Alice",
  greet() { console.log("Method:", this.name); }
};
user.greet(); // "Alice"

const fn = user.greet;
try { fn(); } catch(e) { console.log("Standalone:", e.message); }

// Arrow inherits parent this
const team = {
  name: "Dev Team",
  print() {
    const arrow = () => console.log("Arrow:", this.name);
    arrow(); // "Dev Team" ← from parent
  }
};
team.print();

// bind
function hi() { console.log("Bind:", this.name); }
const bound = hi.bind({name: "Carol"});
bound();</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-ths"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Method call: this = object before dot</li><li>Standalone: this = undefined (strict)</li><li>Arrow: this = parent scope (lexical)</li><li>call/apply/bind: this = first argument</li></ul></div></div>`}]
},

{id:'js-equality',cat:'js',icon:'⚖️',title:'== vs === & Falsy Values',time:'20 min',desc:'Always use strict equality. Memorize the 6 falsy values and the truthy surprises.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>⚖️ Strict vs Loose Equality</h2>
<p><code class="il">===</code> (strict) checks value AND type. <code class="il">==</code> (loose) converts types before comparing, leading to unexpected results.</p>
<div class="ce"><pre><span class="cm">// Loose equality — type coercion surprises</span>
<span class="num">0</span> == <span class="str">""</span>         <span class="cm">// true  (both become 0)</span>
<span class="num">0</span> == <span class="str">"0"</span>        <span class="cm">// true  (string converts to number)</span>
<span class="str">""</span> == <span class="str">"0"</span>       <span class="cm">// false (no coercion rule matches)</span>
<span class="kw">false</span> == <span class="str">""</span>     <span class="cm">// true  (both become 0)</span>
<span class="kw">null</span> == <span class="kw">undefined</span> <span class="cm">// true (special case)</span>

<span class="cm">// Strict equality — no surprises</span>
<span class="num">0</span> === <span class="str">""</span>         <span class="cm">// false ✓</span>
<span class="num">0</span> === <span class="str">"0"</span>        <span class="cm">// false ✓</span>
<span class="kw">null</span> === <span class="kw">undefined</span> <span class="cm">// false ✓</span></pre></div>
<div class="kbox"><h4>📌 Rule: Always use <code class="il">===</code></h4>
<p>Only exception: <code class="il">x == null</code> checks both null AND undefined in one expression — this is an acceptable shortcut.</p></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🔮 Falsy & Truthy Values</h2>
<p>In boolean contexts (if, &&, ||, ternary), JavaScript coerces values to true or false.</p>
<h3>The 6 Falsy Values (memorize these!)</h3>
<div class="ce"><pre><span class="kw">false</span>       <span class="cm">// boolean false</span>
<span class="num">0</span>           <span class="cm">// zero</span>
<span class="str">""</span>          <span class="cm">// empty string</span>
<span class="kw">null</span>        <span class="cm">// no value</span>
<span class="kw">undefined</span>   <span class="cm">// not assigned</span>
<span class="num">NaN</span>         <span class="cm">// not a number</span></pre></div>
<h3>Truthy Surprises</h3>
<div class="ce"><pre><span class="cm">// These are ALL truthy:</span>
[] <span class="cm">// empty array — truthy!</span>
{} <span class="cm">// empty object — truthy!</span>
<span class="str">"0"</span> <span class="cm">// string zero — truthy!</span>
<span class="str">"false"</span> <span class="cm">// string "false" — truthy!</span>
<span class="num">-1</span> <span class="cm">// negative numbers — truthy!</span></pre></div>

<div class="itip"><strong>🏢 Interview:</strong> Common trick question: <code class="il">[] == false</code> is <code class="il">true</code> (coercion), but <code class="il">if ([]) { }</code> runs because <code class="il">[]</code> is truthy. Use <code class="il">===</code> to avoid this entire class of bugs.</div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">eql.js</span><button class="rbtn" onclick="runJS('eql')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-eql">console.log("=== Loose == surprises ===");
console.log("0 == '':", 0 == "");        // true
console.log("0 == '0':", 0 == "0");      // true
console.log("'' == '0':", "" == "0");    // false
console.log("null == undefined:", null == undefined); // true

console.log("\n=== Strict === ===");
console.log("0 === '':", 0 === "");       // false
console.log("null === undefined:", null === undefined); // false

console.log("\n=== Falsy values ===");
const falsys = [false, 0, "", null, undefined, NaN];
falsys.forEach(v => console.log(String(v).padEnd(10), "→ falsy"));

console.log("\n=== Truthy surprises ===");
console.log("[] is truthy:", !![]); 
console.log("'0' is truthy:", !!"0");
console.log("{} is truthy:", !!{});</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-eql"></div></div></div></div><div class="viz"><div class="viz-title">⚖️ == vs === Quick Reference</div><div style="font-family:sans-serif;font-size:.82rem"><table style="width:100%;border-collapse:collapse"><thead><tr style="background:#667eea;color:#fff"><th style="padding:8px 10px;text-align:left">Expression</th><th style="padding:8px 10px;text-align:center">== (loose)</th><th style="padding:8px 10px;text-align:center">=== (strict)</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:8px 10px">0 and ""</td><td style="padding:8px 10px;text-align:center;color:#ff6b6b">true 😱</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:8px 10px">0 and "0"</td><td style="padding:8px 10px;text-align:center;color:#ff6b6b">true 😱</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:8px 10px">false and ""</td><td style="padding:8px 10px;text-align:center;color:#ff6b6b">true 😱</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:8px 10px">null and undefined</td><td style="padding:8px 10px;text-align:center;color:#ffe66d">true</td><td style="padding:8px 10px;text-align:center;color:#51cf66">false ✅</td></tr><tr><td style="padding:8px 10px;font-weight:bold" colspan="3">Rule: Always use === except null == undefined shortcut</td></tr></tbody></table></div></div></div>`}]
},

{id:'js-arrays',cat:'js',icon:'📋',title:'Array Methods',time:'50 min',desc:'.map(), .filter(), .find(), .reduce(), .sort() — React depends on these for rendering lists.',
sections:[
{tab:'🔗 Chaining',html:`<div class="ls"><h2>📋 The 5 Essential Array Methods</h2>
<p>These methods transform arrays without mutating the original. They're the backbone of React rendering — you'll use .map() to render lists and .filter() to remove items.</p>

<h3>.map() — Transform Each Element</h3>
<p>Returns a NEW array with each element transformed by the callback.</p>
<div class="ce"><pre><span class="kw">const</span> nums = [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>];
<span class="kw">const</span> doubled = nums.<span class="fn">map</span>(n => n * <span class="num">2</span>);  <span class="cm">// [2, 4, 6]</span>
<span class="kw">const</span> names = users.<span class="fn">map</span>(u => u.name);   <span class="cm">// extract one property</span>
<span class="cm">// React: {items.map(item => &lt;Card key={item.id} {...item} /&gt;)}</span></pre></div>

<h3>.filter() — Keep Matching Elements</h3>
<p>Returns a NEW array with only elements where callback returns true.</p>
<div class="ce"><pre><span class="kw">const</span> evens = [<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>,<span class="num">5</span>].<span class="fn">filter</span>(n => n % <span class="num">2</span> === <span class="num">0</span>);  <span class="cm">// [2, 4]</span>
<span class="kw">const</span> active = users.<span class="fn">filter</span>(u => u.active);  <span class="cm">// only active users</span></pre></div>

<h3>.find() — First Match</h3>
<div class="ce"><pre><span class="kw">const</span> found = users.<span class="fn">find</span>(u => u.id === <span class="num">3</span>);  <span class="cm">// single user or undefined</span></pre></div>

<h3>.reduce() — Accumulate to Single Value</h3>
<div class="ce"><pre><span class="kw">const</span> sum = [<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>].<span class="fn">reduce</span>((acc, n) => acc + n, <span class="num">0</span>);  <span class="cm">// 10</span>
<span class="cm">//                                                    ^ initial value</span></pre></div>

<h3>.sort() — Careful! It Mutates!</h3>
<div class="ce"><pre><span class="cm">// ⚠️ sort() MUTATES the array and sorts as STRINGS by default</span>
[<span class="num">10</span>, <span class="num">2</span>, <span class="num">1</span>].<span class="fn">sort</span>();              <span class="cm">// [1, 10, 2] — WRONG! (string sort)</span>
[<span class="num">10</span>, <span class="num">2</span>, <span class="num">1</span>].<span class="fn">sort</span>((a,b) => a-b); <span class="cm">// [1, 2, 10] — correct numeric sort</span>

<span class="cm">// Always spread first to avoid mutation:</span>
<span class="kw">const</span> sorted = [...arr].<span class="fn">sort</span>((a,b) => a-b);</pre></div></div>`},
{tab:'🔗 Chaining',html:`<div class="ls"><h2>🔗 Method Chaining</h2>
<div class="ce"><pre><span class="kw">const</span> result = users
  .<span class="fn">filter</span>(u => u.active)           <span class="cm">// keep active users</span>
  .<span class="fn">sort</span>((a,b) => a.age - b.age)   <span class="cm">// sort by age</span>
  .<span class="fn">map</span>(u => u.name);              <span class="cm">// extract names</span></pre></div></div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Array Lab</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">arrays.js</span><button class="rbtn" onclick="runJS('arr')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-arr">const users = [
  { id: 1, name: "Alice", age: 28, active: true },
  { id: 2, name: "Bob", age: 22, active: false },
  { id: 3, name: "Carol", age: 35, active: true },
  { id: 4, name: "Dave", age: 19, active: true }
];

// map — extract names
console.log("Names:", users.map(u => u.name));

// filter — active only
console.log("Active:", users.filter(u => u.active).map(u => u.name));

// find — first over 30
console.log("Over 30:", users.find(u => u.age > 30));

// reduce — total age
const totalAge = users.reduce((sum, u) => sum + u.age, 0);
console.log("Total age:", totalAge, "Avg:", totalAge / users.length);

// Chaining
const result = users
  .filter(u => u.active)
  .sort((a, b) => a.age - b.age)
  .map(u => \`\${u.name} (\${u.age})\`);
console.log("Active sorted:", result);</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-arr"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>.map() transforms, .filter() removes, .find() gets first match</li><li>.reduce() accumulates to single value</li><li>.sort() MUTATES — always spread first: <code class="il">[...arr].sort()</code></li><li>Chain methods: filter → sort → map</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "What array methods do you use most?" — .map() for rendering lists in React, .filter() for removing items, .find() for lookups, .reduce() for aggregation. All return new arrays (except sort which mutates).</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>map/filter/find return new arrays (immutable)</li><li>sort MUTATES — always [...arr].sort()</li><li>reduce accumulates to a single value</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Most-used methods: .map() for React rendering, .filter() for removing, .find() for lookup, .reduce() for aggregation.</div><div class="viz"><div class="viz-title">📋 Array Method Cheat Sheet</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">.map()</strong><br>[1,2,3] → [2,4,6]<br><span style="color:#888">Transform each element</span></div><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">.filter()</strong><br>[1,2,3,4] → [2,4]<br><span style="color:#888">Keep matching elements</span></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">.find()</strong><br>[1,2,3] → 2<br><span style="color:#888">First match or undefined</span></div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">.reduce()</strong><br>[1,2,3] → 6<br><span style="color:#888">Accumulate to one value</span></div></div></div></div>`}
]
},

{id:'js-destruct',cat:'js',icon:'📦',title:'Destructuring & Spread',time:'30 min',desc:'Unpack values from objects/arrays, create copies, optional chaining, ?? vs ||.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>📦 Destructuring</h2>
<p>Extract values from objects and arrays into individual variables.</p>
<h3>Object Destructuring</h3>
<div class="ce"><pre><span class="kw">const</span> user = { name: <span class="str">"Alice"</span>, age: <span class="num">28</span>, city: <span class="str">"NYC"</span> };

<span class="cm">// Extract specific properties</span>
<span class="kw">const</span> { name, age } = user;
console.<span class="fn">log</span>(name);  <span class="cm">// "Alice"</span>

<span class="cm">// Rename during destructuring</span>
<span class="kw">const</span> { name: userName } = user;

<span class="cm">// Default values</span>
<span class="kw">const</span> { role = <span class="str">"user"</span> } = user;  <span class="cm">// "user" (not in object)</span>

<span class="cm">// In function params — how React reads props!</span>
<span class="kw">function</span> <span class="fn">Card</span>({ title, body }) {
  <span class="kw">return</span> <span class="str">\`\${title}: \${body}\`</span>;
}</pre></div>

<h3>Array Destructuring</h3>
<div class="ce"><pre><span class="kw">const</span> [first, second] = [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>];
<span class="cm">// first = 10, second = 20</span>

<span class="cm">// Skip elements</span>
<span class="kw">const</span> [, , third] = [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>];  <span class="cm">// third = 30</span>

<span class="cm">// React useState!</span>
<span class="kw">const</span> [count, setCount] = <span class="fn">useState</span>(<span class="num">0</span>);</pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>?. and ?? Operators</h2>
<h3>Optional Chaining (?.) — Safe Deep Access</h3>
<div class="ce"><pre><span class="kw">const</span> user = { address: { city: <span class="str">"NYC"</span> } };
user?.address?.city     <span class="cm">// "NYC"</span>
user?.phone?.number     <span class="cm">// undefined (no error!)</span>
user?.getName?.()       <span class="cm">// undefined (safe method call)</span></pre></div>

<h3>Nullish Coalescing (??) vs OR (||)</h3>
<div class="ce"><pre><span class="cm">// ?? — fallback only for null/undefined</span>
<span class="num">0</span> ?? <span class="str">"default"</span>     <span class="cm">// 0        ← 0 is valid!</span>
<span class="str">""</span> ?? <span class="str">"default"</span>    <span class="cm">// ""       ← empty string is valid!</span>
<span class="kw">null</span> ?? <span class="str">"default"</span>  <span class="cm">// "default" ← null triggers fallback</span>

<span class="cm">// || — fallback for ANY falsy value</span>
<span class="num">0</span> || <span class="str">"default"</span>     <span class="cm">// "default" ← 0 is falsy, lost!</span>
<span class="str">""</span> || <span class="str">"default"</span>    <span class="cm">// "default" ← empty string is falsy, lost!</span></pre></div>
<div class="kbox"><h4>📌 Rule</h4><p>Use <code class="il">??</code> when 0 or "" are valid values (form inputs, counts, config). Use <code class="il">||</code> for general fallbacks where falsy = absent.</p></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">dst.js</span><button class="rbtn" onclick="runJS('dst')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-dst">// Object destructuring
const user = { name: "Alice", age: 28, city: "NYC" };
const { name, age } = user;
console.log(name, age);

// Rename
const { name: userName } = user;
console.log("Renamed:", userName);

// Default value
const { role = "user" } = user;
console.log("Default:", role);

// Array destructuring
const [first, , third] = [10, 20, 30];
console.log("Array:", first, third);

// Optional chaining
const obj = { a: { b: { c: 42 } } };
console.log("Deep:", obj?.a?.b?.c);
console.log("Missing:", obj?.x?.y?.z);

// Nullish coalescing
console.log("0 ?? 'default':", 0 ?? "default");
console.log("0 || 'default':", 0 || "default");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-dst"></div></div></div></div><div class="viz"><div class="viz-title">📦 Destructuring Cheat Sheet</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">Object { }</strong><br>const {name, age} = user;<br>const {name: n} = user; (rename)<br>const {role="user"} = user; (default)</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">Array [ ]</strong><br>const [a, b] = arr;<br>const [, , third] = arr; (skip)<br>const [count, setCount] = useState(0);</div></div></div><div class="itip"><strong>🏢 Interview:</strong> "How does destructuring work in React?" — Props: function Card({title, body}). State: const [count, setCount] = useState(0). Both are destructuring patterns.</div></div>`}]
},

{id:'js-promises',cat:'js',icon:'🤝',title:'Promises & async/await',time:'55 min',desc:'Handle async operations — fetch data, wait for timers, parallel requests. Essential for React data fetching.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🤝 What Is a Promise?</h2>
<div class="viz"><div class="viz-title">🔍 Promise States</div><div style="font-family:sans-serif;font-size:.85rem;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px"><div style="background:#ffe66d20;border:2px solid #ffe66d;border-radius:10px;padding:12px;text-align:center"><strong style="color:#a07800">⏳ Pending</strong><br><span style="font-size:.8rem">Waiting for result</span></div><div style="background:#51cf6612;border:2px solid #51cf66;border-radius:10px;padding:12px;text-align:center"><strong style="color:#51cf66">✅ Fulfilled</strong><br><span style="font-size:.8rem">Got the value</span></div><div style="background:#ff6b6b12;border:2px solid #ff6b6b;border-radius:10px;padding:12px;text-align:center"><strong style="color:#ff6b6b">❌ Rejected</strong><br><span style="font-size:.8rem">Error occurred</span></div></div></div><p>A Promise represents a value that doesn't exist yet but will (or won't) in the future. It has three states:</p>
<div class="ldemo"><div class="ldemo-tag">🎭 Promise States</div>
<div style="font-family:sans-serif;display:flex;gap:20px;flex-wrap:wrap;font-size:14px">
<div style="background:#ffe66d30;padding:16px;border-radius:12px;border:2px solid #ffe66d;flex:1;min-width:150px;text-align:center"><strong>⏳ Pending</strong><br>Waiting for result</div>
<div style="background:#51cf6620;padding:16px;border-radius:12px;border:2px solid #51cf66;flex:1;min-width:150px;text-align:center"><strong>✅ Fulfilled</strong><br>Got the value</div>
<div style="background:#ff6b6b20;padding:16px;border-radius:12px;border:2px solid #ff6b6b;flex:1;min-width:150px;text-align:center"><strong>❌ Rejected</strong><br>Error occurred</div>
</div></div>

<div class="ce"><pre><span class="cm">// Creating a Promise</span>
<span class="kw">const</span> p = <span class="kw">new</span> <span class="fn">Promise</span>((resolve, reject) => {
  <span class="cm">// async operation...</span>
  <span class="kw">if</span> (success) <span class="fn">resolve</span>(data);
  <span class="kw">else</span> <span class="fn">reject</span>(<span class="kw">new</span> Error(<span class="str">"Failed"</span>));
});

<span class="cm">// Consuming with .then/.catch</span>
p.<span class="fn">then</span>(data => console.<span class="fn">log</span>(data))
 .<span class="fn">catch</span>(err => console.<span class="fn">error</span>(err))
 .<span class="fn">finally</span>(() => <span class="fn">hideSpinner</span>());</pre></div></div>`},
{tab:'💻 Examples',html:`<div class="ls"><h2>⏳ async/await — Cleaner Syntax</h2>
<p><code class="il">async/await</code> is syntactic sugar over Promises. It makes async code look synchronous.</p>
<div class="ce"><pre><span class="kw">async function</span> <span class="fn">loadUser</span>(id) {
  <span class="kw">try</span> {
    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">\`/api/users/\${id}\`</span>);
    <span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> Error(<span class="str">\`HTTP \${res.status}\`</span>);
    <span class="kw">const</span> data = <span class="kw">await</span> res.<span class="fn">json</span>();
    <span class="kw">return</span> data;
  } <span class="kw">catch</span> (err) {
    console.<span class="fn">error</span>(<span class="str">"Failed to load:"</span>, err.message);
  }
}</pre></div>

<h3>Promise.all — Parallel Requests</h3>
<div class="ce"><pre><span class="cm">// Run multiple requests at the same time</span>
<span class="kw">const</span> [users, posts] = <span class="kw">await</span> Promise.<span class="fn">all</span>([
  <span class="fn">fetch</span>(<span class="str">"/api/users"</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
  <span class="fn">fetch</span>(<span class="str">"/api/posts"</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>())
]);

<span class="cm">// Promise.allSettled — all finish (even if some fail)</span>
<span class="cm">// Promise.race — first to settle wins</span></pre></div></div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Async Playground</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">async.js</span><button class="rbtn" onclick="runJS('prm')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-prm">// Simulate API call
function fakeAPI(name, ms) {
  return new Promise(resolve => {
    setTimeout(() => resolve(\`\${name} loaded!\`), ms);
  });
}

// Sequential — slow (one after another)
console.log("Sequential:");
const a = await fakeAPI("Users", 300);
console.log(" ", a);
const b = await fakeAPI("Posts", 200);
console.log(" ", b);

// Parallel — fast (all at once!)
console.log("\nParallel (Promise.all):");
const start = Date.now();
const [c, d, e] = await Promise.all([
  fakeAPI("Users", 300),
  fakeAPI("Posts", 200),
  fakeAPI("Comments", 250)
]);
console.log(" ", c, d, e);
console.log("  Time:", Date.now() - start, "ms (≈300, not 750)");</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-prm"></div></div></div></div></div>

<div class="itip"><strong>🏢 MS Interview:</strong> Know: (1) Promise states, (2) async/await as sugar over .then(), (3) always use try/catch with await, (4) Promise.all for parallel requests, (5) error handling patterns for API calls.<div class="kbox"><h4>📌 Key Points</h4><ul><li>3 states: pending, fulfilled, rejected</li><li>async/await is sugar over .then()</li><li>Always use try/catch with await</li><li>Promise.all for parallel requests</li></ul></div></div>`}
]
},

{id:'js-eventloop',cat:'js',icon:'🔄',title:'Event Loop',time:'35 min',desc:'Call Stack → Microtask (Promise) → Macrotask (setTimeout). The classic output-prediction question.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🔄 JavaScript Is Single-Threaded</h2>
<p>JS runs on ONE thread. It uses the event loop to handle async operations without blocking. Understanding the execution order is crucial for interviews.</p>

<h3>The Three Queues</h3>
<div class="ldemo"><div class="ldemo-tag">🎭 Execution Order</div>
<div style="font-family:sans-serif;font-size:14px">
<div style="display:flex;gap:12px;flex-wrap:wrap">
<div style="background:#ff6b6b20;border:2px solid #ff6b6b;border-radius:12px;padding:14px;flex:1;min-width:180px"><strong style="color:#ff6b6b">1️⃣ Call Stack</strong><br>Synchronous code runs first<br><code style="font-size:13px">console.log(1)</code></div>
<div style="background:#a777e320;border:2px solid #a777e3;border-radius:12px;padding:14px;flex:1;min-width:180px"><strong style="color:#a777e3">2️⃣ Microtask Queue</strong><br>Promise.then, queueMicrotask<br><code style="font-size:13px">Promise.resolve().then()</code></div>
<div style="background:#667eea20;border:2px solid #667eea;border-radius:12px;padding:14px;flex:1;min-width:180px"><strong style="color:#667eea">3️⃣ Macrotask Queue</strong><br>setTimeout, setInterval<br><code style="font-size:13px">setTimeout(fn, 0)</code></div>
</div>
<p style="margin-top:12px;color:#666"><strong>Rule:</strong> All sync → All microtasks → One macrotask → All microtasks → Next macrotask...</p>
</div></div>

<div class="ce"><pre>console.<span class="fn">log</span>(<span class="num">1</span>);                           <span class="cm">// sync → runs 1st</span>
<span class="fn">setTimeout</span>(() => console.<span class="fn">log</span>(<span class="num">2</span>), <span class="num">0</span>);     <span class="cm">// macrotask → runs 4th</span>
Promise.<span class="fn">resolve</span>().<span class="fn">then</span>(() => console.<span class="fn">log</span>(<span class="num">3</span>)); <span class="cm">// microtask → runs 3rd</span>
console.<span class="fn">log</span>(<span class="num">4</span>);                           <span class="cm">// sync → runs 2nd</span>

<span class="cm">// Output: 1, 4, 3, 2</span></pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🎮 Predict the Output</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">event-loop.js</span><button class="rbtn" onclick="runJS('evl')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-evl">console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => {
  console.log("C");
  Promise.resolve().then(() => console.log("D"));
});

setTimeout(() => console.log("E"), 0);

console.log("F");

// Before running: predict the order!
// A, F = sync (1st, 2nd)
// C, D = microtasks (3rd, 4th)
// B, E = macrotasks (5th, 6th)
// Answer: A, F, C, D, B, E</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-evl"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>JS is single-threaded — one call stack</li><li>Order: sync code → microtasks (Promise.then) → macrotasks (setTimeout)</li><li>Microtasks drain completely before next macrotask</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Classic question: "What is the output?" — Always: all synchronous first, then all microtasks, then macrotasks. Promise.then is a microtask, setTimeout is a macrotask.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>JS is single-threaded with one call stack</li><li>Order: sync → microtasks (Promise.then) → macrotasks (setTimeout)</li><li>Microtasks drain completely before next macrotask</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "What is the output?" — All sync code first, then all microtasks (Promise.then), then macrotasks (setTimeout). Classic interview question.</div></div>`}
]
},

{id:'js-debounce',cat:'js',icon:'⏱️',title:'Debounce, Throttle & Event Bubbling',time:'35 min',desc:'Performance patterns + how events propagate through the DOM. Event delegation.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>⏱️ Debounce vs Throttle</h2>
<p>Both limit how often a function runs, but differently:</p>

<h3>Debounce — Wait Until User Stops</h3>
<p>Fires only after the user stops triggering for N ms. Perfect for search-as-you-type.</p>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">debounce</span>(fn, delay) {
  <span class="kw">let</span> timer;
  <span class="kw">return</span> (...args) => {
    <span class="fn">clearTimeout</span>(timer);  <span class="cm">// cancel previous</span>
    timer = <span class="fn">setTimeout</span>(() => <span class="fn">fn</span>(...args), delay);  <span class="cm">// start new</span>
  };
}

<span class="cm">// Usage: search input</span>
<span class="kw">const</span> search = <span class="fn">debounce</span>((query) => {
  <span class="fn">fetch</span>(<span class="str">\`/api/search?q=\${query}\`</span>);
}, <span class="num">300</span>);
input.<span class="fn">addEventListener</span>(<span class="str">'input'</span>, e => <span class="fn">search</span>(e.target.value));</pre></div>

<h3>Throttle — Max Once Per Interval</h3>
<p>Fires at most once every N ms. Perfect for scroll/resize events.</p>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">throttle</span>(fn, limit) {
  <span class="kw">let</span> waiting = <span class="kw">false</span>;
  <span class="kw">return</span> (...args) => {
    <span class="kw">if</span> (!waiting) {
      <span class="fn">fn</span>(...args);
      waiting = <span class="kw">true</span>;
      <span class="fn">setTimeout</span>(() => waiting = <span class="kw">false</span>, limit);
    }
  };
}</pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🫧 Event Bubbling & Delegation</h2>
<p>When you click a button inside a div inside a section, the click event fires on the button first, then <strong>bubbles up</strong> through every parent element to the document.</p>
<div class="ce"><pre><span class="cm">// Events bubble: child → parent → grandparent → document</span>
element.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (e) => {
  e.<span class="fn">stopPropagation</span>();  <span class="cm">// stops bubbling</span>
  e.target;              <span class="cm">// element that was actually clicked</span>
  e.currentTarget;       <span class="cm">// element the listener is on</span>
});

<span class="cm">// Event Delegation — ONE listener for MANY children</span>
<span class="cm">// Instead of attaching a listener to each &lt;li&gt;:</span>
list.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (e) => {
  <span class="kw">if</span> (e.target.<span class="fn">matches</span>(<span class="str">'.item'</span>)) {
    console.<span class="fn">log</span>(<span class="str">"Clicked:"</span>, e.target.textContent);
  }
});</pre></div>

<div class="kbox"><h4>📌 When to Use What</h4>
<ul><li><strong>Debounce</strong> → search input, form validation, window resize</li>
<li><strong>Throttle</strong> → scroll handler, mousemove, game loop</li>
<li><strong>Delegation</strong> → dynamic lists, tables, any container with many clickable children</li></ul></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">dbc.js</span><button class="rbtn" onclick="runJS('dbc')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-dbc">// Debounce implementation
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Throttle implementation
function throttle(fn, limit) {
  let waiting = false;
  return (...args) => {
    if (!waiting) {
      fn(...args);
      waiting = true;
      setTimeout(() => waiting = false, limit);
    }
  };
}

// Demo
const log = debounce((msg) => console.log("Debounced:", msg), 300);
log("a"); log("b"); log("c"); // only "c" fires after 300ms

const tlog = throttle((msg) => console.log("Throttled:", msg), 200);
tlog("1"); tlog("2"); tlog("3"); // only "1" fires immediately

setTimeout(() => console.log("(wait for debounce...)"), 500);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-dbc"></div></div></div></div><div class="viz"><div class="viz-title">⏱️ Debounce vs Throttle</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">Debounce</strong><br>Waits until user STOPS<br>typing...typing...typing...[300ms]→FIRE<br><br>Use: search input, resize</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">Throttle</strong><br>Max once per interval<br>FIRE...wait...FIRE...wait...FIRE<br><br>Use: scroll, mousemove</div></div></div><div class="itip"><strong>🏢 Interview:</strong> "Implement debounce." — Return a function that clears and resets a timer on each call. Only the last call fires after the delay. Used for search-as-you-type.</div></div>`}]
},

{id:'js-classes',cat:'js',icon:'🏛️',title:'ES6 Classes & Prototypes',time:'40 min',desc:'class, constructor, extends, super — the prototype chain. Needed for React Error Boundaries.',
sections:[
{tab:'💻 Examples',html:`<div class="ls"><h2>🏛️ ES6 Class Syntax</h2>
<p>Classes are syntactic sugar over JavaScript's prototype-based inheritance. They make OOP patterns cleaner.</p>
<div class="ce"><pre><span class="kw">class</span> <span class="fn">Animal</span> {
  <span class="fn">constructor</span>(name, sound) {
    <span class="kw">this</span>.name = name;
    <span class="kw">this</span>.sound = sound;
  }

  <span class="fn">speak</span>() {
    <span class="kw">return</span> <span class="str">\`\${this.name} says \${this.sound}\`</span>;
  }
}

<span class="cm">// Inheritance with extends</span>
<span class="kw">class</span> <span class="fn">Dog</span> <span class="kw">extends</span> <span class="fn">Animal</span> {
  <span class="fn">constructor</span>(name) {
    <span class="kw">super</span>(name, <span class="str">"Woof"</span>);  <span class="cm">// MUST call super() before using this</span>
  }

  <span class="fn">fetch</span>(item) {
    <span class="kw">return</span> <span class="str">\`\${this.name} fetches \${item}\`</span>;
  }
}

<span class="kw">const</span> rex = <span class="kw">new</span> <span class="fn">Dog</span>(<span class="str">"Rex"</span>);
rex.<span class="fn">speak</span>();            <span class="cm">// "Rex says Woof" — inherited</span>
rex.<span class="fn">fetch</span>(<span class="str">"ball"</span>);      <span class="cm">// "Rex fetches ball" — own method</span>
rex <span class="kw">instanceof</span> Dog;     <span class="cm">// true</span>
rex <span class="kw">instanceof</span> Animal;  <span class="cm">// true — prototype chain</span></pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🔗 The Prototype Chain</h2>
<p>Every object has a hidden <code class="il">[[Prototype]]</code> link. When you access a property, JS searches: object → its prototype → prototype's prototype → ... → null.</p>
<div class="ce"><pre><span class="cm">// rex → Dog.prototype → Animal.prototype → Object.prototype → null</span>
rex.<span class="fn">speak</span>();     <span class="cm">// found on Animal.prototype</span>
rex.<span class="fn">toString</span>(); <span class="cm">// found on Object.prototype</span></pre></div>

<div class="itip"><strong>⚛️ React:</strong> Error Boundaries require <code class="il">class extends React.Component</code> with <code class="il">componentDidCatch</code> — there's no hook equivalent yet. Also, understanding prototypes explains why <code class="il">typeof [] === "object"</code>.</div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cls2.js</span><button class="rbtn" onclick="runJS('cls2')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cls2">class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }
  speak() { return this.name + " says " + this.sound; }
}

class Dog extends Animal {
  constructor(name) { super(name, "Woof"); }
  fetch(item) { return this.name + " fetches " + item; }
}

const rex = new Dog("Rex");
console.log(rex.speak());
console.log(rex.fetch("ball"));
console.log("instanceof Dog:", rex instanceof Dog);
console.log("instanceof Animal:", rex instanceof Animal);

// Prototype chain
console.log("\nPrototype chain:");
console.log("rex → Dog.prototype → Animal.prototype → Object.prototype");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cls2"></div></div></div></div><div class="viz"><div class="viz-title">🔗 Prototype Chain</div><div style="font-family:sans-serif;font-size:.85rem"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:10px;text-align:center;margin-bottom:4px"><strong>rex</strong> (instance)</div><div style="text-align:center;color:#888">↓ __proto__</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:10px;text-align:center;margin-bottom:4px"><strong>Dog.prototype</strong> — fetch()</div><div style="text-align:center;color:#888">↓ __proto__</div><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:10px;text-align:center;margin-bottom:4px"><strong>Animal.prototype</strong> — speak()</div><div style="text-align:center;color:#888">↓ __proto__</div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:10px;text-align:center"><strong>Object.prototype</strong> — toString()</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>class is sugar over prototypes</li><li>extends for inheritance, super() in constructor</li><li>instanceof checks prototype chain</li><li>React Error Boundaries need class components</li></ul></div></div>`}]
},

{id:'js-copy',cat:'js',icon:'📋',title:'Shallow vs Deep Copy',time:'25 min',desc:'Spread copies one level. structuredClone for deep. Critical for React immutable state.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>📋 The Copy Problem</h2><p>In JavaScript, objects and arrays are <strong>references</strong>. Assigning one to another doesn't copy — they both point to the same data in memory.</p><div class="ce"><pre>const original = { name: "Alice", address: { city: "NYC" } };

// ❌ NOT a copy — both point to same object
const fake = original;
fake.name = "Bob";
console.log(original.name);  // "Bob" — mutated!</pre></div><h3>Shallow Copy (1 level)</h3><div class="ce"><pre>const shallow = { ...original };
shallow.name = "Carol";        // ✅ independent
shallow.address.city = "LA";   // ❌ nested still shared!</pre></div><h3>Deep Copy (all levels)</h3><div class="ce"><pre>const deep = structuredClone(original);  // modern
const deep2 = JSON.parse(JSON.stringify(original));  // older</pre></div></div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 Reference vs Copy</h2><div class="viz"><div class="viz-title">🔍 What Happens in Memory</div><div style="font-family:sans-serif;font-size:.85rem"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px"><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:14px;text-align:center"><strong style="color:#ff6b6b">❌ Reference</strong><br><code>b = a</code><br><div style="margin-top:8px;font-size:.8rem">Both point to<br>SAME object</div><div style="background:#ff6b6b;color:#fff;padding:6px;border-radius:6px;margin-top:6px;font-size:.78rem">Change b → a changes too</div></div><div style="background:#ffe66d20;border:2px solid #ffe66d;border-radius:10px;padding:14px;text-align:center"><strong style="color:#a07800">⚠️ Shallow</strong><br><code>{...a}</code><br><div style="margin-top:8px;font-size:.8rem">Top level copied<br>Nested = shared</div><div style="background:#ffe66d;padding:6px;border-radius:6px;margin-top:6px;font-size:.78rem">Safe for flat objects</div></div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:14px;text-align:center"><strong style="color:#51cf66">✅ Deep</strong><br><code>structuredClone(a)</code><br><div style="margin-top:8px;font-size:.8rem">Everything copied<br>Fully independent</div><div style="background:#51cf66;color:#fff;padding:6px;border-radius:6px;margin-top:6px;font-size:.78rem">Safe for nested</div></div></div></div></div><div class="kbox"><h4>📌 React Rule</h4><ul><li>State must be updated immutably — never mutate</li><li>Spread for flat: <code class="il">setUser({...user, name: "new"})</code></li><li>Deep nested: flatten state or use structuredClone/Immer</li></ul></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cpy.js</span><button class="rbtn" onclick="runJS('cpy')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cpy">const original = { name: "Alice", address: { city: "NYC" } };

// Reference (NOT a copy)
const ref = original;
ref.name = "Bob";
console.log("Reference mutation:", original.name); // "Bob"!

// Shallow copy (spread)
original.name = "Alice";
const shallow = { ...original };
shallow.name = "Carol";
console.log("Shallow top-level:", original.name); // "Alice" ✅
shallow.address.city = "LA";
console.log("Shallow nested:", original.address.city); // "LA" ❌

// Deep copy
original.address.city = "NYC";
const deep = structuredClone(original);
deep.address.city = "Boston";
console.log("Deep nested:", original.address.city); // "NYC" ✅</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cpy"></div></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "How do you deep copy in JS?" — structuredClone() for modern. JSON.parse(JSON.stringify(x)) for older code (but loses functions/undefined). Spread only copies 1 level.</div></div>`}]
},

{id:'js-errors',cat:'js',icon:'🚨',title:'Error Handling & Timers',time:'30 min',desc:'try/catch/finally, custom errors, setTimeout/setInterval, cleanup patterns.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🚨 try/catch/finally</h2>
<div class="ce"><pre><span class="kw">try</span> {
  <span class="kw">const</span> data = JSON.<span class="fn">parse</span>(badJSON);
  <span class="cm">// if this throws, jump to catch</span>
} <span class="kw">catch</span> (err) {
  console.<span class="fn">error</span>(<span class="str">"Parse failed:"</span>, err.message);
} <span class="kw">finally</span> {
  console.<span class="fn">log</span>(<span class="str">"Always runs — cleanup here"</span>);
  <span class="cm">// close connections, hide spinners, etc.</span>
}

<span class="cm">// Throw custom errors</span>
<span class="kw">function</span> <span class="fn">divide</span>(a, b) {
  <span class="kw">if</span> (b === <span class="num">0</span>) <span class="kw">throw new</span> Error(<span class="str">"Cannot divide by zero"</span>);
  <span class="kw">return</span> a / b;
}

<span class="cm">// Async error handling</span>
<span class="kw">async function</span> <span class="fn">fetchData</span>() {
  <span class="kw">try</span> {
    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(url);
    <span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> Error(<span class="str">\`HTTP \${res.status}\`</span>);
    <span class="kw">return await</span> res.<span class="fn">json</span>();
  } <span class="kw">catch</span> (err) {
    console.<span class="fn">error</span>(err);
    <span class="kw">return</span> <span class="kw">null</span>;
  }
}</pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>⏰ Timers</h2>
<div class="ce"><pre><span class="cm">// setTimeout — run ONCE after delay</span>
<span class="kw">const</span> id = <span class="fn">setTimeout</span>(() => {
  console.<span class="fn">log</span>(<span class="str">"Runs after 2 seconds"</span>);
}, <span class="num">2000</span>);
<span class="fn">clearTimeout</span>(id);  <span class="cm">// cancel before it fires</span>

<span class="cm">// setInterval — REPEAT every N ms</span>
<span class="kw">const</span> id2 = <span class="fn">setInterval</span>(() => {
  console.<span class="fn">log</span>(<span class="str">"Every second"</span>);
}, <span class="num">1000</span>);
<span class="fn">clearInterval</span>(id2);  <span class="cm">// stop repeating</span></pre></div>

<div class="itip"><strong>⚛️ React:</strong> Always clear timers in useEffect cleanup: <code class="il">useEffect(() => { const id = setInterval(fn, 1000); return () => clearInterval(id); }, [])</code></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">err.js</span><button class="rbtn" onclick="runJS('err')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-err">// try/catch/finally
try {
  const data = JSON.parse("{bad json}");
} catch (err) {
  console.log("Caught:", err.message);
} finally {
  console.log("Finally always runs");
}

// Custom errors
function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

try {
  console.log("10/2 =", divide(10, 2));
  console.log("10/0 =", divide(10, 0));
} catch(e) {
  console.log("Error:", e.message);
}

// Timer demo
console.log("\nTimers:");
const id = setTimeout(() => console.log("After 100ms"), 100);
console.log("Timer ID:", id);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-err"></div></div></div></div><div class="viz"><div class="viz-title">🚨 Error Handling Flow</div><div style="font-family:sans-serif;font-size:.85rem"><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><div style="background:#667eea;color:#fff;padding:8px 14px;border-radius:8px;font-weight:bold">try { }</div><div style="color:#888">→ error? →</div><div style="background:#ff6b6b;color:#fff;padding:8px 14px;border-radius:8px;font-weight:bold">catch(e) { }</div><div style="color:#888">→ always →</div><div style="background:#51cf66;color:#fff;padding:8px 14px;border-radius:8px;font-weight:bold">finally { }</div></div><p style="margin-top:8px;color:#888;font-size:.8rem">finally runs whether error occurred or not — cleanup code goes here</p></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>try/catch/finally for error handling</li><li>finally always runs — for cleanup</li><li>throw new Error() for custom errors</li><li>async errors: use try/catch with await</li></ul></div></div>`}]
},

{id:'js-dom',cat:'js',icon:'🌐',title:'DOM Manipulation',time:'50 min',desc:'Select, create, modify, and remove elements. Event listeners. The foundation before React.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🌐 What Is the DOM?</h2>
<p>The DOM (Document Object Model) is JavaScript's interface to the HTML page. It represents every element as an object you can read and modify. React abstracts this away with a Virtual DOM, but understanding the real DOM is essential.</p></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🔍 Selecting Elements</h2>
<div class="ce"><pre><span class="cm">// Modern selectors — use these</span>
<span class="kw">const</span> el = document.<span class="fn">querySelector</span>(<span class="str">'.card'</span>);         <span class="cm">// first match</span>
<span class="kw">const</span> all = document.<span class="fn">querySelectorAll</span>(<span class="str">'.card'</span>);     <span class="cm">// all matches (NodeList)</span>
<span class="kw">const</span> byId = document.<span class="fn">getElementById</span>(<span class="str">'hero'</span>);       <span class="cm">// by ID</span>

<span class="cm">// querySelector accepts any CSS selector</span>
document.<span class="fn">querySelector</span>(<span class="str">'nav a.active'</span>);           <span class="cm">// complex selector</span>
document.<span class="fn">querySelector</span>(<span class="str">'[data-id="42"]'</span>);         <span class="cm">// attribute selector</span></pre></div></div>`},
{tab:'🎯 ✏️ Modifying Ele…',html:`<div class="ls"><h2>✏️ Modifying Elements</h2>
<div class="ce"><pre><span class="cm">// Text content (safe — escapes HTML)</span>
el.textContent = <span class="str">"Safe text"</span>;

<span class="cm">// HTML content (dangerous — XSS risk!)</span>
el.innerHTML = <span class="str">"&lt;b&gt;Bold&lt;/b&gt;"</span>;

<span class="cm">// Classes</span>
el.classList.<span class="fn">add</span>(<span class="str">'active'</span>);
el.classList.<span class="fn">remove</span>(<span class="str">'hidden'</span>);
el.classList.<span class="fn">toggle</span>(<span class="str">'open'</span>);
el.classList.<span class="fn">contains</span>(<span class="str">'active'</span>);  <span class="cm">// true/false</span>

<span class="cm">// Styles</span>
el.style.color = <span class="str">"red"</span>;
el.style.backgroundColor = <span class="str">"blue"</span>;  <span class="cm">// camelCase!</span>

<span class="cm">// Attributes</span>
el.<span class="fn">setAttribute</span>(<span class="str">'data-id'</span>, <span class="str">'42'</span>);
el.<span class="fn">getAttribute</span>(<span class="str">'data-id'</span>);  <span class="cm">// "42"</span></pre></div></div>`},
{tab:'💼 ➕ Creating & Rem…',html:`<div class="ls"><h2>➕ Creating & Removing Elements</h2>
<div class="ce"><pre><span class="cm">// Create</span>
<span class="kw">const</span> div = document.<span class="fn">createElement</span>(<span class="str">'div'</span>);
div.textContent = <span class="str">"I'm new!"</span>;
div.classList.<span class="fn">add</span>(<span class="str">'card'</span>);

<span class="cm">// Insert</span>
container.<span class="fn">appendChild</span>(div);            <span class="cm">// append at end</span>
container.<span class="fn">prepend</span>(div);                <span class="cm">// insert at beginning</span>
container.<span class="fn">insertBefore</span>(div, existing); <span class="cm">// before specific element</span>

<span class="cm">// Remove</span>
el.<span class="fn">remove</span>();  <span class="cm">// removes itself from DOM</span></pre></div></div>`},
{tab:'🔧 🎧 Event Listener…',html:`<div class="ls"><h2>🎧 Event Listeners</h2>
<div class="ce"><pre><span class="cm">// Add listener</span>
button.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (e) => {
  console.<span class="fn">log</span>(<span class="str">'Clicked!'</span>, e.target);
});

<span class="cm">// Remove listener (must use named function)</span>
<span class="kw">function</span> <span class="fn">handler</span>(e) { console.<span class="fn">log</span>(e); }
button.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, handler);
button.<span class="fn">removeEventListener</span>(<span class="str">'click'</span>, handler);

<span class="cm">// Common events: click, input, change, submit, keydown, mouseover, scroll</span></pre></div>
<div class="itip"><strong>⚛️ React:</strong> React handles DOM for you via the Virtual DOM. But knowing real DOM operations helps debug, understand performance, and work with third-party libraries that manipulate the DOM directly.</div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">dom.js</span><button class="rbtn" onclick="runJS('dom')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-dom">// DOM is not available in this console
// But here's how it works:
console.log("=== Selecting ===");
console.log('document.querySelector(".card")');
console.log('document.querySelectorAll("li")');
console.log('document.getElementById("hero")');

console.log("\n=== Modifying ===");
console.log('el.textContent = "Safe text"');
console.log('el.classList.add("active")');
console.log('el.style.color = "red"');

console.log("\n=== Creating ===");
console.log('const div = document.createElement("div")');
console.log('container.appendChild(div)');
console.log('el.remove()');

console.log("\n=== Events ===");
console.log('btn.addEventListener("click", (e) => {})');
console.log('Common: click, input, change, submit, keydown');</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-dom"></div></div></div></div><div class="viz"><div class="viz-title">🌐 DOM Methods</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">Select</strong><br>querySelector(".card")<br>querySelectorAll("li")<br>getElementById("hero")</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">Modify</strong><br>.textContent = "text"<br>.classList.add("active")<br>.style.color = "red"</div><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">Create</strong><br>createElement("div")<br>appendChild(el)<br>el.remove()</div><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">Events</strong><br>addEventListener("click")<br>e.target / e.currentTarget<br>e.preventDefault()</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>querySelector for selection, textContent for safe text</li><li>classList for toggling classes</li><li>createElement + appendChild to add elements</li><li>addEventListener for events (click, input, submit)</li></ul></div></div>`}]
},

{id:'js-modules',cat:'js',icon:'📦',title:'ES6 Modules (import/export)',time:'25 min',desc:'Organize code into files. Named vs default exports, dynamic imports for code splitting.',
sections:[
{tab:'📖 Named',html:`<div class="ls"><h2>📦 Named Exports</h2><p>Multiple exports per file. Import with <strong>curly braces</strong>.</p><div class="ce"><pre>// utils.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const PI = 3.14159;

// app.js — must use exact names + curly braces
import { add, subtract } from './utils.js';
import { add as sum } from './utils.js';  // rename</pre></div></div>`},
{tab:'📦 Default',html:`<div class="ls"><h2>📦 Default Export</h2><p>One per file. Import <strong>without</strong> curly braces. Any name works.</p><div class="ce"><pre>// Button.jsx
export default function Button({ label }) {
  return &lt;button&gt;{label}&lt;/button&gt;;
}

// app.jsx — no braces, any name
import Button from './Button';
import MyBtn from './Button';  // same thing</pre></div><h3>Dynamic Import (Code Splitting)</h3><div class="ce"><pre>const module = await import('./heavyModule.js');
// React.lazy uses this:
const Lazy = React.lazy(() => import('./Heavy'));</pre></div></div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 Named vs Default</h2><div class="viz"><div class="viz-title">⚖️ Comparison</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.88rem"><thead><tr style="background:#667eea;color:#fff"><th style="padding:10px 14px;text-align:left">Feature</th><th style="padding:10px 14px;text-align:left">Named</th><th style="padding:10px 14px;text-align:left">Default</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px">Per file</td><td style="padding:10px 14px">Multiple ∞</td><td style="padding:10px 14px">Only 1</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px">Import syntax</td><td style="padding:10px 14px"><code>{ name }</code></td><td style="padding:10px 14px"><code>anyName</code></td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px">Must match name?</td><td style="padding:10px 14px">Yes</td><td style="padding:10px 14px">No</td></tr><tr><td style="padding:10px 14px">React convention</td><td style="padding:10px 14px">Utilities, hooks</td><td style="padding:10px 14px">Components</td></tr></tbody></table></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">mod.js</span><button class="rbtn" onclick="runJS('mod')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-mod">// ES6 Modules (can't run in console, but showing patterns)
console.log("=== Named exports ===");
console.log("export const add = (a,b) => a+b;");
console.log("import { add } from './utils.js';");

console.log("\n=== Default export ===");
console.log("export default function Button() {}");
console.log("import Button from './Button';");
console.log("import MyBtn from './Button'; // any name!");

console.log("\n=== Dynamic import ===");
console.log("const mod = await import('./heavy.js');");
console.log("React.lazy(() => import('./Component'));");

console.log("\n=== Named vs Default ===");
console.log("Named: multiple per file, { curly braces }");
console.log("Default: one per file, no braces, any name");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-mod"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Named: multiple per file, { curly braces }</li><li>Default: one per file, no braces, any name</li><li>Dynamic import() for code splitting</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Named vs default exports — Named must match name with { }, default can use any name without braces. React components = default, utilities = named.</div></div>`}]
},

{id:'js-callbacks',cat:'js',icon:'📞',title:'Callbacks & Higher-Order Functions',time:'30 min',desc:'Functions that take/return functions — the foundation of .map, event handlers, and React patterns.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>📞 What Is a Callback?</h2>
<p>A callback is a function passed as an argument to another function, to be "called back" later. You've already used them — every <code class="il">.map()</code>, <code class="il">.filter()</code>, and <code class="il">addEventListener</code> uses callbacks.</p>
<div class="ce"><pre><span class="cm">// The arrow function IS the callback</span>
[<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>].<span class="fn">map</span>(<span class="str">n => n * 2</span>);            <span class="cm">// callback: n => n * 2</span>
button.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, <span class="str">() => ...</span>); <span class="cm">// callback: () => ...</span>
<span class="fn">setTimeout</span>(<span class="str">() => console.log("done")</span>, <span class="num">1000</span>);  <span class="cm">// callback: () => ...</span></pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🔝 Higher-Order Functions (HOF)</h2>
<p>A function that <strong>takes a function as argument</strong> or <strong>returns a function</strong>.</p>
<div class="ce"><pre><span class="cm">// Takes a function — .map, .filter, addEventListener</span>
<span class="kw">const</span> results = data.<span class="fn">map</span>(item => item.name);  <span class="cm">// map is the HOF</span>

<span class="cm">// Returns a function — factory pattern</span>
<span class="kw">function</span> <span class="fn">createGreeter</span>(greeting) {
  <span class="kw">return</span> (name) => <span class="str">\`\${greeting}, \${name}!\`</span>;
}
<span class="kw">const</span> hi = <span class="fn">createGreeter</span>(<span class="str">"Hello"</span>);
<span class="fn">hi</span>(<span class="str">"Alice"</span>);  <span class="cm">// "Hello, Alice!"</span>
<span class="fn">hi</span>(<span class="str">"Bob"</span>);    <span class="cm">// "Hello, Bob!"</span></pre></div>

<div class="itip"><strong>⚛️ React:</strong> Every event handler, useEffect callback, and .map() renderer uses this pattern. Understanding HOF makes React intuitive — components ARE higher-order functions that take props and return JSX.</div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cb.js</span><button class="rbtn" onclick="runJS('cb')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cb">// Callbacks
function doMath(a, b, callback) {
  const result = callback(a, b);
  console.log("Result:", result);
}

doMath(5, 3, (a, b) => a + b);  // add
doMath(5, 3, (a, b) => a * b);  // multiply

// Higher-order function (returns function)
function createGreeter(greeting) {
  return (name) => greeting + ", " + name + "!";
}
const hi = createGreeter("Hello");
const hey = createGreeter("Hey");
console.log(hi("Alice"));
console.log(hey("Bob"));

// Array HOFs
const nums = [1, 2, 3, 4, 5];
console.log("map:", nums.map(n => n * 2));
console.log("filter:", nums.filter(n => n > 3));
console.log("reduce:", nums.reduce((sum, n) => sum + n, 0));</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cb"></div></div></div></div><div class="viz"><div class="viz-title">📞 Callback Pattern</div><div style="font-family:sans-serif;font-size:.85rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:12px;padding:14px"><strong style="color:#667eea">Higher-Order Function</strong> receives a function<br><code style="font-size:.82rem">[1,2,3].map(<span style="color:#a777e3">n => n * 2</span>)</code><br><br>The purple part is the <strong>callback</strong> — it's "called back" for each element.<br><br>Examples: .map(), .filter(), addEventListener(), setTimeout()</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Callback = function passed as argument</li><li>HOF = function that takes/returns functions</li><li>Every .map(), .filter(), addEventListener uses callbacks</li><li>Foundation of all async patterns in JS</li></ul></div></div>`}]
},

{id:'js-currying',cat:'js',icon:'🍛',title:'Currying & Composition',time:'30 min',desc:'Transform functions to take one arg at a time. Compose small functions into pipelines.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🍛 Currying</h2>
<p>Transform a function with multiple arguments into a chain of functions that each take one argument.</p>
<div class="ce"><pre><span class="cm">// Normal</span>
<span class="kw">const</span> <span class="fn">add</span> = (a, b) => a + b;
<span class="fn">add</span>(<span class="num">2</span>, <span class="num">3</span>);  <span class="cm">// 5</span>

<span class="cm">// Curried</span>
<span class="kw">const</span> <span class="fn">add</span> = (a) => (b) => a + b;
<span class="fn">add</span>(<span class="num">2</span>)(<span class="num">3</span>);  <span class="cm">// 5</span>

<span class="cm">// Why? Create specialized versions</span>
<span class="kw">const</span> add5 = <span class="fn">add</span>(<span class="num">5</span>);  <span class="cm">// returns (b) => 5 + b</span>
<span class="fn">add5</span>(<span class="num">10</span>);  <span class="cm">// 15</span>
<span class="fn">add5</span>(<span class="num">20</span>);  <span class="cm">// 25</span></pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🔗 Function Composition</h2>
<p>Chain small, single-purpose functions into a pipeline.</p>
<div class="ce"><pre><span class="kw">const</span> <span class="fn">double</span> = x => x * <span class="num">2</span>;
<span class="kw">const</span> <span class="fn">addOne</span> = x => x + <span class="num">1</span>;
<span class="kw">const</span> <span class="fn">square</span> = x => x * x;

<span class="cm">// Manual: read right-to-left</span>
<span class="fn">square</span>(<span class="fn">addOne</span>(<span class="fn">double</span>(<span class="num">3</span>)));  <span class="cm">// square(7) = 49</span>

<span class="cm">// pipe utility (left-to-right, more readable)</span>
<span class="kw">const</span> <span class="fn">pipe</span> = (...fns) => x => fns.<span class="fn">reduce</span>((v, f) => <span class="fn">f</span>(v), x);
<span class="kw">const</span> transform = <span class="fn">pipe</span>(double, addOne, square);
<span class="fn">transform</span>(<span class="num">3</span>);  <span class="cm">// double(3)=6 → addOne(6)=7 → square(7)=49</span></pre></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">cur.js</span><button class="rbtn" onclick="runJS('cur')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-cur">// Currying
const add = a => b => a + b;
const add5 = add(5);
console.log("add5(10):", add5(10));
console.log("add5(20):", add5(20));
console.log("add(2)(3):", add(2)(3));

// Composition
const double = x => x * 2;
const addOne = x => x + 1;
const square = x => x * x;

// Manual: right-to-left
console.log("compose:", square(addOne(double(3))));

// Pipe: left-to-right
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);
const transform = pipe(double, addOne, square);
console.log("pipe(3):", transform(3)); // 3→6→7→49</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-cur"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Currying: f(a,b) → f(a)(b)</li><li>Creates specialized functions from general ones</li><li>pipe() composes left-to-right</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Currying converts multi-arg functions into chains of single-arg functions. Useful for creating reusable specialized functions like validators and formatters.</div><div class="viz"><div class="viz-title">🍛 Currying Visualization</div><div style="font-family:sans-serif;font-size:.85rem"><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><div style="background:#667eea;color:#fff;padding:8px 14px;border-radius:8px">add(2)</div><div style="color:#888">→ returns</div><div style="background:#a777e3;color:#fff;padding:8px 14px;border-radius:8px">(b) => 2 + b</div><div style="color:#888">→ call with 3</div><div style="background:#51cf66;color:#fff;padding:8px 14px;border-radius:8px">= 5</div></div><p style="margin-top:8px;color:#888;font-size:.82rem">Each call returns a new function until all args are provided</p></div></div></div>`}]
},

{id:'js-pure',cat:'js',icon:'💎',title:'Pure Functions & Immutability',time:'25 min',desc:'Same input = same output, no side effects. The philosophy behind React state management.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>💎 Pure Functions</h2>
<p>A pure function: (1) always returns the same output for the same input, (2) has <strong>no side effects</strong> (doesn't modify anything outside itself).</p>
<div class="ce"><pre><span class="cm">// ✅ Pure — predictable, testable</span>
<span class="kw">const</span> <span class="fn">add</span> = (a, b) => a + b;
<span class="kw">const</span> <span class="fn">double</span> = arr => arr.<span class="fn">map</span>(x => x * <span class="num">2</span>);

<span class="cm">// ❌ Impure — modifies external state</span>
<span class="kw">let</span> total = <span class="num">0</span>;
<span class="kw">function</span> <span class="fn">addToTotal</span>(n) { total += n; <span class="kw">return</span> total; }

<span class="cm">// ❌ Impure — mutates the input</span>
<span class="kw">function</span> <span class="fn">addItem</span>(arr, item) { arr.<span class="fn">push</span>(item); <span class="kw">return</span> arr; }

<span class="cm">// ✅ Pure version — new array, no mutation</span>
<span class="kw">const</span> <span class="fn">addItem</span> = (arr, item) => [...arr, item];</pre></div></div>`},
{tab:'💼 Patterns',html:`<div class="ls"><h2>🔒 Immutable Patterns for React</h2>
<div class="ce"><pre><span class="cm">// Arrays — NEVER mutate, always return new</span>
<span class="kw">const</span> added = [...arr, newItem];                     <span class="cm">// add</span>
<span class="kw">const</span> removed = arr.<span class="fn">filter</span>(item => item.id !== id);    <span class="cm">// remove</span>
<span class="kw">const</span> updated = arr.<span class="fn">map</span>(item =>
  item.id === id ? { ...item, done: <span class="kw">true</span> } : item     <span class="cm">// update one</span>
);

<span class="cm">// Objects — spread to create new</span>
<span class="kw">const</span> updated = { ...user, name: <span class="str">"Bob"</span> };

<span class="cm">// Object.freeze — shallow immutability</span>
<span class="kw">const</span> config = Object.<span class="fn">freeze</span>({ api: <span class="str">"/v1"</span> });
config.api = <span class="str">"/v2"</span>;  <span class="cm">// silently fails (strict mode: error)</span></pre></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">pur.js</span><button class="rbtn" onclick="runJS('pur')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-pur">// Pure function — same input = same output
const add = (a, b) => a + b;
console.log("Pure:", add(2, 3), add(2, 3)); // always 5

// Impure — modifies external state
let total = 0;
function addToTotal(n) { total += n; return total; }
console.log("Impure:", addToTotal(5), addToTotal(5)); // 5, 10!

// Immutable patterns (React state)
const arr = [1, 2, 3];
const added = [...arr, 4];
const removed = arr.filter(n => n !== 2);
const updated = arr.map(n => n === 2 ? 20 : n);
console.log("original:", arr);
console.log("added:", added);
console.log("removed:", removed);
console.log("updated:", updated);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-pur"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Pure: same input → same output, no side effects</li><li>React state must be updated immutably</li><li>Use spread, filter, map — never push/mutate</li></ul></div><div class="itip"><strong>⚛️ React:</strong> Components should be pure. State updates must be immutable: setItems([...items, new]) not items.push().</div><div class="viz"><div class="viz-title">💎 Pure vs Impure</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:12px"><strong style="color:#51cf66">✅ Pure</strong><br>Same input → same output<br>No side effects<br>Predictable, testable<br><br><code>const add = (a,b) => a+b</code></div><div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:12px"><strong style="color:#ff6b6b">❌ Impure</strong><br>Modifies external state<br>Has side effects<br>Unpredictable<br><br><code>let total=0; fn(n){total+=n}</code></div></div></div></div>`}]
},

{id:'js-recursion',cat:'js',icon:'🔁',title:'Recursion',time:'40 min',desc:'Functions that call themselves — tree traversal, nested data flattening, coding challenges.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🔁 What Is Recursion?</h2>
<p>A function that calls itself until it hits a <strong>base case</strong> (stopping condition). Without a base case → infinite loop → stack overflow.</p>
<div class="ce"><pre><span class="cm">// Factorial: 5! = 5 × 4 × 3 × 2 × 1 = 120</span>
<span class="kw">function</span> <span class="fn">factorial</span>(n) {
  <span class="kw">if</span> (n <= <span class="num">1</span>) <span class="kw">return</span> <span class="num">1</span>;            <span class="cm">// base case!</span>
  <span class="kw">return</span> n * <span class="fn">factorial</span>(n - <span class="num">1</span>);    <span class="cm">// recursive call</span>
}
<span class="cm">// factorial(5) → 5 * factorial(4) → 5 * 4 * factorial(3) → ... → 120</span></pre></div></div>`},
{tab:'💻 Examples',html:`<div class="ls"><h2>🌳 Practical Examples</h2>
<h3>Flatten Nested Arrays</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">flatten</span>(arr) {
  <span class="kw">return</span> arr.<span class="fn">reduce</span>((flat, item) =>
    flat.<span class="fn">concat</span>(Array.<span class="fn">isArray</span>(item) ? <span class="fn">flatten</span>(item) : item)
  , []);
}
<span class="fn">flatten</span>([<span class="num">1</span>, [<span class="num">2</span>, [<span class="num">3</span>, [<span class="num">4</span>]]]]); <span class="cm">// [1, 2, 3, 4]</span></pre></div>

<h3>Deep Object Traversal</h3>
<div class="ce"><pre><span class="kw">function</span> <span class="fn">deepGet</span>(obj, path) {
  <span class="kw">const</span> keys = path.<span class="fn">split</span>(<span class="str">'.'</span>);
  <span class="kw">if</span> (keys.length === <span class="num">0</span> || !obj) <span class="kw">return</span> obj;  <span class="cm">// base case</span>
  <span class="kw">return</span> <span class="fn">deepGet</span>(obj[keys[<span class="num">0</span>]], keys.<span class="fn">slice</span>(<span class="num">1</span>).<span class="fn">join</span>(<span class="str">'.'</span>));
}
<span class="fn">deepGet</span>({ a: { b: { c: <span class="num">42</span> } } }, <span class="str">'a.b.c'</span>);  <span class="cm">// 42</span></pre></div></div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Recursion Lab</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">recursion.js</span><button class="rbtn" onclick="runJS('rec')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-rec">function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log("5! =", factorial(5));

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n-1) + fibonacci(n-2);
}
console.log("fib(8) =", fibonacci(8));

function flatten(arr) {
  return arr.reduce((flat, item) =>
    flat.concat(Array.isArray(item) ? flatten(item) : item), []);
}
console.log("flatten:", flatten([1, [2, [3, [4, [5]]]]]));

function sum(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sum(arr.slice(1));
}
console.log("sum:", sum([1,2,3,4,5]));</textarea></div>
<div class="edc-out"><div class="edc-out-l">CONSOLE OUTPUT</div><div class="edc-out-js" id="po-rec"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Named exports: multiple per file, import with { curly braces }</li><li>Default export: one per file, import without braces</li><li>Dynamic import() for code splitting / lazy loading</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "Named vs default exports?" — Named: multiple per file, must match name, curly braces. Default: one per file, any name, no braces. React components are usually default exports.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Currying transforms f(a,b) into f(a)(b)</li><li>Useful for creating specialized functions from general ones</li><li>pipe() composes functions left-to-right (readable)</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> "What is currying?" — Converting a function that takes multiple arguments into a chain of single-argument functions. Useful for creating reusable, specialized functions.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Pure: same input → same output, no side effects</li><li>Impure: modifies external state or has unpredictable output</li><li>React state must be updated immutably (spread, filter, map)</li></ul></div><div class="itip"><strong>⚛️ React:</strong> Components should be pure — same props = same output. State updates must be immutable: <code class="il">setItems([...items, newItem])</code>, never <code class="il">items.push()</code>.</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Every recursion needs a BASE CASE to stop</li><li>Without base case → infinite loop → stack overflow</li><li>Used for: tree traversal, nested data, divide-and-conquer</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Common coding challenges: fibonacci, factorial, flatten nested arrays, deep clone objects, tree traversal (DOM, file systems).</div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Every recursion needs a BASE CASE</li><li>No base case → stack overflow</li><li>Used for trees, nested data, divide-and-conquer</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Common challenges: fibonacci, factorial, flatten arrays, deep clone, tree traversal.</div><div class="viz"><div class="viz-title">🔁 Recursion Call Stack</div><div style="font-family:sans-serif;font-size:.82rem"><div style="text-align:center"><div style="background:#667eea;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(5) = 5 * ...</div><br><div style="background:#a777e3;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(4) = 4 * ...</div><br><div style="background:#4ecdc4;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(3) = 3 * ...</div><br><div style="background:#ffe66d;color:#333;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px">factorial(2) = 2 * ...</div><br><div style="background:#51cf66;color:#fff;padding:6px 14px;border-radius:6px;display:inline-block;margin:2px;font-weight:bold">factorial(1) = 1 ← BASE CASE</div></div></div></div></div>`}
]
},

{id:'js-iife',cat:'js',icon:'⚡',title:'IIFE, typeof & instanceof',time:'20 min',desc:'Immediately invoked functions, type checking gotchas.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>⚡ IIFE (Immediately Invoked Function Expression)</h2>
<p>A function that runs immediately when defined. Used for private scope and avoiding global pollution.</p>
<div class="ce"><pre>(<span class="kw">function</span>() {
  <span class="kw">const</span> secret = <span class="str">"hidden"</span>;
  console.<span class="fn">log</span>(<span class="str">"Runs immediately!"</span>);
})();
<span class="cm">// secret is not accessible outside</span>

<span class="cm">// Arrow version</span>
(() => { console.<span class="fn">log</span>(<span class="str">"Arrow IIFE"</span>); })();</pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🔍 typeof & instanceof</h2>
<div class="ce"><pre><span class="kw">typeof</span> <span class="str">"hello"</span>      <span class="cm">// "string"</span>
<span class="kw">typeof</span> <span class="num">42</span>           <span class="cm">// "number"</span>
<span class="kw">typeof</span> <span class="kw">true</span>         <span class="cm">// "boolean"</span>
<span class="kw">typeof</span> <span class="kw">undefined</span>    <span class="cm">// "undefined"</span>
<span class="kw">typeof</span> <span class="kw">null</span>         <span class="cm">// "object" ← FAMOUS BUG!</span>
<span class="kw">typeof</span> []           <span class="cm">// "object" — arrays are objects!</span>
<span class="kw">typeof</span> {}           <span class="cm">// "object"</span>
<span class="kw">typeof</span> <span class="kw">function</span>(){}  <span class="cm">// "function"</span>

<span class="cm">// To check arrays properly:</span>
Array.<span class="fn">isArray</span>([]);   <span class="cm">// true ✓</span>
Array.<span class="fn">isArray</span>({});   <span class="cm">// false ✓</span>

<span class="cm">// instanceof — checks prototype chain</span>
[] <span class="kw">instanceof</span> Array    <span class="cm">// true</span>
{} <span class="kw">instanceof</span> Object   <span class="cm">// true</span>
<span class="kw">new</span> <span class="fn">Date</span>() <span class="kw">instanceof</span> Date  <span class="cm">// true</span></pre></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">iif.js</span><button class="rbtn" onclick="runJS('iif')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-iif">// IIFE
(function() {
  const secret = "hidden";
  console.log("IIFE ran! secret:", secret);
})();
// console.log(secret); // ❌ not accessible

// typeof
console.log("\ntypeof checks:");
console.log('typeof "hi":', typeof "hi");
console.log("typeof 42:", typeof 42);
console.log("typeof true:", typeof true);
console.log("typeof null:", typeof null); // "object" BUG!
console.log("typeof []:", typeof []);     // "object"
console.log("typeof {}:", typeof {});

console.log("\nProper array check:");
console.log("Array.isArray([]):", Array.isArray([]));
console.log("Array.isArray({}):", Array.isArray({}));

console.log("\ninstanceof:");
console.log("[] instanceof Array:", [] instanceof Array);
console.log("new Date() instanceof Date:", new Date() instanceof Date);</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-iif"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>IIFE runs immediately, creates private scope</li><li>typeof null === "object" is a famous bug</li><li>Array.isArray() for proper array checking</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> typeof null returns "object" — a bug from JS v1. Use x === null to check. Use Array.isArray() not typeof for arrays.</div><div class="viz"><div class="viz-title">🔍 typeof Gotchas</div><div style="font-family:sans-serif;font-size:.82rem"><table style="width:100%;border-collapse:collapse"><thead><tr style="background:#667eea;color:#fff"><th style="padding:8px 10px;text-align:left">Value</th><th style="padding:8px 10px;text-align:left">typeof</th><th style="padding:8px 10px;text-align:left">Surprise?</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">"hello"</td><td style="padding:6px 10px">"string"</td><td></td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">42</td><td style="padding:6px 10px">"number"</td><td></td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:6px 10px;font-weight:bold">null</td><td style="padding:6px 10px;color:#ff6b6b;font-weight:bold">"object" 🐛</td><td style="padding:6px 10px">Famous bug!</td></tr><tr style="border-bottom:1px solid #eee;background:#ff6b6b08"><td style="padding:6px 10px;font-weight:bold">[]</td><td style="padding:6px 10px;color:#ff6b6b;font-weight:bold">"object"</td><td style="padding:6px 10px">Use Array.isArray()</td></tr><tr><td style="padding:6px 10px">function(){}</td><td style="padding:6px 10px">"function"</td><td></td></tr></tbody></table></div></div></div>`}]
},

{id:'js-loops',cat:'js',icon:'🔄',title:'Loops & Control Flow',time:'25 min',desc:'for, for...of, for...in, while, switch, ternary, short-circuit — all the control flow patterns.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🔄 All Loop Types</h2>
<div class="ce"><pre><span class="cm">// Classic for — when you need the index</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < arr.length; i++) { }

<span class="cm">// for...of — iterate VALUES (arrays, strings, Maps, Sets)</span>
<span class="kw">for</span> (<span class="kw">const</span> item <span class="kw">of</span> [<span class="num">10</span>, <span class="num">20</span>, <span class="num">30</span>]) { console.<span class="fn">log</span>(item); }
<span class="kw">for</span> (<span class="kw">const</span> char <span class="kw">of</span> <span class="str">"hello"</span>) { console.<span class="fn">log</span>(char); }

<span class="cm">// for...in — iterate KEYS (objects only!)</span>
<span class="kw">for</span> (<span class="kw">const</span> key <span class="kw">in</span> { a:<span class="num">1</span>, b:<span class="num">2</span> }) { console.<span class="fn">log</span>(key); }
<span class="cm">// ⚠️ Don't use for...in on arrays!</span>

<span class="cm">// while — unknown iteration count</span>
<span class="kw">while</span> (condition) { <span class="cm">/* runs while true */</span> }</pre></div></div>`},
{tab:'💼 Patterns',html:`<div class="ls"><h2>🔀 Conditional Patterns</h2>
<div class="ce"><pre><span class="cm">// Ternary — inline if/else (used in JSX!)</span>
<span class="kw">const</span> label = isAdmin ? <span class="str">"Admin"</span> : <span class="str">"User"</span>;

<span class="cm">// Short-circuit AND — run only if true</span>
isLoggedIn && <span class="fn">showDashboard</span>();
<span class="cm">// React: {isLoggedIn && &lt;Dashboard /&gt;}</span>

<span class="cm">// Short-circuit OR — fallback for falsy</span>
<span class="kw">const</span> name = user.name || <span class="str">"Anonymous"</span>;

<span class="cm">// Nullish coalescing — fallback for null/undefined only</span>
<span class="kw">const</span> count = data.count ?? <span class="num">0</span>;  <span class="cm">// preserves 0 as valid</span></pre></div>

<div class="kbox"><h4>📌 Summary</h4>
<ul><li><code class="il">for...of</code> → arrays, strings</li>
<li><code class="il">for...in</code> → object keys</li>
<li><code class="il">.map/.filter</code> → when you need a new array (React)</li>
<li>Ternary + short-circuit → JSX conditional rendering</li></ul></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">lps.js</span><button class="rbtn" onclick="runJS('lps')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-lps">// for...of (values — arrays, strings)
console.log("for...of array:");
for (const item of [10, 20, 30]) console.log(" ", item);

console.log("\nfor...of string:");
for (const ch of "hello") console.log(" ", ch);

// for...in (keys — objects)
console.log("\nfor...in object:");
for (const key in {name: "Alice", age: 28}) console.log(" ", key);

// Ternary + short-circuit
const isAdmin = true;
console.log("\nTernary:", isAdmin ? "Admin" : "User");
console.log("Short-circuit:", isAdmin && "Dashboard shown");
console.log("Fallback:", null || "default value");
console.log("Nullish:", 0 ?? "fallback"); // 0 (preserved!)
console.log("OR:", 0 || "fallback");       // "fallback" (0 is falsy!)</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-lps"></div></div></div></div><div class="viz"><div class="viz-title">🔄 Loop Cheat Sheet</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">for...of</strong><br>Iterates VALUES<br>Arrays, strings, Maps<br><code>for(const x of [1,2,3])</code></div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">for...in</strong><br>Iterates KEYS<br>Objects only!<br><code>for(const k in {a:1})</code></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "for...of vs for...in?" — of iterates values (arrays, strings). in iterates keys (objects). Never use for...in on arrays — it iterates indices as strings.</div></div>`}]
},

{id:'js-storage',cat:'js',icon:'💾',title:'localStorage & JSON',time:'25 min',desc:'Persist data in the browser. Parse and stringify JSON. Handle API responses.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>💾 Browser Storage</h2>
<div class="ce"><pre><span class="cm">// localStorage — persists until manually cleared</span>
localStorage.<span class="fn">setItem</span>(<span class="str">"name"</span>, <span class="str">"Alice"</span>);
localStorage.<span class="fn">getItem</span>(<span class="str">"name"</span>);     <span class="cm">// "Alice"</span>
localStorage.<span class="fn">removeItem</span>(<span class="str">"name"</span>);
localStorage.<span class="fn">clear</span>();               <span class="cm">// remove everything</span>

<span class="cm">// sessionStorage — cleared when tab closes</span>
sessionStorage.<span class="fn">setItem</span>(<span class="str">"token"</span>, <span class="str">"abc"</span>);

<span class="cm">// ⚠️ Only stores STRINGS! Use JSON for objects:</span>
<span class="kw">const</span> user = { name: <span class="str">"Alice"</span>, age: <span class="num">28</span> };
localStorage.<span class="fn">setItem</span>(<span class="str">"user"</span>, JSON.<span class="fn">stringify</span>(user));
<span class="kw">const</span> loaded = JSON.<span class="fn">parse</span>(localStorage.<span class="fn">getItem</span>(<span class="str">"user"</span>));</pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>📦 JSON</h2>
<div class="ce"><pre><span class="cm">// Object → JSON string</span>
JSON.<span class="fn">stringify</span>({ name: <span class="str">"Alice"</span> });  <span class="cm">// '{"name":"Alice"}'</span>

<span class="cm">// JSON string → Object</span>
JSON.<span class="fn">parse</span>(<span class="str">'{"name":"Alice"}'</span>);     <span class="cm">// { name: "Alice" }</span>

<span class="cm">// API response pattern</span>
<span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">"/api/users"</span>);
<span class="kw">const</span> data = <span class="kw">await</span> res.<span class="fn">json</span>();  <span class="cm">// parses JSON body</span></pre></div>
<div class="kbox"><h4>📌 Gotcha</h4><p><code class="il">getItem</code> returns null for missing keys. Always handle: <code class="il">JSON.parse(localStorage.getItem("x")) || defaultValue</code></p></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">sto.js</span><button class="rbtn" onclick="runJS('sto')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-sto">// localStorage demo (simulated)
console.log("=== localStorage ===");
console.log('setItem("name", "Alice")');
console.log('getItem("name") → "Alice"');
console.log('removeItem("name")');
console.log("Only stores STRINGS!");

console.log("\n=== JSON ===");
const user = { name: "Alice", age: 28 };
const json = JSON.stringify(user);
console.log("stringify:", json);
console.log("parse:", JSON.parse(json));

console.log("\n=== Pattern ===");
console.log("Save: localStorage.setItem('user', JSON.stringify(user))");
console.log("Load: JSON.parse(localStorage.getItem('user'))");
console.log("Missing key: getItem returns null");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-sto"></div></div></div></div><div class="viz"><div class="viz-title">💾 Storage Comparison</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif;font-size:.82rem"><div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:12px"><strong style="color:#667eea">localStorage</strong><br>Persists forever<br>5-10MB limit<br>Strings only<br>Use JSON for objects</div><div style="background:#a777e310;border:2px solid #a777e3;border-radius:10px;padding:12px"><strong style="color:#a777e3">sessionStorage</strong><br>Cleared on tab close<br>5-10MB limit<br>Strings only<br>Temporary data</div></div></div><div class="itip"><strong>🏢 Interview:</strong> "localStorage vs sessionStorage?" — localStorage persists forever until manually cleared. sessionStorage is cleared when the tab closes. Both store strings only — use JSON.stringify/parse for objects.</div></div>`}]
},

{id:'js-rest-cors',cat:'js',icon:'🌍',title:'REST APIs, HTTP & CORS',time:'40 min',desc:'How frontend talks to backend — HTTP methods, status codes, CORS headers, fetch patterns.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🌍 REST API Basics</h2>
<h3>HTTP Methods</h3>
<div class="ce"><pre>GET    <span class="cm">— Read data       (fetch users)</span>
POST   <span class="cm">— Create data     (new user)</span>
PUT    <span class="cm">— Replace entire  (update user)</span>
PATCH  <span class="cm">— Update partial  (change name only)</span>
DELETE <span class="cm">— Delete data     (remove user)</span></pre></div>
<h3>Status Codes</h3>
<div class="ce"><pre><span class="num">200</span> OK            <span class="cm">— success</span>
<span class="num">201</span> Created       <span class="cm">— POST success</span>
<span class="num">400</span> Bad Request   <span class="cm">— client error (bad data)</span>
<span class="num">401</span> Unauthorized  <span class="cm">— not logged in</span>
<span class="num">403</span> Forbidden     <span class="cm">— no permission</span>
<span class="num">404</span> Not Found     <span class="cm">— wrong URL</span>
<span class="num">500</span> Server Error  <span class="cm">— backend crashed</span></pre></div></div>`},
{tab:'💼 Patterns',html:`<div class="ls"><h2>📡 fetch() Patterns</h2>
<div class="ce"><pre><span class="cm">// GET request</span>
<span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">"/api/users"</span>);
<span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> Error(<span class="str">\`HTTP \${res.status}\`</span>);
<span class="kw">const</span> users = <span class="kw">await</span> res.<span class="fn">json</span>();

<span class="cm">// POST request</span>
<span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">"/api/users"</span>, {
  method: <span class="str">"POST"</span>,
  headers: { <span class="str">"Content-Type"</span>: <span class="str">"application/json"</span> },
  body: JSON.<span class="fn">stringify</span>({ name: <span class="str">"Alice"</span> })
});</pre></div></div>`},
{tab:'🎯 🔒 CORS',html:`<div class="ls"><h2>🔒 CORS</h2>
<p>Browsers block requests to different domains by default. The <strong>server</strong> must send CORS headers to allow it.</p>
<div class="ce"><pre><span class="cm">// Your frontend: http://localhost:3000</span>
<span class="cm">// Your API:      http://api.example.com</span>
<span class="cm">// → Browser blocks! (different origin)</span>

<span class="cm">// Server must respond with:</span>
Access-Control-Allow-Origin: http://localhost:<span class="num">3000</span>
Access-Control-Allow-Methods: GET, POST, PUT, DELETE</pre></div>
<div class="itip"><strong>🏢 Interview:</strong> "What is CORS?" — Browser security blocking cross-origin requests. The SERVER sets headers to whitelist allowed origins. You CANNOT fix CORS from the frontend — it's a server configuration.</div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">api.js</span><button class="rbtn" onclick="runJS('api')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-api">// HTTP Methods
console.log("=== HTTP Methods ===");
console.log("GET    → Read data");
console.log("POST   → Create data");
console.log("PUT    → Replace entirely");
console.log("PATCH  → Update partially");
console.log("DELETE → Remove data");

console.log("\n=== Status Codes ===");
console.log("200 OK, 201 Created");
console.log("400 Bad Request, 401 Unauthorized");
console.log("403 Forbidden, 404 Not Found");
console.log("500 Server Error");

console.log("\n=== fetch pattern ===");
console.log("const res = await fetch('/api/users')");
console.log("if (!res.ok) throw new Error(res.status)");
console.log("const data = await res.json()");

console.log("\n=== CORS ===");
console.log("Browser blocks cross-origin requests");
console.log("Server must set Access-Control-Allow-Origin header");
console.log("You CANNOT fix CORS from frontend");</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-api"></div></div></div></div><div class="viz"><div class="viz-title">🌍 HTTP Methods</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;font-family:sans-serif;font-size:.78rem"><div style="background:#51cf6620;border:2px solid #51cf66;border-radius:8px;padding:8px;text-align:center"><strong>GET</strong><br>Read</div><div style="background:#667eea20;border:2px solid #667eea;border-radius:8px;padding:8px;text-align:center"><strong>POST</strong><br>Create</div><div style="background:#a777e320;border:2px solid #a777e3;border-radius:8px;padding:8px;text-align:center"><strong>PUT</strong><br>Replace</div><div style="background:#ffe66d30;border:2px solid #ffe66d;border-radius:8px;padding:8px;text-align:center"><strong>PATCH</strong><br>Update</div><div style="background:#ff6b6b20;border:2px solid #ff6b6b;border-radius:8px;padding:8px;text-align:center"><strong>DELETE</strong><br>Remove</div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>GET=read, POST=create, PUT=replace, PATCH=update, DELETE=remove</li><li>Always check res.ok before parsing</li><li>CORS is a server-side configuration — cannot fix from frontend</li></ul></div></div>`}]
},

{id:'js-map-set',cat:'js',icon:'🗃️',title:'Map, Set & Object Utilities',time:'25 min',desc:'Modern data structures, removing duplicates, Object.freeze/assign/entries.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>🗃️ Map & Set</h2>
<h3>Map — Key-Value Pairs (any type as key)</h3>
<div class="ce"><pre><span class="kw">const</span> map = <span class="kw">new</span> Map();
map.<span class="fn">set</span>(<span class="str">"name"</span>, <span class="str">"Alice"</span>);
map.<span class="fn">set</span>(<span class="num">42</span>, <span class="str">"number key!"</span>);  <span class="cm">// objects can't do this</span>
map.<span class="fn">get</span>(<span class="str">"name"</span>);   <span class="cm">// "Alice"</span>
map.<span class="fn">has</span>(<span class="str">"name"</span>);   <span class="cm">// true</span>
map.size;          <span class="cm">// 2</span></pre></div>

<h3>Set — Unique Values Only</h3>
<div class="ce"><pre><span class="kw">const</span> set = <span class="kw">new</span> Set([<span class="num">1</span>, <span class="num">2</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">3</span>]);  <span class="cm">// {1, 2, 3}</span>
set.<span class="fn">add</span>(<span class="num">4</span>);
set.<span class="fn">has</span>(<span class="num">2</span>);  <span class="cm">// true</span>

<span class="cm">// Common use: remove duplicates from array</span>
<span class="kw">const</span> unique = [...<span class="kw">new</span> Set([<span class="num">1</span>, <span class="num">2</span>, <span class="num">2</span>, <span class="num">3</span>])];  <span class="cm">// [1, 2, 3]</span></pre></div></div>`},
{tab:'💻 Details',html:`<div class="ls"><h2>🧊 Object Utilities</h2>
<div class="ce"><pre>Object.<span class="fn">keys</span>(obj);     <span class="cm">// ["a", "b"]</span>
Object.<span class="fn">values</span>(obj);   <span class="cm">// [1, 2]</span>
Object.<span class="fn">entries</span>(obj);  <span class="cm">// [["a",1], ["b",2]]</span>

<span class="cm">// Freeze — prevent modifications (shallow)</span>
<span class="kw">const</span> config = Object.<span class="fn">freeze</span>({ api: <span class="str">"/v1"</span> });

<span class="cm">// Assign — merge (like spread)</span>
<span class="kw">const</span> merged = Object.<span class="fn">assign</span>({}, defaults, overrides);

<span class="cm">// Computed property names</span>
<span class="kw">const</span> key = <span class="str">"name"</span>;
<span class="kw">const</span> obj = { [key]: <span class="str">"Alice"</span> };  <span class="cm">// { name: "Alice" }</span></pre></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try It</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">ms.js</span><button class="rbtn" onclick="runJS('ms')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-ms">// Map
const map = new Map();
map.set("name", "Alice");
map.set(42, "number key!");
console.log("Map get:", map.get("name"));
console.log("Map has:", map.has(42));
console.log("Map size:", map.size);

// Set — unique values
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log("\nSet:", [...set]); // [1, 2, 3]

// Remove duplicates
const arr = [1, 2, 2, 3, 3];
const unique = [...new Set(arr)];
console.log("Unique:", unique);

// Object utilities
const obj = {a: 1, b: 2, c: 3};
console.log("\nkeys:", Object.keys(obj));
console.log("values:", Object.values(obj));
console.log("entries:", Object.entries(obj));

// Freeze
const config = Object.freeze({api: "/v1"});
config.api = "/v2";
console.log("Frozen:", config.api); // still /v1</textarea></div><div class="edc-out"><div class="edc-out-l">CONSOLE</div><div class="edc-out-js" id="po-ms"></div></div></div></div><div class="kbox"><h4>📌 Key Points</h4><ul><li>Set for unique values, Map for any-type keys</li><li>Deduplicate: [...new Set(arr)]</li><li>Object.freeze() for shallow immutability</li></ul></div><div class="itip"><strong>🏢 Interview:</strong> Remove array duplicates: [...new Set(arr)]. Map vs Object: Map allows any key type and maintains insertion order.</div><div class="viz"><div class="viz-title">🗃️ Map vs Set vs Object</div><div style="font-family:sans-serif;font-size:.82rem"><table style="width:100%;border-collapse:collapse"><thead><tr style="background:#667eea;color:#fff"><th style="padding:8px 10px;text-align:left">Feature</th><th style="padding:8px 10px">Object</th><th style="padding:8px 10px">Map</th><th style="padding:8px 10px">Set</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">Key types</td><td style="padding:6px 10px;text-align:center">String only</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Any type ✅</td><td style="padding:6px 10px;text-align:center">N/A</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:6px 10px">Order</td><td style="padding:6px 10px;text-align:center">Not guaranteed</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Insertion ✅</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Insertion ✅</td></tr><tr><td style="padding:6px 10px">Unique values</td><td style="padding:6px 10px;text-align:center">No</td><td style="padding:6px 10px;text-align:center">No</td><td style="padding:6px 10px;text-align:center;color:#51cf66;font-weight:bold">Yes ✅</td></tr></tbody></table></div></div></div>`}]
}

];
