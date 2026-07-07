import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'

function App() {
  const [status, setStatus] = useState('probando...')

  useEffect(() => {
    supabase.from('personajes').select('*').then(({ data, error }) => {
      if (error) setStatus(`Conectado, pero bloqueado por RLS (esperado): ${error.message}`)
      else setStatus(`Conectado. Filas leídas: ${data.length}`)
    })
  }, [])

  return <p>{status}</p>
}

export default App