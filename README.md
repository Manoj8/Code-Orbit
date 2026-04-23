# 🪐 Code Orbit — Interactive Web Development Learning Platform

A gamified, interactive learning platform built with **React + Vite** to master HTML, CSS, and JavaScript through hands-on coding, visual diagrams, and live previews.

---

## 🚀 Live Features

### 🏠 Home Page
- **3 Category Tabs** — Switch between HTML (5 lessons), CSS (10 lessons), and JavaScript (26 lessons)
- **Sticky Tab Bar** — Category tabs stay visible while scrolling
- **Progress Tracking** — XP points, completed lessons, achievements saved to localStorage
- **Animated Progress Bar** — Gradient shift animation with glow effect
- **Lesson Cards** — Rainbow gradient border on hover, staggered pop-in animations, category-colored headers

### 📖 Lesson Page
- **Section Tabs** — Each lesson is split into tabs: Concept, Examples, Visual, Editor
- **Next → Button** — Navigate between tabs within a lesson
- **Prev / Next Lesson** — Bottom bar shows both Complete (+100 XP) and Next buttons simultaneously
- **Hero Card** — Rainbow gradient top border, category tags
- **Sticky Top Bar** — Solid white with gradient bottom border, always visible

### ✏️ Code Editor
- **VS Code-style Ghost Autocomplete** — Type `<st` and see `yle>` appear as faded purple text, press `Tab` to accept
- **Auto-close HTML Tags** — Type `<div>` and `</div>` is inserted automatically
- **Auto-indent** — Press `Enter` after `{` or `>` for automatic 2-space indentation
- **Tab Key** — Inserts 2 spaces when no suggestion is active
- **Live HTML Preview** — Output updates on every keystroke (no need to click Run)
- **JS Console** — Click Run to execute JavaScript, output shows in console panel
- **Resizable** — Drag the textarea bottom edge to resize

### 🎮 Gamification
- **XP System** — +100 XP per completed lesson
- **Achievements** — Unlocked at 1, 10, 20, and 41 lessons
- **Toast Notifications** — Animated achievement popups
- **Persistent Progress** — Saved to localStorage, survives page refresh

### 📱 Responsive Design
- **3 Breakpoints** — 1024px (tablet), 768px (mobile landscape), 480px (mobile portrait)
- **Fluid Typography** — `clamp()` for all font sizes
- **Stacked Editor** — Code on top, output below (no cramped side-by-side)
- **Scrollable Tabs** — Horizontal scroll on mobile with hidden scrollbar

---

## 📚 Curriculum — 41 Lessons

### 📚 HTML (5 lessons)
| # | Lesson | Time | Topics |
|---|--------|------|--------|
| 1 | Semantic HTML Tags | 30 min | header, nav, main, section, article, aside, footer, div vs semantic |
| 2 | Forms & Inputs | 45 min | All input types, labels, select, validation attributes, accessibility |
| 3 | Data Tables | 35 min | thead, tbody, tr, th, td, colspan, rowspan |
| 4 | Accessibility (a11y) | 40 min | Alt text, labels, ARIA, keyboard nav, color contrast, heading hierarchy |
| 5 | Meta Tags, SEO & HTML5 | 20 min | Viewport, Open Graph, data attributes, details/summary, progress, meter |

### 🎨 CSS (10 lessons)
| # | Lesson | Time | Topics |
|---|--------|------|--------|
| 1 | Selectors & Specificity | 35 min | .class, #id, :hover, :nth-child, combinators, attribute selectors, specificity calculation |
| 2 | The Box Model | 40 min | Content, padding, border, margin, box-sizing: border-box, margin collapse |
| 3 | Display, Units & Overflow | 30 min | block, inline, inline-block, none, px/rem/em/vh/vw/%, clamp(), overflow |
| 4 | Flexbox Layout | 50 min | justify-content, align-items, flex-direction, flex-wrap, gap, flex-grow/shrink/basis |
| 5 | CSS Grid | 45 min | grid-template-columns, fr, repeat, auto-fill, minmax, span, grid vs flexbox |
| 6 | Positioning & z-index | 40 min | static, relative, absolute, fixed, sticky, z-index stacking context |
| 7 | Media Queries & Responsive | 35 min | Mobile-first, min-width/max-width, breakpoints, responsive patterns |
| 8 | CSS Variables & Theming | 25 min | Custom properties, :root, var(), fallbacks, dark mode, JS integration |
| 9 | Transitions & Animations | 35 min | transition, @keyframes, transform, animation, performance (GPU compositing) |
| 10 | Pseudo-elements & Classes | 25 min | ::before, ::after, :hover, :focus, :nth-child, :not, content property |

