import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import JuegoTable from '../../components/JuegoTable'

const JUEGOS = [
  { id: 1, titulo: 'The Witcher 3', genero: 'RPG', plataforma: 'PC' },
  { id: 2, titulo: 'Elden Ring', genero: 'RPG', plataforma: 'PS5' },
]

describe('JuegoTable', () => {
  const onEdit = vi.fn()
  const onDelete = vi.fn()

  it('muestra estado vacío sin juegos', () => {
    render(<JuegoTable juegos={[]} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText(/No hay juegos registrados/i)).toBeInTheDocument()
  })

  it('renderiza tarjetas de juegos', () => {
    render(<JuegoTable juegos={JUEGOS} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('The Witcher 3')).toBeInTheDocument()
    expect(screen.getByText('Elden Ring')).toBeInTheDocument()
    expect(screen.getByText('PC')).toBeInTheDocument()
  })

  it('llama onEdit al hacer click en Editar', () => {
    render(<JuegoTable juegos={JUEGOS} onEdit={onEdit} onDelete={onDelete} />)
    fireEvent.click(screen.getAllByText(/Editar/i)[0])
    expect(onEdit).toHaveBeenCalledWith(JUEGOS[0])
  })

  it('llama onDelete al confirmar eliminación', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<JuegoTable juegos={JUEGOS} onEdit={onEdit} onDelete={onDelete} />)
    fireEvent.click(screen.getAllByText(/Eliminar/i)[0])
    expect(onDelete).toHaveBeenCalledWith(1)
    vi.restoreAllMocks()
  })
})
