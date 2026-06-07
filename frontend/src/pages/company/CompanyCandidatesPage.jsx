import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../services/api';

export default function CompanyCandidatesPage() {
  const { jobId } = useParams();
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/api/company/jobs/${jobId}/candidates`).then(setRows).catch((err) => setError(err.message));
  }, [jobId]);

  return (
    <section className="stack-layout">
      <div className="section-header">
        <div>
          <h1>Candidatos</h1>
          <p className="muted">Resultados de coincidencia para el puesto seleccionado.</p>
        </div>
        <Link className="button-link" to="/empresa/puestos">Volver</Link>
      </div>
      {error && <div className="alert error">{error}</div>}
      {!error && rows.length === 0 && <div className="panel">No se encontraron candidatos que cumplan al menos un requisito.</div>}
      {rows.length > 0 && (
        <div className="panel table-panel">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Coincidencia</th>
                <th>Requisitos</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.oferenteId}>
                  <td>{row.nombreCompleto}</td>
                  <td>{row.correoElectronico}</td>
                  <td>{row.porcentajeCoincidencia.toFixed(2)}%</td>
                  <td>{row.requisitosCumplidos} / {row.totalRequisitos}</td>
                  <td><Link className="button-link small-link" to={`/empresa/candidatos/${row.oferenteId}`}>Ver detalle</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
