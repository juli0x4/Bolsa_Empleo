import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../services/api';

export default function CandidateDetailPage() {
  const { candidateId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    api.get(`/api/company/candidates/${candidateId}`).then(setData).catch((err) => setError(err.message));
  }, [candidateId]);

  const openCv = async () => {
    if (!data?.cvUrl) return;
    try {
      setDownloading(true);
      const blob = await api.downloadBlob(data.cvUrl);
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (err) {
      setError(err.message);
    } finally {
      setDownloading(false);
    }
  };

  if (error) return <div className="alert error">{error}</div>;
  if (!data) return <div className="panel">Cargando...</div>;

  return (
    <section className="stack-layout">
      <div className="section-header">
        <div>
          <h1>{data.nombreCompleto}</h1>
          <p className="muted">Detalle del oferente</p>
        </div>
        <Link className="button-link" to="/empresa/puestos">Volver</Link>
      </div>
      <div className="panel">
        <p><strong>Identificación:</strong> {data.identificacion}</p>
        <p><strong>Correo:</strong> {data.correoElectronico}</p>
        <p><strong>Teléfono:</strong> {data.telefono || 'No indicado'}</p>
        <p><strong>Nacionalidad:</strong> {data.nacionalidad || 'No indicada'}</p>
        <p><strong>Residencia:</strong> {data.lugarResidencia || 'No indicada'}</p>
        {data.cvUrl ? <button type="button" onClick={openCv}>{downloading ? 'Abriendo...' : 'Ver currículo PDF'}</button> : <p className="muted">El oferente todavía no ha subido su currículo.</p>}
      </div>
      <div className="panel">
        <h2>Habilidades</h2>
        {data.habilidades.length === 0 && <div className="empty-state">No hay habilidades registradas.</div>}
        <ul>
          {data.habilidades.map((skill) => <li key={skill.featureId}>{skill.ruta} ({skill.nivel})</li>)}
        </ul>
      </div>
    </section>
  );
}
