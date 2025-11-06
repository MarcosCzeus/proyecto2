import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '../api/eventsApi'

export function useEvents() {
  const qc = useQueryClient()

  // ✅ Lista de eventos
  const listQuery = useQuery({
    queryKey: ['events'],
    queryFn: async () => {
      const res = await api.fetchEvents()
      return res.data
    },
  })

  // ✅ Evento individual
  const getEvent = (id) =>
    useQuery({
      queryKey: ['event', id],
      queryFn: async () => {
        const res = await api.fetchEvent(id)
        return res.data
      },
      enabled: !!id, // solo ejecuta si hay id
    })

  // ✅ Crear evento
  const createMutation = useMutation({
    mutationFn: (data) => api.createEvent(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['events'] }),
  })

  // ✅ Actualizar evento
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => api.updateEvent(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['events'] }),
  })

  // ✅ Eliminar evento
  const deleteMutation = useMutation({
    mutationFn: (id) => api.removeEvent(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['events'] }),
  })

  return {
    listQuery,
    getEvent,
    createMutation,
    updateMutation,
    deleteMutation,
  }
}
