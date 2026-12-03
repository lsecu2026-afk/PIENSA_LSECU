import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo.jpg'
import Animal from '../components/Animal'
import Band from '../components/Band'
import ContactBar from '../components/ContactBar'
import Flag from '../components/Flag'
import { ArrowIcon } from '../components/Icons'

export default function Welcome() {
  const navigate = useNavigate()
  const goLogin = () => navigate('/roles')

  return (
    <>
      <main className="home">
        <section>
          <span className="eyebrow">
            <Flag />
            Lengua de Señas Ecuatoriana
          </span>
          <h1>¡Bienvenido! Aprende con las manos y con una sonrisa</h1>
          <p className="lead">
            Aquí practicas el abecedario, los colores y los animales en señas, jugando y a tu ritmo. Tu cámara te ayuda a saber si tu
            seña va muy bien.
          </p>
          <div className="learn">
            <button type="button" className="pill" onClick={goLogin} title="Toca para iniciar sesión">
              <i style={{ background: 'var(--pa-lav)' }}>A</i>Abecedario
            </button>
            <button type="button" className="pill" onClick={goLogin} title="Toca para iniciar sesión">
              <i style={{ background: 'conic-gradient(var(--pa-pink),var(--pa-yellow),var(--pa-mint),var(--pa-aqua),var(--pa-lav),var(--pa-pink))' }} />
              Colores
            </button>
            <button type="button" className="pill" onClick={goLogin} title="Toca para iniciar sesión">
              <i style={{ background: 'var(--pa-peach)' }}>
                <Animal name="cat" className="mini" />
              </i>
              Animales
            </button>
          </div>
          <button className="cta" type="button" onClick={goLogin}>
            Iniciar sesión
            <ArrowIcon />
          </button>
          <p className="cta-note">¿Es tu primera vez? Toca el botón, elige quién eres y crea tu cuenta.</p>
        </section>

        <div className="stage" aria-hidden="true">
          <div className="disc">
            <img src={logo} alt="" />
          </div>
          <span className="tile t1">A</span>
          <span className="tile t2">B</span>
          <span className="tile t3">C</span>
          <Animal name="cat" className="pet p1" />
          <Animal name="bunny" className="pet p2" />
          <Animal name="chick" className="pet p3" />
          <Animal name="lion" className="pet p4" />
          <Animal name="dog" className="pet p5" />
          <svg className="spark k1" viewBox="0 0 40 40">
            <path d="M20 2c1.5 9 4 14 18 18-14 4-16.5 9-18 18-1.5-9-4-14-18-18 14-4 16.5-9 18-18z" fill="var(--yellow)" />
          </svg>
          <svg className="spark k2" viewBox="0 0 40 40">
            <path d="M20 2c1.5 9 4 14 18 18-14 4-16.5 9-18 18-1.5-9-4-14-18-18 14-4 16.5-9 18-18z" fill="var(--green)" />
          </svg>
        </div>
      </main>
      <Band />
      <ContactBar />
    </>
  )
}
