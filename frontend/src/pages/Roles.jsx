import { useNavigate } from 'react-router-dom'
import { RoleIcon } from '../components/Icons'
import { ROLES, ROLE_KEYS } from '../data/roles'

export default function Roles() {
  const navigate = useNavigate()
  return (
    <section className="panel">
      <button className="back" type="button" onClick={() => navigate('/')}>
        ← Volver
      </button>
      <div className="roles" role="group" aria-label="Elige tu rol">
        {ROLE_KEYS.map((k) => {
          const r = ROLES[k]
          return (
            <button key={k} type="button" className="role" data-role={k} style={{ '--rc': r.color }} onClick={() => navigate(`/acceso/${k}`)}>
              <span className="ico">
                <RoleIcon name={r.icon} />
              </span>
              <span className="txt">
                <span className="name">{r.name}</span>
                <span className="who">{r.who}</span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
