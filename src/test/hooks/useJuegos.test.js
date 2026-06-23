import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useJuegos } from '../../hooks/useJuegos'
import * as api from '../../api/juegos'

vi.mock('../../api/juegos')

describe('useJuegos — carga inicial', () => {
  beforeEach(() => {
    vi.mocked(api.getJuegos).mockResolvedValue({
      data: [{ id: 1, titulo: 'The Witcher 3', genero: 'RPG', plataforma: 'PC' }]
    })
  })

  it('carga juegos al montar', async () => {
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.juegos).toHaveLength(1)
    expect(result.current.juegos[0].titulo).toBe('The Witcher 3')
  })

  it('maneja error de carga', async () => {
    vi.mocked(api.getJuegos).mockRejectedValue(new Error('fail'))
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.error).toBeTruthy())
  })
})

describe('useJuegos — crear', () => {
  beforeEach(() => {
    vi.mocked(api.getJuegos).mockResolvedValue({ data: [] })
    vi.mocked(api.createJuego).mockResolvedValue({ data: { id: 99 } })
  })

  it('crea un juego exitosamente', async () => {
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    let ok
    await waitFor(async () => {
      ok = await result.current.crear({ titulo: 'Elden Ring', genero: 'RPG', plataforma: 'PS5' })
    })
    expect(ok).toBe(true)
    expect(api.createJuego).toHaveBeenCalled()
  })

  it('maneja error al crear', async () => {
    vi.mocked(api.createJuego).mockRejectedValue(new Error('fail'))
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    let ok
    await waitFor(async () => {
      ok = await result.current.crear({ titulo: 'X', genero: 'Y', plataforma: 'PC' })
    })
    expect(ok).toBe(false)
  })
})

describe('useJuegos — actualizar', () => {
  beforeEach(() => {
    vi.mocked(api.getJuegos).mockResolvedValue({ data: [] })
    vi.mocked(api.updateJuego).mockResolvedValue({ data: { id: 1 } })
  })

  it('actualiza un juego exitosamente', async () => {
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    let ok
    await waitFor(async () => {
      ok = await result.current.actualizar(1, { titulo: 'FIFA 24', genero: 'Deportes', plataforma: 'Xbox' })
    })
    expect(ok).toBe(true)
  })

  it('maneja error al actualizar', async () => {
    vi.mocked(api.updateJuego).mockRejectedValue(new Error('fail'))
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    let ok
    await waitFor(async () => {
      ok = await result.current.actualizar(1, { titulo: 'X', genero: 'Y', plataforma: 'PC' })
    })
    expect(ok).toBe(false)
  })
})

describe('useJuegos — eliminar', () => {
  beforeEach(() => {
    vi.mocked(api.getJuegos).mockResolvedValue({ data: [] })
    vi.mocked(api.deleteJuego).mockResolvedValue({})
  })

  it('elimina un juego', async () => {
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    await waitFor(async () => { await result.current.eliminar(1) })
    expect(api.deleteJuego).toHaveBeenCalledWith(1)
  })

  it('maneja error al eliminar', async () => {
    vi.mocked(api.deleteJuego).mockRejectedValue(new Error('fail'))
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    await waitFor(async () => { await result.current.eliminar(1) })
    await waitFor(() => expect(result.current.error).toBeTruthy())
  })
})

describe('useJuegos — exportar', () => {
  beforeEach(() => {
    vi.mocked(api.getJuegos).mockResolvedValue({ data: [] })
    vi.mocked(api.exportCSV).mockResolvedValue({ data: 'titulo,genero,plataforma' })
  })

  it('exporta CSV', async () => {
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    await waitFor(async () => { await result.current.exportar() })
    expect(api.exportCSV).toHaveBeenCalled()
  })

  it('maneja error al exportar', async () => {
    vi.mocked(api.exportCSV).mockRejectedValue(new Error('fail'))
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    await waitFor(async () => { await result.current.exportar() })
    await waitFor(() => expect(result.current.error).toBeTruthy())
  })
})

describe('useJuegos — importar', () => {
  beforeEach(() => {
    vi.mocked(api.getJuegos).mockResolvedValue({ data: [] })
    vi.mocked(api.importCSV).mockResolvedValue({})
  })

  it('importa CSV exitosamente', async () => {
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    let ok
    await waitFor(async () => {
      ok = await result.current.importar('Elden Ring,RPG,PS5')
    })
    expect(ok).toBe(true)
  })

  it('maneja error al importar', async () => {
    vi.mocked(api.importCSV).mockRejectedValue(new Error('fail'))
    const { result } = renderHook(() => useJuegos())
    await waitFor(() => expect(result.current.loading).toBe(false))
    let ok
    await waitFor(async () => {
      ok = await result.current.importar('bad')
    })
    expect(ok).toBe(false)
  })
})
