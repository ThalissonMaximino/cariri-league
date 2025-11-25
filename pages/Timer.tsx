import React, { useState, useEffect } from 'react'

export default function Timer() {
  const [seconds, setSeconds] = useState(1500) // 25min default
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [running])

  const mm = Math.floor(seconds / 60)
  const ss = seconds % 60

  return (
    <div className="max-w-md mx-auto text-center">
      <h2 className="text-2xl mb-4">Timer — Round</h2>
      <div className="text-6xl font-mono mb-6">{String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}</div>
      <div className="space-x-2">
        <button className="px-4 py-2 bg-green-600 rounded" onClick={() => setRunning(true)}>Start</button>
        <button className="px-4 py-2 bg-yellow-600 rounded" onClick={() => setRunning(false)}>Pause</button>
        <button className="px-4 py-2 bg-red-600 rounded" onClick={() => { setRunning(false); setSeconds(1500) }}>Reset</button>
      </div>
    </div>
  )
}
