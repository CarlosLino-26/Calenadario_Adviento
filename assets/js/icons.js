/**
 * Las 24 ilustraciones navideñas estilo sello postal (fieles al diseño de referencia).
 * Cada entrada define:
 * - theme: "pink" o "red" (alternancia tablero de ajedrez 4x6)
 * - numPos: posición del número ("pos-tr", "pos-tl", "pos-bl", "pos-br", o "inside")
 * - numStyle: "num-contrast" o "num-white"
 * - svg: ilustración vectorial limpia en blanco, rojo (#C92418) y rosa (#F48999)
 */
window.CALENDARIO_ICONS = {
  1: {
    theme: "pink",
    numPos: "pos-tr",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Árbol trasero rojo -->
      <path d="M74 28 L94 58 H83 L98 82 H85 L102 104 H46 L63 82 H50 L65 58 H54 Z" fill="#C92418"/>
      <!-- Árbol delantero blanco -->
      <path d="M46 24 L68 54 H56 L74 80 H60 L78 106 H14 L32 80 H18 L36 54 H24 Z" fill="#FFFFFF"/>
      <rect x="41" y="104" width="10" height="8" rx="2" fill="#C92418"/>
      <circle cx="46" cy="48" r="3" fill="#F48999"/>
      <circle cx="38" cy="68" r="3" fill="#C92418"/>
      <circle cx="53" cy="72" r="2.8" fill="#F48999"/>
      <circle cx="44" cy="90" r="3.2" fill="#C92418"/>
      <circle cx="60" cy="93" r="2.6" fill="#F48999"/>
    </svg>`
  },

  2: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="48" y1="8" x2="48" y2="34" stroke="#F7A7B3" stroke-width="3" stroke-linecap="round"/>
      <rect x="40" y="32" width="16" height="9" rx="3" fill="#F48999"/>
      <path d="M48 40 C74 44 82 62 80 78 C78 94 60 100 48 110 C36 100 18 94 16 78 C14 62 22 44 48 40 Z" fill="#FFFFFF"/>
      <path d="M18 68 Q33 59 48 68 T78 68" stroke="#F48999" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M21 82 Q34 90 48 82 T75 82" stroke="#F48999" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="34" cy="54" r="3" fill="#C92418"/>
      <circle cx="48" cy="52" r="3" fill="#C92418"/>
      <circle cx="62" cy="54" r="3" fill="#C92418"/>
    </svg>`
  },

  3: {
    theme: "pink",
    numPos: "pos-tr",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Regalo grande rojo -->
      <rect x="14" y="54" width="52" height="46" rx="5" fill="#C92418"/>
      <rect x="11" y="45" width="58" height="12" rx="4" fill="#C92418"/>
      <rect x="35" y="45" width="10" height="55" fill="#FFFFFF"/>
      <path d="M40 45 C26 30 16 40 28 45 Z" fill="#FFFFFF"/>
      <path d="M40 45 C54 30 64 40 52 45 Z" fill="#FFFFFF"/>
      <circle cx="24" cy="70" r="2.5" fill="#F48999"/>
      <circle cx="56" cy="70" r="2.5" fill="#F48999"/>
      <circle cx="24" cy="88" r="2.5" fill="#F48999"/>
      <circle cx="56" cy="88" r="2.5" fill="#F48999"/>
      <!-- Regalo pequeño blanco -->
      <rect x="64" y="72" width="40" height="32" rx="4" fill="#FFFFFF"/>
      <rect x="61" y="66" width="46" height="10" rx="3" fill="#FFFFFF"/>
      <rect x="80" y="66" width="8" height="38" fill="#C92418"/>
      <path d="M84 66 C74 56 68 62 76 66 Z" fill="#C92418"/>
      <path d="M84 66 C94 56 100 62 92 66 Z" fill="#C92418"/>
    </svg>`
  },

  4: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Galleta de jengibre -->
      <circle cx="50" cy="36" r="17" fill="#F48999"/>
      <path d="M20 62 C20 55 26 52 34 52 H66 C74 52 80 55 80 62 C80 68 74 70 66 70 H63 L72 98 C74 104 68 109 61 107 L50 92 L39 107 C32 109 26 104 28 98 L37 70 H34 C26 70 20 68 20 62 Z" fill="#F48999"/>
      <!-- Detalles de glaseado blanco -->
      <circle cx="44" cy="33" r="2.4" fill="#FFFFFF"/>
      <circle cx="56" cy="33" r="2.4" fill="#FFFFFF"/>
      <path d="M43 41 Q50 47 57 41" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M44 52 L50 56 L56 52 L56 58 L50 54 L44 58 Z" fill="#FFFFFF"/>
      <circle cx="50" cy="67" r="3" fill="#FFFFFF"/>
      <circle cx="50" cy="78" r="3" fill="#FFFFFF"/>
      <path d="M23 58 L26 65 M77 58 L74 65" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      <path d="M31 95 L41 98 M69 95 L59 98" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },

  5: {
    theme: "red",
    numPos: "pos-tl",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Gorro de invierno -->
      <circle cx="64" cy="30" r="10" fill="#F48999"/>
      <path d="M28 84 C28 52 44 36 64 36 C84 36 100 52 100 84 Z" fill="#FFFFFF"/>
      <path d="M33 66 Q43 58 53 66 T73 66 T95 66" stroke="#F48999" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M38 52 Q51 46 64 52 T90 52" stroke="#F48999" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="22" y="82" width="84" height="20" rx="9" fill="#FFFFFF"/>
      <line x1="36" y1="84" x2="36" y2="100" stroke="#F48999" stroke-width="3" stroke-linecap="round"/>
      <line x1="50" y1="84" x2="50" y2="100" stroke="#F48999" stroke-width="3" stroke-linecap="round"/>
      <line x1="64" y1="84" x2="64" y2="100" stroke="#F48999" stroke-width="3" stroke-linecap="round"/>
      <line x1="78" y1="84" x2="78" y2="100" stroke="#F48999" stroke-width="3" stroke-linecap="round"/>
      <line x1="92" y1="84" x2="92" y2="100" stroke="#F48999" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },

  6: {
    theme: "pink",
    numPos: "pos-tl",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Bota navideña -->
      <path d="M56 30 H92 V74 C92 92 78 104 54 104 H36 C24 104 18 94 20 84 C22 74 32 70 46 68 L56 64 Z" fill="#C92418"/>
      <!-- Puño peludito blanco -->
      <rect x="49" y="18" width="50" height="16" rx="8" fill="#FFFFFF"/>
      <!-- Punta y talón blancos -->
      <path d="M21 84 C23 76 30 72 38 71 V103 H35 C23 103 18 93 21 84 Z" fill="#FFFFFF"/>
      <path d="M92 72 C82 72 76 80 76 92 C76 96 78 99 80 100 C88 94 92 84 92 72 Z" fill="#FFFFFF"/>
      <!-- Zigzag decorativo -->
      <path d="M57 46 L64 41 L71 46 L78 41 L85 46 L91 42" stroke="#F48999" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="65" cy="57" r="2.5" fill="#FFFFFF"/>
      <circle cx="77" cy="57" r="2.5" fill="#FFFFFF"/>
      <circle cx="52" cy="83" r="2.8" fill="#FFFFFF"/>
    </svg>`
  },

  7: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Bola de nieve -->
      <circle cx="52" cy="54" r="34" fill="#FFFFFF"/>
      <!-- Casita dentro -->
      <path d="M36 62 L52 46 L68 62 Z" fill="#C92418"/>
      <rect x="40" y="61" width="24" height="18" fill="#F48999"/>
      <rect x="48" y="68" width="8" height="11" rx="2" fill="#FFFFFF"/>
      <!-- Copos dentro -->
      <circle cx="36" cy="42" r="2.5" fill="#F48999"/>
      <circle cx="52" cy="33" r="2.5" fill="#F48999"/>
      <circle cx="68" cy="43" r="2.5" fill="#F48999"/>
      <circle cx="29" cy="57" r="2" fill="#F48999"/>
      <circle cx="74" cy="58" r="2" fill="#F48999"/>
      <!-- Base -->
      <path d="M28 84 H76 L82 104 H22 Z" fill="#F48999"/>
      <rect x="26" y="81" width="52" height="7" rx="3.5" fill="#FFFFFF"/>
    </svg>`
  },

  8: {
    theme: "pink",
    numPos: "pos-tr",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Campana navideña inclinada -->
      <g transform="rotate(-18 54 64)">
        <circle cx="54" cy="24" r="7" fill="#FFFFFF"/>
        <path d="M54 28 C34 28 24 44 22 72 L14 86 H94 L86 72 C84 44 74 28 54 28 Z" fill="#FFFFFF"/>
        <path d="M26 50 H82" stroke="#C92418" stroke-width="5" stroke-linecap="round"/>
        <path d="M22 64 L32 58 L42 64 L54 58 L66 64 L76 58 L86 64" stroke="#F48999" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="54" cy="87" rx="38" ry="8" fill="#C92418"/>
        <circle cx="54" cy="92" r="7" fill="#FFFFFF"/>
      </g>
    </svg>`
  },

  9: {
    theme: "pink",
    numPos: "pos-bl",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Copo grande -->
      <g transform="translate(72 68)" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round">
        <line x1="0" y1="-28" x2="0" y2="28"/>
        <line x1="-28" y1="0" x2="28" y2="0"/>
        <line x1="-20" y1="-20" x2="20" y2="20"/>
        <line x1="-20" y1="20" x2="20" y2="-20"/>
        <path d="M-7 -20 L0 -13 L7 -20 M-7 20 L0 13 L7 20 M-20 -7 L-13 0 L-20 7 M20 -7 L13 0 L20 7" fill="none" stroke-width="3"/>
      </g>
      <!-- Copo pequeño -->
      <g transform="translate(32 34)" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round">
        <line x1="0" y1="-16" x2="0" y2="16"/>
        <line x1="-16" y1="0" x2="16" y2="0"/>
        <line x1="-11" y1="-11" x2="11" y2="11"/>
        <line x1="-11" y1="11" x2="11" y2="-11"/>
      </g>
    </svg>`
  },

  10: {
    theme: "red",
    numPos: "pos-bl",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Bastón 1 arriba -->
      <g transform="rotate(62 56 38)">
        <path d="M48 72 V24 C48 12 66 12 66 24" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M48 72 V24 C48 12 66 12 66 24" stroke="#F48999" stroke-width="11" stroke-dasharray="6 9" fill="none"/>
      </g>
      <!-- Bastón 2 derecha -->
      <g transform="translate(18 18)">
        <path d="M74 84 V32 C74 18 54 18 54 32" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M74 84 V32 C74 18 54 18 54 32" stroke="#F48999" stroke-width="11" stroke-dasharray="6 9" fill="none"/>
      </g>
    </svg>`
  },

  11: {
    theme: "pink",
    numPos: "pos-br",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Hojas de acebo -->
      <path d="M48 48 C34 26 20 20 16 14 C30 16 48 18 56 38 Z" fill="#FFFFFF"/>
      <path d="M52 50 C70 34 86 38 100 32 C92 48 80 62 56 58 Z" fill="#FFFFFF"/>
      <path d="M46 56 C38 74 36 88 26 102 C46 96 60 82 54 58 Z" fill="#FFFFFF"/>
      <!-- Nervaduras -->
      <path d="M22 20 L48 46 M92 36 L56 52 M31 95 L49 58" stroke="#C92418" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Bayas rojas -->
      <circle cx="46" cy="52" r="7.5" fill="#C92418"/>
      <circle cx="57" cy="48" r="7" fill="#C92418"/>
      <circle cx="53" cy="59" r="7" fill="#C92418"/>
      <circle cx="44" cy="50" r="2" fill="#FFFFFF"/>
      <circle cx="55" cy="46" r="2" fill="#FFFFFF"/>
    </svg>`
  },

  12: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Astas -->
      <path d="M42 54 L34 32 M37 42 L26 38 M39 48 L48 39" stroke="#F48999" stroke-width="5" stroke-linecap="round"/>
      <path d="M58 54 L68 32 M64 42 L76 38 M61 48 L52 39" stroke="#F48999" stroke-width="5" stroke-linecap="round"/>
      <!-- Cabeza y cuello de reno -->
      <path d="M22 64 C22 54 38 48 54 52 C68 56 76 74 88 106 H34 C34 90 36 80 28 76 C22 73 20 68 22 64 Z" fill="#FFFFFF"/>
      <!-- Oreja -->
      <ellipse cx="64" cy="58" rx="9" ry="5" transform="rotate(-18 64 58)" fill="#F48999"/>
      <!-- Ojo y nariz -->
      <circle cx="40" cy="64" r="3" fill="#C92418"/>
      <circle cx="22" cy="65" r="5" fill="#F48999"/>
    </svg>`
  },

  13: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Vapor -->
      <path d="M34 26 Q38 34 34 42 M46 22 Q50 32 46 42 M58 26 Q62 34 58 42" stroke="#F7A7B3" stroke-width="3" stroke-linecap="round"/>
      <!-- Taza de chocolate caliente -->
      <path d="M74 62 H84 C93 62 96 70 96 77 C96 84 93 92 84 92 H74" stroke="#F48999" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="18" y="52" width="58" height="52" rx="10" fill="#F48999"/>
      <rect x="16" y="48" width="62" height="10" rx="5" fill="#FFFFFF"/>
      <!-- Copo en la taza -->
      <g transform="translate(47 79)" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round">
        <line x1="0" y1="-12" x2="0" y2="12"/>
        <line x1="-12" y1="0" x2="12" y2="0"/>
        <line x1="-8" y1="-8" x2="8" y2="8"/>
        <line x1="-8" y1="8" x2="8" y2="-8"/>
      </g>
    </svg>`
  },

  14: {
    theme: "pink",
    numPos: "pos-tl",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Humo -->
      <circle cx="72" cy="48" r="7" fill="#FFFFFF"/>
      <circle cx="84" cy="39" r="9" fill="#FFFFFF"/>
      <circle cx="96" cy="30" r="6" fill="#FFFFFF"/>
      <!-- Chimenea de ladrillos -->
      <rect x="24" y="66" width="62" height="36" rx="4" fill="#C92418"/>
      <rect x="16" y="56" width="78" height="14" rx="5" fill="#C92418"/>
      <!-- Líneas de ladrillo -->
      <path d="M24 78 H86 M24 90 H86 M44 66 V78 M66 66 V78 M36 78 V90 M56 78 V90 M74 78 V90 M46 90 V102 M66 90 V102" stroke="#F48999" stroke-width="2.4"/>
      <!-- Nieve abajo -->
      <path d="M12 104 Q32 94 56 100 T104 104 V112 H12 Z" fill="#FFFFFF"/>
    </svg>`
  },

  15: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Brazos de ramita -->
      <path d="M36 74 L14 66 M22 69 L17 61" stroke="#F48999" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M74 74 L96 66 M88 69 L93 61" stroke="#F48999" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Cuerpo del muñeco de nieve -->
      <circle cx="55" cy="84" r="24" fill="#FFFFFF"/>
      <circle cx="55" cy="52" r="16" fill="#FFFFFF"/>
      <!-- Bufanda -->
      <rect x="41" y="63" width="28" height="7" rx="3.5" fill="#F48999"/>
      <path d="M62 68 L67 80" stroke="#F48999" stroke-width="6" stroke-linecap="round"/>
      <!-- Cara y botones -->
      <circle cx="50" cy="49" r="2.3" fill="#C92418"/>
      <circle cx="60" cy="49" r="2.3" fill="#C92418"/>
      <polygon points="55,53 69,56 55,58" fill="#F48999"/>
      <circle cx="55" cy="79" r="2.6" fill="#C92418"/>
      <circle cx="55" cy="90" r="2.6" fill="#C92418"/>
    </svg>`
  },

  16: {
    theme: "pink",
    numPos: "pos-br",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Halo y llama -->
      <circle cx="44" cy="28" r="14" fill="#FFFFFF"/>
      <path d="M44 17 C49 24 50 32 44 36 C38 32 39 24 44 17 Z" fill="#C92418"/>
      <path d="M44 24 C46 28 46 32 44 34 C42 32 42 28 44 24 Z" fill="#FFFFFF"/>
      <!-- Vela rayada -->
      <rect x="31" y="44" width="26" height="52" rx="4" fill="#C92418"/>
      <path d="M31 54 L57 48 M31 68 L57 62 M31 82 L57 76" stroke="#FFFFFF" stroke-width="5.5"/>
      <!-- Candelabro -->
      <path d="M22 96 H66 L60 106 H28 Z" fill="#C92418"/>
    </svg>`
  },

  17: {
    theme: "pink",
    numPos: "pos-br",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Ala -->
      <path d="M42 56 C24 38 14 44 16 58 C18 70 30 74 44 70 Z" fill="#FFFFFF"/>
      <!-- Vestido -->
      <path d="M46 56 L30 94 C44 98 62 96 72 86 L60 56 Z" fill="#FFFFFF"/>
      <!-- Cabeza y aureola -->
      <circle cx="56" cy="40" r="11" fill="#FFFFFF"/>
      <ellipse cx="56" cy="25" rx="11" ry="3.2" stroke="#C92418" stroke-width="2.6" fill="none"/>
      <!-- Trompeta -->
      <path d="M64 44 L98 34 L100 49 L64 49 Z" fill="#C92418"/>
      <circle cx="59" cy="40" r="1.8" fill="#C92418"/>
    </svg>`
  },

  18: {
    theme: "red",
    numPos: "pos-tl",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Media rayada del duende -->
      <rect x="64" y="14" width="24" height="44" rx="4" fill="#FFFFFF"/>
      <rect x="64" y="22" width="24" height="8" fill="#F48999"/>
      <rect x="64" y="38" width="24" height="8" fill="#F48999"/>
      <!-- Zapato puntiagudo de duende -->
      <path d="M60 54 H92 V94 C92 104 84 108 68 108 H38 C20 108 12 96 14 82 C16 68 30 62 40 70 C44 74 42 82 35 84 C30 85 28 80 31 77 C24 77 24 90 38 90 H54 L60 54 Z" fill="#F48999"/>
      <circle cx="38" cy="70" r="5" fill="#FFFFFF"/>
    </svg>`
  },

  19: {
    theme: "pink",
    numPos: "pos-br",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Gorro de Santa -->
      <path d="M24 44 C28 20 68 18 88 38 L78 46 Z" fill="#C92418"/>
      <circle cx="90" cy="40" r="7" fill="#FFFFFF"/>
      <rect x="20" y="38" width="60" height="12" rx="6" fill="#FFFFFF"/>
      <!-- Rostro y barba -->
      <circle cx="50" cy="60" r="22" fill="#F7A7B3"/>
      <path d="M24 62 C22 86 34 102 50 104 C66 102 78 86 76 62 C68 68 58 70 50 70 C42 70 32 68 24 62 Z" fill="#FFFFFF"/>
      <!-- Bigote -->
      <path d="M50 67 C38 64 30 70 28 77 C36 78 44 75 50 72 C56 75 64 78 72 77 C70 70 62 64 50 67 Z" fill="#FFFFFF" stroke="#F48999" stroke-width="1.5"/>
      <!-- Ojos y nariz -->
      <circle cx="42" cy="57" r="2.4" fill="#C92418"/>
      <circle cx="58" cy="57" r="2.4" fill="#C92418"/>
      <circle cx="50" cy="64" r="4" fill="#C92418"/>
    </svg>`
  },

  20: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Guirnalda de luces -->
      <path d="M12 24 C36 32 48 56 26 70 C8 82 28 104 62 92 C86 84 96 94 108 102" stroke="#F48999" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <!-- Focos brillantes -->
      <ellipse cx="28" cy="36" rx="6" ry="9" transform="rotate(-30 28 36)" fill="#FFFFFF"/>
      <ellipse cx="44" cy="60" rx="6" ry="9" transform="rotate(24 44 60)" fill="#FFFFFF"/>
      <ellipse cx="26" cy="86" rx="6" ry="9" transform="rotate(-15 26 86)" fill="#FFFFFF"/>
      <ellipse cx="64" cy="96" rx="6" ry="9" transform="rotate(18 64 96)" fill="#FFFFFF"/>
      <ellipse cx="94" cy="92" rx="6" ry="9" transform="rotate(-25 94 92)" fill="#FFFFFF"/>
      <!-- Destellos -->
      <circle cx="28" cy="36" r="2.4" fill="#F48999"/>
      <circle cx="44" cy="60" r="2.4" fill="#F48999"/>
      <circle cx="64" cy="96" r="2.4" fill="#F48999"/>
      <circle cx="94" cy="92" r="2.4" fill="#F48999"/>
    </svg>`
  },

  21: {
    theme: "red",
    numPos: "pos-tr",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Trineo de Santa -->
      <path d="M18 62 C26 62 32 72 44 72 H74 C84 72 90 66 94 58 L98 86 H24 Z" fill="#F48999"/>
      <path d="M16 60 C24 58 30 68 44 68 H74 C86 68 92 60 96 54" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- Patines -->
      <path d="M14 102 H96 C106 102 108 92 102 88" stroke="#FFFFFF" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <line x1="36" y1="86" x2="36" y2="102" stroke="#FFFFFF" stroke-width="4"/>
      <line x1="78" y1="86" x2="78" y2="102" stroke="#FFFFFF" stroke-width="4"/>
    </svg>`
  },

  22: {
    theme: "pink",
    numPos: "pos-tr",
    numStyle: "num-white",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Cascanueces -->
      <rect x="28" y="18" width="44" height="24" rx="4" fill="#C92418"/>
      <rect x="24" y="38" width="52" height="6" rx="3" fill="#FFFFFF"/>
      <!-- Cara -->
      <rect x="30" y="44" width="40" height="28" rx="6" fill="#FFFFFF"/>
      <circle cx="42" cy="54" r="2.6" fill="#C92418"/>
      <circle cx="58" cy="54" r="2.6" fill="#C92418"/>
      <!-- Bigote y barba -->
      <path d="M50 62 C40 59 32 63 26 66 C34 69 44 68 50 65 C56 68 66 69 74 66 C68 63 60 59 50 62 Z" fill="#C92418"/>
      <polygon points="40,70 60,70 50,86" fill="#FFFFFF"/>
      <!-- Uniforme -->
      <rect x="22" y="76" width="56" height="30" rx="6" fill="#C92418"/>
      <line x1="34" y1="86" x2="66" y2="86" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="96" x2="66" y2="96" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },

  23: {
    theme: "red",
    numPos: "inside",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Hojita de calendario con el 23 adentro (igual al diseño de referencia) -->
      <rect x="18" y="26" width="84" height="78" rx="12" fill="#FFFFFF"/>
      <path d="M18 38 C18 31 24 26 30 26 H90 C96 26 102 31 102 38 V44 H18 Z" fill="#F48999"/>
      <!-- Anillas superiores -->
      <rect x="32" y="16" width="8" height="18" rx="4" fill="#FFFFFF" stroke="#C92418" stroke-width="2.5"/>
      <rect x="56" y="16" width="8" height="18" rx="4" fill="#FFFFFF" stroke="#C92418" stroke-width="2.5"/>
      <rect x="80" y="16" width="8" height="18" rx="4" fill="#FFFFFF" stroke="#C92418" stroke-width="2.5"/>
      <!-- Número 23 -->
      <text x="60" y="88" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="42" fill="#C92418">23</text>
    </svg>`
  },

  24: {
    theme: "pink",
    numPos: "pos-tl",
    numStyle: "num-contrast",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Estrella de Navidad brillante -->
      <g transform="translate(64 68)">
        <polygon points="0,-36 8,-10 34,0 8,10 0,36 -8,10 -34,0 -8,-10" fill="#FFFFFF"/>
        <polygon points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6" transform="rotate(45)" fill="#C92418"/>
        <polygon points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4" fill="#FFFFFF"/>
        <circle cx="-26" cy="-24" r="3" fill="#C92418"/>
        <circle cx="28" cy="-22" r="2.6" fill="#FFFFFF"/>
        <circle cx="26" cy="24" r="3" fill="#C92418"/>
        <circle cx="-26" cy="22" r="2.6" fill="#FFFFFF"/>
      </g>
    </svg>`
  }
};
