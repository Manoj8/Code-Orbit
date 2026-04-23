import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Lesson from './pages/Lesson';
import Toast from './components/Toast';

const STORAGE_KEY = 'cq-react';

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return { xp: 0, done: [], ach: 0 };
}

export default function App() {
  const [state, setState] = useState(getInitialState);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, [state]);

  const showToast = (icon, msg) => {
    setToast({ icon, msg });
    setTimeout(() => setToast(null), 3000);
  };

  const complete = (id) => {
    if (state.done.includes(id)) return;
    const newDone = [...state.done, id];
    const n = newDone.length;
    let newAch = state.ach;
    if (n === 1) { newAch++; showToast('🎯', 'First Lesson!'); }
    else if (n === 10) { newAch++; showToast('🪐', '10 Done!'); }
    else if (n === 20) { newAch++; showToast('🔥', '20 Done!'); }
    else if (n >= 41) { newAch++; showToast('👑', 'ALL COMPLETE!'); }
    else showToast('✅', '+100 XP!');
    setState({ xp: state.xp + 100, done: newDone, ach: newAch });
  };

  return (
    <>
      <Toast toast={toast} />
      <Routes>
        <Route path="/" element={<Home state={state} />} />
        <Route path="/lesson/:id" element={<Lesson state={state} complete={complete} showToast={showToast} />} />
      </Routes>
    </>
  );
}
