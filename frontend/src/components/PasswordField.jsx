import { useState } from 'react'

export default function PasswordField({ id, label = 'Contraseña', value, onChange, placeholder, autoComplete }) {
  const [show, setShow] = useState(false)
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="pw">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        <button type="button" onClick={() => setShow((s) => !s)}>
          {show ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>
    </div>
  )
}
