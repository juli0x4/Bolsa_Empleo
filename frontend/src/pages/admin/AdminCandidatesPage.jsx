import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function AdminCandidatesPage() {
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = () => api.get('/api/admin/candidates/pending').then(setRows).catch((err) => setError(err.message));

  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    setError('');
    try {
      const response = await api.post(`/api/admin/candidates/${id}/approve`, {});
      setMessage(`${response.message} Clave generada: ${response.generatedPassword}`);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="panel table-panel">
      <h1>Oferentes pendientes</h1>
      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}
      <table>
        <thead><tr><th>Nombre</th><th>Correo</th><th>Residencia</th><th></th></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.nombreCompleto}</td>
              <td>{row.correoElectronico}</td>
              <td>{row.lugarResidencia || 'No indicada'}</td>
              <td><button onClick={() => approve(row.id)}>Aprobar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
