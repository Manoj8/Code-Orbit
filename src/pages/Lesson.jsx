import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useCallback } from 'react';
import { allLessons } from '../data';
import SectionTabs from '../components/SectionTabs';

export default function Lesson({ state, complete, showToast }) {
  const { id } = useParams();
  const nav = useNavigate();
  const lesson = allLessons.find(l => l.id === id);
  const idx = allLessons.findIndex(l => l.id === id);
  const prev = idx > 0 ? allLessons[idx - 1] : null;
  const next = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
  const done = state.done.includes(id);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  // Wire up runHTML/runJS globally for onclick handlers in lesson HTML
  useEffect(() => {
    window.runHTML = (eid) => {
      const input = document.getElementById('pi-' + eid);
      const output = document.getElementById('po-' + eid);
      if (input && output) { output.innerHTML = input.value; showToast('🎉', 'Code ran!'); }
    };
    window.runJS = (eid) => {
      const input = document.getElementById('pi-' + eid);
      const output = document.getElementById('po-' + eid);
      if (!input || !output) return;
      const logs = [];
      try {
        const code = input.value;
        const fn = new Function('console', `return (async()=>{${code}})()`);
        fn({ log: (...a) => logs.push(a.map(x => typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x)).join(' ')) })
          .then(() => { output.textContent = logs.join('\n') || '(no output)'; showToast('🎉', 'Code ran!'); })
          .catch(e => { output.textContent = '❌ ' + e.message; });
      } catch (e) { output.textContent = '❌ ' + e.message; }
    };

    // Init live preview for HTML editors
    const initLive = () => {
      document.querySelectorAll('.edc-ed textarea').forEach(ta => {
        if (ta._live) return;
        ta._live = true;
        const eid = ta.id?.replace('pi-', '');
        if (!eid) return;
        const out = document.getElementById('po-' + eid);
        if (!out || out.classList.contains('edc-out-js')) return;
        ta.addEventListener('input', () => { out.innerHTML = ta.value; });
        setTimeout(() => { out.innerHTML = ta.value; }, 100);
      });
    };

    // Init autocomplete
    const initAC = () => {
      const TAGS = 'div,span,header,nav,main,section,article,aside,footer,h1,h2,h3,h4,p,a,img,ul,ol,li,table,thead,tbody,tr,th,td,form,input,label,select,option,button,textarea,style,script,link,meta,br,hr,strong,em,code,pre'.split(',');
      const ALL = [...TAGS, 'display,position,width,height,margin,padding,border,background,color,font-size,font-weight,border-radius,box-shadow,transition,transform,opacity,overflow,flex,justify-content,align-items,gap,grid-template-columns'.split(','),
        'function,const,let,var,return,if,else,for,while,try,catch,throw,new,typeof,async,await,class,extends,this,console.log,document.querySelector,addEventListener,setTimeout,Promise,JSON.stringify,JSON.parse,fetch,forEach,map,filter,find,reduce'.split(',')].flat();
      const VOID = new Set(['img','input','br','hr','meta','link']);

      document.querySelectorAll('.edc-ed textarea').forEach(ta => {
        if (ta._ac) return;
        ta._ac = true;
        let ghost = '';
        let ov = ta.parentElement.querySelector('.ghost-overlay');
        if (!ov) { ov = document.createElement('div'); ov.className = 'ghost-overlay'; ta.parentElement.appendChild(ov); }

        ta.addEventListener('input', function () {
          const pos = ta.selectionStart, before = ta.value.slice(0, pos), after = ta.value.slice(pos);
          if (before.endsWith('>')) {
            const m = before.match(/<([a-zA-Z][\w-]*)[^>]*>$/);
            if (m && !before.endsWith('/>') && !VOID.has(m[1].toLowerCase()) && !before.match(/<\/[^>]*>$/)) {
              ta.value = before + '</' + m[1] + '>' + after;
              ta.selectionStart = ta.selectionEnd = pos;
            }
          }
          ghost = '';
          const tagMatch = before.match(/<([a-zA-Z][\w-]*)$/);
          if (tagMatch) {
            const partial = tagMatch[1].toLowerCase();
            const match = TAGS.find(t => t.startsWith(partial) && t !== partial);
            if (match) ghost = match.slice(partial.length) + '>';
          } else {
            const wm = before.match(/[a-zA-Z.\-][\w.\-]*$/);
            if (wm && wm[0].length >= 2) {
              const w = wm[0].toLowerCase();
              const match = ALL.find(t => t.toLowerCase().startsWith(w) && t.toLowerCase() !== w);
              if (match) ghost = match.slice(wm[0].length);
            }
          }
          if (ghost) {
            ov.innerHTML = '';
            ov.appendChild(document.createTextNode(before));
            const gs = document.createElement('span');
            gs.style.color = 'rgba(167,119,227,.4)';
            gs.textContent = ghost;
            ov.appendChild(gs);
          } else { ov.textContent = ''; }
          ov.scrollTop = ta.scrollTop;
        });

        ta.addEventListener('keydown', function (e) {
          if (e.key === 'Tab') {
            e.preventDefault();
            if (ghost) {
              const p = ta.selectionStart;
              ta.value = ta.value.slice(0, p) + ghost + ta.value.slice(p);
              ta.selectionStart = ta.selectionEnd = p + ghost.length;
              ghost = ''; ov.textContent = '';
              ta.dispatchEvent(new Event('input', { bubbles: true }));
            } else {
              const s = ta.selectionStart;
              ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd);
              ta.selectionStart = ta.selectionEnd = s + 2;
            }
          } else if (e.key === 'Enter') {
            const pos = ta.selectionStart, before = ta.value.slice(0, pos);
            const lastLine = before.split('\n').pop() || '';
            const indent = lastLine.match(/^(\s*)/)[1];
            const extra = (lastLine.trimEnd().endsWith('{') || lastLine.trimEnd().endsWith('>')) && !lastLine.trimEnd().endsWith('/>') ? '  ' : '';
            if (indent || extra) {
              e.preventDefault();
              const ins = '\n' + indent + extra;
              ta.value = before + ins + ta.value.slice(pos);
              ta.selectionStart = ta.selectionEnd = pos + ins.length;
            }
          } else if (e.key === 'Escape') { ghost = ''; ov.textContent = ''; }
        });

        ta.addEventListener('scroll', () => { ov.scrollTop = ta.scrollTop; });
      });
    };

    setTimeout(() => { initAC(); initLive(); }, 100);
    return () => { delete window.runHTML; delete window.runJS; };
  }, [id, showToast]);

  if (!lesson) { nav('/'); return null; }

  return (
    <div id="page-lesson">
      <div className="ltop">
        <button className="bk" onClick={() => nav('/')}>← Home</button>
        <span className="bt">{lesson.icon} {lesson.title}</span>
        <span className="bp">{idx + 1}/{allLessons.length}</span>
      </div>

      <div className="lw">
        <div className="lhero">
          <h1>{lesson.icon} {lesson.title}</h1>
          <div className="tags">
            <span className="tag">{lesson.cat.toUpperCase()}</span>
            {lesson.time && <span className="tag">⏱ {lesson.time}</span>}
            {done && <span className="tag" style={{ background: '#d4edda', color: '#155724' }}>✅ Done</span>}
          </div>
        </div>

        {lesson.sections && lesson.sections.length > 1 ? (
          <SectionTabs sections={lesson.sections} key={id} />
        ) : (
          <div dangerouslySetInnerHTML={{ __html: lesson.content || '' }} />
        )}
      </div>

      <div className="lbot">
        {prev ? (
          <button className="nb nb-p" onClick={() => nav(`/lesson/${prev.id}`)}>← Prev</button>
        ) : <div />}
        <span className="bi">{idx + 1}/{allLessons.length}</span>
        <div style={{ display: 'flex', gap: '6px' }}>
          {!done && <button className="nb nb-c" onClick={() => complete(id)}>✅ Complete +100XP</button>}
          {next && <button className="nb nb-n" onClick={() => nav(`/lesson/${next.id}`)}>Next →</button>}
          {!next && done && <button className="nb nb-n" onClick={() => nav('/')}>🏠 Home</button>}
        </div>
      </div>
    </div>
  );
}
