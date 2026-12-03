import { Navigate, Route, Routes } from 'react-router-dom'
import Protected from './components/Protected'
import Shell from './components/Shell'
import Access from './pages/Access'
import Roles from './pages/Roles'
import Welcome from './pages/Welcome'
import AdminHome from './pages/admin/AdminHome'
import FamilyHome from './pages/family/FamilyHome'
import Game from './pages/student/Game'
import Lesson from './pages/student/Lesson'
import StudentHome from './pages/student/StudentHome'
import TeacherHome from './pages/teacher/TeacherHome'

// Mapa de pantallas. Cada rol solo puede entrar a las suyas (ver components/Protected.jsx).
export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<Welcome />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/acceso/:rol" element={<Access />} />

        <Route path="/estudiante" element={<Protected role="estudiante"><StudentHome /></Protected>} />
        <Route path="/estudiante/:leccion" element={<Protected role="estudiante"><Lesson /></Protected>} />
        <Route path="/estudiante/:leccion/jugar" element={<Protected role="estudiante"><Game /></Protected>} />
        <Route path="/familia" element={<Protected role="familia"><FamilyHome /></Protected>} />
        <Route path="/docente" element={<Protected role="docente"><TeacherHome /></Protected>} />
        <Route path="/admin" element={<Protected role="admin"><AdminHome /></Protected>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
