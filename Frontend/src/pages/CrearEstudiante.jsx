import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function CrearEstudiante({ claseId }) {
  const [nombre, setNombre] = useState('')
  const [username, setUsername] = useState('')
  const [resultado, setResultado] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    const { data: { session } } = await supabase.auth.getSession()

    const res = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/crear-estudiante`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ nombre, username, clase_id: claseId }),
      }
    )
    const data = await res.json()
    setResultado(data) // { username, password } -- muéstralo una sola vez
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Nombre del estudiante" />
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Usuario" />
      <button type="submit">Crear estudiante</button>
      {resultado && (
        <p>Usuario: {resultado.username} — Contraseña: {resultado.password} (guárdala, no se vuelve a mostrar)</p>
      )}
    </form>
  )
}