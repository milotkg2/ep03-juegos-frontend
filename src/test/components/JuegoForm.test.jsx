import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import JuegoForm from '../../components/JuegoForm'

describe('JuegoForm', () => {
  const onSubmit = vi.fn().mockResolvedValue(true)
  const onCancel = vi.fn()

  it('muestra formulario de nuevo juego', () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Nuevo juego/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/título/i)).toHaveValue('')
  })

  it('envía datos al crear', async () => {
    render(<JuegoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/título/i), 'Minecraft')
    await userEvent.selectOptions(screen.getByLabelText(/género/i), 'Sandbox')
    await userEvent.selectOptions(screen.getByLabelText(/plataforma/i), 'Multi')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        titulo: 'Minecraft', genero: 'Sandbox', plataforma: 'Multi'
      })
    })
  })

  it('muestra modo edición con datos precargados', () => {
    const juego = { id: 1, titulo: 'FIFA 24', genero: 'Deportes', plataforma: 'Xbox' }
    render(<JuegoForm editing={juego} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Editar juego/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/título/i)).toHaveValue('FIFA 24')
    expect(screen.getByText(/Cancelar/i)).toBeInTheDocument()
  })
})
