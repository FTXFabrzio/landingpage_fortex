import React from 'react';
import Beams from './Beams';
import '../styles/CTA.css';
import { useT } from '../i18n/useT';

const CTA = () => {
  const { t } = useT();

  return (
    <section className="cta-grid-section" id="contacto">
      <div className="cta-grid-bg">
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>
      <div className="cta-grid-content">
        <p className="cta-grid-eyebrow">{t('cta.eyebrow')}</p>
        <h3 className="cta-grid-title">{t('cta.title')}</h3>
        <p className="cta-grid-sub">{t('cta.sub')}</p>
        <button className="cta-grid-btn">{t('cta.button')}</button>
      </div>
    </section>
  );
};

export default CTA;

