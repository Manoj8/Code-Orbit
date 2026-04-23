import { useState } from 'react';
import { allLessons, htmlLessons, cssLessons, jsLessons } from '../data';
import LessonCard from '../components/LessonCard';

export default function Home({ state }) {
  const [tab, setTab] = useState('html');
  const total = allLessons.length;
  const pct = Math.round(state.done.length / total * 100);

  const tabs = [
    { key: 'html', label: '📚 HTML', lessons: htmlLessons },
    { key: 'css', label: '🎨 CSS', lessons: cssLessons },
    { key: 'js', label: '⚡ JavaScript', lessons: jsLessons },
  ];

  const current = tabs.find(t => t.key === tab);

  return (
    <div id="page-home">
      <div className="hc">
        <div className="hdr">
          <h1>🪐 CODE ORBIT</h1>
          <p className="sub">Master Web Dev Through Interactive Learning!</p>
        </div>

        <div className="pbw">
          <div className="pb" style={{ width: pct + '%' }}>{pct}%</div>
        </div>

        <div className="stats">
          <div className="stat"><div className="si">🏆</div><div className="sv">{state.xp}</div><div className="sl">XP Points</div></div>
          <div className="stat"><div className="si">✅</div><div className="sv">{state.done.length}</div><div className="sl">Completed</div></div>
          <div className="stat"><div className="si">⭐</div><div className="sv">{state.ach}</div><div className="sl">Achievements</div></div>
        </div>

        <div className="home-tabs">
          {tabs.map(t => (
            <button
              key={t.key}
              className={`htab ${tab === t.key ? 'active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="cg">
          {current.lessons.map(l => (
            <LessonCard key={l.id} lesson={l} done={state.done.includes(l.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