### ⚡ JavaScript (26 lessons)
| # | Lesson | Time | Topics |
|---|--------|------|--------|
| 1 | let, const & var | 25 min | Block scope vs function scope, const mutability, TDZ |
| 2 | Arrow Functions & Templates | 30 min | Arrow syntax, implicit return, template literals, default params, rest/spread |
| 3 | Scope & Scope Chain | 30 min | Lexical scope, block scope, scope chain lookup, variable resolution |
| 4 | Closures | 45 min | Definition, var loop bug, data privacy, function factories, React connection |
| 5 | Hoisting | 25 min | var hoisting, function declaration hoisting, TDZ, function expressions |
| 6 | "this" Keyword | 40 min | Method call, standalone, arrow functions, call/apply/bind |
| 7 | == vs === & Falsy Values | 20 min | Type coercion, strict equality, 6 falsy values, truthy surprises |
| 8 | Array Methods | 50 min | .map(), .filter(), .find(), .reduce(), .sort(), method chaining |
| 9 | Destructuring & Spread | 30 min | Object/array destructuring, rename, defaults, ?., ?? vs \|\| |
| 10 | Promises & async/await | 55 min | Promise states, .then/.catch, async/await, Promise.all, error handling |
| 11 | Event Loop | 35 min | Call stack, microtasks, macrotasks, execution order prediction |
| 12 | Debounce, Throttle & Bubbling | 35 min | Debounce implementation, throttle, event bubbling, delegation |
| 13 | ES6 Classes & Prototypes | 40 min | class, constructor, extends, super, prototype chain, instanceof |
| 14 | Shallow vs Deep Copy | 25 min | Reference vs copy, spread (shallow), structuredClone (deep), React immutability |
| 15 | Error Handling & Timers | 30 min | try/catch/finally, custom errors, setTimeout, setInterval, cleanup |
| 16 | DOM Manipulation | 50 min | querySelector, textContent, classList, createElement, addEventListener |
| 17 | ES6 Modules | 25 min | Named exports, default exports, dynamic import, React.lazy |
| 18 | Callbacks & HOF | 30 min | Callbacks, higher-order functions, function composition |
| 19 | Currying & Composition | 30 min | Currying, partial application, pipe(), function composition |
| 20 | Pure Functions & Immutability | 25 min | Pure vs impure, side effects, immutable array/object patterns |
| 21 | Recursion | 40 min | Base case, factorial, fibonacci, flatten arrays, tree traversal |
| 22 | IIFE, typeof & instanceof | 20 min | IIFE pattern, typeof gotchas (null bug), instanceof, Array.isArray |
| 23 | Loops & Control Flow | 25 min | for...of, for...in, while, ternary, short-circuit, nullish coalescing |
| 24 | localStorage & JSON | 25 min | localStorage, sessionStorage, JSON.stringify/parse, persistence patterns |
| 25 | REST APIs, HTTP & CORS | 40 min | HTTP methods, status codes, fetch patterns, CORS explanation |
| 26 | Map, Set & Object Utilities | 25 min | Map, Set, deduplication, Object.keys/values/entries, freeze, computed keys |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI components, state management |
| **Vite** | Build tool, dev server, HMR |
| **React Router 7** | Hash-based client-side routing |
| **CSS** | Custom properties, animations, responsive design |
| **localStorage** | Progress persistence |

---

## 📦 Project Structure

```
codeorbit/
├── index.html                 # Entry HTML
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
├── public/
│   └── favicon.svg            # 🪐 Planet emoji favicon
├── src/
│   ├── main.jsx               # React entry with HashRouter
│   ├── App.jsx                # Routes, global state, localStorage
│   ├── styles.css             # All styles (animations, gradients, responsive)
│   ├── data/
│   │   ├── index.js           # Exports all lessons combined
│   │   ├── htmlLessons.js     # 5 HTML lesson data
│   │   ├── cssLessons.js      # 10 CSS lesson data
│   │   └── jsLessons.js       # 26 JS lesson data
│   ├── components/
│   │   ├── Toast.jsx          # Achievement notification popup
│   │   ├── LessonCard.jsx     # Home page lesson card
│   │   ├── SectionTabs.jsx    # Tab navigation within lessons
│   │   └── CodeEditor.jsx     # Editor with autocomplete + live preview
│   └── pages/
│       ├── Home.jsx           # Home page with category tabs
│       └── Lesson.jsx         # Lesson view with sections + editors
└── dist/                      # Production build (deploy this)
    ├── index.html
    ├── favicon.svg
    └── assets/
        ├── index-*.js         # Bundled JS (~130KB gzipped)
        └── index-*.css        # Bundled CSS (~4KB gzipped)
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ installed
- **npm** 9+

### Development
```bash
# Install dependencies
npm install

# Start dev server (hot reload)
npm run dev

# Opens at http://localhost:5173
```

### Production Build
```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Deploy

**Netlify:**
1. Drag & drop the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Or connect your Git repo → Build command: `npm run build`, Publish directory: `dist`

**Vercel:**
```bash
npx vercel
```

**GitHub Pages:**
1. Push to GitHub
2. Settings → Pages → Source: GitHub Actions
3. Use the Vite deploy workflow or upload `dist/` manually

**Any Static Host:**
Upload the contents of `dist/` — it's just `index.html`, `favicon.svg`, and `assets/` folder.

---

## 🎨 Design System

### Colors
| Variable | Hex | Usage |
|----------|-----|-------|
| `--primary` | `#ff6b6b` | HTML category, errors |
| `--secondary` | `#4ecdc4` | CSS category, success accents |
| `--accent` | `#ffe66d` | Highlights, interview tips |
| `--purple` | `#a777e3` | Primary brand, buttons, headings |
| `--green` | `#51cf66` | Success, complete, run button |
| `--dark` | `#2d3436` | Text, dark backgrounds |

### Fonts
- **Fredoka** — Headings, UI text (rounded, friendly)
- **Space Mono** — Code blocks, editor, monospace content

### Animations
- `slideUp` — Page entrance
- `popIn` — Card staggered entrance
- `float` — Stat emoji bobbing
- `gradientShift` — Progress bar color cycling
- `fi` — Fade-in for tab content switching

---

## 📄 License

Built for learning purposes. Feel free to use, modify, and deploy.
