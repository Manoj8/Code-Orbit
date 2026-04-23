export const cssLessons = [
{id:'css-selectors',cat:'css',icon:'🎯',title:'Selectors & Specificity',time:'35 min',desc:'Target elements with .class, #id, :hover, :nth-child, combinators. How specificity determines which rule wins.',
sections:[
{tab:'📖 Explain',html:`<div class="ls"><h2>🎯 CSS Selectors</h2>
<p>Selectors are how you <strong>target</strong> HTML elements to apply styles. Every CSS rule starts with a selector. Understanding selectors — especially specificity — is essential for debugging "why isn't my style applying?"</p>

<h3>Basic Selectors</h3>
<div class="ce"><pre>.class       { }   /* by class — most used */
#id          { }   /* by ID — unique, use sparingly */
p            { }   /* by tag — all paragraphs */
*            { }   /* universal — everything */
.card .title { }   /* descendant — .title inside .card */
.card > .title { } /* direct child only */</pre></div>

<h3>State & Position</h3>
<div class="ce"><pre>a:hover        { }   /* mouse over */
input:focus    { }   /* currently focused */
li:first-child { }   /* first in parent */
li:last-child  { }   /* last in parent */
li:nth-child(odd) { } /* 1st, 3rd, 5th... */
li:nth-child(3n)  { } /* every 3rd */
:not(.hidden)  { }   /* everything except */
.card + .card  { }   /* adjacent sibling */</pre></div>

<h3>Attribute Selectors</h3>
<div class="ce"><pre>[type="email"]     { }   /* exact match */
[href^="https"]    { }   /* starts with */
[src$=".png"]      { }   /* ends with */
[class*="btn"]     { }   /* contains */</pre></div>
</div>`},
{tab:'🎯 Specificity',html:`<div class="ls"><h2>⚖️ Specificity — Which Rule Wins?</h2>
<p>When multiple rules target the same element, the more <strong>specific</strong> selector wins. Specificity is calculated as a 3-number score.</p>

<div class="viz"><div class="viz-title">📊 Specificity Calculator</div>
<table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.88rem">
<thead><tr style="background:#667eea;color:#fff">
<th style="padding:10px 14px;text-align:left">Selector</th>
<th style="padding:10px 14px;text-align:center">IDs</th>
<th style="padding:10px 14px;text-align:center">Classes</th>
<th style="padding:10px 14px;text-align:center">Tags</th>
<th style="padding:10px 14px;text-align:left">Score</th>
</tr></thead>
<tbody>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><code>p</code></td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">1</td><td style="padding:10px 14px;color:#888">0-0-1</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><code>.card</code></td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">1</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;color:#667eea;font-weight:bold">0-1-0</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><code>.card .title</code></td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">2</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;color:#667eea;font-weight:bold">0-2-0</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><code>#hero</code></td><td style="padding:10px 14px;text-align:center">1</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;text-align:center">0</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">1-0-0</td></tr>
<tr><td style="padding:10px 14px"><code>style=""</code></td><td style="padding:10px 14px;text-align:center" colspan="3">—</td><td style="padding:10px 14px;color:#ff6b6b;font-weight:bold">1-0-0-0</td></tr>
</tbody></table></div>

<div class="kbox"><h4>📌 Rules</h4>
<ul><li>Use <strong>classes</strong> for almost everything</li>
<li>Avoid IDs in CSS — too specific, hard to override</li>
<li>Never use <code class="il">!important</code> unless overriding third-party CSS</li>
<li>If two selectors have equal specificity, the <strong>last one</strong> in the file wins</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "How does CSS specificity work?" — It's a 3-number score: IDs-Classes-Tags. Higher wins. Inline styles beat everything. !important overrides all but should be avoided. When equal, last rule wins.</div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Selector Playground</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">selectors.html</span><button class="rbtn" onclick="runHTML('sel')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-sel"><style>
.items { list-style: none; padding: 0; font-family: sans-serif; }
.items li {
  padding: 12px 16px; margin: 4px 0;
  border-radius: 8px; transition: all 0.2s;
}
.items li:nth-child(odd) { background: #ffe0b2; }
.items li:nth-child(even) { background: #e3f2fd; }
.items li:first-child {
  font-weight: bold;
  border-left: 4px solid #ff6b6b;
  font-size: 1.1em;
}
.items li:last-child {
  font-style: italic;
  border-left: 4px solid #a777e3;
}
.items li:hover {
  transform: translateX(10px);
  background: #c8e6c9;
  cursor: pointer;
}
</style>
<ul class="items">
  <li>🥇 First (first-child)</li>
  <li>🎯 Second (even)</li>
  <li>✨ Third (odd)</li>
  <li>🎨 Fourth (even)</li>
  <li>🎭 Last (last-child)</li>
</ul>
<p style="font-size:13px;color:#999;margin-top:10px;font-family:sans-serif">👆 Hover items!</p></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-sel"></div></div></div></div>
</div>`}
]},

{id:'css-box-model',cat:'css',icon:'📦',title:'The Box Model',time:'40 min',desc:'Content → padding → border → margin. Margin collapse, box-sizing: border-box, and the visual box.',
sections:[
{tab:'📖 Concept',html:`<div class="ls"><h2>📦 Every Element Is a Box</h2>
<p>The CSS Box Model is THE most fundamental layout concept. Every single HTML element is a rectangular box with 4 layers.</p>
<div class="viz"><div class="viz-title">📦 The Box Model</div>
<div style="font-family:sans-serif;font-size:.85rem;text-align:center;max-width:400px;margin:0 auto">
<div style="background:#ff6b6b20;border:2px dashed #ff6b6b;border-radius:14px;padding:20px">
<div style="font-weight:bold;color:#ff6b6b;margin-bottom:4px;font-size:.8rem">margin (outside space)</div>
<div style="background:#ffe66d30;border:2px solid #ffe66d;border-radius:10px;padding:16px">
<div style="font-weight:bold;color:#a07800;margin-bottom:4px;font-size:.8rem">border</div>
<div style="background:#4ecdc420;border:2px dashed #4ecdc4;border-radius:8px;padding:14px">
<div style="font-weight:bold;color:#4ecdc4;margin-bottom:4px;font-size:.8rem">padding (inside space)</div>
<div style="background:#667eea20;border:2px solid #667eea;border-radius:6px;padding:14px">
<div style="font-weight:bold;color:#667eea">content</div>
<div style="font-size:.78rem;color:#888">Your text / image</div>
</div></div></div></div></div></div><p>The most fundamental CSS concept. Every element has 4 layers:</p><ul><li><strong>Content</strong> — the text/image inside</li><li><strong>Padding</strong> — space inside the border (background fills this)</li><li><strong>Border</strong> — visible line around padding</li><li><strong>Margin</strong> — space outside, pushes other elements away</li></ul></div>`},
{tab:'📏 Margin',html:`<div class="ls"><h2>📏 Margin</h2><p>Space <strong>outside</strong> the element. Pushes other elements away.</p><div class="ce"><pre>margin: 20px;               /* all sides */\nmargin: 10px 20px;          /* top/bottom  left/right */\nmargin: 10px 20px 30px 40px; /* top right bottom left (clockwise) */\nmargin-top: 10px;\nmargin: 0 auto;             /* center block horizontally */</pre></div><h3>⚠️ Margin Collapse</h3><p>When two vertical margins meet, they <strong>collapse</strong> into the larger one. 20px margin-bottom + 30px margin-top = 30px gap (not 50px!).</p></div>`},
{tab:'📐 Padding',html:`<div class="ls"><h2>📐 Padding</h2><p>Space <strong>inside</strong> the border, around the content. Background color fills padding.</p><div class="ce"><pre>padding: 20px;              /* all sides */\npadding: 10px 20px;         /* top/bottom  left/right */\npadding-top: 10px;\npadding-right: 20px;</pre></div><div class="ldemo"><div class="ldemo-tag">Margin vs Padding</div><div style="display:flex;gap:16px;font-family:sans-serif;font-size:.85rem;flex-wrap:wrap"><div style="background:#4ecdc4;color:#fff;padding:20px;border-radius:10px;text-align:center"><strong>Padding: 20px</strong><br>(Blue space inside)</div><div style="background:white;margin:20px;border:2px dashed #ff6b6b;padding:10px;border-radius:10px;text-align:center"><strong>Margin: 20px</strong><br>(Orange space outside)</div></div></div></div>`},
{tab:'📦 box-sizing',html:`<div class="ls"><h2>📦 box-sizing</h2><p><strong>CRITICAL</strong>: Controls how width/height are calculated.</p><div class="ce"><pre>/* Default (content-box) — PROBLEM */\n.box { width: 200px; padding: 20px; border: 5px solid; }\n/* Actual width: 200 + 40 + 10 = 250px! */\n\n/* border-box — SOLUTION */\n* { box-sizing: border-box; }\n.box { width: 200px; padding: 20px; border: 5px solid; }\n/* Actual width: 200px (padding+border included) */</pre></div><div class="kbox"><h4>📌 Always Add This</h4><p><code class="il">* { box-sizing: border-box; }</code> should be in every single project. Without it, layouts break unpredictably.</p></div></div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Box Model Playground</h2><div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">box-model.html</span><button class="rbtn" onclick="runHTML('box')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-box"><div style="font-family:sans-serif;padding:16px">\n  <h3 style="color:#a777e3;margin-bottom:12px">Box Model Visualizer</h3>\n  <div style="background:#ffe66d30;padding:30px;margin:20px;border:3px dashed #ff6b6b;border-radius:14px;text-align:center;position:relative">\n    <div style="font-size:12px;color:#ff6b6b;font-weight:bold;margin-bottom:4px">← margin: 20px →</div>\n    <div style="background:#4ecdc420;padding:24px;border:2px solid #4ecdc4;border-radius:10px">\n      <div style="font-size:12px;color:#4ecdc4;font-weight:bold;margin-bottom:4px">← padding: 24px →</div>\n      <div style="background:#fff;padding:20px;border-radius:8px;font-weight:bold;font-size:18px;box-shadow:0 4px 12px rgba(0,0,0,.1)">\n        📦 Content\n      </div>\n    </div>\n  </div>\n</div></textarea></div><div class="edc-out"><div class="edc-out-l">OUTPUT</div><div class="edc-out-html" id="po-box"></div></div></div></div><div class="itip"><strong>🏢 Interview:</strong> "Explain the box model." — 4 layers: content, padding, border, margin. Always use box-sizing: border-box so width includes padding+border.</div></div>`}
]},

{id:'css-display',cat:'css',icon:'🧱',title:'Display, Units & Overflow',time:'30 min',desc:'block vs inline vs inline-block. px/em/rem/vh/vw units. overflow control. visibility vs display:none.',
sections:[
{tab:'📖 Display',html:`<div class="ls"><h2>🧱 The display Property</h2>
<p>Every HTML element has a default display value that determines how it behaves in the page flow. Understanding this is fundamental — it affects sizing, spacing, and layout.</p>

<h3>block</h3>
<p>Takes <strong>full available width</strong>, starts on a new line. You CAN set width and height. Examples: div, p, h1-h6, section, form.</p>

<h3>inline</h3>
<p>Takes only the <strong>width of its content</strong>, stays on the same line. You CANNOT set width or height — they're ignored. Examples: span, a, strong, em, code.</p>

<h3>inline-block</h3>
<p>Best of both: stays on the same line like inline, but you CAN set width and height. Used for buttons, badges, navigation items.</p>

<h3>none</h3>
<p>Element is completely <strong>removed from the page</strong> — takes no space, invisible.</p>

<div class="viz"><div class="viz-title">📊 Display Comparison</div>
<div style="font-family:sans-serif;font-size:.85rem">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
<div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:10px;padding:14px;text-align:center"><strong style="color:#ff6b6b">block</strong><div style="background:#ff6b6b30;padding:8px;margin-top:8px;border-radius:6px;font-size:.8rem">Full width ↔️<br>New line ↓<br>Can set W/H ✅</div></div>
<div style="background:#667eea10;border:2px solid #667eea;border-radius:10px;padding:14px;text-align:center"><strong style="color:#667eea">inline</strong><div style="background:#667eea30;padding:8px;margin-top:8px;border-radius:6px;font-size:.8rem;display:inline">Content width<br>Same line →<br>No W/H ❌</div></div>
<div style="background:#51cf6610;border:2px solid #51cf66;border-radius:10px;padding:14px;text-align:center"><strong style="color:#51cf66">inline-block</strong><div style="background:#51cf6630;padding:8px;margin-top:8px;border-radius:6px;font-size:.8rem">Same line →<br>CAN set W/H ✅<br>Best of both</div></div>
</div></div></div>
</div>`},
{tab:'📏 Units',html:`<div class="ls"><h2>📏 CSS Units</h2>
<div class="ce"><pre>/* Absolute — fixed, doesn't scale */
width: 200px;

/* Relative — preferred for responsive */
font-size: 1rem;      /* 1x root font size (usually 16px) */
font-size: 1.5em;     /* 1.5x parent's font size */
width: 50%;           /* 50% of parent width */
height: 100vh;        /* 100% viewport height */
width: 50vw;          /* 50% viewport width */
width: min(90vw, 1200px); /* smaller of the two */
font-size: clamp(1rem, 2.5vw, 2rem); /* min, preferred, max */</pre></div>

<div class="kbox"><h4>📌 When to Use What</h4>
<ul><li><code class="il">rem</code> — font sizes (scales with user preferences)</li>
<li><code class="il">px</code> — borders, shadows, small fixed values</li>
<li><code class="il">%</code> — widths relative to parent</li>
<li><code class="il">vw/vh</code> — viewport-relative (hero sections, full-screen)</li>
<li><code class="il">clamp()</code> — fluid typography without media queries</li></ul></div>

<h3>Hiding Elements</h3>
<div class="ce"><pre>display: none;       /* gone — no space taken */
visibility: hidden;  /* invisible — space remains */
opacity: 0;          /* invisible — space remains, STILL CLICKABLE! */</pre></div>

<h3>Overflow</h3>
<div class="ce"><pre>overflow: visible;   /* default — content spills out */
overflow: hidden;    /* clips anything outside the box */
overflow: auto;      /* scrollbar only when needed ← use this */
overflow-x: auto;    /* horizontal scrollbar only */</pre></div>
<div class="itip"><strong>🏢 Interview:</strong> "What's the difference between display:none and visibility:hidden?" — display:none removes the element completely (no space). visibility:hidden makes it invisible but the space remains in the layout.</div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try Display Types</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">display.html</span><button class="rbtn" onclick="runHTML('dsp')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-dsp"><div style="font-family:sans-serif;padding:10px">
  <h3 style="color:#a777e3;margin-bottom:12px">Block Elements</h3>
  <div style="background:#ff6b6b20;padding:12px;margin:4px 0;border-radius:8px;border:1px dashed #ff6b6b">Block: full width</div>
  <div style="background:#ff6b6b20;padding:12px;margin:4px 0;border-radius:8px;border:1px dashed #ff6b6b">Block: new line</div>

  <h3 style="color:#a777e3;margin:16px 0 12px">Inline Elements</h3>
  <span style="background:#667eea20;padding:6px 10px;border-radius:6px;border:1px dashed #667eea">Inline</span>
  <span style="background:#667eea20;padding:6px 10px;border-radius:6px;border:1px dashed #667eea">Same line</span>
  <span style="background:#667eea20;padding:6px 10px;border-radius:6px;border:1px dashed #667eea">No width/height</span>

  <h3 style="color:#a777e3;margin:16px 0 12px">Inline-Block</h3>
  <div style="display:inline-block;width:100px;height:60px;background:#51cf6630;margin:4px;border-radius:8px;border:1px dashed #51cf66;text-align:center;line-height:60px;font-size:13px">100×60</div>
  <div style="display:inline-block;width:120px;height:60px;background:#51cf6630;margin:4px;border-radius:8px;border:1px dashed #51cf66;text-align:center;line-height:60px;font-size:13px">120×60</div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-dsp"></div></div></div></div>
</div>`}
]
},

{id:'css-flexbox',cat:'css',icon:'📐',title:'Flexbox Layout',time:'50 min',desc:'One-dimensional layouts — navbars, centering, card rows. justify-content, align-items, flex-grow/shrink/basis.',
sections:[
{tab:'📖 Container',html:`<div class="ls"><h2>📐 Flexbox — Container Properties</h2>
<p>Flexbox is a <strong>one-dimensional</strong> layout system — it arranges items in a single row or column. It's the most-used layout method in React and modern CSS. You'll use it for navbars, card rows, centering, form layouts, and more.</p>

<h3>Activating Flexbox</h3>
<div class="ce"><pre>.container {
  display: flex;           /* activates flex on children */
  flex-direction: row;     /* horizontal (default) */
  flex-direction: column;  /* vertical */
  flex-wrap: wrap;         /* allow wrapping to next line */
  gap: 16px;               /* space between items */
}</pre></div>

<h3>Main Axis Alignment (justify-content)</h3>
<div class="ce"><pre>justify-content: flex-start;     /* packed to start ← default */
justify-content: center;         /* centered */
justify-content: flex-end;       /* packed to end */
justify-content: space-between;  /* first/last at edges, equal gaps */
justify-content: space-evenly;   /* equal gaps everywhere */</pre></div>

<h3>Cross Axis Alignment (align-items)</h3>
<div class="ce"><pre>align-items: stretch;    /* fill full height (default) */
align-items: center;     /* vertically centered */
align-items: flex-start; /* top-aligned */
align-items: flex-end;   /* bottom-aligned */
align-items: baseline;   /* text baselines align */</pre></div>
</div>`},
{tab:'📦 Children',html:`<div class="ls"><h2>📦 Flex Item Properties</h2>
<div class="ce"><pre>.item {
  flex: 1;             /* grow to fill space equally */
  flex-grow: 2;        /* grow 2x more than flex:1 siblings */
  flex-shrink: 0;      /* don't shrink below natural size */
  flex-basis: 200px;   /* starting width before grow/shrink */
  align-self: center;  /* override parent's align-items */
  order: -1;           /* move to front (default: 0) */
}

/* flex shorthand: grow shrink basis */
flex: 1;          /* = flex: 1 1 0%  (grow equally) */
flex: 0 0 200px;  /* fixed 200px, no grow, no shrink */
flex: 2 1 auto;   /* grow 2x, can shrink, start at content width */</pre></div>

<div class="kbox"><h4>📌 Common Patterns</h4>
<ul><li><code class="il">flex: 1</code> on all items = equal widths</li>
<li><code class="il">flex-shrink: 0</code> = prevent item from being squished</li>
<li><code class="il">margin-left: auto</code> = push item to the right (like float)</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "Explain flex: 1" — shorthand for flex-grow:1 flex-shrink:1 flex-basis:0%. Item will grow to fill available space equally with siblings.</div>
</div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 Flexbox Visual Guide</h2>
<div class="viz"><div class="viz-title">📐 justify-content (Main Axis)</div>
<div style="font-family:sans-serif;font-size:.82rem">
<div style="margin-bottom:8px"><span style="font-weight:bold;color:#667eea">flex-start:</span><div style="display:flex;justify-content:flex-start;gap:4px;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#667eea;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#667eea;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#667eea;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
<div style="margin-bottom:8px"><span style="font-weight:bold;color:#a777e3">center:</span><div style="display:flex;justify-content:center;gap:4px;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#a777e3;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#a777e3;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#a777e3;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
<div style="margin-bottom:8px"><span style="font-weight:bold;color:#ff6b6b">space-between:</span><div style="display:flex;justify-content:space-between;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#ff6b6b;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#ff6b6b;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#ff6b6b;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
<div><span style="font-weight:bold;color:#51cf66">space-evenly:</span><div style="display:flex;justify-content:space-evenly;background:#f0f0f0;padding:6px;border-radius:6px;margin-top:4px"><div style="background:#51cf66;color:#fff;padding:4px 14px;border-radius:4px">A</div><div style="background:#51cf66;color:#fff;padding:4px 14px;border-radius:4px">B</div><div style="background:#51cf66;color:#fff;padding:4px 14px;border-radius:4px">C</div></div></div>
</div></div>

<div class="viz"><div class="viz-title">↕️ align-items (Cross Axis)</div>
<div style="font-family:sans-serif;font-size:.82rem;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
<div><span style="font-weight:bold;color:#667eea">stretch</span><div style="display:flex;align-items:stretch;height:80px;background:#f0f0f0;padding:4px;border-radius:6px;gap:4px;margin-top:4px"><div style="background:#667eea;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">A</div><div style="background:#667eea;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">B</div></div></div>
<div><span style="font-weight:bold;color:#a777e3">center</span><div style="display:flex;align-items:center;height:80px;background:#f0f0f0;padding:4px;border-radius:6px;gap:4px;margin-top:4px"><div style="background:#a777e3;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">A</div><div style="background:#a777e3;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">B</div></div></div>
<div><span style="font-weight:bold;color:#ff6b6b">flex-end</span><div style="display:flex;align-items:flex-end;height:80px;background:#f0f0f0;padding:4px;border-radius:6px;gap:4px;margin-top:4px"><div style="background:#ff6b6b;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">A</div><div style="background:#ff6b6b;color:#fff;padding:4px 8px;border-radius:4px;font-size:.75rem">B</div></div></div>
</div></div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Flexbox Playground</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">flexbox.html</span><button class="rbtn" onclick="runHTML('flx')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-flx"><style>
.box { padding: 14px 24px; border-radius: 10px; color: white; font-weight: bold; text-align: center; font-family: sans-serif; }
</style>
<h3 style="font-family:sans-serif;margin-bottom:8px">🧭 Navbar (space-between)</h3>
<div style="display:flex;justify-content:space-between;align-items:center;background:#2d3436;padding:12px 18px;border-radius:10px;margin-bottom:16px">
  <span style="color:white;font-weight:bold;font-size:18px;font-family:sans-serif">🚀 Logo</span>
  <div style="display:flex;gap:14px">
    <a href="#" style="color:#4ecdc4;text-decoration:none;font-family:sans-serif">Home</a>
    <a href="#" style="color:#4ecdc4;text-decoration:none;font-family:sans-serif">About</a>
  </div>
</div>

<h3 style="font-family:sans-serif;margin-bottom:8px">🃏 Equal Cards (flex: 1)</h3>
<div style="display:flex;gap:10px;flex-wrap:wrap">
  <div class="box" style="background:#ff6b6b;flex:1;min-width:100px">Card 1</div>
  <div class="box" style="background:#a777e3;flex:1;min-width:100px">Card 2</div>
  <div class="box" style="background:#4ecdc4;flex:1;min-width:100px">Card 3</div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-flx"></div></div></div></div>
</div>`}
]},

{id:'css-grid',cat:'css',icon:'🔲',title:'CSS Grid',time:'45 min',desc:'Two-dimensional layouts — dashboards, galleries. grid-template-columns, fr, auto-fill, span.',
sections:[
{tab:'📖 Explain',html:`<div class="ls"><h2>🔲 CSS Grid</h2>
<p>Grid is a <strong>two-dimensional</strong> layout system — it handles rows AND columns simultaneously. While Flexbox is great for one-direction layouts (a navbar, a card row), Grid excels at full page layouts, dashboards, and galleries.</p>

<h3>Basic Grid</h3>
<div class="ce"><pre>.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;   /* 3 equal columns */
  grid-template-columns: 250px 1fr;     /* sidebar + fluid */
  grid-template-columns: repeat(3, 1fr); /* shorthand for 3 equal */
  gap: 20px;                             /* space between cells */
}

/* fr unit: 1fr 2fr = first gets 1/3, second gets 2/3 */</pre></div>

<h3>Spanning Cells</h3>
<div class="ce"><pre>.header { grid-column: span 2; }  /* spans 2 columns */
.sidebar { grid-row: span 3; }    /* spans 3 rows */
.full { grid-column: 1 / -1; }    /* spans ALL columns */</pre></div>

<h3>Auto-fill / auto-fit (Responsive!)</h3>
<div class="ce"><pre>/* Automatically creates as many 250px columns as will fit */
grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));

/* auto-fit: same but collapses empty tracks */
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));</pre></div>
</div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 Grid vs Flexbox</h2>
<div class="viz"><div class="viz-title">⚖️ When to Use Which</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-family:sans-serif;font-size:.85rem">
<div style="background:#667eea10;border:2px solid #667eea;border-radius:12px;padding:16px">
<strong style="color:#667eea;font-size:1rem">📐 Flexbox</strong>
<p style="margin:8px 0 0;color:#666">One direction at a time</p>
<ul style="margin:8px 0 0;padding-left:16px;color:#555;font-size:.82rem">
<li>Navbars</li><li>Card rows</li><li>Centering</li><li>Button groups</li>
</ul>
</div>
<div style="background:#a777e310;border:2px solid #a777e3;border-radius:12px;padding:16px">
<strong style="color:#a777e3;font-size:1rem">🔲 Grid</strong>
<p style="margin:8px 0 0;color:#666">Rows AND columns together</p>
<ul style="margin:8px 0 0;padding-left:16px;color:#555;font-size:.82rem">
<li>Page layouts</li><li>Dashboards</li><li>Image galleries</li><li>Complex forms</li>
</ul>
</div>
</div></div>
<div class="kbox"><h4>📌 In Practice</h4><p>Most real layouts use <strong>both</strong> — Grid for the page structure, Flexbox for components inside grid cells. They complement each other.</p></div>
</div>`},
{tab:'🎭 Demo',html:`<div class="ls"><h2>🎭 Dashboard Layout</h2>
<div class="ldemo"><div class="ldemo-tag">Grid Dashboard</div>
<div style="display:grid;grid-template-columns:140px 1fr 1fr;gap:8px;font-family:sans-serif;font-size:.85rem">
<div style="grid-row:span 3;background:#2d3436;color:#fff;padding:16px;border-radius:10px"><strong>📊 Sidebar</strong><p style="color:#aaa;font-size:.78rem;margin-top:6px">grid-row: span 3</p></div>
<div style="grid-column:span 2;background:#667eea15;border:2px solid #667eea;border-radius:10px;padding:14px"><strong>📈 Revenue Chart</strong><span style="color:#888;font-size:.78rem"> — grid-column: span 2</span></div>
<div style="background:#51cf6615;border:2px solid #51cf66;border-radius:10px;padding:14px"><strong>👥 Users</strong><div style="font-size:1.5rem;font-weight:bold;color:#51cf66;margin-top:4px">1,234</div></div>
<div style="background:#a777e315;border:2px solid #a777e3;border-radius:10px;padding:14px"><strong>💰 Sales</strong><div style="font-size:1.5rem;font-weight:bold;color:#a777e3;margin-top:4px">$48K</div></div>
</div></div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Build a Grid</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">grid.html</span><button class="rbtn" onclick="runHTML('grd')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-grd"><style>
.grid { display: grid; grid-template-columns: 150px 1fr 1fr; gap: 10px; font-family: sans-serif; font-size: 14px; }
.grid > div { padding: 16px; border-radius: 10px; }
.sidebar { grid-row: span 3; background: #2d3436; color: white; }
.wide { grid-column: span 2; }
</style>
<div class="grid">
  <div class="sidebar"><h3>📊 Nav</h3><p style="color:#aaa;margin-top:6px;font-size:12px">Spans 3 rows</p></div>
  <div class="wide" style="background:#ff6b6b15;border:2px solid #ff6b6b"><h3>📈 Chart</h3></div>
  <div style="background:#51cf6615;border:2px solid #51cf66"><h3>👥 1,234</h3></div>
  <div style="background:#a777e315;border:2px solid #a777e3"><h3>💰 $48K</h3></div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-grd"></div></div></div></div>
<div class="itip"><strong>🏢 Interview:</strong> "When would you use Grid vs Flexbox?" — Grid for 2D layouts (dashboards, page structure). Flexbox for 1D (navbar, card row). Real projects use both together.</div></div>`}
]
},

{id:'css-position',cat:'css',icon:'📍',title:'Positioning & z-index',time:'40 min',desc:'static, relative, absolute, fixed, sticky. Z-index stacking context. The badge-on-card pattern.',
sections:[
{tab:'📖 Explain',html:`<div class="ls"><h2>📍 CSS Positioning</h2>
<p>The <code class="il">position</code> property controls how an element is placed in the document. It's one of the most important CSS concepts — used for sticky headers, dropdown menus, tooltips, modals, and floating elements.</p>

<h3>static (default)</h3>
<p>Normal document flow. <code class="il">top</code>, <code class="il">right</code>, <code class="il">bottom</code>, <code class="il">left</code> have <strong>no effect</strong>. Every element is static by default.</p>

<h3>relative</h3>
<p>Element stays in normal flow but can be <strong>offset</strong> from its original position. The space it originally occupied is preserved. Also creates a <strong>positioning context</strong> for absolute children.</p>
<div class="ce"><pre>.box { position: relative; top: 10px; left: 20px; }
/* Moves 10px down and 20px right from where it would normally be */</pre></div>

<h3>absolute</h3>
<p>Element is <strong>removed from normal flow</strong> — other elements act as if it doesn't exist. Positions relative to the nearest ancestor that has <code class="il">position: relative</code> (or absolute/fixed). If none found, positions relative to the document body.</p>
<div class="ce"><pre>.parent { position: relative; }  /* creates the reference frame */
.badge  { position: absolute; top: -8px; right: -8px; }  /* floats to corner */</pre></div>

<h3>fixed</h3>
<p>Positions relative to the <strong>viewport</strong> (browser window). Stays in place even when you scroll. Used for sticky navbars, floating buttons, chat widgets.</p>
<div class="ce"><pre>.navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; }</pre></div>

<h3>sticky</h3>
<p>A hybrid: behaves like <code class="il">relative</code> until you scroll past a threshold, then becomes <code class="il">fixed</code>. Used for sticky table headers, sidebar navigation.</p>
<div class="ce"><pre>.header { position: sticky; top: 0; }  /* sticks when scrolled to top */</pre></div>
</div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 Position Comparison</h2>
<div class="viz"><div class="viz-title">📊 The 5 Position Values</div>
<div style="font-family:sans-serif;font-size:.85rem">
<table style="width:100%;border-collapse:collapse">
<thead><tr style="background:#667eea;color:#fff">
<th style="padding:10px 14px;text-align:left">Value</th>
<th style="padding:10px 14px;text-align:left">Flow</th>
<th style="padding:10px 14px;text-align:left">Relative To</th>
<th style="padding:10px 14px;text-align:left">Use Case</th>
</tr></thead>
<tbody>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><strong>static</strong></td><td style="padding:10px 14px">Normal</td><td style="padding:10px 14px">N/A</td><td style="padding:10px 14px">Default</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><strong>relative</strong></td><td style="padding:10px 14px">Normal (offset)</td><td style="padding:10px 14px">Its own position</td><td style="padding:10px 14px">Context for absolute</td></tr>
<tr style="border-bottom:1px solid #eee"><td style="padding:10px 14px"><strong>absolute</strong></td><td style="padding:10px 14px">Removed</td><td style="padding:10px 14px">Nearest positioned ancestor</td><td style="padding:10px 14px">Badges, tooltips</td></tr>
<tr style="border-bottom:1px solid #eee;background:#f8f9fa"><td style="padding:10px 14px"><strong>fixed</strong></td><td style="padding:10px 14px">Removed</td><td style="padding:10px 14px">Viewport</td><td style="padding:10px 14px">Sticky navbars</td></tr>
<tr><td style="padding:10px 14px"><strong>sticky</strong></td><td style="padding:10px 14px">Normal → Fixed</td><td style="padding:10px 14px">Scroll container</td><td style="padding:10px 14px">Sticky headers</td></tr>
</tbody></table>
</div></div>

<h3>z-index Stacking</h3>
<p><code class="il">z-index</code> controls which positioned element appears on top. Higher number = on top. Only works on positioned elements (not static).</p>
<div class="ce"><pre>.modal   { z-index: 100; }  /* on top */
.overlay { z-index: 99;  }  /* behind modal */
.tooltip { z-index: 50;  }  /* behind overlay */</pre></div>
<div class="kbox"><h4>📌 Key Pattern</h4><p>Parent = <code class="il">relative</code>, Child = <code class="il">absolute</code>. This is the pattern for: notification badges, dropdown menus, tooltips, image overlays, close buttons on modals.</p></div>
</div>`},
{tab:'🎭 Demo',html:`<div class="ls"><h2>🎭 Live Demo</h2>
<div class="ldemo"><div class="ldemo-tag">Badge on Card (absolute + relative)</div>
<div style="font-family:sans-serif">
<div style="position:relative;background:#f8f9fa;padding:24px;border-radius:14px;max-width:300px;box-shadow:0 4px 15px rgba(0,0,0,.1)">
<div style="position:absolute;top:-10px;right:-10px;background:#ff6b6b;color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:14px;box-shadow:0 2px 8px rgba(255,107,107,.4)">3</div>
<h4 style="margin:0 0 8px;color:#2d3436">Product Card</h4>
<p style="color:#666;font-size:14px;margin:0 0 12px">The red "3" badge uses <strong>position: absolute</strong> to float outside. The card uses <strong>position: relative</strong> as the reference.</p>
<button style="padding:8px 20px;background:#a777e3;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">Add to Cart</button>
</div>
</div></div>

<div class="ldemo"><div class="ldemo-tag">Sticky Header (scroll me!)</div>
<div style="max-height:180px;overflow-y:auto;border:2px solid #ddd;border-radius:12px;font-family:sans-serif">
<div style="position:sticky;top:0;background:#667eea;color:#fff;padding:12px 16px;font-weight:bold;z-index:10;font-size:.95rem">📌 I'm sticky! Scroll down ↓</div>
<div style="padding:16px;line-height:2;font-size:14px;color:#555">
<p>Paragraph 1 — scroll to see the sticky header stay at the top.</p>
<p>Paragraph 2 — the header uses position: sticky with top: 0.</p>
<p>Paragraph 3 — unlike fixed, sticky respects its parent container.</p>
<p>Paragraph 4 — used for table headers, sidebar nav, section headers.</p>
<p>Paragraph 5 — last one. Header is still stuck at the top!</p>
</div></div></div>
<div class="itip"><strong>🏢 Interview:</strong> "What's the difference between absolute and fixed?" — Absolute positions relative to the nearest positioned ancestor. Fixed positions relative to the viewport and stays on scroll.</div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try Positioning</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">position.html</span><button class="rbtn" onclick="runHTML('pos')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-pos"><div style="font-family:sans-serif">
  <h3 style="margin-bottom:12px;color:#a777e3">Badge on Card</h3>
  <div style="position:relative;background:#f0f0f0;padding:24px;border-radius:14px;max-width:280px">
    <div style="position:absolute;top:-10px;right:-10px;background:#ff6b6b;color:white;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:14px">5</div>
    <h4>Notifications</h4>
    <p style="color:#666;font-size:14px;margin-top:6px">The badge floats using absolute positioning.</p>
  </div>

  <h3 style="margin:24px 0 12px;color:#a777e3">Sticky (scroll me!)</h3>
  <div style="max-height:150px;overflow-y:auto;border:2px solid #ddd;border-radius:10px">
    <div style="position:sticky;top:0;background:#667eea;color:white;padding:10px 14px;font-weight:bold">📌 Sticky Header</div>
    <div style="padding:14px;line-height:2;font-size:14px">
      <p>Line 1 — scroll down</p>
      <p>Line 2 — header stays</p>
      <p>Line 3 — still there</p>
      <p>Line 4 — magic!</p>
    </div>
  </div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-pos"></div></div></div></div>
</div>`}
]
},

{id:'css-responsive',cat:'css',icon:'📱',title:'Media Queries & Responsive',time:'35 min',desc:'@media queries, breakpoints, mobile-first vs desktop-first, responsive patterns.',
sections:[
{tab:'📖 Explain',html:`<div class="ls"><h2>📱 Responsive Design</h2>
<p>Responsive design means making your website look great on <strong>every screen size</strong> — from mobile phones (320px) to ultrawide monitors (2560px+). This is done using <strong>media queries</strong>, which apply CSS rules only when certain conditions are met.</p>

<h3>Mobile-First vs Desktop-First</h3>
<p><strong>Mobile-first</strong> (recommended): Write styles for mobile by default, then add <code class="il">min-width</code> queries for larger screens. This results in smaller CSS for mobile users — who are the majority.</p>
<div class="ce"><pre>/* Mobile styles (default) */
.grid { grid-template-columns: 1fr; }

/* Tablet and up */
@media (min-width: 768px) {
  .grid { grid-template-columns: 1fr 1fr; }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}</pre></div>

<p><strong>Desktop-first</strong>: Write desktop styles by default, use <code class="il">max-width</code> queries to shrink for smaller screens.</p>
<div class="ce"><pre>/* Desktop default */
.sidebar { width: 300px; display: block; }

@media (max-width: 768px) {
  .sidebar { display: none; }  /* hide on mobile */
}</pre></div>

<h3>Common Breakpoints</h3>
<div class="ce"><pre>480px  — Small phones
768px  — Tablets / large phones
1024px — Laptops
1280px — Desktops
1536px — Large screens</pre></div>
</div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 Responsive Patterns</h2>
<div class="viz"><div class="viz-title">📊 Layout Changes at Breakpoints</div>
<div style="font-family:sans-serif;font-size:.85rem">
<div style="margin-bottom:12px"><strong style="color:#ff6b6b">📱 Mobile (&lt;768px)</strong><div style="display:grid;grid-template-columns:1fr;gap:4px;margin-top:6px"><div style="background:#ff6b6b20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Full Width</div><div style="background:#ff6b6b20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Full Width</div><div style="background:#ff6b6b20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Full Width</div></div></div>
<div style="margin-bottom:12px"><strong style="color:#667eea">💻 Tablet (768-1024px)</strong><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px"><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div><div style="background:#667eea20;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Half</div></div></div>
<div><strong style="color:#51cf66">🖥️ Desktop (&gt;1024px)</strong><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:6px"><div style="background:#51cf6620;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Third</div><div style="background:#51cf6620;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Third</div><div style="background:#51cf6620;padding:8px;border-radius:6px;text-align:center;font-size:.8rem">Third</div></div></div>
</div></div>
<div class="kbox"><h4>📌 Key Rules</h4>
<ul><li>Mobile-first = <code class="il">min-width</code> queries (recommended)</li>
<li>Desktop-first = <code class="il">max-width</code> queries</li>
<li>Always include <code class="il">&lt;meta name="viewport"&gt;</code> tag</li>
<li>Use relative units (%, rem, vw) for fluid layouts</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "What is mobile-first design?" — Writing CSS for the smallest screen first, then using min-width media queries to progressively enhance for larger screens. Benefits: smaller CSS for mobile, forces content prioritization.</div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try Responsive</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">responsive.html</span><button class="rbtn" onclick="runHTML('rsp')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-rsp"><style>
  .cards { display: grid; gap: 10px; font-family: sans-serif; }
  .cards .card { background: #667eea; color: white; padding: 20px; border-radius: 12px; text-align: center; font-weight: bold; }
  
  /* Try resizing the output window! */
  .cards { grid-template-columns: 1fr; }
  
  @media (min-width: 400px) {
    .cards { grid-template-columns: 1fr 1fr; }
  }
</style>
<div class="cards">
  <div class="card">Card 1</div>
  <div class="card" style="background:#a777e3">Card 2</div>
  <div class="card" style="background:#4ecdc4">Card 3</div>
  <div class="card" style="background:#ff6b6b">Card 4</div>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-rsp"></div></div></div></div>
</div>`}
]
},

{id:'css-vars',cat:'css',icon:'🎨',title:'CSS Variables & Theming',time:'25 min',desc:'Custom properties for reusable colors, spacing, fonts. Dark mode theming.',
sections:[
{tab:'📖 Explain',html:`<div class="ls"><h2>🎨 CSS Variables</h2>
<p>CSS Variables (Custom Properties) let you store reusable values — colors, spacing, fonts — in one place and reference them everywhere. When the value changes, every element using it updates automatically. This is the foundation of <strong>design systems and theming</strong>.</p>

<h3>Defining & Using</h3>
<div class="ce"><pre>:root {
  --primary: #a777e3;
  --secondary: #4ecdc4;
  --radius: 12px;
  --spacing: 16px;
}

.btn {
  background: var(--primary);
  border-radius: var(--radius);
  padding: var(--spacing);
}

/* Fallback if not defined */
color: var(--text-color, #333);</pre></div>

<h3>Theming via Overrides</h3>
<div class="ce"><pre>:root { --bg: #fff; --text: #333; }

.dark-theme {
  --bg: #1a1a2e;
  --text: #e0e0e0;
}
/* Same CSS rules, different look! */</pre></div>

<h3>Dynamic via JavaScript</h3>
<div class="ce"><pre>document.documentElement.style.setProperty('--primary', '#ff6b6b');</pre></div>
</div>`},
{tab:'🎯 Visual',html:`<div class="ls"><h2>🎯 How Variables Flow</h2>
<div class="viz"><div class="viz-title">🔍 Variable Cascade</div>
<div style="font-family:sans-serif;font-size:.85rem">
<div style="background:#667eea15;border:2px solid #667eea;border-radius:12px;padding:14px">
<strong style="color:#667eea">:root (global scope)</strong><br>
<code style="font-size:.8rem">--primary: #a777e3; --radius: 12px;</code>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
<div style="background:#a777e315;border:2px solid #a777e3;border-radius:8px;padding:10px">
<strong style="color:#a777e3">.light-theme</strong><br>
<code style="font-size:.78rem">--bg: #fff; --text: #333;</code>
</div>
<div style="background:#2d343615;border:2px solid #2d3436;border-radius:8px;padding:10px">
<strong style="color:#2d3436">.dark-theme</strong><br>
<code style="font-size:.78rem">--bg: #1a1a2e; --text: #eee;</code><br>
<span style="font-size:.75rem;color:#888">Overrides the parent values!</span>
</div>
</div>
</div></div></div>
<div class="kbox"><h4>📌 Key Points</h4>
<ul><li>Define on <code class="il">:root</code> for global access</li>
<li>Override in child selectors for scoped themes</li>
<li><code class="il">var(--name, fallback)</code> provides a default</li>
<li>Change via JS: <code class="il">el.style.setProperty('--x', val)</code></li></ul></div>
<div class="itip"><strong>⚛️ React:</strong> CSS vars are perfect for dynamic theming. Set inline: <code class="il">style={{"--progress": pct+"%"}}</code></div>
</div>`},
{tab:'🎭 Demo',html:`<div class="ls"><h2>🎭 Theme Switcher</h2>
<div class="ldemo"><div class="ldemo-tag">Click to Change Theme</div>
<div style="font-family:sans-serif;font-size:.9rem">
<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
<button onclick="document.getElementById('tv').style.setProperty('--c','#a777e3');document.getElementById('tv').style.setProperty('--bg','#2d3436')" style="padding:8px 16px;background:#a777e3;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">💜 Purple</button>
<button onclick="document.getElementById('tv').style.setProperty('--c','#ff6b6b');document.getElementById('tv').style.setProperty('--bg','#3d1f1f')" style="padding:8px 16px;background:#ff6b6b;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">❤️ Red</button>
<button onclick="document.getElementById('tv').style.setProperty('--c','#4ecdc4');document.getElementById('tv').style.setProperty('--bg','#1a3a38')" style="padding:8px 16px;background:#4ecdc4;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer">💚 Teal</button>
</div>
<div id="tv" style="--c:#a777e3;--bg:#2d3436;background:var(--bg);color:#fff;padding:24px;border-radius:14px;border:3px solid var(--c);transition:all .3s">
<h3 style="margin:0 0 8px">Dynamic Theming</h3>
<p style="opacity:.8;margin:0 0 14px;font-size:.88rem">Click buttons above — only 2 CSS variables change, the entire card updates!</p>
<button style="background:var(--c);color:#fff;border:none;padding:10px 24px;border-radius:10px;font-weight:bold;cursor:pointer;transition:.3s">var(--c) Button</button>
</div></div></div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try Variables</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">variables.html</span><button class="rbtn" onclick="runHTML('var')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-var"><style>
.theme {
  --accent: #a777e3;
  --bg: #f8f9fa;
  --text: #333;
  --radius: 12px;
  font-family: sans-serif;
  background: var(--bg);
  color: var(--text);
  padding: 20px;
  border-radius: var(--radius);
}
.theme h3 { color: var(--accent); }
.theme .btn {
  background: var(--accent);
  color: white; border: none;
  padding: 10px 20px;
  border-radius: var(--radius);
  font-weight: bold; cursor: pointer;
}
</style>
<div class="theme">
  <h3>🎨 Themed Card</h3>
  <p>Change --accent in the CSS above to see everything update!</p>
  <button class="btn">Themed Button</button>
</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-var"></div></div></div></div>
</div>`}
]
},

{id:'css-transitions',cat:'css',icon:'✨',title:'Transitions & Animations',time:'35 min',desc:'Smooth hover effects, @keyframes, transform. Performance: only animate transform & opacity.',
sections:[
{tab:'📖 Explain',html:`<div class="ls"><h2>✨ Transitions & Animations</h2>
<p>Transitions smoothly animate property changes over time. Instead of an element snapping from one style to another, it <strong>glides</strong> between states. Animations go further — they can run multiple steps, loop, and play without user interaction.</p>

<h3>Transitions — Smooth State Changes</h3>
<div class="ce"><pre>.btn {
  background: #667eea;
  transform: scale(1);
  transition: all 0.3s ease;
  /* property | duration | timing-function */
  /* timing: ease, linear, ease-in, ease-out, ease-in-out */
}

.btn:hover {
  background: #5a3fb5;
  transform: scale(1.05);
  /* Smoothly interpolates between both states over 0.3s */
}</pre></div>

<h3>@keyframes — Multi-Step Animations</h3>
<div class="ce"><pre>@keyframes slideIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.1); }
}

.card { animation: slideIn 0.5s ease forwards; }
.heart { animation: pulse 1.5s ease infinite; }</pre></div>

<h3>Transform Functions</h3>
<div class="ce"><pre>transform: translateX(20px);    /* move horizontally */
transform: translateY(-10px);   /* move vertically */
transform: scale(1.1);          /* grow 10% */
transform: rotate(45deg);       /* rotate */
transform: scale(1.05) rotate(2deg);  /* combine! */</pre></div>
</div>`},
{tab:'🎭 Demo',html:`<div class="ls"><h2>🎭 Animation Gallery</h2>
<div class="ldemo"><div class="ldemo-tag">Hover & Watch</div>
<div style="text-align:center;padding:12px;font-family:sans-serif">
<style>
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.anim-box{display:inline-block;padding:16px 28px;border-radius:12px;color:#fff;font-weight:bold;font-size:15px;margin:6px}
.hover-demo{background:#a777e3;transition:all .3s;cursor:pointer;display:inline-block;padding:16px 28px;border-radius:12px;color:#fff;font-weight:bold;font-size:15px;margin:6px}
.hover-demo:hover{transform:scale(1.15) rotate(3deg);box-shadow:0 8px 25px rgba(167,119,227,.4);border-radius:18px}
</style>
<div class="anim-box" style="background:#ff6b6b;animation:bounce 1s ease infinite">🏀 Bounce</div>
<div class="anim-box" style="background:#4ecdc4;animation:pulse 1.5s ease infinite">💓 Pulse</div>
<div class="anim-box" style="background:#667eea;animation:spin 2s linear infinite">🔄 Spin</div>
<div class="anim-box" style="background:#51cf66;animation:shake .5s ease infinite">📳 Shake</div>
<div style="margin-top:14px"><div class="hover-demo">🖱️ Hover Me!</div></div>
</div></div>
<div class="kbox"><h4>⚡ Performance Rule</h4><p>Only animate <code class="il">transform</code> and <code class="il">opacity</code> — these use the GPU compositor and are very fast. Animating <code class="il">width</code>, <code class="il">height</code>, <code class="il">margin</code>, <code class="il">padding</code> causes expensive layout recalculations.</p></div>
<div class="itip"><strong>🏢 Interview:</strong> "How do you optimize CSS animations?" — Only animate transform and opacity. Use will-change for complex animations. Avoid layout-triggering properties. Use requestAnimationFrame for JS animations.</div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try Animations</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">animate.html</span><button class="rbtn" onclick="runHTML('ani')">▶ Run</button></div>
<div class="edc-split"><div class="edc-ed"><textarea id="pi-ani"><style>
@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.card {
  background: white;
  padding: 20px;
  border-radius: 14px;
  box-shadow: 0 4px 15px rgba(0,0,0,.1);
  margin: 10px 0;
  font-family: sans-serif;
  animation: fadeSlide 0.5s ease forwards;
  opacity: 0;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}
.card:nth-child(2) { animation-delay: 0.2s; }
.card:nth-child(3) { animation-delay: 0.4s; }
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,.15);
}
</style>
<div class="card"><strong>🎯 Card 1</strong> — Fades in first</div>
<div class="card"><strong>🎨 Card 2</strong> — Fades in with delay</div>
<div class="card"><strong>⚡ Card 3</strong> — Fades in last. Hover me!</div></textarea></div>
<div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-ani"></div></div></div></div>
</div>`}
]
},

{id:'css-pseudo',cat:'css',icon:'🎭',title:'Pseudo-elements & Pseudo-classes',time:'25 min',desc:'::before, ::after for decorative content. :hover, :focus, :nth-child for states.',
sections:[
{tab:'📖 Elements',html:`<div class="ls"><h2>🎭 Pseudo-elements (::before, ::after)</h2>
<p>Pseudo-elements insert <strong>virtual content</strong> before or after an element — without adding any extra HTML. They're used for decorative lines, badges, overlays, required asterisks, and visual enhancements.</p>

<h3>Required Asterisk</h3>
<div class="ce"><pre>.required::after {
  content: " *";
  color: red;
  font-weight: bold;
}</pre></div>

<h3>Decorative Underline</h3>
<div class="ce"><pre>.title::after {
  content: "";          /* REQUIRED — even if empty */
  display: block;       /* pseudo-elements are inline by default */
  width: 60px;
  height: 3px;
  background: #a777e3;
  margin-top: 8px;
  border-radius: 2px;
}</pre></div>

<h3>Image Overlay on Hover</h3>
<div class="ce"><pre>.card { position: relative; overflow: hidden; }
.card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0);
  transition: background 0.3s;
}
.card:hover::before {
  background: rgba(0, 0, 0, 0.3);  /* dark overlay appears */
}</pre></div>

<div class="kbox"><h4>⚠️ Rules</h4>
<ul><li><code class="il">content</code> property is <strong>required</strong> (even empty string "")</li>
<li>They are <strong>inline</strong> by default — add <code class="il">display: block</code> for width/height</li>
<li>Not in the DOM — JavaScript cannot select them</li>
<li>Use <code class="il">::</code> (double colon) for elements, <code class="il">:</code> (single) for classes</li></ul></div>
</div>`},
{tab:'📌 Classes',html:`<div class="ls"><h2>📌 Pseudo-classes</h2>
<p>Pseudo-classes select elements based on their <strong>state</strong> or <strong>position</strong> — no extra classes needed.</p>

<h3>State-based</h3>
<div class="ce"><pre>a:hover  { color: blue; }      /* mouse over */
a:active { color: red; }       /* being clicked */
input:focus { border-color: #a777e3; }  /* focused */
input:disabled { opacity: 0.5; }
input:checked + label { font-weight: bold; }
:is(h1, h2, h3) { color: purple; }  /* matches any */</pre></div>

<h3>Position-based</h3>
<div class="ce"><pre>li:first-child { font-weight: bold; }
li:last-child { border: none; }
li:nth-child(odd) { background: #f8f9fa; }   /* alternating */
li:nth-child(2n) { background: #eef; }       /* every 2nd */
li:nth-child(3n+1) { color: red; }           /* 1st, 4th, 7th... */
:not(.hidden) { display: block; }            /* everything except */</pre></div>
</div>`},
{tab:'🎭 Demo',html:`<div class="ls"><h2>🎭 Live Demo</h2>
<div class="ldemo"><div class="ldemo-tag">::after Decorative Underline</div>
<div style="font-family:sans-serif">
<style>.fancy-title{font-size:1.5rem;color:#a777e3;font-weight:bold;display:inline-block;position:relative;padding-bottom:10px}.fancy-title::after{content:'';position:absolute;bottom:0;left:0;width:60%;height:4px;background:linear-gradient(90deg,#a777e3,#4ecdc4);border-radius:2px}</style>
<div class="fancy-title">Decorative Heading</div>
<p style="margin-top:14px;color:#666;font-size:.9rem">The purple-teal gradient line below is created with <strong>::after</strong> — no extra HTML needed!</p>
</div></div>

<div class="ldemo"><div class="ldemo-tag">:nth-child Alternating Rows</div>
<style>.striped li{padding:10px 14px;font-family:sans-serif;font-size:.9rem;border-radius:6px;margin:3px 0}.striped li:nth-child(odd){background:#667eea15}.striped li:nth-child(even){background:#a777e315}.striped li:first-child{font-weight:bold;border-left:4px solid #ff6b6b}.striped li:last-child{font-style:italic;border-left:4px solid #51cf66}</style>
<ul class="striped" style="list-style:none;padding:0">
<li>🥇 First item (first-child)</li>
<li>🎯 Second (even)</li>
<li>✨ Third (odd)</li>
<li>🎨 Fourth (even)</li>
<li>🎭 Last item (last-child)</li>
</ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "What is the difference between ::before and :hover?" — ::before/::after are pseudo-<strong>elements</strong> (create virtual content, use double colon). :hover/:focus are pseudo-<strong>classes</strong> (select by state, use single colon).</div>
</div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try Pseudo</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">pseudo.html</span><button class="rbtn" onclick="runHTML('pse')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-pse"><style>
.fancy { font-family: sans-serif; font-size: 1.5rem; color: #a777e3; font-weight: bold; display: inline-block; position: relative; padding-bottom: 10px; }
.fancy::after { content: ''; position: absolute; bottom: 0; left: 0; width: 60%; height: 4px; background: linear-gradient(90deg, #a777e3, #4ecdc4); border-radius: 2px; }

.req::after { content: ' *'; color: #ff6b6b; font-weight: bold; }

.items { list-style: none; padding: 0; font-family: sans-serif; }
.items li { padding: 10px 14px; margin: 3px 0; border-radius: 8px; }
.items li:nth-child(odd) { background: #667eea15; }
.items li:nth-child(even) { background: #a777e315; }
.items li:first-child { border-left: 4px solid #ff6b6b; font-weight: bold; }
.items li:hover { background: #51cf6630; cursor: pointer; }
</style>
<div class="fancy">Decorative Heading</div>
<p style="margin-top:16px;font-family:sans-serif"><span class="req">Required field</span></p>
<ul class="items" style="margin-top:16px">
  <li>First (first-child + bold)</li>
  <li>Second (even)</li>
  <li>Third (odd)</li>
  <li>Fourth (even) — hover me!</li>
</ul></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-pse"></div></div></div></div></div>`}]
}

];
