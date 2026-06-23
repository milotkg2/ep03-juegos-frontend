import { useState, useEffect } from 'react'

const EMPTY = { titulo: '', genero: '', plataforma: '' }

const GENEROS = ['RPG', 'Acción', 'Aventura', 'Deportes', 'Indie', 'Sandbox', 'Estrategia']
const PLATAFORMAS = ['PC', 'PS5', 'Xbox', 'Switch', 'Multi']

export default function JuegoForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm(
      editing
        ? { titulo: editing.titulo, genero: editing.genero, plataforma: editing.plataforma }
        : EMPTY
    )
  }, [editing])

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.titulo.trim() || !form.genero.trim() || !form.plataforma.trim()) return
    const ok = await onSubmit(form)
    if (ok && !editing) setForm(EMPTY)
  }

  return (
    <div className="card">
      <div className="card-title">
        {editing ? '✏️ Editar juego' : '🎮 Nuevo juego'}
      </div>
      <form onSubmit={submit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="titulo">Título</label>
            <input
              id="titulo" name="titulo" value={form.titulo}
              onChange={handle} placeholder="Ej: Elden Ring"
              required autoComplete="off"
            />
          </div>
          <div className="form-group">
            <label htmlFor="genero">Género</label>
            <select id="genero" name="genero" value={form.genero} onChange={handle} required>
              <option value="">Seleccionar...</option>
              {GENEROS.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="plataforma">Plataforma</label>
            <select id="plataforma" name="plataforma" value={form.plataforma} onChange={handle} required>
              <option value="">Seleccionar...</option>
              {PLATAFORMAS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="btn-actions">
          <button type="submit" className="btn btn-primary">
            {editing ? 'Guardar cambios' : 'Agregar juego'}
          </button>
          {editing && (
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
