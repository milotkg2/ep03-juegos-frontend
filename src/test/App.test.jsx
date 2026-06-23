import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, afterEach, afterAll, describe, it, expect, vi } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from './mocks/server'
import App from '../App'

global.URL.createObjectURL = vi.fn(() => 'blob:mock-url')
global.URL.revokeObjectURL = vi.fn()

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('App — renderizado inicial', () => {
  it('muestra el título principal', async () => {
    render(<App />)
    expect(screen.getByText(/Gestor de Videojuegos/i)).toBeInTheDocument()
  })

  it('muestra el subtítulo con el stack tecnológico', () => {
    render(<App />)
    expect(screen.getByText(/Spring Boot/i)).toBeInTheDocument()
  })

  it('muestra los juegos después de cargar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByText('The Witcher 3')).toBeInTheDocument())
    expect(screen.getByText('Elden Ring')).toBeInTheDocument()
  })

  it('muestra el contador de juegos en las stats', async () => {
    render(<App />)
    await waitFor(() => {
      const statNums = document.querySelectorAll('.stat-num')
      expect(statNums[0]?.textContent).toBe('3')
    })
  })

  it('muestra el formulario de nuevo juego', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByText(/Nuevo juego/i)).toBeInTheDocument())
  })
})

describe('App — alertas', () => {
  it('muestra alerta de error si la carga falla', async () => {
    server.use(http.get('/ep03', () => HttpResponse.error()))
    render(<App />)
    await waitFor(() =>
      expect(screen.getByText((content) => content.includes('Error al cargar'))).toBeInTheDocument(),
      { timeout: 3000 }
    )
  })
})

describe('App — flujo de creación', () => {
  it('crea un juego y muestra mensaje de éxito', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByLabelText(/título/i)).toBeInTheDocument())

    await userEvent.type(screen.getByLabelText(/título/i), 'Minecraft')
    await userEvent.selectOptions(screen.getByLabelText(/género/i), 'Sandbox')
    await userEvent.selectOptions(screen.getByLabelText(/plataforma/i), 'Multi')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))

    await waitFor(() =>
      expect(screen.getByText(/agregado correctamente/i)).toBeInTheDocument()
    )
  })
})

describe('App — flujo de edición', () => {
  it('activa el modo edición al hacer click en Editar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getAllByText(/Editar/i).length).toBeGreaterThan(0))

    fireEvent.click(screen.getAllByText(/Editar/i)[0])
    await waitFor(() =>
      expect(screen.getByText(/Editar juego/i)).toBeInTheDocument()
    )
  })
})

describe('App — flujo de eliminación', () => {
  it('elimina un juego al confirmar', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<App />)
    await waitFor(() => expect(screen.getAllByText(/Eliminar/i).length).toBeGreaterThan(0))

    fireEvent.click(screen.getAllByText(/Eliminar/i)[0])
    await waitFor(() =>
      expect(screen.getByText(/eliminado/i)).toBeInTheDocument()
    )
    vi.restoreAllMocks()
  })
})
