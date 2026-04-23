import { useNavigate } from 'react-router-dom';

export default function LessonCard({ lesson, done }) {
  const nav = useNavigate();
  const catClass = `cat-${lesson.cat}`;
  const headerClass = `lc-h-${lesson.cat}`;

  return (
    <div className="lc" onClick={() => nav(`/lesson/${lesson.id}`)}>
      <div className={`lc-done ${done ? 'show' : ''}`}>✓</div>
      <div className={`lc-h ${headerClass}`}>
        <span className={`lc-cat ${catClass}`}>{lesson.cat.toUpperCase()}</span>
        <div className="lc-t">{lesson.icon} {lesson.title}</div>
        <div className="lc-tm">⏱ {lesson.time || '10 min'}</div>
      </div>
      <div className="lc-b">
        <p className="lc-d">{lesson.desc}</p>
      </div>
      <div className="lc-f">
        <button className="lc-btn">{done ? '✅ Review' : 'Start Learning 🎯'}</button>
      </div>
    </div>
  );
}
