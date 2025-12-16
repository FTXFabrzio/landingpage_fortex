import React from 'react';
import '../styles/FAQ.css';

const faqs = [
  {
    q: '¿Qué es Fortex y qué es OneTex?',
    a: 'Fortex diseña suites digitales por industria. OneTex es la suite para Transporte Vertical, con productos como Operate.'
  },
  {
    q: '¿Operate es el único producto?',
    a: 'Operate es el producto operativo disponible hoy. El roadmap incluye RCA y Repuestos dentro de la misma suite.'
  },
  {
    q: '¿La licencia incluye base de datos y hosting?',
    a: 'Sí, se incluye BD PostgreSQL administrada, hosting y monitoreo básico más backups definidos.'
  },
  {
    q: '¿Cómo manejan roles y permisos?',
    a: 'Control granular por rol y entidad: técnicos, supervisores, clientes, admins. Todo queda trazado.'
  },
  {
    q: '¿Qué tan rápido se implementa?',
    a: 'Onboarding guiado en semanas: cargamos catálogos, roles y pautas para empezar a operar.'
  },
  {
    q: '¿Se puede escalar a más módulos (RCA/Repuestos)?',
    a: 'Sí, la suite es modular. Se activan nuevos módulos sin perder datos ni trazabilidad.'
  }
];

const FAQ = () => {
  return (
    <div className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="heading-md">Preguntas frecuentes</h2>
          <p className="subhead">Resolvemos lo clave antes de agendar tu demo.</p>
        </div>
      </div>

      <div className="faq-wrapper">
        {faqs.map((item, idx) => (
          <details key={item.q} className="faq-item" open={idx === 0}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
