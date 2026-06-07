import { useEffect, useState } from 'react';
import { api } from '../../services/api';

const initial = { nombre: '', padreId: '' };

export default function AdminFeaturesPage() {
  const [features, setFeatures] = useState([]);
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = () => api.get('/api/admin/features/flat').then(setFeatures).catch((err) => setError(err.message));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await api.post('/api/admin/features', {
        nombre: form.nombre,
        padreId: form.padreId ? Number(form.padreId) : null
      });
      setMessage('Característica creada correctamente.');
      setForm(initial);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    try {
      const response = await api.del(`/api/admin/features/${id}`);
      setMessage(response.message);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="two-column">
      <aside className="panel">
        <h1>Nueva característica</h1>
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={submit} className="stack-form">
          <label>Nombre<input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></label>
          <label>
            Padre
            <select value={form.padreId} onChange={(e) => setForm({ ...form, padreId: e.target.value })}>
              <option value="">Sin padre</option>
              {features.map((feature) => <option key={feature.id} value={feature.id}>{feature.ruta}</option>)}
            </select>
          </label>
          <button>Guardar</button>
        </form>
      </aside>
      <div className="panel table-panel">
        <h2>Características registradas</h2>
        <table>
          <thead><tr><th>Ruta</th><th></th></tr></thead>
          <tbody>
            {features.map((feature) => (
              <tr key={feature.id}>
                <td>{feature.ruta}</td>
                <td><button className="ghost-button" onClick={() => remove(feature.id)}>Eliminar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
