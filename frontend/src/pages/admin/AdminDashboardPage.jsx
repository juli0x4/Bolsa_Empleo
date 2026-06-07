import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/admin/dashboard').then(setData).catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="alert error">{error}</div>;
  if (!data) return <div className="panel">Cargando...</div>;

  return (
    <section className="stack-layout">
      <div className="section-header">
        <div>
          <h1>Administración</h1>
          <p className="muted">Panel general del sistema.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><strong>{data.empresasPendientes}</strong><span>Empresas pendientes</span></div>
        <div className="stat-card"><strong>{data.oferentesPendientes}</strong><span>Oferentes pendientes</span></div>
        <div className="stat-card"><strong>{data.totalCaracteristicas}</strong><span>Características registradas</span></div>
      </div>
      <div className="button-row">
        <Link className="button-link" to="/admin/empresas">Aprobar empresas</Link>
        <Link className="button-link" to="/admin/oferentes">Aprobar oferentes</Link>
        <Link className="button-link" to="/admin/caracteristicas">Gestionar características</Link>
      </div>
    </section>
  );
}
