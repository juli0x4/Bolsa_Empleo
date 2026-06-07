import { Fragment } from 'react';

function FeatureNode({ node, selected, toggle, showLevel, levels, setLevel, depth = 0, leafOnly = false }) {
  const checked = selected.includes(node.id);
  const hasChildren = node.hijos && node.hijos.length > 0;
  const disabled = leafOnly && hasChildren;

  return (
    <div className="feature-node" style={{ marginLeft: depth * 12 }}>
      <label className={`checkbox-row ${disabled ? 'is-disabled' : ''}`}>
        <input type="checkbox" checked={checked} disabled={disabled} onChange={() => toggle(node.id)} />
        <span>{node.nombre}</span>
      </label>
      {showLevel && checked && !hasChildren && (
        <select value={levels[node.id] || 1} onChange={(e) => setLevel(node.id, Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>Nivel {value}</option>)}
        </select>
      )}
      {hasChildren && node.hijos.map((child) => (
        <FeatureNode
          key={child.id}
          node={child}
          selected={selected}
          toggle={toggle}
          showLevel={showLevel}
          levels={levels}
          setLevel={setLevel}
          depth={depth + 1}
          leafOnly={leafOnly}
        />
      ))}
    </div>
  );
}

export default function FeatureTree({ data, selected, toggle, showLevel = false, levels = {}, setLevel = () => {}, leafOnly = false }) {
  return (
    <Fragment>
      {data.map((node) => (
        <FeatureNode
          key={node.id}
          node={node}
          selected={selected}
          toggle={toggle}
          showLevel={showLevel}
          levels={levels}
          setLevel={setLevel}
          leafOnly={leafOnly}
        />
      ))}
    </Fragment>
  );
}
