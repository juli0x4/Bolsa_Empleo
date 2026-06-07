import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function CandidateDashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/candidate/dashboard').then(setData).catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="alert error">{error}</div>;
  if (!data) return <div className="panel">Cargando...</div>;

  return (
    <section className="stack-layout">
      <div className="section-header">
        <div>
          <h1>{data.nombreCompleto}</h1>
          <p className="muted">Panel del oferente</p>
        </div>
        <div className="button-row">
          <Link className="button-link" to="/oferente/habilidades">Habilidades</Link>
          <Link className="button-link" to="/oferente/cv">Currículo</Link>
          <Link className="button-link" to="/oferente/puestos">Ver puestos</Link>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><strong>{data.totalHabilidades}</strong><span>Habilidades registradas</span></div>
        <div className="stat-card"><strong>{data.tieneCv ? 'Sí' : 'No'}</strong><span>CV cargado</span></div>
      </div>
      <div className="panel">
        <p><strong>Correo:</strong> {data.correoElectronico}</p>
        <p><strong>Teléfono:</strong> {data.telefono || 'No indicado'}</p>
        <p><strong>Nacionalidad:</strong> {data.nacionalidad || 'No indicada'}</p>
        <p><strong>Residencia:</strong> {data.lugarResidencia || 'No indicada'}</p>
      </div>
    </section>
  );
}
