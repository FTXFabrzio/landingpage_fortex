import React from 'react';
import Particles from './Particles';
import '../styles/Hero.css';
import { useT } from '../i18n/useT';

const Hero = () => {
  const { t } = useT();

  return (
    <div className="hero">
      <div className="hero-particles">
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      <div className="hero-overlay" />
      <div className="section hero-content hero-centered">
        <span className="hero-pill">{t('hero.pill')}</span>
        <h1 className="hero-title">
          {t('hero.titleA')} <span className="hero-title-accent">{t('hero.titleB')}</span>
        </h1>
        <p className="hero-subhead">{t('hero.subhead')}</p>
        <div className="hero-actions">
          <a className="hero-btn hero-btn-primary" href="#contacto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m15 16 4-4" />
              <path d="m15 8 4 4" />
            </svg>
            {t('hero.primary')}
          </a>
          <a className="hero-btn hero-btn-secondary" href="#contacto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5l1.5-2.5 5 2v4a2 2 0 0 1-2 2 16 16 0 0 1-15-15 2 2 0 0 1 2-2" />
              <path d="M15 7a2 2 0 0 1 2 2" />
              <path d="M15 3a6 6 0 0 1 6 6" />
            </svg>
            {t('hero.secondary')}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;

