import React from 'react';
import { FiLink, FiBox, FiFileText, FiShield, FiBarChart2, FiCheckSquare } from 'react-icons/fi';
import SpotlightCard from './SpotlightCard';
import '../styles/ValueProps.css';
import { useT } from '../i18n/useT';

const icons = [<FiLink />, <FiBox />, <FiFileText />, <FiShield />, <FiBarChart2 />, <FiCheckSquare />];

const ValueProps = () => {
  const { t } = useT();
  const cards = t('valueProps.cards');

  return (
    <div className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">{t('valueProps.eyebrow')}</span>
          <h2 className="heading-md">
            {t('valueProps.titleA')} <span className="highlight">{t('valueProps.titleB')}</span>.
          </h2>
          <p className="subhead">{t('valueProps.subhead')}</p>
        </div>
        <div className="surface-outline value-note">
          <p className="muted-text">{t('valueProps.note')}</p>
        </div>
      </div>

      <div className="value-grid">
        {cards.map((item, idx) => (
          <SpotlightCard key={item.title} className="value-card card" spotlightColor="rgba(39, 117, 255, 0.32)">
            <div className="icon">{icons[idx]}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};

export default ValueProps;

