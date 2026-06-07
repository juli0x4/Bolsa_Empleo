import { useState } from 'react';
import { api } from '../../services/api';

export default function CandidateCvPage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (!file) {
      setError('Debes seleccionar un PDF.');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await api.postForm('/api/candidate/cv', formData);
      setMessage(response.message);
      setFile(null);
      e.target.reset();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="panel narrow-panel">
      <h1>Subir currículo</h1>
      <p className="muted">El archivo debe estar en formato PDF.</p>
      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}
      <form onSubmit={submit} className="stack-form">
        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <button>Subir PDF</button>
      </form>
    </section>
  );
}
