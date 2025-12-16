import React, { useState } from 'react';
import { FiArrowRight, FiLayers } from 'react-icons/fi';
import '../styles/SolutionsTabs.css';

const tabs = [
  {
    key: 'mantenimiento',
    label: 'Mantenimiento',
    description:
      'Planifica, ejecuta y controla pautas preventivas y correctivas en ascensores con trazabilidad total.',
    modules: ['Órdenes', 'Checklists', 'Evidencias', 'Historial', 'Alertas', 'KPI']
  },
  {
    key: 'operaciones',
    label: 'Operaciones',
    description:
      'Coordina visitas, cuadrillas y materiales. Controla SLA, asigna responsables y estandariza procesos.',
    modules: ['Agenda', 'Asignaciones', 'Visitas', 'Inventario', 'Alertas', 'Control de SLA']
  },
  {
    key: 'reportes',
    label: 'Gestión & Reportes',
    description:
      'Paneles para clientes y gerencia: exporta avances, entregables y reportes de cumplimiento por edificio o cuenta.',
    modules: ['Dashboard', 'Exportables', 'Reportes', 'Clientes', 'Trazabilidad', 'Indicadores']
  }
];

const SolutionsTabs = () => {
  const [active, setActive] = useState(tabs[0].key);
  const current = tabs.find((t) => t.key === active);

  return (
    <div className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">OneTex</span>
          <h2 className="heading-md">Tabs operativos para tus equipos</h2>
          <p className="subhead">
            Alterna entre Mantenimiento, Operaciones y Gestión & Reportes. Cada tab está listo para tu equipo y tus
            clientes.
          </p>
        </div>
        <div className="pill">
          <FiLayers />
          Módulos combinables
        </div>
      </div>

      <div className="tabs-card card">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`tab ${active === tab.key ? 'active' : ''}`}
              onClick={() => setActive(tab.key)}
              aria-pressed={active === tab.key}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          <div className="tab-copy">
            <h3>{current.label}</h3>
            <p className="muted-text">{current.description}</p>
            <div className="chips">
              {current.modules.map((mod) => (
                <span key={mod} className="chip">
                  {mod}
                </span>
              ))}
            </div>
            <div className="tab-actions">
              <a className="btn btn-primary" href="#operate">
                Ver módulos <FiArrowRight />
              </a>
              <a className="link-inline" href="#resultados">
                Ver casos
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionsTabs;
