import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import JobCard from '../../components/JobCard';
import Modal from '../../components/Modal';

export default function HomePage() {
  const [jobs, setJobs] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/public/jobs/latest').then(setJobs).catch((err) => setError(err.message));
  }, []);

  return (
    <section className="stack-layout">
      <div className="section-header">
        <div>
          <h1>Bolsa de Empleo</h1>
          <p className="muted">Puestos públicos más recientes.</p>
        </div>
      </div>
      {error && <div className="alert error">{error}</div>}
      {!error && jobs.length === 0 && <div className="panel">No hay puestos públicos registrados todavía.</div>}
      <div className="grid jobs-grid">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} onDetail={setSelected} hoverDetails />
        ))}
      </div>
      {selected && (
        <Modal title="Detalle del puesto" onClose={() => setSelected(null)}>
          <p><strong>Empresa:</strong> {selected.empresaNombre}</p>
          <p><strong>Descripción:</strong> {selected.descripcion}</p>
          <p><strong>Salario:</strong> ₡ {selected.salarioOfrecido ?? 'No indicado'}</p>
          <div>
            <strong>Requisitos</strong>
            <ul>
              {selected.requisitos.map((req) => (
                <li key={req.featureId}>{req.ruta} ({req.nivel})</li>
              ))}
            </ul>
          </div>
        </Modal>
      )}
    </section>
  );
}
