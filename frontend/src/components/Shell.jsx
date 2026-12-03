import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AnimalSprite from './AnimalSprite'
import TopBar from './TopBar'

// Marco común de todas las pantallas: dibujos, barra superior y contenido.
export default function Shell() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <AnimalSprite />
      <div className="wrap">
        <TopBar />
        <Outlet />
      </div>
    </>
  )
}
