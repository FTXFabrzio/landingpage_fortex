import React from 'react';
import '../styles/Architecture.css';

const steps = [
  {
    title: 'Industria',
    text: 'Procesos reales + riesgo legal + operación diaria'
  },
  {
    title: 'Suite',
    text: 'Ecosistema modular conectado (OneTex)'
  },
  {
    title: 'Productos',
    text: 'Operate (hoy), RCA y Repuestos (roadmap)'
  }
];

const Architecture = () => {
  return (
    <div className="section architecture">
      <div className="section-header">
        <div>
          <span className="eyebrow">Modelo</span>
          <h2 className="heading-md">Industria → Suite → Productos</h2>
          <p className="subhead">
            Partimos de los procesos críticos de la industria, diseñamos la suite completa y lanzamos productos
            operativos priorizados.
          </p>
        </div>
      </div>
      <div className="arch-grid">
        {steps.map((step) => (
          <article key={step.title} className="card arch-card">
            <p className="eyebrow">{step.title}</p>
            <h3>{step.title}</h3>
            <p className="muted-text">{step.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Architecture;
