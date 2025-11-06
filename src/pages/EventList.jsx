import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEvents } from '../hooks/useEvents'
import EventCard from '../components/EventCard'

export default function EventList(){
  const { listQuery, deleteMutation } = useEvents()
  const { data: events = [], isLoading, isError } = listQuery
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este evento?')) return
    deleteMutation.mutate(id)
  }

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return events
    return events.filter(ev =>
      (ev.title || '').toLowerCase().includes(s) ||
      (ev.description || '').toLowerCase().includes(s)
    )
  }, [events, q])

  if (isLoading) return <p className="text-center">Cargando eventos...</p>
  if (isError) return <p className="text-center text-red-600">Error al cargar eventos</p>

  return (
    <div className="container-max mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Buscar eventos..."
          className="border p-2 rounded w-full sm:w-1/2"
        />
        <div className="flex gap-2">
          <button onClick={() => navigate('/add')} className="bg-blue-600 text-white px-3 py-2 rounded">+ Agregar</button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center">No hay eventos.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(ev => (
            <EventCard key={ev.id} event={ev} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
