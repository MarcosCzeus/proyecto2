import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEvents } from '../hooks/useEvents'

export default function EventDetail(){
  const { id } = useParams()
  const navigate = useNavigate()
  const { getEvent, deleteMutation } = useEvents()
  const query = getEvent(id)
  const event = query.data

  const handleDelete = async () => {
    if (!confirm('¿Eliminar este evento?')) return
    deleteMutation.mutate(id, { onSuccess: () => navigate('/') })
  }

  if (query.isLoading) return <p className="text-center">Cargando...</p>
  if (query.isError) return <p className="text-center text-red-600">Error al cargar</p>

  return (
    <div className="container-max mx-auto bg-white p-6 rounded shadow">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">{event.title}</h1>
          <p className="text-sm text-gray-500">{event.date}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate(`/edit/${id}`)} className="px-3 py-1 border rounded">Editar</button>
          <button onClick={handleDelete} className="px-3 py-1 bg-red-600 text-white rounded">Eliminar</button>
        </div>
      </div>

      <hr className="my-4" />

      <div>
        <p>{event.description || 'Sin descripción'}</p>
      </div>
    </div>
  )
}
