import { useState } from 'react'

export default function CsvPanel({ onExport, onImport }) {
  const [csvText, setCsvText] = useState('')
  const [open, setOpen]       = useState(false)

  const handleImport = async () => {
    if (!csvText.trim()) return
    const ok = await onImport(csvText.trim())
    if (ok) setCsvText('')
  }

  return (
    <div className="card">
      <div className="card-title card-title-row">
        <span>📄 Importar / Exportar CSV</span>
        <button className="btn btn-ghost btn-sm" onClick={() => setOpen(o => !o)}>
          {open ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>

      {open && (
        <>
          <p className="csv-hint">
            Formato CSV: <code>titulo,genero,plataforma</code> — una fila por línea, sin encabezado.
          </p>

          <textarea
            value={csvText}
            onChange={e => setCsvText(e.target.value)}
            placeholder={"Elden Ring,RPG,PS5\nFIFA 24,Deportes,Xbox\nMinecraft,Sandbox,Multi"}
            rows={5}
            className="csv-textarea"
          />

          <div className="btn-actions">
            <button className="btn btn-primary" onClick={handleImport} disabled={!csvText.trim()}>
              ⬆️ Importar
            </button>
            <button className="btn btn-ghost" onClick={onExport}>
              ⬇️ Exportar todos
            </button>
          </div>
        </>
      )}
    </div>
  )
}
