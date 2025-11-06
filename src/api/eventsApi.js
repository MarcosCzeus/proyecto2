import axios from 'axios'


// REEMPLAZA por tu URL de mockapi (sin barra final)
const BASE = 'https://690cff1aa6d92d83e8502f9b.mockapi.io/api/v1/events'


export const api = axios.create({ baseURL: BASE })


export const fetchEvents = () => api.get('/')
export const fetchEvent = (id) => api.get(`/${id}`)
export const createEvent = (data) => api.post('/', data)
export const updateEvent = (id, data) => api.put(`/${id}`, data)
export const removeEvent = (id) => api.delete(`/${id}`)