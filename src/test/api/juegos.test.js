import { describe, it, expect, vi } from 'vitest'

const mockApi = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
}))

vi.mock('axios', () => ({
  default: { create: () => mockApi }
}))

import { getJuegos, createJuego, updateJuego, deleteJuego, exportCSV, importCSV } from '../../api/juegos'

describe('api/juegos', () => {
  it('getJuegos', async () => {
    mockApi.get.mockResolvedValue({ data: [{ id: 1, titulo: 'Test', genero: 'RPG', plataforma: 'PC' }] })
    const { data } = await getJuegos()
    expect(mockApi.get).toHaveBeenCalledWith('')
    expect(data[0].titulo).toBe('Test')
  })

  it('createJuego', async () => {
    mockApi.post.mockResolvedValue({ data: { id: 2 } })
    await createJuego({ titulo: 'A', genero: 'B', plataforma: 'C' })
    expect(mockApi.post).toHaveBeenCalledWith('', { titulo: 'A', genero: 'B', plataforma: 'C' })
  })

  it('updateJuego', async () => {
    mockApi.put.mockResolvedValue({ data: { id: 1 } })
    await updateJuego(1, { titulo: 'A', genero: 'B', plataforma: 'C' })
    expect(mockApi.put).toHaveBeenCalledWith('/1', { titulo: 'A', genero: 'B', plataforma: 'C' })
  })

  it('deleteJuego', async () => {
    mockApi.delete.mockResolvedValue({})
    await deleteJuego(3)
    expect(mockApi.delete).toHaveBeenCalledWith('/3')
  })

  it('exportCSV', async () => {
    mockApi.get.mockResolvedValue({ data: 'titulo,genero,plataforma' })
    const { data } = await exportCSV()
    expect(mockApi.get).toHaveBeenCalledWith('/export', { responseType: 'text' })
    expect(data).toContain('titulo')
  })

  it('importCSV', async () => {
    mockApi.post.mockResolvedValue({})
    await importCSV('Elden Ring,RPG,PS5')
    expect(mockApi.post).toHaveBeenCalledWith('/import', 'Elden Ring,RPG,PS5', {
      headers: { 'Content-Type': 'text/plain' }
    })
  })
})
