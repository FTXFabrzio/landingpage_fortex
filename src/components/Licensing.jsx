import React from 'react';
import { FiUserCheck, FiTrendingUp, FiBriefcase } from 'react-icons/fi';
import '../styles/Licensing.css';

const plans = [
  {
    name: 'Starter — S/ 490 / mes',
    icon: <FiUserCheck />,
    description: '1 empresa, hasta X usuarios, módulos base Operate, BD incluida'
  },
  {
    name: 'Pro — S/ 990 / mes',
    icon: <FiTrendingUp />,
    description: 'más usuarios, KPI + reportes, integraciones básicas'
  },
  {
    name: 'Enterprise — Desde S/ 2,500 / mes',
    icon: <FiBriefcase />,
    description: 'multi-sucursal, permisos avanzados, SLA, integraciones'
  }
];

const includes = [
  'Base de datos (PostgreSQL) administrada',
  'Multiempresa / clientes / unidades / equipos',
  'Roles y permisos',
  'Backups (frecuencia definida)',
  'Hosting y monitoreo básico',
  'Soporte (definir horario)'
];

const Licensing = () => {
  return (
    <div className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">Licencias</span>
          <h2 className="heading-md">Licencias y despliegue: claro, técnico y escalable</h2>
          <p className="subhead">
            Licencia por empresa + usuarios por rol + módulos. Implementación guiada y base de datos incluida.
          </p>
        </div>
      </div>

      <div className="includes card">
        <p className="eyebrow">Incluye</p>
        <div className="chip-list">
          {includes.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="plan-grid">
        {plans.map((plan) => (
          <article key={plan.name} className="plan-card card">
            <div className="plan-header">
              <div className="plan-icon">{plan.icon}</div>
              <h3>{plan.name}</h3>
            </div>
            <p className="muted-text">{plan.description}</p>
            <a className="btn btn-secondary" href="#contacto">
              Solicitar demo
            </a>
          </article>
        ))}
      </div>
      <p className="muted-text referential">Precios referenciales. Dependen de usuarios, módulos e integraciones.</p>
    </div>
  );
};

export default Licensing;
