import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo.jpg'
import { useAuth } from '../context/AuthContext'
import { ROLES } from '../data/roles'
import { useTheme } from './useTheme'

export default function TopBar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()

  const goHome = () => navigate(user ? ROLES[user.role].home : '/')
  const exit = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="topbar">
      <button className="brand" type="button" onClick={goHome} aria-label="Ir al inicio">
        <img src={logo} alt="Logo Aprende conmigo LSECU" />
        <b>Aprende conmigo LSECU</b>
      </button>
      <div className="topbar-right">
        {user && <span className="userchip">{user.name}</span>}
        {user && (
          <button className="pillbtn" type="button" onClick={exit}>
            Salir
          </button>
        )}
        <button className="pillbtn" type="button" onClick={toggle}>
          {dark ? 'Modo claro' : 'Modo oscuro'}
        </button>
      </div>
    </header>
  )
}
