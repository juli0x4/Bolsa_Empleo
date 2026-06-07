import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function AdminCompaniesPage() {
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = () => api.get('/api/admin/companies/pending').then(setRows).catch((err) => setError(err.message));

  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    setError('');
    try {
      const response = await api.post(`/api/admin/companies/${id}/approve`, {});
      setMessage(`${response.message} Clave generada: ${response.generatedPassword}`);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="panel table-panel">
      <h1>Empresas pendientes</h1>
      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}
      <table>
        <thead><tr><th>Nombre</th><th>Correo</th><th>Localización</th><th></th></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.nombre}</td>
              <td>{row.correoElectronico}</td>
              <td>{row.localizacion || 'No indicada'}</td>
              <td><button onClick={() => approve(row.id)}>Aprobar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
