import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import FeatureTree from '../../components/FeatureTree';

export default function CandidateSkillsPage() {
  const [features, setFeatures] = useState([]);
  const [selected, setSelected] = useState([]);
  const [levels, setLevels] = useState({});
  const [skills, setSkills] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadSkills = () => api.get('/api/candidate/skills').then(setSkills).catch((err) => setError(err.message));

  useEffect(() => {
    api.get('/api/public/features/tree').then(setFeatures).catch((err) => setError(err.message));
    loadSkills();
  }, []);

  const toggle = (featureId) => {
    setSelected((current) => current.includes(featureId) ? current.filter((id) => id !== featureId) : [...current, featureId]);
    setLevels((current) => ({ ...current, [featureId]: current[featureId] || 1 }));
  };

  const setLevel = (featureId, level) => setLevels((current) => ({ ...current, [featureId]: level }));

  const saveSelected = async () => {
    setError('');
    setMessage('');
    if (selected.length === 0) {
      setError('Selecciona al menos una habilidad.');
      return;
    }
    try {
      for (const featureId of selected) {
        await api.post('/api/candidate/skills', { featureId, nivel: levels[featureId] || 1 });
      }
      setMessage('Habilidades guardadas correctamente.');
      setSelected([]);
      setLevels({});
      loadSkills();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteSkill = async (featureId) => {
    try {
      const response = await api.del(`/api/candidate/skills/${featureId}`);
      setMessage(response.message);
      loadSkills();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="two-column">
      <aside className="panel search-sidebar">
        <h1>Registrar habilidades</h1>
        <FeatureTree data={features} selected={selected} toggle={toggle} showLevel levels={levels} setLevel={setLevel} leafOnly />
        <button type="button" onClick={saveSelected}>Guardar selección</button>
      </aside>
      <div className="panel">
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
        <h2>Mis habilidades</h2>
        {skills.length === 0 && <div className="empty-state">Todavía no has registrado habilidades.</div>}
        <ul className="skill-list">
          {skills.map((skill) => (
            <li key={skill.featureId}>
              <span>{skill.ruta} ({skill.nivel})</span>
              <button type="button" className="ghost-button" onClick={() => deleteSkill(skill.featureId)}>Eliminar</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
