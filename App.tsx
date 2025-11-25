import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Register from './pages/Register'
import Inscritos from './pages/Inscritos'
import Timer from './pages/Timer'
import Admin from './pages/Admin/Admin'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <header className="p-4 border-b border-gray-800">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">CARIRI LEAGUE</h1>
          <nav className="space-x-4">
            <Link to="/register">Inscrição</Link>
            <Link to="/inscritos">Inscritos</Link>
            <Link to="/timer">Timer</Link>
            <Link to="/admin">Admin</Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/register" element={<Register />} />
          <Route path="/inscritos" element={<Inscritos />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="/admin/*" element={<Admin />} />
        </Routes>
      </main>
    </div>
  )
}
