import { useState } from 'react';
import { api } from '../../services/api';

const initial = { nombre: '', localizacion: '', correoElectronico: '', telefono: '', descripcion: '' };

export default function RegisterCompanyPage() {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await api.post('/api/public/register/company', form);
      setMessage(response.message);
      setForm(initial);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="panel narrow-panel">
      <h1>Registro de Empresa</h1>
      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}
      <form onSubmit={submit} className="stack-form">
        <label>Nombre<input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></label>
        <label>Localización<input value={form.localizacion} onChange={(e) => setForm({ ...form, localizacion: e.target.value })} /></label>
        <label>Correo<input value={form.correoElectronico} onChange={(e) => setForm({ ...form, correoElectronico: e.target.value })} /></label>
        <label>Teléfono<input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} /></label>
        <label>Descripción<textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} /></label>
        <button>Enviar solicitud</button>
      </form>
    </section>
  );
}
