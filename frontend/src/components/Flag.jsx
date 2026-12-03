// Bandera de Ecuador con una versión simplificada del escudo.
export default function Flag() {
  return (
    <svg className="flag" viewBox="0 0 60 40" role="img" aria-label="Bandera de Ecuador con su escudo">
      <defs>
        <clipPath id="escClip">
          <ellipse cx="30" cy="22" rx="6.4" ry="8.4" />
        </clipPath>
      </defs>
      <rect width="60" height="20" fill="#FFD100" />
      <rect y="20" width="60" height="10" fill="#0B4FA8" />
      <rect y="30" width="60" height="10" fill="#D52B1E" />
      <g transform="rotate(-16 24 20)">
        <rect x="19" y="10" width="8" height="2.6" fill="#FFD100" />
        <rect x="19" y="12.6" width="8" height="1.4" fill="#0B4FA8" />
        <rect x="19" y="14" width="8" height="1.4" fill="#D52B1E" />
        <rect x="18.4" y="10" width=".7" height="16" fill="#7A5C2E" />
      </g>
      <g transform="rotate(16 36 20)">
        <rect x="33" y="10" width="8" height="2.6" fill="#FFD100" />
        <rect x="33" y="12.6" width="8" height="1.4" fill="#0B4FA8" />
        <rect x="33" y="14" width="8" height="1.4" fill="#D52B1E" />
        <rect x="40.9" y="10" width=".7" height="16" fill="#7A5C2E" />
      </g>
      <ellipse cx="30" cy="22" rx="7.6" ry="9.6" fill="#C99A2E" />
      <g clipPath="url(#escClip)">
        <rect x="22" y="12" width="16" height="19" fill="#9ED3F2" />
        <circle cx="30" cy="16.5" r="2.6" fill="#FFD100" />
        <polygon points="23,25 30,16.5 37,25" fill="#EEF0F6" />
        <polygon points="30,16.5 37,25 31,25" fill="#C5C9DA" />
        <rect x="22" y="23.5" width="16" height="3" fill="#5FA35B" />
        <path d="M22 26.5 Q26 24.5 30 26.5 T38 26.5 V31 H22 Z" fill="#2F7FD0" />
        <path d="M27 27.8 h6 l-1 1.6 h-4 z" fill="#7A4B22" />
        <rect x="29.8" y="25" width=".7" height="2.8" fill="#7A4B22" />
      </g>
      <path d="M28.5 12 C25 8.5 20 8.5 16.5 10.5 C20.5 10.5 23 11.8 25.5 14 Z" fill="#4A3426" />
      <path d="M31.5 12 C35 8.5 40 8.5 43.5 10.5 C39.5 10.5 37 11.8 34.5 14 Z" fill="#4A3426" />
      <ellipse cx="30" cy="11.8" rx="1.8" ry="2.7" fill="#4A3426" />
      <circle cx="30" cy="8.8" r="1.2" fill="#4A3426" />
      <rect x="28.4" y="9.9" width="3.2" height=".8" fill="#fff" />
    </svg>
  )
}
