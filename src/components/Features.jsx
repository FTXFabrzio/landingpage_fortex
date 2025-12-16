import React from 'react';
import { FiCheckCircle, FiLayers } from 'react-icons/fi';
import '../styles/Features.css';

const features = [
  'Planificación de mantenimiento preventivo',
  'Correctivos y tickets',
  'Registro de visitas y evidencias',
  'Historial por equipo',
  'Exportables/reportes',
  'Multiempresa (preparado para escalar)'
];

const Features = () => {
  return (
    <div className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">Operate</span>
          <h2 className="heading-md">Las capacidades esenciales para equipos de ascensores</h2>
          <p className="subhead">
            Una UI pensada para técnicos, supervisores y gerencias. Incluye evidencias, trazabilidad y exportables listos
            para clientes.
          </p>
        </div>
        <div className="pill">
          <FiLayers />
          End-to-end
        </div>
      </div>

      <div className="two-column">
        <div className="feature-list card">
          {features.map((item) => (
            <div key={item} className="feature-item">
              <FiCheckCircle className="feature-icon" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="feature-mock card">
          <div className="mock-header">
            <div>
              <p className="label">Operate OneTex — Núcleo Operativo</p>
              <h3>Bitácora de visitas</h3>
            </div>
            <span className="badge">Ascensores</span>
          </div>
          <div className="mock-body">
            <div className="mock-row head">
              <span>Orden</span>
              <span>Estado</span>
              <span>Próxima visita</span>
              <span>Responsable</span>
            </div>
            {['#OP-1234', '#OP-1277', '#OP-1350'].map((ord, idx) => (
              <div key={ord} className="mock-row">
                <span>{ord}</span>
                <span className={`status ${idx === 0 ? 'green' : idx === 1 ? 'amber' : 'blue'}`}>
                  {idx === 0 ? 'En curso' : idx === 1 ? 'Pendiente' : 'Programada'}
                </span>
                <span>{idx === 2 ? '15 dic' : 'Hoy'}</span>
                <span>{idx === 0 ? 'Supervisor' : 'Técnico'}</span>
              </div>
            ))}
          </div>
          <div className="mock-footer">
            <p className="muted-text">Placeholder UI • Sin datos reales</p>
            <a className="link-inline" href="#contacto">
              Ver demo completa
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
