import { useState, useRef } from 'react';

export default function SectionTabs({ sections }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef(null);

  const goNext = () => {
    if (active < sections.length - 1) {
      setActive(active + 1);
      const tabs = tabsRef.current?.querySelectorAll('.stab:not(.stab-next)');
      tabs?.[active + 1]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  return (
    <>
      <div className="stabs" ref={tabsRef}>
        {sections.map((s, i) => (
          <button
            key={i}
            className={`stab ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            {s.tab}
          </button>
        ))}
        <button className="stab-next" onClick={goNext}>Next →</button>
      </div>
      {sections.map((s, i) => (
        <div
          key={i}
          className={`sp ${i === active ? 'active' : ''}`}
          dangerouslySetInnerHTML={{ __html: s.html }}
        />
      ))}
    </>
  );
}
