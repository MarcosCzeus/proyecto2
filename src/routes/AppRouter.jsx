import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import EventList from '../pages/EventList'
import EventDetail from '../pages/EventDetail.jsx'
import EventFormPage from '../pages/EventFormPage'
import Navbar from '../components/Navbar'


export default function AppRouter() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <main className="p-4">
                    <Routes>
                        <Route path="/" element={<EventList />} />
                        <Route path="/event/:id" element={<EventDetail />} />
                        <Route path="/add" element={<EventFormPage />} />
                        <Route path="/edit/:id" element={<EventFormPage />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    )
}