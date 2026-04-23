import { useRef, useState, useEffect, useCallback } from 'react';

const TAGS = 'div,span,header,nav,main,section,article,aside,footer,h1,h2,h3,h4,h5,p,a,img,ul,ol,li,table,thead,tbody,tfoot,tr,th,td,form,input,label,select,option,button,textarea,style,script,link,meta,br,hr,strong,em,b,i,code,pre,blockquote,details,summary,dialog'.split(',');
const CPROPS = 'display,position,width,height,margin,padding,border,border-radius,background,color,font-size,font-weight,font-family,text-align,line-height,box-shadow,box-sizing,transition,transform,animation,opacity,overflow,z-index,cursor,flex,flex-direction,flex-wrap,justify-content,align-items,gap,grid-template-columns'.split(',');
const JSKW = 'function,const,let,var,return,if,else,for,while,switch,case,break,continue,try,catch,finally,throw,new,typeof,instanceof,async,await,import,export,class,extends,super,this,true,false,null,undefined'.split(',');
const JSBI = 'console.log,document.querySelector,addEventListener,setTimeout,setInterval,Promise,JSON.stringify,JSON.parse,fetch,forEach,map,filter,find,reduce,push,includes,indexOf,slice'.split(',');
const ALL = [...TAGS, ...CPROPS, ...JSKW, ...JSBI];
const VOID = new Set(['img','input','br','hr','meta','link','area','base','col','embed','source','track','wbr']);

export default function CodeEditor({ id, defaultCode, type = 'html', showToast }) {
  const taRef = useRef(null);
  const ghostRef = useRef(null);
  const outRef = useRef(null);
  const [ghost, setGhost] = useState('');
  const ghostVal = useRef('');

  const runHTML = useCallback(() => {
    if (outRef.current && taRef.current) {
      outRef.current.innerHTML = taRef.current.value;
    }
  }, []);

  const runJS = useCallback(() => {
    if (!outRef.current || !taRef.current) return;
    const logs = [];
    try {
      const code = taRef.current.value;
      const fn = new Function('console', `return (async()=>{${code}})()`);
      fn({ log: (...a) => logs.push(a.map(x => typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x)).join(' ')) })
        .then(() => { outRef.current.textContent = logs.join('\n') || '(no output)'; if (showToast) showToast('🎉', 'Code ran!'); })
        .catch(e => { outRef.current.textContent = '❌ ' + e.message; });
    } catch (e) {
      outRef.current.textContent = '❌ ' + e.message;
    }
  }, [showToast]);

  useEffect(() => {
    if (type === 'html' && taRef.current && outRef.current) {
      outRef.current.innerHTML = taRef.current.value;
    }
  }, [type]);

  const handleInput = (e) => {
    const ta = e.target;
    const pos = ta.selectionStart;
    const before = ta.value.slice(0, pos);
    const after = ta.value.slice(pos);

    // Auto-close tags
    if (before.endsWith('>')) {
      const m = before.match(/<([a-zA-Z][\w-]*)[^>]*>$/);
      if (m && !before.endsWith('/>') && !VOID.has(m[1].toLowerCase()) && !before.match(/<\/[^>]*>$/)) {
        const close = '</' + m[1] + '>';
        ta.value = before + close + after;
        ta.selectionStart = ta.selectionEnd = pos;
      }
    }

    // Ghost suggestion
    let g = '';
    const tagMatch = before.match(/<([a-zA-Z][\w-]*)$/);
    if (tagMatch) {
      const partial = tagMatch[1].toLowerCase();
      const match = TAGS.find(t => t.startsWith(partial) && t !== partial);
      if (match) g = match.slice(partial.length) + '>';
    } else {
      const wm = before.match(/[a-zA-Z.\-][\w.\-]*$/);
      if (wm && wm[0].length >= 2) {
        const w = wm[0].toLowerCase();
        const match = ALL.find(t => t.toLowerCase().startsWith(w) && t.toLowerCase() !== w);
        if (match) g = match.slice(wm[0].length);
      }
    }
    ghostVal.current = g;
    setGhost(g);
    updateGhost(before, g);

    // Live HTML preview
    if (type === 'html' && outRef.current) {
      outRef.current.innerHTML = ta.value;
    }
  };

  const handleKeyDown = (e) => {
    const ta = e.target;
    if (e.key === 'Tab') {
      e.preventDefault();
      if (ghostVal.current) {
        const p = ta.selectionStart;
        ta.value = ta.value.slice(0, p) + ghostVal.current + ta.value.slice(p);
        ta.selectionStart = ta.selectionEnd = p + ghostVal.current.length;
        ghostVal.current = '';
        setGhost('');
        if (ghostRef.current) ghostRef.current.textContent = '';
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      } else {
        const s = ta.selectionStart;
        ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd);
        ta.selectionStart = ta.selectionEnd = s + 2;
      }
    } else if (e.key === 'Enter') {
      const pos = ta.selectionStart;
      const before = ta.value.slice(0, pos);
      const lastLine = before.split('\n').pop() || '';
      const indent = lastLine.match(/^(\s*)/)[1];
      const extra = (lastLine.trimEnd().endsWith('{') || lastLine.trimEnd().endsWith('>')) && !lastLine.trimEnd().endsWith('/>') ? '  ' : '';
      if (indent || extra) {
        e.preventDefault();
        const ins = '\n' + indent + extra;
        ta.value = before + ins + ta.value.slice(pos);
        ta.selectionStart = ta.selectionEnd = pos + ins.length;
      }
    } else if (e.key === 'Escape') {
      ghostVal.current = '';
      setGhost('');
      if (ghostRef.current) ghostRef.current.textContent = '';
    }
  };

  const updateGhost = (before, g) => {
    if (!ghostRef.current) return;
    if (!g) { ghostRef.current.textContent = ''; return; }
    ghostRef.current.innerHTML = '';
    ghostRef.current.appendChild(document.createTextNode(before));
    const gs = document.createElement('span');
    gs.style.color = 'rgba(167,119,227,.4)';
    gs.textContent = g;
    ghostRef.current.appendChild(gs);
  };

  const handleScroll = () => {
    if (ghostRef.current && taRef.current) {
      ghostRef.current.scrollTop = taRef.current.scrollTop;
    }
  };

  return (
    <div className="edc">
      <div className="edc-bar">
        <div className="edc-dots"><span className="dr" /><span className="dy" /><span className="dg" /></div>
        <span className="edc-name">{id}.{type === 'html' ? 'html' : 'js'}</span>
        <button className="rbtn" onClick={type === 'html' ? runHTML : runJS}>▶ Run</button>
      </div>
      <div className="edc-split">
        <div className="edc-ed">
          <textarea
            ref={taRef}
            defaultValue={defaultCode}
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            spellCheck={false}
          />
          <div className="ghost-overlay" ref={ghostRef} />
        </div>
        <div className="edc-out">
          <div className="edc-out-l">{type === 'html' ? 'LIVE OUTPUT' : 'CONSOLE'}</div>
          <div className={type === 'html' ? 'edc-out-html' : 'edc-out-js'} ref={outRef} />
        </div>
      </div>
    </div>
  );
}
