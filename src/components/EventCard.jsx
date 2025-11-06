import React from 'react'
import { Link, useNavigate } from 'react-router-dom'


export default function EventCard({ event, onDelete }){
const navigate = useNavigate()
return (
<div className="bg-white rounded shadow p-4 flex flex-col justify-between">
<div>
<h3 className="font-semibold text-lg">{event.title}</h3>
<p className="text-sm text-gray-500">{event.date}</p>
<p className="mt-2 text-sm">{event.description?.slice(0, 120) || 'Sin descripción'}</p>
</div>


<div className="mt-4 flex gap-2">
<Link to={`/event/${event.id}`} className="text-sm px-2 py-1 border rounded">Ver</Link>
<button onClick={() => navigate(`/edit/${event.id}`)} className="text-sm px-2 py-1 border rounded">Editar</button>
<button onClick={() => onDelete && onDelete(event.id)} className="text-sm px-2 py-1 bg-red-600 text-white rounded">Eliminar</button>
</div>
</div>
)
}