import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type Participant = { id: string; name: string; deck: string; created_at: string }

export default function Inscritos() {
  const [list, setList] = useState<Participant[]>([])

  useEffect(() => {
    fetchList()

    const sub = supabase
      .channel('public:participants')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'participants' }, payload => {
        setList(prev => [payload.new, ...prev])
      })
      .subscribe()

    return () => {
      supabase.removeChannel(sub)
    }
  }, [])

  const fetchList = async () => {
    const { data } = await supabase.from('participants').select('*').order('created_at', { ascending: false }).limit(200)
    setList(data as Participant[])
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl mb-4">Inscritos</h2>
      <ul className="space-y-2">
        {list.map(p => (
          <li key={p.id} className="p-3 bg-gray-800 rounded flex justify-between">
            <div>
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-400">{p.deck}</div>
            </div>
            <div className="text-xs text-gray-400">{new Date(p.created_at).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
