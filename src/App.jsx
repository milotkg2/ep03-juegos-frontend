import { useState } from 'react'
import { useJuegos } from './hooks/useJuegos'
import JuegoForm  from './components/JuegoForm'
import JuegoTable from './components/JuegoTable'
import CsvPanel   from './components/CsvPanel'

export default function App() {
  const {
    juegos, loading, error, success,
    crear, actualizar, eliminar, exportar, importar
  } = useJuegos()

  const [editing, setEditing] = useState(null)

  const handleSubmit = async (form) => {
    if (editing) {
      const ok = await actualizar(editing.id, form)
      if (ok) setEditing(null)
      return ok
    }
    return crear(form)
  }

  const generosUnicos = new Set(juegos.map(j => j.genero)).size
  const plataformasUnicas = new Set(juegos.map(j => j.plataforma)).size

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-glow" />
        <h1>🎮 Gestor de Videojuegos</h1>
        <p>Catálogo CRUD — Spring Boot + PostgreSQL + React</p>
      </header>

      {error   && <div className="alert alert-error">⚠️ {error}</div>}
      {success && <div className="alert alert-success">✅ {success}</div>}

      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-num">{juegos.length}</div>
          <div className="stat-label">Total juegos</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{generosUnicos}</div>
          <div className="stat-label">Géneros</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{plataformasUnicas}</div>
          <div className="stat-label">Plataformas</div>
        </div>
      </div>

      <JuegoForm
        editing={editing}
        onSubmit={handleSubmit}
        onCancel={() => setEditing(null)}
      />

      <CsvPanel onExport={exportar} onImport={importar} />

      <div className="card">
        <div className="card-title">
          📋 Catálogo de juegos
          {loading && (
            <span className="loading-label">Cargando...</span>
          )}
        </div>

        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : (
          <JuegoTable
            juegos={juegos}
            onEdit={setEditing}
            onDelete={eliminar}
          />
        )}
      </div>

      <footer className="app-footer">
        API: <code>/ep03</code>
      </footer>
    </div>
  )
}
