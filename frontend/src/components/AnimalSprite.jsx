// Dibujos de los animalitos. Se declaran una sola vez y luego se usan con <Animal name="cat" />.
export default function AnimalSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <symbol id="p-cat" viewBox="0 0 100 100">
        <polygon points="20,44 24,12 46,30" fill="var(--c1)" />
        <polygon points="80,44 76,12 54,30" fill="var(--c1)" />
        <polygon points="26,34 28,20 38,30" fill="var(--c2)" />
        <polygon points="74,34 72,20 62,30" fill="var(--c2)" />
        <circle cx="50" cy="58" r="32" fill="var(--c1)" />
        <circle cx="38" cy="54" r="4" fill="#3A2A5C" />
        <circle cx="62" cy="54" r="4" fill="#3A2A5C" />
        <circle cx="39.5" cy="52.5" r="1.3" fill="#fff" />
        <circle cx="63.5" cy="52.5" r="1.3" fill="#fff" />
        <ellipse cx="29" cy="66" rx="6" ry="4" fill="#FF8FB1" opacity=".55" />
        <ellipse cx="71" cy="66" rx="6" ry="4" fill="#FF8FB1" opacity=".55" />
        <path d="M46 63 L54 63 L50 68 Z" fill="#F2739B" />
        <path d="M50 68 Q44 76 38 72 M50 68 Q56 76 62 72" stroke="#3A2A5C" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M16 60 L28 62 M16 68 L28 66 M84 60 L72 62 M84 68 L72 66" stroke="#3A2A5C" strokeWidth="1.8" strokeLinecap="round" opacity=".45" />
      </symbol>

      <symbol id="p-bunny" viewBox="0 0 100 100">
        <ellipse cx="36" cy="26" rx="10" ry="24" fill="var(--c1)" />
        <ellipse cx="64" cy="26" rx="10" ry="24" fill="var(--c1)" />
        <ellipse cx="36" cy="28" rx="5" ry="16" fill="var(--c2)" />
        <ellipse cx="64" cy="28" rx="5" ry="16" fill="var(--c2)" />
        <circle cx="50" cy="64" r="30" fill="var(--c1)" />
        <circle cx="39" cy="60" r="4" fill="#3A2A5C" />
        <circle cx="61" cy="60" r="4" fill="#3A2A5C" />
        <circle cx="40.5" cy="58.5" r="1.3" fill="#fff" />
        <circle cx="62.5" cy="58.5" r="1.3" fill="#fff" />
        <ellipse cx="31" cy="70" rx="6" ry="4" fill="#FF8FB1" opacity=".55" />
        <ellipse cx="69" cy="70" rx="6" ry="4" fill="#FF8FB1" opacity=".55" />
        <ellipse cx="50" cy="67" rx="4" ry="3" fill="#F2739B" />
        <path d="M50 70 V74 M50 74 Q45 79 41 75 M50 74 Q55 79 59 75" stroke="#3A2A5C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </symbol>

      <symbol id="p-chick" viewBox="0 0 100 100">
        <path d="M44 26 Q42 10 49 14 Q52 4 56 26 Z" fill="var(--c1)" />
        <ellipse cx="20" cy="62" rx="8" ry="14" fill="var(--c2)" transform="rotate(-15 20 62)" />
        <ellipse cx="80" cy="62" rx="8" ry="14" fill="var(--c2)" transform="rotate(15 80 62)" />
        <path d="M40 90 V96 M60 90 V96" stroke="#FFB86B" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="58" r="33" fill="var(--c1)" />
        <circle cx="39" cy="52" r="4" fill="#3A2A5C" />
        <circle cx="61" cy="52" r="4" fill="#3A2A5C" />
        <circle cx="40.5" cy="50.5" r="1.3" fill="#fff" />
        <circle cx="62.5" cy="50.5" r="1.3" fill="#fff" />
        <path d="M43 61 L57 61 L50 71 Z" fill="#FFB86B" />
        <ellipse cx="30" cy="64" rx="6" ry="4" fill="#FF8FB1" opacity=".55" />
        <ellipse cx="70" cy="64" rx="6" ry="4" fill="#FF8FB1" opacity=".55" />
      </symbol>

      <symbol id="p-fish" viewBox="0 0 100 100">
        <polygon points="68,50 96,30 96,70" fill="var(--c2)" />
        <ellipse cx="44" cy="50" rx="34" ry="24" fill="var(--c1)" />
        <path d="M38 28 Q50 12 62 28 Z" fill="var(--c2)" />
        <path d="M34 66 Q42 80 56 68 Z" fill="var(--c2)" />
        <circle cx="27" cy="44" r="4.5" fill="#3A2A5C" />
        <circle cx="28.5" cy="42.5" r="1.5" fill="#fff" />
        <path d="M18 56 Q24 61 31 56" stroke="#3A2A5C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M52 40 Q58 50 52 60 M62 42 Q68 50 62 58" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity=".7" />
      </symbol>

      <symbol id="p-turtle" viewBox="0 0 100 100">
        <rect x="24" y="64" width="13" height="18" rx="6.5" fill="var(--c2)" />
        <rect x="58" y="64" width="13" height="18" rx="6.5" fill="var(--c2)" />
        <circle cx="85" cy="56" r="11" fill="var(--c2)" />
        <path d="M12 70 A38 36 0 0 1 88 70 Z" fill="var(--c1)" />
        <path d="M50 36 V70 M28 70 Q32 52 50 50 Q68 52 72 70" stroke="#fff" strokeWidth="2.6" fill="none" opacity=".75" strokeLinecap="round" />
        <circle cx="88" cy="53" r="2.6" fill="#3A2A5C" />
        <path d="M84 62 Q88 65 92 62" stroke="#3A2A5C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </symbol>

      <symbol id="p-butterfly" viewBox="0 0 100 100">
        <ellipse cx="30" cy="38" rx="22" ry="20" fill="var(--c1)" transform="rotate(-20 30 38)" />
        <ellipse cx="70" cy="38" rx="22" ry="20" fill="var(--c1)" transform="rotate(20 70 38)" />
        <ellipse cx="34" cy="68" rx="15" ry="14" fill="var(--c2)" transform="rotate(20 34 68)" />
        <ellipse cx="66" cy="68" rx="15" ry="14" fill="var(--c2)" transform="rotate(-20 66 68)" />
        <circle cx="28" cy="38" r="6" fill="#fff" opacity=".6" />
        <circle cx="72" cy="38" r="6" fill="#fff" opacity=".6" />
        <rect x="46" y="28" width="8" height="52" rx="4" fill="#6A5A8C" />
        <path d="M48 28 Q42 14 36 12 M52 28 Q58 14 64 12" stroke="#6A5A8C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </symbol>

      <symbol id="p-cow" viewBox="0 0 100 100">
        <polygon points="30,24 26,8 38,20" fill="#FFE8B0" />
        <polygon points="70,24 74,8 62,20" fill="#FFE8B0" />
        <ellipse cx="14" cy="42" rx="12" ry="7" fill="var(--c2)" transform="rotate(-25 14 42)" />
        <ellipse cx="86" cy="42" rx="12" ry="7" fill="var(--c2)" transform="rotate(25 86 42)" />
        <ellipse cx="50" cy="52" rx="31" ry="34" fill="var(--c1)" stroke="#D6CCF2" strokeWidth="2" />
        <path d="M26 40 Q28 22 44 24 Q40 38 26 40 Z" fill="var(--c2)" />
        <ellipse cx="63" cy="50" rx="10" ry="9" fill="var(--c2)" />
        <circle cx="38" cy="50" r="4" fill="#3A2A5C" />
        <circle cx="62" cy="50" r="4" fill="#3A2A5C" />
        <circle cx="39.5" cy="48.5" r="1.3" fill="#fff" />
        <circle cx="63.5" cy="48.5" r="1.3" fill="#fff" />
        <ellipse cx="50" cy="76" rx="21" ry="14" fill="#FFC8DD" />
        <ellipse cx="42" cy="76" rx="2.8" ry="3.6" fill="#E27AA0" />
        <ellipse cx="58" cy="76" rx="2.8" ry="3.6" fill="#E27AA0" />
        <path d="M44 85 Q50 89 56 85" stroke="#3A2A5C" strokeWidth="2" fill="none" strokeLinecap="round" />
      </symbol>

      <symbol id="p-dog" viewBox="0 0 100 100">
        <ellipse cx="17" cy="52" rx="12" ry="24" fill="var(--c2)" transform="rotate(12 17 52)" />
        <ellipse cx="83" cy="52" rx="12" ry="24" fill="var(--c2)" transform="rotate(-12 83 52)" />
        <circle cx="50" cy="52" r="31" fill="var(--c1)" />
        <ellipse cx="50" cy="68" rx="17" ry="13" fill="#FFF7EC" />
        <circle cx="38" cy="46" r="4" fill="#3A2A5C" />
        <circle cx="62" cy="46" r="4" fill="#3A2A5C" />
        <circle cx="39.5" cy="44.5" r="1.3" fill="#fff" />
        <circle cx="63.5" cy="44.5" r="1.3" fill="#fff" />
        <ellipse cx="50" cy="60" rx="6.5" ry="4.5" fill="#3A2A5C" />
        <path d="M50 64 V69 M50 69 Q44 75 39 70 M50 69 Q56 75 61 70" stroke="#3A2A5C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M46 72 Q50 85 54 72 Z" fill="#FF8FB1" />
      </symbol>

      <symbol id="p-lion" viewBox="0 0 100 100">
        <g fill="var(--c2)">
          <circle cx="50" cy="52" r="36" />
          <circle cx="86" cy="52" r="12" />
          <circle cx="75.5" cy="77.5" r="12" />
          <circle cx="50" cy="88" r="12" />
          <circle cx="24.5" cy="77.5" r="12" />
          <circle cx="14" cy="52" r="12" />
          <circle cx="24.5" cy="26.5" r="12" />
          <circle cx="50" cy="16" r="12" />
          <circle cx="75.5" cy="26.5" r="12" />
        </g>
        <circle cx="32" cy="32" r="8" fill="var(--c1)" />
        <circle cx="68" cy="32" r="8" fill="var(--c1)" />
        <circle cx="50" cy="54" r="26" fill="var(--c1)" />
        <circle cx="40" cy="48" r="3.8" fill="#3A2A5C" />
        <circle cx="60" cy="48" r="3.8" fill="#3A2A5C" />
        <circle cx="41.3" cy="46.8" r="1.2" fill="#fff" />
        <circle cx="61.3" cy="46.8" r="1.2" fill="#fff" />
        <ellipse cx="50" cy="63" rx="12" ry="9" fill="#FFF4D6" />
        <path d="M46 56 L54 56 L50 61 Z" fill="#E27AA0" />
        <path d="M50 61 V65 M50 65 Q45 70 41 66 M50 65 Q55 70 59 66" stroke="#3A2A5C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <ellipse cx="33" cy="60" rx="5" ry="3.5" fill="#FF8FB1" opacity=".5" />
        <ellipse cx="67" cy="60" rx="5" ry="3.5" fill="#FF8FB1" opacity=".5" />
      </symbol>

      <symbol id="p-giraffe" viewBox="0 0 100 100">
        <rect x="36" y="74" width="28" height="26" fill="var(--c1)" />
        <circle cx="44" cy="90" r="4" fill="var(--c2)" />
        <circle cx="57" cy="84" r="3.2" fill="var(--c2)" />
        <path d="M40 26 L38 10 M60 26 L62 10" stroke="var(--c1)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="38" cy="9" r="5" fill="var(--c2)" />
        <circle cx="62" cy="9" r="5" fill="var(--c2)" />
        <ellipse cx="22" cy="38" rx="12" ry="6" fill="var(--c1)" transform="rotate(-25 22 38)" />
        <ellipse cx="78" cy="38" rx="12" ry="6" fill="var(--c1)" transform="rotate(25 78 38)" />
        <ellipse cx="50" cy="52" rx="25" ry="28" fill="var(--c1)" />
        <circle cx="37" cy="34" r="4.5" fill="var(--c2)" />
        <circle cx="61" cy="32" r="3.5" fill="var(--c2)" />
        <circle cx="65" cy="50" r="4" fill="var(--c2)" />
        <circle cx="40" cy="50" r="3.8" fill="#3A2A5C" />
        <circle cx="58" cy="50" r="3.8" fill="#3A2A5C" />
        <circle cx="41.3" cy="48.8" r="1.2" fill="#fff" />
        <circle cx="59.3" cy="48.8" r="1.2" fill="#fff" />
        <ellipse cx="50" cy="68" rx="15" ry="11" fill="#FFE3C4" />
        <ellipse cx="45" cy="67" rx="2" ry="2.6" fill="#C98A62" />
        <ellipse cx="55" cy="67" rx="2" ry="2.6" fill="#C98A62" />
        <path d="M44 74 Q50 78 56 74" stroke="#3A2A5C" strokeWidth="2" fill="none" strokeLinecap="round" />
      </symbol>
    </svg>
  )
}
