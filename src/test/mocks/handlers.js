import { http, HttpResponse } from 'msw'

const JUEGOS = [
  { id: 1, titulo: 'The Witcher 3', genero: 'RPG',      plataforma: 'PC'    },
  { id: 2, titulo: 'Elden Ring',    genero: 'RPG',      plataforma: 'PS5'   },
  { id: 3, titulo: 'FIFA 24',       genero: 'Deportes', plataforma: 'Xbox'  },
]

export const handlers = [
  http.get('/ep03', () => HttpResponse.json(JUEGOS)),

  http.post('/ep03', async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json({ id: 99, ...body })
  }),

  http.put('/ep03/:id', async ({ request, params }) => {
    const body = await request.json()
    return HttpResponse.json({ id: Number(params.id), ...body })
  }),

  http.delete('/ep03/:id', () => HttpResponse.json(null, { status: 200 })),

  http.get('/ep03/export', () =>
    HttpResponse.text('The Witcher 3,RPG,PC\nElden Ring,RPG,PS5')
  ),

  http.post('/ep03/import', () => HttpResponse.json(null, { status: 200 })),
]
