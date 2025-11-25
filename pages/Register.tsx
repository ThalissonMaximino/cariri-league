import React from 'react'
import { useForm } from 'react-hook-form'
import { supabase } from '../lib/supabase'

type Form = {
  name: string
  whatsapp?: string
  email?: string
  deck: string
}

export default function Register() {
  const { register, handleSubmit, reset } = useForm<Form>()

  const onSubmit = async (data: Form) => {
    const { error } = await supabase.from('participants').insert([data])
    if (error) return alert('Erro ao cadastrar: ' + error.message)
    reset()
    alert('Inscrito com sucesso!')
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl mb-4">Pré-cadastro — CARIRI LEAGUE</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register('name', { required: true })} placeholder="Nome" className="w-full p-2 rounded bg-gray-800" />
        <input {...register('whatsapp')} placeholder="WhatsApp" className="w-full p-2 rounded bg-gray-800" />
        <input {...register('email')} placeholder="Email (opcional)" className="w-full p-2 rounded bg-gray-800" />
        <input {...register('deck')} placeholder="Deck (ex: Pikachu V)" className="w-full p-2 rounded bg-gray-800" />
        <button className="px-4 py-2 bg-indigo-600 rounded">Enviar</button>
      </form>
    </div>
  )
}
