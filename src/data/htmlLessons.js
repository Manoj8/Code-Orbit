export const htmlLessons = [
{id:'html-semantics',cat:'html',icon:'🏗️',title:'Semantic HTML Tags',time:'30 min',desc:'header, nav, main, section, article, footer, aside — meaningful structure for accessibility and SEO.',
sections:[
{tab:'📖 What & Why',html:`<div class="ls"><h2>🏗️ What Is Semantic HTML?</h2>
<p>Semantic HTML means using tags that describe the <strong>meaning</strong> of content, not just how it looks. Instead of generic &lt;div&gt; containers, you use tags like &lt;header&gt;, &lt;nav&gt;, &lt;main&gt; that tell the browser what each part of your page actually <em>is</em>.</p>

<h3>Why It Matters</h3>
<ul>
<li><strong>Screen readers</strong> announce "navigation" when they encounter &lt;nav&gt;, helping blind users jump between sections</li>
<li><strong>Google</strong> uses semantic structure to understand your page and rank it higher in search results</li>
<li><strong>Developers</strong> can scan semantic code instantly — "oh, that's the footer" vs "what does this div do?"</li>
<li><strong>Accessibility laws</strong> (like WCAG) require proper semantic markup in many countries</li>
<li><strong>Code reviews</strong> at companies like MS flag "div soup" as a code quality issue</li>
</ul>

<div class="viz"><div class="viz-t">🔍 Semantic vs Non-Semantic</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-family:sans-serif;font-size:.88rem">
<div style="background:#ff6b6b10;border:2px solid #ff6b6b;border-radius:12px;padding:16px">
<strong style="color:#ff6b6b;font-size:1rem">❌ Non-Semantic (div soup)</strong>
<div style="margin-top:10px;font-family:'Space Mono',monospace;font-size:.78rem;background:#1e1e1e;color:#d4d4d4;padding:12px;border-radius:8px;line-height:1.6">&lt;div class="header"&gt;<br>&nbsp;&nbsp;&lt;div class="nav"&gt;...&lt;/div&gt;<br>&lt;/div&gt;<br>&lt;div class="main"&gt;...&lt;/div&gt;<br>&lt;div class="footer"&gt;...&lt;/div&gt;</div>
<p style="margin-top:8px;color:#888;font-size:.8rem">Browser sees: box, box, box. No meaning.</p>
</div>
<div style="background:#51cf6610;border:2px solid #51cf66;border-radius:12px;padding:16px">
<strong style="color:#51cf66;font-size:1rem">✅ Semantic</strong>
<div style="margin-top:10px;font-family:'Space Mono',monospace;font-size:.78rem;background:#1e1e1e;color:#d4d4d4;padding:12px;border-radius:8px;line-height:1.6">&lt;header&gt;<br>&nbsp;&nbsp;&lt;nav&gt;...&lt;/nav&gt;<br>&lt;/header&gt;<br>&lt;main&gt;...&lt;/main&gt;<br>&lt;footer&gt;...&lt;/footer&gt;</div>
<p style="margin-top:8px;color:#888;font-size:.8rem">Browser understands: header, navigation, main content, footer.</p>
</div>
</div></div>
</div>`},
{tab:'📌 All Tags',html:`<div class="ls"><h2>📌 Every Semantic Tag</h2>

<h3>&lt;header&gt; — Page/Section Header</h3>
<p>Contains the introductory content: logo, site title, navigation. Usually appears at the top of the page.</p>
<div class="ce"><pre>&lt;header&gt;
  &lt;h1&gt;My Website&lt;/h1&gt;
  &lt;nav&gt;
    &lt;a href="/"&gt;Home&lt;/a&gt;
    &lt;a href="/about"&gt;About&lt;/a&gt;
  &lt;/nav&gt;
&lt;/header&gt;</pre></div>

<h3>&lt;nav&gt; — Navigation Links</h3>
<p>A group of navigation links. Use for main menus, breadcrumbs, or sidebar navigation — <strong>not</strong> for every random group of links.</p>

<h3>&lt;main&gt; — Primary Content</h3>
<p>The central, unique content of the page. <strong>Only ONE per page.</strong> Should not include repeated elements like sidebars, navigation, or footers.</p>

<h3>&lt;section&gt; — Thematic Grouping</h3>
<p>A standalone section of content with its own heading. Think of it as chapters in a book. A landing page might have sections for "Features", "Pricing", "Testimonials".</p>

<h3>&lt;article&gt; — Self-Contained Content</h3>
<p>Content that makes sense on its own — blog posts, news articles, product cards, user comments. The test: if you pulled this out of the page, would it still make sense?</p>

<h3>&lt;aside&gt; — Tangential Content</h3>
<p>Content related but not essential to the main flow — sidebars, pull quotes, related links, ads.</p>

<h3>&lt;footer&gt; — Bottom Section</h3>
<p>Copyright notices, contact info, sitemap links, social media links.</p>

<h3>&lt;div&gt; and &lt;span&gt;</h3>
<p><code class="il">&lt;div&gt;</code> is a generic <strong>block</strong> container (takes full width). <code class="il">&lt;span&gt;</code> is a generic <strong>inline</strong> container (flows with text). Use these only when no semantic tag fits the purpose.</p>

<div class="viz"><div class="viz-t">📐 Page Structure Diagram</div>
<div style="font-family:sans-serif;font-size:.85rem;max-width:500px;margin:0 auto">
<div style="background:#667eea;color:#fff;padding:12px 16px;border-radius:12px 12px 0 0;font-weight:bold;text-align:center">&lt;header&gt; — Logo, Title, &lt;nav&gt;</div>
<div style="display:grid;grid-template-columns:3fr 1fr;gap:3px;margin-top:3px">
<div style="background:#f8f9fa;padding:16px;min-height:120px">
<div style="font-weight:bold;color:#a777e3;margin-bottom:8px">&lt;main&gt; — Primary Content</div>
<div style="background:#667eea15;padding:10px;border-radius:8px;border-left:3px solid #667eea;margin-bottom:6px;font-size:.82rem">&lt;section&gt; — Features</div>
<div style="background:#a777e315;padding:10px;border-radius:8px;border-left:3px solid #a777e3;margin-bottom:6px;font-size:.82rem">&lt;article&gt; — Blog Post</div>
<div style="background:#a777e315;padding:10px;border-radius:8px;border-left:3px solid #a777e3;font-size:.82rem">&lt;article&gt; — Blog Post 2</div>
</div>
<div style="background:#4ecdc420;padding:12px;text-align:center;font-size:.82rem">
<div style="font-weight:bold;color:#4ecdc4">&lt;aside&gt;</div>
<div style="margin-top:8px;color:#888">Sidebar<br>Related links<br>Ads</div>
</div>
</div>
<div style="background:#2d3436;color:#fff;padding:12px 16px;border-radius:0 0 12px 12px;font-weight:bold;text-align:center;margin-top:3px">&lt;footer&gt; — Copyright, Contact, Sitemap</div>
</div></div>
</div>`},
{tab:'🎭 Live Demo',html:`<div class="ls"><h2>🎭 See It In Action</h2>
<div class="ldemo"><div class="ldemo-tag">Live Semantic Page</div>
<header style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:16px 20px;border-radius:12px;margin-bottom:10px">
<h3 style="margin:0 0 6px;font-size:1.15rem">🚀 My Website</h3>
<nav style="font-size:.9rem">
<a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none;font-weight:bold">Home</a>
<a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none;font-weight:bold">About</a>
<a href="#" style="color:#ffe66d;text-decoration:none;font-weight:bold">Contact</a>
</nav>
</header>
<div style="display:grid;grid-template-columns:3fr 1fr;gap:10px;margin-bottom:10px">
<main style="background:#f8f9fa;padding:16px;border-radius:12px">
<p style="margin:0 0 8px"><strong style="color:#a777e3">&lt;main&gt;</strong> — Primary content area</p>
<section style="background:#fff;padding:12px;border-radius:8px;border-left:4px solid #667eea;margin-bottom:8px">
<strong style="color:#667eea">&lt;section&gt;</strong> — Features grouping with its own heading
</section>
<article style="background:#fff;padding:12px;border-radius:8px;border-left:4px solid #a777e3">
<strong style="color:#a777e3">&lt;article&gt;</strong> — Self-contained blog post
</article>
</main>
<aside style="background:#4ecdc420;padding:14px;border-radius:12px;border-right:4px solid #4ecdc4;font-size:.88rem;text-align:center">
<strong style="color:#4ecdc4">&lt;aside&gt;</strong><br><br>Sidebar content<br>Related links
</aside>
</div>
<footer style="background:#2d3436;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;font-size:.9rem">
<strong>&lt;footer&gt;</strong> — © 2026 Code Orbit
</footer>
</div>
</div>`},
{tab:'🎮 Try It',html:`<div class="ls"><h2>🎮 Build Your Own Semantic Page</h2>
<p>Edit the code below and watch the live output update instantly. Try changing the content, adding new sections, or reorganizing the structure.</p>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">sem.html</span><button class="rbtn" onclick="runHTML('sem')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-sem"><header style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:20px;border-radius:12px;margin-bottom:12px">
  <h2 style="margin:0 0 8px">🚀 My Website</h2>
  <nav>
    <a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none">Home</a>
    <a href="#" style="color:#ffe66d;margin-right:14px;text-decoration:none">About</a>
    <a href="#" style="color:#ffe66d;text-decoration:none">Contact</a>
  </nav>
</header>

<main style="background:#f0f0f0;padding:20px;border-radius:12px;margin-bottom:12px">
  <section>
    <h3 style="color:#667eea">Welcome!</h3>
    <p>This is the main content inside a &lt;section&gt;.</p>
  </section>

  <article style="background:white;padding:16px;border-radius:10px;margin-top:12px;border-left:4px solid #a777e3">
    <h4 style="color:#a777e3">Latest Article</h4>
    <p>This &lt;article&gt; is self-contained content that could stand on its own.</p>
  </article>
</main>

<aside style="background:#4ecdc420;padding:16px;border-radius:12px;margin-bottom:12px;border-left:4px solid #4ecdc4">
  <strong>📌 Sidebar</strong>
  <p style="font-size:14px;margin-top:4px">Related links and extra info go in &lt;aside&gt;</p>
</aside>

<footer style="background:#2d3436;color:white;padding:14px;border-radius:12px;text-align:center">
  © 2026 Code Orbit — This is &lt;footer&gt;
</footer></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-sem"></div></div></div></div>
<div class="itip"><strong>🏢 MS Interview Tip:</strong> When asked "what is semantic HTML?" say: "Using tags that describe meaning, not just appearance. Screen readers use landmarks like &lt;nav&gt; and &lt;main&gt; for navigation. Google uses them for ranking. It makes code readable, maintainable, and accessible."</div>
<div class="kbox"><h4>📌 Key Points</h4><ul><li>Use semantic tags for meaning (header, nav, main, article, footer)</li><li>Only ONE main per page</li><li>article = self-contained, section = thematic group</li><li>div/span only when no semantic tag fits</li></ul></div></div>`}
]},

{id:'html-forms',cat:'html',icon:'📝',title:'Forms & Inputs',time:'45 min',desc:'All input types, proper labels, select, validation, accessibility — the backbone of user interaction.',
sections:[
{tab:'📖 Structure',html:`<div class="ls"><h2>📝 Form Fundamentals</h2>
<p>Forms are how users interact with every web application — login, search, settings, checkout, data entry. At Morgan Stanley, you'll build forms for trade entry, data filters, and user settings. <strong>React form handling builds directly on HTML form concepts.</strong></p>

<h3>Basic Form Structure</h3>
<div class="ce"><pre>&lt;form&gt;
  &lt;label for="name"&gt;Name:&lt;/label&gt;
  &lt;input type="text" id="name" name="name"&gt;

  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;</pre></div>

<h3>Why Labels Matter</h3>
<p>Every input <strong>must</strong> have a &lt;label&gt;. The <code class="il">for</code> attribute on the label must match the <code class="il">id</code> on the input. This makes the label clickable (clicking it focuses the input) and is essential for screen readers.</p>
<div class="ce"><pre>&lt;!-- ❌ Bad — screen reader says "edit text" with no context --&gt;
&lt;input placeholder="Name"&gt;

&lt;!-- ✅ Good — screen reader says "Name, edit text" --&gt;
&lt;label for="name"&gt;Name:&lt;/label&gt;
&lt;input type="text" id="name"&gt;</pre></div>
</div>`},
{tab:'🎯 Input Types',html:`<div class="ls"><h2>🎯 All Input Types</h2>
<div class="viz"><div class="viz-t">📋 Input Types Reference</div>
<div style="font-family:sans-serif;font-size:.88rem">
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px">
<div style="background:#ff6b6b08;border:1px solid #ff6b6b40;border-radius:10px;padding:12px"><strong>text</strong><br><span style="color:#888">Regular text input</span><br><input type="text" placeholder="John Doe" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#667eea08;border:1px solid #667eea40;border-radius:10px;padding:12px"><strong>email</strong><br><span style="color:#888">Email validation</span><br><input type="email" placeholder="you@email.com" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#a777e308;border:1px solid #a777e340;border-radius:10px;padding:12px"><strong>password</strong><br><span style="color:#888">Hidden characters</span><br><input type="password" value="secret" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#51cf6608;border:1px solid #51cf6640;border-radius:10px;padding:12px"><strong>number</strong><br><span style="color:#888">Numeric + spinner</span><br><input type="number" value="25" min="0" max="100" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#4ecdc408;border:1px solid #4ecdc440;border-radius:10px;padding:12px"><strong>date</strong><br><span style="color:#888">Date picker</span><br><input type="date" style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"></div>
<div style="background:#ffe66d15;border:1px solid #ffe66d80;border-radius:10px;padding:12px"><strong>checkbox</strong><br><span style="color:#888">Multiple select</span><br><label style="margin-top:6px;display:flex;align-items:center;gap:6px"><input type="checkbox" checked> Option A</label></div>
<div style="background:#ff6b6b08;border:1px solid #ff6b6b40;border-radius:10px;padding:12px"><strong>radio</strong><br><span style="color:#888">Pick ONE</span><br><label style="margin-top:6px;display:flex;align-items:center;gap:6px"><input type="radio" name="r" checked> Yes</label><label style="display:flex;align-items:center;gap:6px"><input type="radio" name="r"> No</label></div>
<div style="background:#667eea08;border:1px solid #667eea40;border-radius:10px;padding:12px"><strong>select</strong><br><span style="color:#888">Dropdown</span><br><select style="margin-top:6px;padding:6px;border:1.5px solid #ddd;border-radius:6px;width:100%;font-size:13px"><option>USA</option><option>UK</option><option>Canada</option></select></div>
</div>
</div></div>
</div>`},
{tab:'✅ Validation',html:`<div class="ls"><h2>✅ Validation Attributes</h2>
<p>HTML provides built-in validation that works without any JavaScript. The browser checks these automatically when the form is submitted.</p>

<div class="viz"><div class="viz-t">🛡️ Validation Reference</div>
<div style="font-family:sans-serif;font-size:.88rem">
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>required</strong><br><span style="color:#888">Field must be filled</span></div>
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>min / max</strong><br><span style="color:#888">Numeric limits (e.g. age 18-120)</span></div>
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>minlength / maxlength</strong><br><span style="color:#888">Text length (e.g. password min 8)</span></div>
<div style="background:#51cf6608;border-left:3px solid #51cf66;border-radius:8px;padding:12px"><strong>pattern</strong><br><span style="color:#888">Regex (e.g. phone format)</span></div>
<div style="background:#ffe66d15;border-left:3px solid #ffe66d;border-radius:8px;padding:12px"><strong>disabled</strong><br><span style="color:#888">Can't interact, NOT submitted</span></div>
<div style="background:#ffe66d15;border-left:3px solid #ffe66d;border-radius:8px;padding:12px"><strong>readonly</strong><br><span style="color:#888">Can't edit, IS submitted</span></div>
</div>
</div></div>

<div class="ce"><pre>&lt;input type="email" required&gt;
&lt;input type="number" min="0" max="100"&gt;
&lt;input type="text" minlength="3" maxlength="50"&gt;
&lt;input type="tel" pattern="[0-9]{10}"&gt;
&lt;input type="text" disabled value="Can't touch this"&gt;</pre></div>
</div>`},
{tab:'🎭 Live Form',html:`<div class="ls"><h2>🎭 Live Form Preview</h2>
<div class="ldemo"><div class="ldemo-tag">Working Signup Form</div>
<form style="font-family:sans-serif;max-width:380px;font-size:.92rem" onsubmit="event.preventDefault();alert('Form submitted! ✅')">
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">📧 Email</label><input type="email" placeholder="you@example.com" required style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px;transition:border .2s" onfocus="this.style.borderColor='#a777e3'" onblur="this.style.borderColor='#ddd'"></div>
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">🔒 Password</label><input type="password" minlength="8" placeholder="Min 8 characters" required style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px"></div>
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">🎂 Age</label><input type="number" min="16" max="120" value="25" style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px"></div>
<div style="margin-bottom:14px"><label style="display:block;font-weight:bold;margin-bottom:5px;font-size:.9rem">💼 Role</label><select style="width:100%;padding:10px 12px;border:2px solid #ddd;border-radius:10px;font-size:15px;background:#fff"><option value="">Select role...</option><option>Developer</option><option>Designer</option><option>Product Manager</option></select></div>
<label style="display:flex;align-items:center;gap:8px;margin-bottom:16px;cursor:pointer;font-size:.9rem"><input type="checkbox" required style="width:18px;height:18px;accent-color:#a777e3"> I agree to the terms</label>
<button type="submit" style="width:100%;padding:12px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer;transition:transform .2s" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">🚀 Sign Up</button>
</form></div>
<div class="itip"><strong>⚛️ React Connection:</strong> In React, each input connects to <code class="il">useState</code> via <code class="il">value</code> + <code class="il">onChange</code>. That is called a "controlled component." The HTML structure is identical — React just adds state management on top.</div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Build Your Own Form</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">frm.html</span><button class="rbtn" onclick="runHTML('frm')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-frm"><form style="max-width:400px;font-family:sans-serif;padding:10px">
  <h3 style="color:#a777e3;margin-bottom:16px">Contact Form</h3>

  <label style="display:block;font-weight:bold;margin-bottom:4px">📧 Email</label>
  <input type="email" placeholder="you@example.com" required
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:10px;font-size:15px;margin-bottom:14px">

  <label style="display:block;font-weight:bold;margin-bottom:4px">📝 Message</label>
  <textarea placeholder="Your message..."
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:10px;font-size:15px;margin-bottom:14px;min-height:80px;font-family:sans-serif"></textarea>

  <button type="button" onclick="alert('Sent!')"
    style="width:100%;padding:12px;background:linear-gradient(135deg,#51cf66,#4ecdc4);color:white;border:none;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer">
    📨 Send Message
  </button>
</form></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-frm"></div></div></div></div>
</div>`}
]},

{id:'html-tables',cat:'html',icon:'📊',title:'Data Tables',time:'35 min',desc:'Build tables with thead, tbody, colspan, rowspan. Used for trades, portfolios, reports.',
sections:[
{tab:'📖 Structure',html:`<div class="ls"><h2>📊 Table Structure</h2>
<p>HTML tables are for <strong>tabular data</strong> — data that naturally fits in rows and columns (spreadsheets, reports, schedules). <strong>Never use tables for page layout</strong> — that is what CSS Grid and Flexbox are for. At MS, tables display trades, portfolios, and market data.</p>
<div class="ce"><pre>&lt;table&gt;
  &lt;thead&gt;           &lt;!-- Header section --&gt;
    &lt;tr&gt;             &lt;!-- Table Row --&gt;
      &lt;th&gt;Name&lt;/th&gt;  &lt;!-- Header cell (bold, centered) --&gt;
      &lt;th&gt;Role&lt;/th&gt;
      &lt;th&gt;Salary&lt;/th&gt;
    &lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;           &lt;!-- Data section --&gt;
    &lt;tr&gt;
      &lt;td&gt;Alice&lt;/td&gt; &lt;!-- Data cell --&gt;
      &lt;td&gt;Engineer&lt;/td&gt;
      &lt;td&gt;$120K&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</pre></div>
<div class="ldemo"><div class="ldemo-tag">Basic Table</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.92rem"><thead><tr style="background:linear-gradient(135deg,#667eea,#764ba2);color:#fff"><th style="padding:12px 16px;text-align:left;border-radius:8px 0 0 0">Name</th><th style="padding:12px 16px;text-align:left">Role</th><th style="padding:12px 16px;text-align:left;border-radius:0 8px 0 0">Salary</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:11px 16px">Alice</td><td style="padding:11px 16px">Engineer</td><td style="padding:11px 16px;color:#51cf66;font-weight:bold">$120,000</td></tr><tr style="background:#f8f9fa"><td style="padding:11px 16px">Bob</td><td style="padding:11px 16px">Designer</td><td style="padding:11px 16px;color:#51cf66;font-weight:bold">$110,000</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:11px 16px">Carol</td><td style="padding:11px 16px">PM</td><td style="padding:11px 16px;color:#51cf66;font-weight:bold">$115,000</td></tr></tbody></table></div>
</div>`},
{tab:'↔️ colspan',html:`<div class="ls"><h2>↔️ colspan — Span Columns</h2>
<p><code class="il">colspan="N"</code> makes a cell stretch across N columns. Perfect for title rows and total/summary rows.</p>
<div class="ce"><pre>&lt;tr&gt;
  &lt;th colspan="3"&gt;Q3 Sales Report&lt;/th&gt;
  &lt;!-- This single cell spans all 3 columns --&gt;
&lt;/tr&gt;

&lt;tr&gt;
  &lt;td colspan="2"&gt;Total&lt;/td&gt;
  &lt;td&gt;$80,000&lt;/td&gt;
&lt;/tr&gt;</pre></div>
<div class="ldemo"><div class="ldemo-tag">colspan Demo</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.92rem"><thead><tr><th colspan="3" style="background:#a777e3;color:#fff;padding:14px 16px;text-align:left;border-radius:10px 10px 0 0;font-size:1.05rem">📊 Q3 Sales Report</th></tr><tr style="background:#f5f5f5"><th style="padding:10px 16px;text-align:left">Product</th><th style="padding:10px 16px;text-align:left">Units</th><th style="padding:10px 16px;text-align:left">Revenue</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td style="padding:10px 16px">Widget A</td><td style="padding:10px 16px">1,200</td><td style="padding:10px 16px">$48,000</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 16px">Widget B</td><td style="padding:10px 16px">800</td><td style="padding:10px 16px">$32,000</td></tr><tr style="background:#f0fff4"><td colspan="2" style="padding:10px 16px;font-weight:bold;font-size:1.02rem">Total</td><td style="padding:10px 16px;font-weight:bold;color:#51cf66;font-size:1.1rem">$80,000</td></tr></tbody></table></div>
</div>`},
{tab:'↕️ rowspan',html:`<div class="ls"><h2>↕️ rowspan — Span Rows</h2>
<p><code class="il">rowspan="N"</code> makes a cell stretch down N rows. <strong>Critical rule:</strong> the next N-1 rows must <strong>omit</strong> that column's &lt;td&gt; because the spanned cell already occupies that slot.</p>
<div class="ce"><pre>&lt;tr&gt;
  &lt;td rowspan="2"&gt;Frontend&lt;/td&gt;
  &lt;td&gt;Alice&lt;/td&gt;
  &lt;td&gt;React Lead&lt;/td&gt;
&lt;/tr&gt;
&lt;tr&gt;
  &lt;!-- No first &lt;td&gt; — Frontend cell covers it! --&gt;
  &lt;td&gt;Bob&lt;/td&gt;
  &lt;td&gt;UI Dev&lt;/td&gt;
&lt;/tr&gt;</pre></div>
<div class="ldemo"><div class="ldemo-tag">rowspan Demo</div><table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:.92rem"><thead><tr style="background:#f5f5f5"><th style="padding:10px 16px;text-align:left">Team</th><th style="padding:10px 16px;text-align:left">Member</th><th style="padding:10px 16px;text-align:left">Role</th></tr></thead><tbody><tr style="border-bottom:1px solid #eee"><td rowspan="2" style="padding:10px 16px;font-weight:bold;color:#a777e3;border-right:3px solid #a777e3;vertical-align:top;font-size:1rem">Frontend</td><td style="padding:10px 16px">Alice</td><td style="padding:10px 16px">React Lead</td></tr><tr style="border-bottom:1px solid #eee"><td style="padding:10px 16px">Bob</td><td style="padding:10px 16px">UI Developer</td></tr><tr style="border-bottom:1px solid #eee"><td rowspan="2" style="padding:10px 16px;font-weight:bold;color:#ff6b6b;border-right:3px solid #ff6b6b;vertical-align:top;font-size:1rem">Backend</td><td style="padding:10px 16px">Carol</td><td style="padding:10px 16px">API Developer</td></tr><tr><td style="padding:10px 16px">Dave</td><td style="padding:10px 16px">DB Admin</td></tr></tbody></table></div>
<div class="kbox"><h4>📌 Rowspan Golden Rule</h4><p>When a cell uses <code class="il">rowspan="2"</code>, the <strong>next row must omit</strong> that column's &lt;td&gt;. Count your cells per row carefully — if a row has 3 columns normally, but one is covered by a rowspan from above, that row only gets 2 &lt;td&gt; elements.</p></div>
</div>`},
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Build a Table</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">tbl.html</span><button class="rbtn" onclick="runHTML('tbl')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-tbl"><table style="width:100%;border-collapse:collapse;font-family:sans-serif">
  <thead>
    <tr>
      <th colspan="3" style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:14px 16px;text-align:left;border-radius:10px 10px 0 0;font-size:1.05rem">
        🏆 Leaderboard
      </th>
    </tr>
    <tr style="background:#f0f0f0">
      <th style="padding:10px 16px;text-align:left">Rank</th>
      <th style="padding:10px 16px;text-align:left">Player</th>
      <th style="padding:10px 16px;text-align:left">Score</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid #eee">
      <td style="padding:10px 16px;font-size:20px">🥇</td>
      <td style="padding:10px 16px;font-weight:bold">Alice</td>
      <td style="padding:10px 16px;color:#51cf66;font-weight:bold">2,500 XP</td>
    </tr>
    <tr style="border-bottom:1px solid #eee">
      <td style="padding:10px 16px;font-size:20px">🥈</td>
      <td style="padding:10px 16px;font-weight:bold">Bob</td>
      <td style="padding:10px 16px;color:#4ecdc4;font-weight:bold">2,100 XP</td>
    </tr>
    <tr>
      <td style="padding:10px 16px;font-size:20px">🥉</td>
      <td style="padding:10px 16px;font-weight:bold">Carol</td>
      <td style="padding:10px 16px;color:#a777e3;font-weight:bold">1,800 XP</td>
    </tr>
  </tbody>
</table></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-tbl"></div></div></div></div>
<div class="itip"><strong>🏢 Interview:</strong> "When do you use HTML tables?" — Only for tabular data. Know thead/tbody, colspan/rowspan. Never for page layout (use CSS Grid/Flexbox).</div></div>`}
]},

{id:'html-a11y',cat:'html',icon:'♿',title:'Accessibility (a11y)',time:'40 min',desc:'Alt text, labels, semantic elements, ARIA, keyboard nav, color contrast — making sites for everyone.',
sections:[
{tab:'📖 4 Rules',html:`<div class="ls"><h2>♿ The 4 Essential Rules</h2>
<p>Accessibility means making your site usable by <strong>everyone</strong> — including people with visual, motor, hearing, or cognitive disabilities. It is legally required in many places and <strong>MS takes it very seriously.</strong></p>

<h3>1. Alt Text on Every Image</h3>
<p>Screen readers cannot "see" images. They read the alt text aloud instead. Describe what the image <em>communicates</em>, not what it looks like.</p>
<div class="ce"><pre>&lt;!-- ❌ Bad — screen reader says nothing --&gt;
&lt;img src="chart.png"&gt;

&lt;!-- ✅ Good — describes the meaning --&gt;
&lt;img src="chart.png" alt="Q3 revenue grew 23% to $4.2M"&gt;

&lt;!-- Decorative only — empty alt --&gt;
&lt;img src="decoration.png" alt=""&gt;</pre></div>

<h3>2. Labels on Every Input</h3>
<p>Without a label, a screen reader user hears "edit text" with zero context about what to type.</p>
<div class="ce"><pre>&lt;!-- ❌ --&gt; &lt;input placeholder="Name"&gt;
&lt;!-- ✅ --&gt; &lt;label for="name"&gt;Name:&lt;/label&gt;&lt;input id="name"&gt;</pre></div>

<h3>3. Semantic Elements Over Divs</h3>
<p>A &lt;button&gt; is keyboard-focusable, responds to Enter/Space, and announces as "button." A div with onclick does none of these things.</p>
<div class="ce"><pre>&lt;!-- ❌ Not keyboard accessible --&gt;
&lt;div onclick="submit()"&gt;Submit&lt;/div&gt;

&lt;!-- ✅ Keyboard accessible, focusable, announced correctly --&gt;
&lt;button onclick="submit()"&gt;Submit&lt;/button&gt;</pre></div>

<h3>4. Heading Hierarchy</h3>
<p>Screen readers navigate by jumping between headings. Skipping levels breaks the document outline.</p>
<div class="ce"><pre>&lt;!-- ❌ Skipped h2 and h3! --&gt;
&lt;h1&gt;Dashboard&lt;/h1&gt; → &lt;h4&gt;Recent Trades&lt;/h4&gt;

&lt;!-- ✅ Proper order --&gt;
&lt;h1&gt;Dashboard&lt;/h1&gt; → &lt;h2&gt;Recent&lt;/h2&gt; → &lt;h3&gt;Trades&lt;/h3&gt;</pre></div>
</div>`},
{tab:'🔧 ARIA & More',html:`<div class="ls"><h2>🔧 Advanced Accessibility</h2>
<h3>ARIA Attributes</h3>
<p>ARIA (Accessible Rich Internet Applications) adds extra information for screen readers. Use only when semantic HTML is not enough.</p>
<div class="ce"><pre>&lt;div role="alert"&gt;Error: Invalid email&lt;/div&gt;
&lt;button aria-label="Close menu"&gt;×&lt;/button&gt;
&lt;div aria-hidden="true"&gt;Decorative stars ✨&lt;/div&gt;
&lt;div role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"&gt;&lt;/div&gt;</pre></div>

<h3>Keyboard Navigation</h3>
<div class="viz"><div class="viz-t">⌨️ Keyboard Patterns</div>
<div style="font-family:sans-serif;font-size:.88rem;display:grid;grid-template-columns:1fr 1fr;gap:8px">
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Tab</strong><br><span style="color:#888">Move between interactive elements</span></div>
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Enter / Space</strong><br><span style="color:#888">Activate buttons and links</span></div>
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Escape</strong><br><span style="color:#888">Close modals and dropdowns</span></div>
<div style="background:#667eea08;border:1px solid #667eea30;border-radius:8px;padding:10px"><strong>Arrow keys</strong><br><span style="color:#888">Navigate within components</span></div>
</div></div>

<h3>Color Contrast</h3>
<p>Text must have at least <strong>4.5:1</strong> contrast ratio against its background. Large text (18px+) needs 3:1. Use Chrome DevTools or axe extension to check.</p>

<div class="itip"><strong>🏢 MS Interview:</strong> Mention: (1) the 4 rules above, (2) ARIA for complex widgets, (3) keyboard navigation, (4) color contrast 4.5:1, (5) focus management in SPAs — when you navigate with React Router, focus should move to the new page content.</div>
<div class="kbox"><h4>📌 Accessibility Checklist</h4><ul><li>Every image: descriptive alt text</li><li>Every input: associated label</li><li>Use button not div for interactions</li><li>Headings in order (h1→h2→h3)</li><li>Color contrast 4.5:1 minimum</li><li>Works with keyboard only</li></ul></div></div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Accessibility Practice</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">a11y.html</span><button class="rbtn" onclick="runHTML('a11')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-a11"><form style="font-family:sans-serif;max-width:350px;padding:10px">
  <h2>Accessible Form</h2>
  
  <label for="fname" style="display:block;font-weight:bold;margin:12px 0 4px">Full Name</label>
  <input type="text" id="fname" required aria-required="true"
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:8px;font-size:15px">
  
  <label for="email" style="display:block;font-weight:bold;margin:12px 0 4px">Email</label>
  <input type="email" id="email" required
    style="width:100%;padding:10px;border:2px solid #ddd;border-radius:8px;font-size:15px">
  
  <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><circle cx='20' cy='20' r='18' fill='%23667eea'/><text x='20' y='26' text-anchor='middle' fill='white' font-size='20'>♿</text></svg>" alt="Accessibility icon - wheelchair symbol" style="margin-top:14px">
  
  <button type="button" onclick="alert('Accessible!')"
    style="display:block;margin-top:14px;padding:12px 24px;background:#51cf66;color:white;border:none;border-radius:8px;font-size:16px;font-weight:bold;cursor:pointer">
    Submit (button, not div!)
  </button>
</form></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-a11"></div></div></div></div>
</div>`}]},

{id:'html-meta',cat:'html',icon:'🔍',title:'Meta Tags, SEO & HTML5',time:'20 min',desc:'Viewport, meta tags, Open Graph for social sharing, data attributes, HTML5 elements.',
sections:[
{tab:'📖 Meta Tags',html:`<div class="ls"><h2>🔍 Essential Meta Tags</h2>
<p>Meta tags go inside <code class="il">&lt;head&gt;</code> and provide information about the page to browsers, search engines, and social media platforms. They don't appear on the page itself.</p>

<h3>Must-Have Tags</h3>
<div class="ce"><pre>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;meta name="description" content="Page description for Google"&gt;
  &lt;title&gt;Page Title — Shows in Browser Tab&lt;/title&gt;
&lt;/head&gt;</pre></div>

<h3>The Viewport Tag (CRITICAL)</h3>
<p><code class="il">&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> is <strong>required</strong> for responsive design. Without it, mobile browsers render the page at desktop width then shrink it — making text unreadable.</p>

<h3>Open Graph (Social Sharing)</h3>
<p>When you share a link on Twitter, LinkedIn, or Slack, these tags control the preview card.</p>
<div class="ce"><pre>&lt;meta property="og:title" content="My Page"&gt;
&lt;meta property="og:description" content="A great description"&gt;
&lt;meta property="og:image" content="https://example.com/preview.jpg"&gt;</pre></div>
</div>`},

{tab:'📊 HTML5 APIs',html:`<div class="ls"><h2>📊 Data Attributes & HTML5</h2>
<h3>data-* Attributes</h3>
<p>Store custom data on any element. Accessed via <code class="il">dataset</code> in JavaScript and <code class="il">[data-*]</code> in CSS.</p>
<div class="ce"><pre>&lt;div data-user-id="42" data-role="admin"&gt;User&lt;/div&gt;

// JavaScript:
el.dataset.userId;    // "42"
el.dataset.role;      // "admin"

// CSS:
[data-role="admin"] { border-left: 3px solid red; }</pre></div>

<h3>HTML5 Interactive Elements</h3>
<div class="ldemo"><div class="ldemo-tag">Native HTML5 Elements</div>
<div style="font-family:sans-serif;font-size:.9rem">
<details style="background:#f8f9fa;padding:12px;border-radius:8px;margin-bottom:8px;cursor:pointer">
<summary style="font-weight:bold;color:#a777e3">&lt;details&gt; + &lt;summary&gt; — Click me!</summary>
<p style="margin-top:8px;color:#555">This is a native accordion! No JavaScript needed. The content is hidden by default and revealed on click.</p>
</details>
<div style="margin-bottom:8px"><strong>progress:</strong> <progress value="65" max="100" style="width:200px;height:20px;margin-left:8px"></progress> 65%</div>
<div><strong>meter:</strong> <meter value="0.7" min="0" max="1" style="width:200px;height:20px;margin-left:8px"></meter> 70%</div>
</div></div>

<div class="kbox"><h4>📌 Key Points</h4>
<ul><li>Viewport meta tag is required for responsive</li>
<li>og: tags control social media previews</li>
<li>data-* attributes store custom data on elements</li>
<li>HTML5 has native accordion, progress bar, meter, dialog</li></ul></div>
<div class="itip"><strong>🏢 Interview:</strong> "What meta tags are essential?" — charset (UTF-8), viewport (responsive), description (SEO), title (browser tab). For SPAs: og tags for social sharing previews.</div>
</div>`}
,
{tab:'🎮 Editor',html:`<div class="ls"><h2>🎮 Try HTML5</h2>
<div class="edc"><div class="edc-bar"><div class="edc-dots"><span class="dr"></span><span class="dy"></span><span class="dg"></span></div><span class="edc-name">html5.html</span><button class="rbtn" onclick="runHTML('h5e')">▶ Run</button></div><div class="edc-split"><div class="edc-ed"><textarea id="pi-h5e"><div style="font-family:sans-serif;max-width:400px;padding:10px">
  <h3 style="color:#a777e3;margin-bottom:12px">HTML5 Elements</h3>
  
  <details style="background:#f8f9fa;padding:12px;border-radius:8px;margin-bottom:10px;cursor:pointer">
    <summary style="font-weight:bold;color:#667eea">Click to expand (details/summary)</summary>
    <p style="margin-top:8px;color:#555">Native accordion — no JavaScript needed!</p>
  </details>
  
  <div style="margin-bottom:10px">
    <label style="font-weight:bold">Progress:</label>
    <progress value="72" max="100" style="width:200px;height:20px;margin-left:8px"></progress>
    <span>72%</span>
  </div>
  
  <div style="margin-bottom:10px">
    <label style="font-weight:bold">Meter:</label>
    <meter value="0.8" min="0" max="1" style="width:200px;height:20px;margin-left:8px"></meter>
    <span>80%</span>
  </div>
  
  <div data-user-id="42" data-role="admin" style="background:#667eea10;padding:12px;border-radius:8px;border-left:3px solid #667eea">
    <strong>data-* attributes</strong>
    <p style="font-size:14px;color:#666;margin-top:4px">This div has data-user-id="42" and data-role="admin"</p>
  </div>
</div></textarea></div><div class="edc-out"><div class="edc-out-l">LIVE OUTPUT</div><div class="edc-out-html" id="po-h5e"></div></div></div></div></div>`}]}

];
