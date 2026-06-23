const GENERO_COLORS = {
  RPG: '#7c3aed',
  'Acción': '#dc2626',
  Aventura: '#2563eb',
  Deportes: '#16a34a',
  Indie: '#d97706',
  Sandbox: '#0891b2',
  Estrategia: '#9333ea',
}

export default function JuegoTable({ juegos, onEdit, onDelete }) {
  if (juegos.length === 0) {
    return (
      <div className="empty-state">
        <div className="icon">🎮</div>
        <p>No hay juegos registrados aún.</p>
        <p style={{ fontSize: '.85rem', marginTop: '.25rem' }}>
          Usa el formulario de arriba para agregar el primero.
        </p>
      </div>
    )
  }

  return (
    <div className="game-grid">
      {juegos.map((j) => (
        <div key={j.id} className="game-card">
          <div className="game-card-header">
            <span className="game-id">#{j.id}</span>
            <span
              className="badge-genero"
              style={{ background: GENERO_COLORS[j.genero] || '#64748b' }}
            >
              {j.genero}
            </span>
          </div>
          <h3 className="game-title">{j.titulo}</h3>
          <div className="game-platform">
            <span className="platform-icon">🖥️</span> {j.plataforma}
          </div>
          <div className="game-actions">
            <button className="btn btn-ghost btn-sm" onClick={() => onEdit(j)}>
              ✏️ Editar
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                if (window.confirm(`¿Eliminar "${j.titulo}"?`)) onDelete(j.id)
              }}
            >
              🗑️ Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
