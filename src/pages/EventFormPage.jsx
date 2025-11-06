import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EventForm from '../components/EventForm'
import { useEvents } from '../hooks/useEvents'

export default function EventFormPage(){
  const { id } = useParams()
  const navigate = useNavigate()
  const { createMutation, updateMutation, getEvent } = useEvents()

  const editing = !!id
  const eventQuery = getEvent(id)
  const initial = editing ? eventQuery.data : null

  const handleCreate = async (data) => {
    await createMutation.mutateAsync(data)
    navigate('/')
  }

  const handleUpdate = async (data) => {
    await updateMutation.mutateAsync({ id, data })
    navigate('/')
  }

  if (editing && eventQuery.isLoading) return <p className="text-center">Cargando evento...</p>

  return (
    <div className="container-max mx-auto">
      <h2 className="text-xl font-semibold mb-4">{editing ? 'Editar Evento' : 'Agregar Evento'}</h2>
      <EventForm
        initialData={initial}
        onSubmit={editing ? handleUpdate : handleCreate}
        submitting={createMutation.isLoading || updateMutation.isLoading}
      />
    </div>
  )
}
