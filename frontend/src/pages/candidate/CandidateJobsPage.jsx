import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import FeatureTree from '../../components/FeatureTree';
import JobCard from '../../components/JobCard';
import Modal from '../../components/Modal';

export default function CandidateJobsPage() {
  const [features, setFeatures] = useState([]);
  const [selected, setSelected] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [detail, setDetail] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/public/features/tree').then(setFeatures).catch((err) => setError(err.message));
    search([]);
  }, []);

  const toggle = (featureId) => {
    setSelected((current) => current.includes(featureId) ? current.filter((id) => id !== featureId) : [...current, featureId]);
  };

  const search = (ids = selected) => {
    const query = ids.length ? `?${ids.map((id) => `featureIds=${id}`).join('&')}` : '';
    api.get(`/api/candidate/jobs/search${query}`).then(setJobs).catch((err) => setError(err.message));
  };

  return (
    <section className="two-column">
      <aside className="panel search-sidebar">
        <h1>Puestos disponibles</h1>
        <FeatureTree data={features} selected={selected} toggle={toggle} leafOnly />
        <button type="button" onClick={() => search()}>Buscar</button>
      </aside>
      <div className="panel results-panel">
        <h2>Resultados</h2>
        {error && <div className="alert error">{error}</div>}
        {!error && jobs.length === 0 && <div className="empty-state">No hay puestos que coincidan con la búsqueda.</div>}
        <div className="grid jobs-grid">
          {jobs.map((job) => <JobCard key={job.id} job={job} onDetail={setDetail} />)}
        </div>
      </div>
      {detail && (
        <Modal title="Detalle del puesto" onClose={() => setDetail(null)}>
          <p><strong>Empresa:</strong> {detail.empresaNombre}</p>
          <p><strong>Tipo:</strong> {detail.esPublico ? 'Público' : 'Privado'}</p>
          <p><strong>Descripción:</strong> {detail.descripcion}</p>
          <ul>{detail.requisitos.map((req) => <li key={req.featureId}>{req.ruta} ({req.nivel})</li>)}</ul>
        </Modal>
      )}
    </section>
  );
}
