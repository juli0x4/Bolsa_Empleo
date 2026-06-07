import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import JobCard from '../../components/JobCard';
import Modal from '../../components/Modal';
import FeatureTree from '../../components/FeatureTree';

const initialForm = { descripcion: '', salarioOfrecido: '', esPublico: true };

export default function CompanyJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [features, setFeatures] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [levels, setLevels] = useState({});
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [detail, setDetail] = useState(null);

  const load = () => {
    api.get('/api/company/jobs').then(setJobs).catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
    api.get('/api/public/features/tree').then(setFeatures).catch((err) => setError(err.message));
  }, []);

  const toggle = (featureId) => {
    setSelectedFeatures((current) => current.includes(featureId) ? current.filter((id) => id !== featureId) : [...current, featureId]);
    setLevels((current) => ({ ...current, [featureId]: current[featureId] || 1 }));
  };

  const setLevel = (featureId, level) => {
    setLevels((current) => ({ ...current, [featureId]: level }));
  };

  const openNew = () => {
    setEditing('new');
    setForm(initialForm);
    setSelectedFeatures([]);
    setLevels({});
  };

  const openEdit = (job) => {
    setEditing(job.id);
    setForm({ descripcion: job.descripcion, salarioOfrecido: job.salarioOfrecido || '', esPublico: job.esPublico });
    setSelectedFeatures(job.requisitos.map((item) => item.featureId));
    const nextLevels = {};
    job.requisitos.forEach((item) => { nextLevels[item.featureId] = item.nivel; });
    setLevels(nextLevels);
  };

  const closeEditor = () => {
    setEditing(null);
    setForm(initialForm);
    setSelectedFeatures([]);
    setLevels({});
  };

  const save = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!form.descripcion.trim()) {
      setError('La descripción es obligatoria.');
      return;
    }
    const payload = {
      descripcion: form.descripcion,
      salarioOfrecido: form.salarioOfrecido ? Number(form.salarioOfrecido) : null,
      esPublico: form.esPublico,
      requisitos: selectedFeatures.map((featureId) => ({ featureId, level: levels[featureId] || 1 }))
    };
    try {
      if (editing && editing !== 'new') {
        await api.put(`/api/company/jobs/${editing}`, payload);
        setMessage('Puesto actualizado correctamente.');
      } else {
        await api.post('/api/company/jobs', payload);
        setMessage('Puesto creado correctamente.');
      }
      closeEditor();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const deactivate = async (jobId) => {
    try {
      const response = await api.post(`/api/company/jobs/${jobId}/deactivate`, {});
      setMessage(response.message);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="stack-layout">
      <div className="section-header">
        <div>
          <h1>Mis puestos</h1>
          <p className="muted">Publicación y administración de puestos.</p>
        </div>
        <button type="button" onClick={openNew}>Nuevo puesto</button>
      </div>
      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}
      {jobs.length === 0 && <div className="panel">No has registrado puestos todavía.</div>}
      <div className="grid jobs-grid">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onDetail={setDetail}
            actions={(
              <>
                <button type="button" className="secondary-button" onClick={() => openEdit(job)}>Editar</button>
                <Link className="button-link small-link" to={`/empresa/puestos/${job.id}/candidatos`}>Candidatos</Link>
                {job.activo && <button type="button" className="ghost-button" onClick={() => deactivate(job.id)}>Desactivar</button>}
              </>
            )}
          />
        ))}
      </div>
      {detail && (
        <Modal title="Detalle del puesto" onClose={() => setDetail(null)}>
          <p><strong>Descripción:</strong> {detail.descripcion}</p>
          <p><strong>Tipo:</strong> {detail.esPublico ? 'Público' : 'Privado'}</p>
          <ul>{detail.requisitos.map((req) => <li key={req.featureId}>{req.ruta} ({req.nivel})</li>)}</ul>
        </Modal>
      )}
      {editing && (
        <Modal title={editing === 'new' ? 'Nuevo puesto' : 'Editar puesto'} onClose={closeEditor}>
          <form onSubmit={save} className="stack-form">
            <label>Descripción<textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} /></label>
            <label>Salario<input type="number" min="0" value={form.salarioOfrecido} onChange={(e) => setForm({ ...form, salarioOfrecido: e.target.value })} /></label>
            <label className="checkbox-row"><input type="checkbox" checked={form.esPublico} onChange={(e) => setForm({ ...form, esPublico: e.target.checked })} /><span>Puesto público</span></label>
            <div>
              <strong>Requisitos</strong>
              <FeatureTree data={features} selected={selectedFeatures} toggle={toggle} showLevel levels={levels} setLevel={setLevel} leafOnly />
            </div>
            <button>{editing === 'new' ? 'Guardar' : 'Actualizar'}</button>
          </form>
        </Modal>
      )}
    </section>
  );
}
