import React, { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Admin() {
  const [email, setEmail] = useState('')

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) return alert(error.message)
    alert('Email enviado para login (magic link)')
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Admin — CARIRI LEAGUE</h2>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email do organizador" className="w-full p-2 rounded bg-gray-800" />
      <button onClick={signIn} className="mt-3 px-4 py-2 bg-indigo-600 rounded">Enviar link de login</button>
      <p className="text-sm text-gray-400 mt-2">Após login você terá acesso às telas de eventos e resultados.</p>
    </div>
  )
}
