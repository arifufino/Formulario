import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import CrearEstudiante from './pages/CrearEstudiante'
import RutaProtegida from './components/RutaProtegida'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/profesor/estudiantes"
          element={
            <RutaProtegida rolRequerido="profesor">
              <CrearEstudiante claseId="reemplazar-luego" />
            </RutaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}