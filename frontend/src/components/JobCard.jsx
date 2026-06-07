import { useState } from 'react';

export default function JobCard({ job, onDetail, actions, hoverDetails = false }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="job-card"
      onMouseEnter={() => hoverDetails && setHovered(true)}
      onMouseLeave={() => hoverDetails && setHovered(false)}
    >
      <p className="muted small">{job.empresaNombre}</p>
      <h3>{job.descripcion}</h3>
      <p className="salary">₡ {job.salarioOfrecido ?? 'No indicado'}</p>
      <div className="button-row">
        <button type="button" onClick={() => onDetail(job)}>Ver detalle</button>
        {actions}
      </div>

      {hoverDetails && hovered && job.requisitos?.length > 0 && (
        <div className="hover-detail">
          <strong>Requisitos</strong>
          <ul>
            {job.requisitos.map((req) => (
              <li key={req.featureId}>{req.ruta} ({req.nivel})</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
