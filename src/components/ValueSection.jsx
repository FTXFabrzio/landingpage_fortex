import React from 'react';
import '../styles/ValueSection.css';
import SpotlightCard from './SpotlightCard';
import SpotlightIcon from './SpotlightIcon';
import Stepper, { Step } from './Stepper';
import { useT } from '../i18n/useT';

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 7.2a2.2 2.2 0 0 1 2.2-2.2h1a2.2 2.2 0 0 0 1.55-.64l.7-.7a2.2 2.2 0 0 1 3.12 0l.7.7c.412.41.97.64 1.55.64h1a2.2 2.2 0 0 1 2.2 2.2v1c0 .58.23 1.138.64 1.55l.7.7a2.2 2.2 0 0 1 0 3.12l-.7.7a2.2 2.2 0 0 0-.64 1.55v1a2.2 2.2 0 0 1-2.2 2.2h-1a2.2 2.2 0 0 0-1.55.64l-.7.7a2.2 2.2 0 0 1-3.12 0l-.7-.7a2.2 2.2 0 0 0-1.55-.64h-1a2.2 2.2 0 0 1-2.2-2.2v-1a2.2 2.2 0 0 0-.64-1.55l-.7-.7a2.2 2.2 0 0 1 0-3.12l.7-.7a2.2 2.2 0 0 0 .64-1.55v-1" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const WarningIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2l.642.005.616.017.299.013.579.034.553.046c4.687.455 6.65 2.333 7.166 6.906l.03.29.046.553.041.727.006.15.017.617.005.642-.005.642-.017.616-.013.299-.034.579-.046.553c-.455 4.687-2.333 6.65-6.906 7.166l-.29.03-.553.046-.727.041-.15.006-.617.017-.642.005-.642-.005-.616-.017-.299-.013-.579-.034-.553-.046c-4.687-.455-6.65-2.333-7.166-6.906l-.03-.29-.046-.553-.041-.727-.006-.15-.017-.617-.004-.318v-.648l.004-.318.017-.616.013-.299.034-.579.046-.553c.455-4.687 2.333-6.65 6.906-7.166l.29-.03.553-.046.727-.041.15-.006.617-.017c.21-.003.424-.005.642-.005zm.01 13-.127.007a1 1 0 0 0 0 1.986l.117.007.127-.007a1 1 0 0 0 0-1.986l-.117-.007zm-.01-8a1 1 0 0 0-.993.883l-.007.117v4l.007.117a1 1 0 0 0 1.986 0l.007-.117v-4l-.007-.117a1 1 0 0 0-.993-.883z" />
  </svg>
);

const FlowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 20.777a8.942 8.942 0 0 1 -2.48 -.969" />
    <path d="M14 3.223a9.003 9.003 0 0 1 0 17.554" />
    <path d="M4.579 17.093a8.961 8.961 0 0 1 -1.227 -2.592" />
    <path d="M3.124 10.5c.16 -.95 .468 -1.85 .9 -2.675l.169 -.305" />
    <path d="M6.907 4.579a8.954 8.954 0 0 1 3.093 -1.356" />
  </svg>
);

const ValueSection = () => {
  const { t } = useT();
  const posItems = t('valueSection.posItems');
  const negItems = t('valueSection.negItems');
  const footLines = t('valueSection.footLines');
  const steps = t('valueSection.steps');

  return (
    <>
      <section className="section value-section">
        <div className="value-section-header">
          <h2 className="value-section-title">{t('valueSection.title')}</h2>
          <p>{t('valueSection.desc')}</p>
        </div>

        <div className="value-section-grid">
          <SpotlightCard className="value-column value-column--positive" spotlightColor="rgba(13, 255, 146, 0.16)">
            <h3>{t('valueSection.posTitle')}</h3>
            <ul>
              {posItems.map((txt) => (
                <li key={txt}>
                  <SpotlightIcon className="value-icon value-icon--check" spotlightColor="rgba(13, 255, 146, 0.22)">
                    <CheckIcon />
                  </SpotlightIcon>
                  {txt}
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="value-column value-column--negative" spotlightColor="rgba(255, 245, 114, 0.16)">
            <h3>{t('valueSection.negTitle')}</h3>
            <ul>
              {negItems.map((txt) => (
                <li key={txt}>
                  <SpotlightIcon className="value-icon value-icon--warn" spotlightColor="rgba(255, 245, 114, 0.24)">
                    <WarningIcon />
                  </SpotlightIcon>
                  {txt}
                </li>
              ))}
            </ul>
            <div className="value-footnote">
              <p>{t('valueSection.footA')}</p>
              {footLines.map((line) => (
                <div className="value-footnote__line" key={line}>
                  <SpotlightIcon className="value-icon value-icon--flow">
                    <FlowIcon />
                  </SpotlightIcon>
                  <p>{line}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </section>

      <section className="steps-section">
        <div className="steps-header">
          <h3>{t('valueSection.stepsTitle')}</h3>
          <p>{t('valueSection.stepsDesc')}</p>
        </div>
        <div className="steps-body">
          <Stepper initialStep={1} backButtonText={t('valueSection.prev')} nextButtonText={t('valueSection.next')}>
            {steps.map((s) => (
              <Step key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.lead}</p>
                {Array.isArray(s.bullets) && s.bullets.length > 0 && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                <p>{s.tail}</p>
              </Step>
            ))}
          </Stepper>
        </div>
      </section>
    </>
  );
};

export default ValueSection;

