import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function CompanyDashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/company/dashboard').then(setData).catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="alert error">{error}</div>;
  if (!data) return <div className="panel">Cargando...</div>;

  return (
    <section className="stack-layout">
      <div className="section-header">
        <div>
          <h1>{data.nombre}</h1>
          <p className="muted">Panel de empresa</p>
        </div>
        <Link className="button-link" to="/empresa/puestos">Administrar puestos</Link>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><strong>{data.totalPuestos}</strong><span>Puestos registrados</span></div>
        <div className="stat-card"><strong>{data.puestosActivos}</strong><span>Puestos activos</span></div>
      </div>
      <div className="panel">
        <p><strong>Correo:</strong> {data.correoElectronico}</p>
        <p><strong>Localización:</strong> {data.localizacion || 'No indicada'}</p>
        <p><strong>Teléfono:</strong> {data.telefono || 'No indicado'}</p>
        <p><strong>Descripción:</strong> {data.descripcion || 'Sin descripción'}</p>
      </div>
    </section>
  );
}
