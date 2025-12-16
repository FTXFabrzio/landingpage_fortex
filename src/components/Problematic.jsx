import React from 'react';
import '../styles/Problematic.css';
import { useT } from '../i18n/useT';

const icons = [
  (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.349 5.349 18.65 8.65a1.2 1.2 0 0 1 0 1.698l-.972.972a7.5 7.5 0 1 1 -5 -5l.972-.972a1.2 1.2 0 0 1 1.699 0z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 7 18.293 5.707A2.414 2.414 0 0 0 19 4a1 1 0 0 1 1-1h1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 13a3 3 0 0 1 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l18 0" />
      <path d="M3 10l18 0" />
      <path d="M5 6l7 -3l7 3" />
      <path d="M4 10l0 11" />
      <path d="M20 10l0 11" />
      <path d="M8 14l0 3" />
      <path d="M12 14l0 3" />
      <path d="M16 14l0 3" />
    </svg>
  ),
  (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 16.17v-9.17a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v9.171" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 7v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 9h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 21v-2a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2H5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3v18h18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="9" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="7" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14" cy="15" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m10.16 10.62 2.34 2.88M15.088 13.328l2.837-4.586" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
];

const Problematic = () => {
  const { t } = useT();
  const items = t('problematic.items');

  return (
    <section className="problematic section">
      <div className="problematic-header">
        <p className="problematic-kicker">{t('problematic.kicker')}</p>
        <h2 className="problematic-title">
          <span className="problematic-title-main">{t('problematic.titleMain')}</span>
          <span className="problematic-title-accent">{t('problematic.titleAccent')}</span>
        </h2>
        <p className="problematic-subhead">{t('problematic.subhead')}</p>
      </div>

      <div className="problematic-grid">
        {items.map((item, idx) => (
          <div className="problem-card" key={idx}>
            <div className="problem-inner">
              <div className="problem-face problem-front">
                <div className="problem-icon">{icons[idx]}</div>
                <p>{item.front}</p>
              </div>
              <div className="problem-face problem-back">
                <div className="problem-icon problem-icon-ghost">{icons[idx]}</div>
                <p>{item.back}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Problematic;

