import { useState } from 'react';
import { api } from '../../services/api';

const initial = {
  identificacion: '', nombre: '', primerApellido: '', nacionalidad: '', telefono: '', correoElectronico: '', lugarResidencia: ''
};

export default function RegisterCandidatePage() {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await api.post('/api/public/register/candidate', form);
      setMessage(response.message);
      setForm(initial);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="panel narrow-panel">
      <h1>Registro de Oferente</h1>
      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}
      <form onSubmit={submit} className="stack-form">
        <label>Identificación<input value={form.identificacion} onChange={(e) => setForm({ ...form, identificacion: e.target.value })} /></label>
        <label>Nombre<input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></label>
        <label>Primer apellido<input value={form.primerApellido} onChange={(e) => setForm({ ...form, primerApellido: e.target.value })} /></label>
        <label>Nacionalidad<input value={form.nacionalidad} onChange={(e) => setForm({ ...form, nacionalidad: e.target.value })} /></label>
        <label>Teléfono<input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} /></label>
        <label>Correo<input value={form.correoElectronico} onChange={(e) => setForm({ ...form, correoElectronico: e.target.value })} /></label>
        <label>Lugar de residencia<input value={form.lugarResidencia} onChange={(e) => setForm({ ...form, lugarResidencia: e.target.value })} /></label>
        <button>Enviar solicitud</button>
      </form>
    </section>
  );
}
