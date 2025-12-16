import React, { useState } from 'react';
import { FiArrowRight, FiX } from 'react-icons/fi';
import caseLogo from '../assets/case-htl.png';
import '../styles/CaseStudies.css';

const CaseStudies = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">Resultados</span>
          <h2 className="heading-md">Resultados reales en Transporte Vertical</h2>
          <p className="subhead">
            Implementaciones guiadas con foco en trazabilidad, evidencia y operación diaria. Datos listos para clientes y
            auditorías.
          </p>
        </div>
      </div>

      <article className="case-card card">
        <div className="case-left">
          <img src={caseLogo} alt="HTL Elevadores" className="case-logo" />
          <div>
            <p className="eyebrow">HTL Elevadores</p>
            <h3>Implementación piloto de control operativo con Operate</h3>
            <ul>
              <li>Mayor trazabilidad de mantenimiento</li>
              <li>Mejor control de evidencias y visitas</li>
              <li>Orden operativo y registro histórico centralizado</li>
            </ul>
          </div>
        </div>
        <div className="case-actions">
          <a className="btn btn-primary" href="#contacto">
            Solicitar demo
          </a>
          <button className="btn btn-secondary" onClick={() => setOpen(true)}>
            Ver caso <FiArrowRight />
          </button>
        </div>
      </article>

      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Detalle del caso HTL">
          <div className="modal-content">
            <button className="modal-close" aria-label="Cerrar" onClick={() => setOpen(false)}>
              <FiX />
            </button>
            <p className="eyebrow">HTL Elevadores</p>
            <h3>Detalle del caso</h3>
            <p className="muted-text">
              Placeholder de detalle: durante el piloto se centralizaron órdenes, se habilitó evidencia y se controlaron
              visitas en un panel único para el cliente. Sin porcentajes ni datos adicionales.
            </p>
            <div className="chips">
              <span className="chip">Trazabilidad</span>
              <span className="chip">Evidencias</span>
              <span className="chip">OneTex Operate</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseStudies;
