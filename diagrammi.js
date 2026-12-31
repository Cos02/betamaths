/* Diagrammi SVG vettoriali per il tema scuro (100% offline, nitidi su qualsiasi schermo) */

window.FORMULARIO_DIAGRAMMI = {
  // ---------- ANGOLI E RETTE ----------
  "angoli-somma": {
    caption: "Complementari (somma 90°), supplementari (180°) ed esplementari (360°).",
    svg: `<svg viewBox="0 0 460 165" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Complementari -->
      <g transform="translate(15,15)">
        <rect x="0" y="0" width="132" height="135" rx="12" fill="#131c2e" stroke="#24324c"/>
        <path d="M28 100 L108 100" stroke="#94a3b8" stroke-width="2.2"/>
        <path d="M28 100 L28 24" stroke="#94a3b8" stroke-width="2.2"/>
        <path d="M28 100 L92 48" stroke="#38bdf8" stroke-width="2.4"/>
        <path d="M28 84 L44 84 L44 100" fill="none" stroke="#64748b" stroke-width="1.5"/>
        <path d="M62 100 A34 34 0 0 0 54 79" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/>
        <path d="M54 79 A34 34 0 0 0 28 66" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2"/>
        <text x="68" y="91" fill="#7dd3fc" font-size="13" font-weight="700">α</text>
        <text x="36" y="64" fill="#fde68a" font-size="13" font-weight="700">β</text>
        <text x="66" y="122" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">α + β = 90°</text>
      </g>
      <!-- Supplementari -->
      <g transform="translate(164,15)">
        <rect x="0" y="0" width="132" height="135" rx="12" fill="#131c2e" stroke="#24324c"/>
        <path d="M16 96 L116 96" stroke="#94a3b8" stroke-width="2.2"/>
        <path d="M66 96 L96 42" stroke="#38bdf8" stroke-width="2.4"/>
        <path d="M96 96 A30 30 0 0 0 80 70" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/>
        <path d="M80 70 A30 30 0 0 0 36 96" fill="rgba(167,139,250,0.22)" stroke="#a78bfa" stroke-width="2"/>
        <text x="95" y="84" fill="#7dd3fc" font-size="13" font-weight="700">α</text>
        <text x="45" y="75" fill="#ddd6fe" font-size="13" font-weight="700">β</text>
        <text x="66" y="122" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">α + β = 180°</text>
      </g>
      <!-- Esplementari -->
      <g transform="translate(313,15)">
        <rect x="0" y="0" width="132" height="135" rx="12" fill="#131c2e" stroke="#24324c"/>
        <circle cx="66" cy="64" r="28" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2"/>
        <path d="M66 64 L94 64 A28 28 0 0 0 78 39 Z" fill="rgba(251,146,60,0.28)" stroke="#fb923c" stroke-width="2"/>
        <path d="M66 64 L108 64" stroke="#94a3b8" stroke-width="2"/>
        <path d="M66 64 L84 26" stroke="#fb923c" stroke-width="2.2"/>
        <text x="80" y="57" fill="#fed7aa" font-size="12" font-weight="700">α</text>
        <text x="48" y="82" fill="#6ee7b7" font-size="13" font-weight="700">β</text>
        <text x="66" y="122" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">α + β = 360°</text>
      </g>
    </svg>`
  },

  "opposti-vertice": {
    caption: "Due rette che si incrociano formano due coppie di angoli opposti uguali: α = γ e β = δ.",
    svg: `<svg viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <line x1="40" y1="150" x2="340" y2="40" stroke="#94a3b8" stroke-width="2.6"/>
      <line x1="55" y1="35" x2="325" y2="155" stroke="#94a3b8" stroke-width="2.6"/>
      <path d="M190 95 L228 81 A40 40 0 0 1 227 111 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
      <path d="M190 95 L152 109 A40 40 0 0 1 153 79 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
      <path d="M190 95 L162 82 A32 32 0 0 1 218 85 Z" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2"/>
      <path d="M190 95 L218 108 A32 32 0 0 1 162 105 Z" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="190" cy="95" r="4" fill="#edf2f7"/>
      <text x="242" y="100" fill="#7dd3fc" font-size="16" font-weight="700">α</text>
      <text x="128" y="100" fill="#7dd3fc" font-size="16" font-weight="700">γ</text>
      <text x="186" y="56" fill="#fde68a" font-size="16" font-weight="700">β</text>
      <text x="186" y="148" fill="#fde68a" font-size="16" font-weight="700">δ</text>
      <text x="190" y="178" fill="#cbd5e1" font-size="13" text-anchor="middle">α = γ (azzurri)  ·  β = δ (gialli)  ·  α + β = 180°</text>
    </svg>`
  },

  "rette-parallele": {
    caption: "Con r₁ ∥ r₂ tagliate da t, tutti gli angoli acuti (azzurri) sono uguali tra loro e tutti gli ottusi (gialli) sono uguali tra loro.",
    svg: `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <line x1="40" y1="68" x2="380" y2="68" stroke="#94a3b8" stroke-width="2.6"/>
      <line x1="40" y1="158" x2="380" y2="158" stroke="#94a3b8" stroke-width="2.6"/>
      <line x1="280" y1="18" x2="140" y2="205" stroke="#38bdf8" stroke-width="2.6"/>
      <text x="52" y="58" fill="#cbd5e1" font-size="14" font-weight="700">r₁</text>
      <text x="52" y="148" fill="#cbd5e1" font-size="14" font-weight="700">r₂</text>
      <text x="290" y="30" fill="#7dd3fc" font-size="14" font-weight="700">t</text>
      <!-- Angoli su r1 (incrocio a 242.5, 68) -->
      <path d="M242.5 68 L268 68 A25.5 25.5 0 0 0 257.8 47.6 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.6"/>
      <path d="M242.5 68 L217 68 A25.5 25.5 0 0 0 227.2 88.4 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.6"/>
      <path d="M242.5 68 L257.8 47.6 A25.5 25.5 0 0 0 217 68 Z" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="1.6"/>
      <path d="M242.5 68 L227.2 88.4 A25.5 25.5 0 0 0 268 68 Z" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="1.6"/>
      <!-- Angoli su r2 (incrocio a 175.2, 158) -->
      <path d="M175.2 158 L200.7 158 A25.5 25.5 0 0 0 190.5 137.6 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.6"/>
      <path d="M175.2 158 L149.7 158 A25.5 25.5 0 0 0 159.9 178.4 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.6"/>
      <path d="M175.2 158 L190.5 137.6 A25.5 25.5 0 0 0 149.7 158 Z" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="1.6"/>
      <path d="M175.2 158 L159.9 178.4 A25.5 25.5 0 0 0 200.7 158 Z" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="268" y="55" fill="#7dd3fc" font-size="13" font-weight="700">1</text>
      <text x="210" y="55" fill="#fde68a" font-size="13" font-weight="700">2</text>
      <text x="208" y="90" fill="#7dd3fc" font-size="13" font-weight="700">3</text>
      <text x="265" y="90" fill="#fde68a" font-size="13" font-weight="700">4</text>
      <text x="200" y="145" fill="#7dd3fc" font-size="13" font-weight="700">5</text>
      <text x="142" y="145" fill="#fde68a" font-size="13" font-weight="700">6</text>
      <text x="142" y="180" fill="#7dd3fc" font-size="13" font-weight="700">7</text>
      <text x="198" y="180" fill="#fde68a" font-size="13" font-weight="700">8</text>
      <text x="342" y="108" fill="#7dd3fc" font-size="11.5">1 = 3 = 5 = 7</text>
      <text x="342" y="126" fill="#fde68a" font-size="11.5">2 = 4 = 6 = 8</text>
    </svg>`
  },

  "distanza-punto-retta": {
    caption: "Il percorso più corto da un punto P a una retta r è sempre il segmento perpendicolare PH.",
    svg: `<svg viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <line x1="30" y1="142" x2="350" y2="142" stroke="#94a3b8" stroke-width="2.6"/>
      <line x1="175" y1="36" x2="175" y2="142" stroke="#34d399" stroke-width="3"/>
      <line x1="175" y1="36" x2="295" y2="142" stroke="#f87171" stroke-width="2" stroke-dasharray="6 5"/>
      <path d="M175 126 L191 126 L191 142" fill="none" stroke="#34d399" stroke-width="2"/>
      <circle cx="175" cy="36" r="5" fill="#fbbf24"/>
      <circle cx="175" cy="142" r="4.5" fill="#34d399"/>
      <circle cx="295" cy="142" r="4" fill="#f87171"/>
      <text x="175" y="24" fill="#fde68a" font-size="14" font-weight="700" text-anchor="middle">P</text>
      <text x="175" y="162" fill="#6ee7b7" font-size="13" font-weight="700" text-anchor="middle">H</text>
      <text x="295" y="162" fill="#fca5a5" font-size="13" font-weight="700" text-anchor="middle">Q</text>
      <text x="155" y="94" fill="#6ee7b7" font-size="13" font-weight="700" text-anchor="end">d (più corta)</text>
      <text x="247" y="84" fill="#fca5a5" font-size="12">PQ &gt; PH</text>
      <text x="40" y="160" fill="#cbd5e1" font-size="13" font-weight="700">r</text>
      <text x="200" y="135" fill="#6ee7b7" font-size="11">90°</text>
    </svg>`
  },

  // ---------- TRIANGOLI ----------
  "classificazione-triangoli": {
    caption: "Classificazione dei triangoli in base ai lati (in alto) e in base agli angoli (in basso).",
    svg: `<svg viewBox="0 0 460 225" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Lati -->
      <g transform="translate(10,10)">
        <rect x="0" y="0" width="140" height="96" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="70,16 32,72 108,72" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="70" y="89" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Equilatero (3 lati =)</text>
      </g>
      <g transform="translate(160,10)">
        <rect x="0" y="0" width="140" height="96" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="70,14 40,72 100,72" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="2.2"/>
        <text x="70" y="89" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Isoscele (2 lati =)</text>
      </g>
      <g transform="translate(310,10)">
        <rect x="0" y="0" width="140" height="96" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="48,20 26,72 116,72" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.2"/>
        <text x="70" y="89" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Scaleno (tutti ≠)</text>
      </g>
      <!-- Angoli -->
      <g transform="translate(10,118)">
        <rect x="0" y="0" width="140" height="96" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="72,18 32,72 108,72" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2.2"/>
        <text x="70" y="89" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Acutangolo (tutti &lt;90°)</text>
      </g>
      <g transform="translate(160,118)">
        <rect x="0" y="0" width="140" height="96" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="36,18 36,72 108,72" fill="rgba(251,146,60,0.16)" stroke="#fb923c" stroke-width="2.2"/>
        <path d="M36 60 L48 60 L48 72" fill="none" stroke="#fb923c" stroke-width="1.8"/>
        <text x="70" y="89" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Rettangolo (uno = 90°)</text>
      </g>
      <g transform="translate(310,118)">
        <rect x="0" y="0" width="140" height="96" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="22,30 58,72 118,72" fill="rgba(244,114,182,0.16)" stroke="#f472b6" stroke-width="2.2"/>
        <text x="70" y="89" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Ottusangolo (uno &gt;90°)</text>
      </g>
    </svg>`
  },

  "somma-angoli-triangolo": {
    caption: "La retta r parallela ad AB mostra che α + β + γ formano insieme un angolo piatto (180°).",
    svg: `<svg viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <line x1="40" y1="52" x2="380" y2="52" stroke="#64748b" stroke-width="2" stroke-dasharray="7 5"/>
      <text x="372" y="42" fill="#94a3b8" font-size="13" font-weight="700">r ∥ AB</text>
      <polygon points="210,52 95,168 325,168" fill="rgba(56,189,248,0.12)" stroke="#e2e8f0" stroke-width="2.4"/>
      <!-- Angoli interni -->
      <path d="M126 168 A31 31 0 0 0 117 146 L95 168 Z" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="1.8"/>
      <path d="M294 168 A31 31 0 0 1 303 146 L325 168 Z" fill="rgba(52,211,153,0.32)" stroke="#34d399" stroke-width="1.8"/>
      <path d="M188 74 A31 31 0 0 0 232 74 L210 52 Z" fill="rgba(251,191,36,0.32)" stroke="#fbbf24" stroke-width="1.8"/>
      <!-- Alterni su r -->
      <path d="M174 52 A36 36 0 0 0 185 77 L210 52 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.8"/>
      <path d="M246 52 A36 36 0 0 1 235 77 L210 52 Z" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="1.8"/>
      <text x="131" y="159" fill="#7dd3fc" font-size="14" font-weight="700">α</text>
      <text x="278" y="159" fill="#6ee7b7" font-size="14" font-weight="700">β</text>
      <text x="206" y="96" fill="#fde68a" font-size="14" font-weight="700">γ</text>
      <text x="172" y="69" fill="#7dd3fc" font-size="13" font-weight="700">α</text>
      <text x="239" y="69" fill="#6ee7b7" font-size="13" font-weight="700">β</text>
      <text x="80" y="182" fill="#cbd5e1" font-size="13" font-weight="700">A</text>
      <text x="330" y="182" fill="#cbd5e1" font-size="13" font-weight="700">B</text>
      <text x="210" y="40" fill="#cbd5e1" font-size="13" font-weight="700" text-anchor="middle">C</text>
    </svg>`
  },

  "criteri-congruenza": {
    caption: "I 3 criteri generali di congruenza: LAL (1°), ALA (2°) e LLL (3°).",
    svg: `<svg viewBox="0 0 460 140" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g transform="translate(8,8)">
        <rect x="0" y="0" width="142" height="124" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="32,92 112,92 58,28" fill="rgba(56,189,248,0.12)" stroke="#64748b" stroke-width="2"/>
        <line x1="32" y1="92" x2="112" y2="92" stroke="#38bdf8" stroke-width="3.2"/>
        <line x1="32" y1="92" x2="58" y2="28" stroke="#38bdf8" stroke-width="3.2"/>
        <path d="M54 92 A22 22 0 0 0 41 72" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2"/>
        <text x="71" y="112" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">1° · LAL</text>
      </g>
      <g transform="translate(159,8)">
        <rect x="0" y="0" width="142" height="124" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="30,92 114,92 66,28" fill="rgba(167,139,250,0.12)" stroke="#64748b" stroke-width="2"/>
        <line x1="30" y1="92" x2="114" y2="92" stroke="#a78bfa" stroke-width="3.2"/>
        <path d="M52 92 A22 22 0 0 0 43 74" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2"/>
        <path d="M92 92 A22 22 0 0 1 101 75" fill="rgba(52,211,153,0.3)" stroke="#34d399" stroke-width="2"/>
        <text x="71" y="112" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">2° · ALA</text>
      </g>
      <g transform="translate(310,8)">
        <rect x="0" y="0" width="142" height="124" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="30,92 114,92 64,28" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="3.2"/>
        <text x="71" y="112" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">3° · LLL</text>
      </g>
    </svg>`
  },

  "segmenti-notevoli": {
    caption: "Altezza (perpendicolare), mediana (a metà del lato), bisettrice (divide l'angolo a metà) e asse (perpendicolare nel punto medio).",
    svg: `<svg viewBox="0 0 460 155" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Altezza -->
      <g transform="translate(8,10)">
        <rect x="0" y="0" width="104" height="135" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="36,24 14,102 90,102" fill="rgba(255,255,255,0.04)" stroke="#94a3b8" stroke-width="2"/>
        <line x1="36" y1="24" x2="36" y2="102" stroke="#38bdf8" stroke-width="2.6"/>
        <path d="M36 92 L46 92 L46 102" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="52" y="122" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">Altezza</text>
      </g>
      <!-- Mediana -->
      <g transform="translate(121,10)">
        <rect x="0" y="0" width="104" height="135" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="34,24 14,102 90,102" fill="rgba(255,255,255,0.04)" stroke="#94a3b8" stroke-width="2"/>
        <line x1="34" y1="24" x2="52" y2="102" stroke="#34d399" stroke-width="2.6"/>
        <circle cx="52" cy="102" r="3.5" fill="#34d399"/>
        <line x1="31" y1="97" x2="31" y2="107" stroke="#34d399" stroke-width="1.8"/>
        <line x1="71" y1="97" x2="71" y2="107" stroke="#34d399" stroke-width="1.8"/>
        <text x="52" y="122" fill="#6ee7b7" font-size="11.5" font-weight="700" text-anchor="middle">Mediana</text>
      </g>
      <!-- Bisettrice -->
      <g transform="translate(234,10)">
        <rect x="0" y="0" width="104" height="135" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="36,24 14,102 90,102" fill="rgba(255,255,255,0.04)" stroke="#94a3b8" stroke-width="2"/>
        <line x1="36" y1="24" x2="48" y2="102" stroke="#fbbf24" stroke-width="2.6"/>
        <path d="M30 46 A23 23 0 0 0 39 47" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
        <path d="M39 47 A23 23 0 0 0 49 42" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
        <text x="52" y="122" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle">Bisettrice</text>
      </g>
      <!-- Asse -->
      <g transform="translate(347,10)">
        <rect x="0" y="0" width="104" height="135" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="34,24 14,102 90,102" fill="rgba(255,255,255,0.04)" stroke="#94a3b8" stroke-width="2"/>
        <line x1="52" y1="16" x2="52" y2="108" stroke="#f472b6" stroke-width="2.6" stroke-dasharray="5 3"/>
        <path d="M52 92 L62 92 L62 102" fill="none" stroke="#f472b6" stroke-width="1.6"/>
        <circle cx="52" cy="102" r="3.5" fill="#f472b6"/>
        <text x="52" y="122" fill="#f9a8d4" font-size="11.5" font-weight="700" text-anchor="middle">Asse</text>
      </g>
    </svg>`
  },

  "punti-notevoli": {
    caption: "Il baricentro G divide ogni mediana in rapporto 2:1 (la parte verso il vertice è il doppio di quella verso il lato).",
    svg: `<svg viewBox="0 0 400 215" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="180,26 60,178 340,178" fill="rgba(56,189,248,0.09)" stroke="#cbd5e1" stroke-width="2.4"/>
      <!-- Mediane: M_BC=(260,102), M_AC=(120,102), M_AB=(200,178), G=(193.3,127.3) -->
      <line x1="180" y1="26" x2="200" y2="178" stroke="#34d399" stroke-width="2.2"/>
      <line x1="60" y1="178" x2="260" y2="102" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="340" y1="178" x2="120" y2="102" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 4"/>
      <circle cx="193.3" cy="127.3" r="6" fill="#fbbf24" stroke="#090d14" stroke-width="2"/>
      <text x="172" y="20" fill="#e2e8f0" font-size="13" font-weight="700">C</text>
      <text x="44" y="185" fill="#e2e8f0" font-size="13" font-weight="700">A</text>
      <text x="348" y="185" fill="#e2e8f0" font-size="13" font-weight="700">B</text>
      <text x="202" y="196" fill="#6ee7b7" font-size="12" font-weight="700" text-anchor="middle">M</text>
      <text x="207" y="122" fill="#fde68a" font-size="14" font-weight="800">G</text>
      <text x="166" y="84" fill="#6ee7b7" font-size="12" font-weight="700">2x</text>
      <text x="180" y="159" fill="#6ee7b7" font-size="12" font-weight="700">x</text>
    </svg>`
  },

  "punti-medi": {
    caption: "Il segmento DE che unisce i punti medi di due lati è parallelo alla base AB e lungo esattamente la metà.",
    svg: `<svg viewBox="0 0 380 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="185,26 65,172 315,172" fill="rgba(56,189,248,0.1)" stroke="#cbd5e1" stroke-width="2.4"/>
      <line x1="125" y1="99" x2="250" y2="99" stroke="#34d399" stroke-width="3"/>
      <circle cx="125" cy="99" r="4.5" fill="#34d399"/>
      <circle cx="250" cy="99" r="4.5" fill="#34d399"/>
      <text x="185" y="18" fill="#e2e8f0" font-size="13" font-weight="700" text-anchor="middle">C</text>
      <text x="50" y="178" fill="#e2e8f0" font-size="13" font-weight="700">A</text>
      <text x="323" y="178" fill="#e2e8f0" font-size="13" font-weight="700">B</text>
      <text x="108" y="98" fill="#6ee7b7" font-size="13" font-weight="700">D</text>
      <text x="260" y="98" fill="#6ee7b7" font-size="13" font-weight="700">E</text>
      <text x="187" y="90" fill="#6ee7b7" font-size="12.5" font-weight="700" text-anchor="middle">DE = ½ AB</text>
      <text x="190" y="191" fill="#7dd3fc" font-size="12.5" font-weight="700" text-anchor="middle">AB (base)</text>
    </svg>`
  },

  "pitagora-euclide": {
    caption: "Triangolo rettangolo con altezza h relativa all'ipotenusa: proiezioni p e q sui cateti a e b.",
    svg: `<svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Vertici: A=(55,165), B=(365,165), C=(150,45) approx right angle? Exact: p=90, q=210, h=sqrt(90*210)=137.4 -> scale: p=80, q=220, h=132.66 -->
      <polygon points="60,170 360,170 140,37.3" fill="rgba(56,189,248,0.1)" stroke="#cbd5e1" stroke-width="2.5"/>
      <line x1="140" y1="37.3" x2="140" y2="170" stroke="#fbbf24" stroke-width="2.6"/>
      <path d="M140 156 L154 156 L154 170" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
      <!-- Right angle at C -->
      <path d="M130.5 43 L137.8 55 L149.8 48" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <text x="86" y="96" fill="#7dd3fc" font-size="14" font-weight="700">a</text>
      <text x="262" y="96" fill="#a78bfa" font-size="14" font-weight="700">b</text>
      <text x="150" y="112" fill="#fde68a" font-size="14" font-weight="700">h</text>
      <text x="100" y="188" fill="#6ee7b7" font-size="13" font-weight="700" text-anchor="middle">p</text>
      <text x="250" y="188" fill="#f9a8d4" font-size="13" font-weight="700" text-anchor="middle">q</text>
      <text x="210" y="205" fill="#94a3b8" font-size="12" text-anchor="middle">c = p + q (ipotenusa)</text>
      <circle cx="140" cy="170" r="3.5" fill="#fbbf24"/>
      <text x="140" y="27" fill="#e2e8f0" font-size="13" font-weight="700" text-anchor="middle">C (90°)</text>
      <text x="45" y="176" fill="#e2e8f0" font-size="13" font-weight="700">A</text>
      <text x="369" y="176" fill="#e2e8f0" font-size="13" font-weight="700">B</text>
      <text x="140" y="186" fill="#fde68a" font-size="11.5" text-anchor="middle">H</text>
    </svg>`
  },

  "triangolo-30-60-90": {
    caption: "È esattamente metà di un triangolo equilatero: il cateto opposto a 30° è metà dell'ipotenusa.",
    svg: `<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Metà specchiata tratteggiata -->
      <polygon points="190,26 95,176 190,176" fill="rgba(255,255,255,0.03)" stroke="#475569" stroke-width="1.6" stroke-dasharray="5 5"/>
      <!-- Metà principale -->
      <polygon points="190,26 190,176 285,176" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.6"/>
      <path d="M190 160 L206 160 L206 176" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="176" y="108" fill="#fde68a" font-size="14" font-weight="700" text-anchor="end">i · √3 / 2</text>
      <text x="237" y="196" fill="#6ee7b7" font-size="14" font-weight="700" text-anchor="middle">i / 2</text>
      <text x="252" y="96" fill="#7dd3fc" font-size="15" font-weight="700">i</text>
      <text x="200" y="64" fill="#e2e8f0" font-size="12" font-weight="700">30°</text>
      <text x="252" y="168" fill="#e2e8f0" font-size="12" font-weight="700">60°</text>
      <text x="135" y="168" fill="#64748b" font-size="11">metà gemella</text>
    </svg>`
  },

  "triangolo-45-45-90": {
    caption: "È esattamente metà di un quadrato tagliato lungo la diagonale: i due cateti sono uguali.",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <rect x="108" y="34" width="144" height="144" fill="rgba(255,255,255,0.03)" stroke="#475569" stroke-width="1.6" stroke-dasharray="5 5"/>
      <polygon points="108,34 108,178 252,178" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="2.6"/>
      <path d="M108 162 L124 162 L124 178" fill="none" stroke="#a78bfa" stroke-width="1.8"/>
      <text x="94" y="110" fill="#ddd6fe" font-size="14" font-weight="700" text-anchor="end">c</text>
      <text x="180" y="197" fill="#ddd6fe" font-size="14" font-weight="700" text-anchor="middle">c</text>
      <text x="195" y="96" fill="#fde68a" font-size="14" font-weight="700">i = c√2</text>
      <text x="118" y="72" fill="#e2e8f0" font-size="12" font-weight="700">45°</text>
      <text x="216" y="169" fill="#e2e8f0" font-size="12" font-weight="700">45°</text>
    </svg>`
  },

  "triangolo-18-72-90": {
    caption: "Il triangolo rettangolo 18°-72°-90° nasce dividendo a metà un triangolo isoscele con angolo al vertice di 36° (pentagono regolare).",
    svg: `<svg viewBox="0 0 380 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="190,22 140,174 190,174" fill="rgba(255,255,255,0.03)" stroke="#475569" stroke-width="1.5" stroke-dasharray="5 5"/>
      <polygon points="190,22 190,174 240,174" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.6"/>
      <path d="M190 158 L206 158 L206 174" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="180" y="102" fill="#7dd3fc" font-size="13" font-weight="700" text-anchor="end">c₂ = i·√(10+2√5)/4</text>
      <text x="218" y="195" fill="#6ee7b7" font-size="12.5" font-weight="700" text-anchor="middle">c₁ = i·(√5−1)/4</text>
      <text x="228" y="92" fill="#fde68a" font-size="15" font-weight="700">i</text>
      <text x="195" y="64" fill="#e2e8f0" font-size="11.5" font-weight="700">18°</text>
      <text x="215" y="168" fill="#e2e8f0" font-size="11" font-weight="700">72°</text>
    </svg>`
  },

  "triangolo-equilatero": {
    caption: "Nel triangolo equilatero altezza, mediana, bisettrice e asse coincidono; il centro O divide l'altezza in R = 2/3 h e r = 1/3 h.",
    svg: `<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <circle cx="190" cy="126.7" r="93.3" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5 4"/>
      <circle cx="190" cy="126.7" r="46.7" fill="rgba(52,211,153,0.1)" stroke="#34d399" stroke-width="1.6"/>
      <polygon points="190,33.4 109.2,173.4 270.8,173.4" fill="rgba(255,255,255,0.05)" stroke="#e2e8f0" stroke-width="2.4"/>
      <line x1="190" y1="33.4" x2="190" y2="173.4" stroke="#fbbf24" stroke-width="2.2"/>
      <circle cx="190" cy="126.7" r="4" fill="#fbbf24"/>
      <text x="198" y="88" fill="#7dd3fc" font-size="12.5" font-weight="700">R = 2r</text>
      <text x="198" y="155" fill="#6ee7b7" font-size="12.5" font-weight="700">r</text>
      <text x="190" y="196" fill="#e2e8f0" font-size="13" font-weight="700" text-anchor="middle">l</text>
      <text x="132" y="99" fill="#cbd5e1" font-size="13" font-weight="700">l</text>
      <text x="246" y="99" fill="#cbd5e1" font-size="13" font-weight="700">l</text>
      <text x="176" y="128" fill="#fde68a" font-size="12" font-weight="700" text-anchor="end">O</text>
    </svg>`
  },

  "erone": {
    caption: "Conoscendo solo le lunghezze dei tre lati a, b, c (senza altezza!) si ricava l'area tramite il semiperimetro p = (a+b+c)/2.",
    svg: `<svg viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="150,30 60,155 315,155" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2.5"/>
      <text x="93" y="88" fill="#7dd3fc" font-size="15" font-weight="700">a</text>
      <text x="242" y="86" fill="#a78bfa" font-size="15" font-weight="700">b</text>
      <text x="188" y="175" fill="#fde68a" font-size="15" font-weight="700" text-anchor="middle">c</text>
      <text x="176" y="120" fill="#6ee7b7" font-size="15" font-weight="700" text-anchor="middle">Area A</text>
    </svg>`
  },

  "bisettrice": {
    caption: "La bisettrice CD divide il lato opposto AB in due pezzi proporzionali ai lati adiacenti: AD : DB = AC : CB.",
    svg: `<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- C=(140,28), A=(55,168), B=(345,168) -> AC~163.8, CB~248.2 -> D splits AB in ratio 163.8:248.2 => x=170.3 -->
      <polygon points="140,28 55,168 345,168" fill="rgba(56,189,248,0.08)" stroke="#cbd5e1" stroke-width="2.4"/>
      <line x1="140" y1="28" x2="170.3" y2="168" stroke="#fbbf24" stroke-width="2.8"/>
      <path d="M126 51 A27 27 0 0 0 146 54" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="1.8"/>
      <path d="M146 54 A27 27 0 0 0 163 44" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="140" y="19" fill="#e2e8f0" font-size="13" font-weight="700" text-anchor="middle">C</text>
      <text x="42" y="175" fill="#e2e8f0" font-size="13" font-weight="700">A</text>
      <text x="353" y="175" fill="#e2e8f0" font-size="13" font-weight="700">B</text>
      <text x="170" y="187" fill="#fde68a" font-size="13" font-weight="700" text-anchor="middle">D</text>
      <text x="80" y="95" fill="#7dd3fc" font-size="13" font-weight="700">AC</text>
      <text x="255" y="90" fill="#a78bfa" font-size="13" font-weight="700">CB</text>
      <text x="112" y="187" fill="#7dd3fc" font-size="12.5" font-weight="700" text-anchor="middle">AD</text>
      <text x="258" y="187" fill="#a78bfa" font-size="12.5" font-weight="700" text-anchor="middle">DB</text>
    </svg>`
  },

  "talete": {
    caption: "Rette parallele (a ∥ b ∥ c ∥ d) tagliano due trasversali in segmenti direttamente proporzionali.",
    svg: `<svg viewBox="0 0 420 215" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <line x1="40" y1="36" x2="380" y2="36" stroke="#64748b" stroke-width="2"/>
      <line x1="40" y1="86" x2="380" y2="86" stroke="#64748b" stroke-width="2"/>
      <line x1="40" y1="130" x2="380" y2="130" stroke="#64748b" stroke-width="2"/>
      <line x1="40" y1="190" x2="380" y2="190" stroke="#64748b" stroke-width="2"/>
      <line x1="150" y1="16" x2="88" y2="206" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="265" y1="16" x2="332" y2="206" stroke="#a78bfa" stroke-width="2.6"/>
      <!-- Evidenzia AB / A'B' e CD / C'D' -->
      <line x1="143.5" y1="36" x2="127.2" y2="86" stroke="#34d399" stroke-width="4"/>
      <line x1="272" y1="36" x2="289.7" y2="86" stroke="#34d399" stroke-width="4"/>
      <line x1="112.8" y1="130" x2="93.2" y2="190" stroke="#fbbf24" stroke-width="4"/>
      <line x1="305.2" y1="130" x2="326.3" y2="190" stroke="#fbbf24" stroke-width="4"/>
      <text x="128" y="32" fill="#e2e8f0" font-size="12" font-weight="700">A</text>
      <text x="112" y="82" fill="#e2e8f0" font-size="12" font-weight="700">B</text>
      <text x="97" y="126" fill="#e2e8f0" font-size="12" font-weight="700">C</text>
      <text x="77" y="186" fill="#e2e8f0" font-size="12" font-weight="700">D</text>
      <text x="280" y="32" fill="#e2e8f0" font-size="12" font-weight="700">A'</text>
      <text x="298" y="82" fill="#e2e8f0" font-size="12" font-weight="700">B'</text>
      <text x="313" y="126" fill="#e2e8f0" font-size="12" font-weight="700">C'</text>
      <text x="334" y="186" fill="#e2e8f0" font-size="12" font-weight="700">D'</text>
      <text x="44" y="30" fill="#94a3b8" font-size="11">a</text>
      <text x="44" y="80" fill="#94a3b8" font-size="11">b</text>
      <text x="44" y="124" fill="#94a3b8" font-size="11">c</text>
      <text x="44" y="184" fill="#94a3b8" font-size="11">d</text>
    </svg>`
  },

  // ---------- POLIGONI E QUADRILATERI ----------
  "concavo-convesso": {
    caption: "In un poligono convesso il segmento tra due punti interni resta sempre dentro; in quello concavo può uscire fuori.",
    svg: `<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g transform="translate(15,12)">
        <rect x="0" y="0" width="185" height="146" rx="12" fill="#131c2e" stroke="#24324c"/>
        <polygon points="92,22 145,56 126,112 58,112 39,56" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2.4"/>
        <line x1="60" y1="62" x2="128" y2="78" stroke="#fde68a" stroke-width="2.2"/>
        <circle cx="60" cy="62" r="3.5" fill="#fde68a"/>
        <circle cx="128" cy="78" r="3.5" fill="#fde68a"/>
        <text x="92" y="135" fill="#6ee7b7" font-size="12.5" font-weight="700" text-anchor="middle">Convesso (sempre dentro)</text>
      </g>
      <g transform="translate(220,12)">
        <rect x="0" y="0" width="185" height="146" rx="12" fill="#131c2e" stroke="#24324c"/>
        <polygon points="40,34 92,70 144,34 134,112 50,112" fill="rgba(251,113,133,0.16)" stroke="#fb7185" stroke-width="2.4"/>
        <line x1="56" y1="48" x2="128" y2="48" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="4 3"/>
        <circle cx="56" cy="48" r="3.5" fill="#fde68a"/>
        <circle cx="128" cy="48" r="3.5" fill="#fde68a"/>
        <text x="92" y="135" fill="#fda4af" font-size="12.5" font-weight="700" text-anchor="middle">Concavo (esce fuori)</text>
      </g>
    </svg>`
  },

  "somma-angoli-poligono": {
    caption: "Un poligono di n lati si divide in (n − 2) triangoli (qui n = 5 ⇒ 3 triangoli ⇒ 3 × 180° = 540°).",
    svg: `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="180,22 272,82 238,172 122,172 88,82" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.5"/>
      <line x1="180" y1="22" x2="122" y2="172" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5 4"/>
      <line x1="180" y1="22" x2="238" y2="172" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5 4"/>
      <circle cx="180" cy="22" r="4.5" fill="#fbbf24"/>
      <text x="128" y="112" fill="#e2e8f0" font-size="13" font-weight="700">180°</text>
      <text x="180" y="132" fill="#fde68a" font-size="13" font-weight="700" text-anchor="middle">180°</text>
      <text x="220" y="112" fill="#e2e8f0" font-size="13" font-weight="700">180°</text>
    </svg>`
  },

  "diagonali-poligono": {
    caption: "In un esagono (n = 6) da ogni vertice partono n − 3 = 3 diagonali; totale 6·3/2 = 9 diagonali.",
    svg: `<svg viewBox="0 0 340 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Esagono centro (170,102) r=76 -->
      <polygon points="246,102 208,167.8 132,167.8 94,102 132,36.2 208,36.2" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" stroke-width="2.4"/>
      <!-- Tutte le altre diagonali tenui -->
      <line x1="208" y1="167.8" x2="94" y2="102" stroke="#475569" stroke-width="1.3"/>
      <line x1="208" y1="167.8" x2="132" y2="36.2" stroke="#475569" stroke-width="1.3"/>
      <line x1="208" y1="167.8" x2="208" y2="36.2" stroke="#475569" stroke-width="1.3"/>
      <line x1="132" y1="167.8" x2="132" y2="36.2" stroke="#475569" stroke-width="1.3"/>
      <line x1="132" y1="167.8" x2="208" y2="36.2" stroke="#475569" stroke-width="1.3"/>
      <line x1="94" y1="102" x2="208" y2="36.2" stroke="#475569" stroke-width="1.3"/>
      <!-- Le 3 diagonali dal vertice destro in evidenza -->
      <line x1="246" y1="102" x2="132" y2="167.8" stroke="#fbbf24" stroke-width="2.4"/>
      <line x1="246" y1="102" x2="94" y2="102" stroke="#fbbf24" stroke-width="2.4"/>
      <line x1="246" y1="102" x2="132" y2="36.2" stroke="#fbbf24" stroke-width="2.4"/>
      <circle cx="246" cy="102" r="5" fill="#fbbf24"/>
      <text x="257" y="106" fill="#fde68a" font-size="12.5" font-weight="700">V (3 diag.)</text>
    </svg>`
  },

  "triangolazione-interna": {
    caption: "Esagono (n = 6) con m = 3 punti interni: genera sempre 2m + n − 2 = 2(3) + 6 − 2 = 10 triangoli non sovrapposti.",
    svg: `<svg viewBox="0 0 340 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Vertici esagono -->
      <!-- A=(246,102) B=(208,36) C=(132,36) D=(94,102) E=(132,168) F=(208,168) -->
      <!-- Punti interni: P1=(150,82) P2=(194,88) P3=(168,128) -->
      <polygon points="246,102 208,36 132,36 94,102 132,168 208,168" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="2.5"/>
      <g stroke="#94a3b8" stroke-width="1.6">
        <line x1="150" y1="82" x2="194" y2="88"/>
        <line x1="194" y1="88" x2="168" y2="128"/>
        <line x1="168" y1="128" x2="150" y2="82"/>
        <line x1="150" y1="82" x2="132" y2="36"/>
        <line x1="150" y1="82" x2="208" y2="36"/>
        <line x1="150" y1="82" x2="94" y2="102"/>
        <line x1="194" y1="88" x2="208" y2="36"/>
        <line x1="194" y1="88" x2="246" y2="102"/>
        <line x1="168" y1="128" x2="94" y2="102"/>
        <line x1="168" y1="128" x2="132" y2="168"/>
        <line x1="168" y1="128" x2="208" y2="168"/>
        <line x1="168" y1="128" x2="246" y2="102"/>
      </g>
      <circle cx="150" cy="82" r="4.5" fill="#fbbf24"/>
      <circle cx="194" cy="88" r="4.5" fill="#fbbf24"/>
      <circle cx="168" cy="128" r="4.5" fill="#fbbf24"/>
      <text x="170" y="196" fill="#fde68a" font-size="12.5" font-weight="700" text-anchor="middle">n = 6 lati, m = 3 punti interni → 10 triangoli</text>
    </svg>`
  },

  "quadrilateri": {
    caption: "In un trapezio le due diagonali dividono la figura in due triangoli laterali (rossi) con la stessa area!",
    svg: `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Parallelogramma -->
      <g transform="translate(10,15)">
        <rect x="0" y="0" width="130" height="148" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="34,36 112,36 92,102 14,102" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="34" y1="36" x2="34" y2="102" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="41" y="74" fill="#fde68a" font-size="11.5" font-weight="700">h</text>
        <text x="53" y="116" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">b</text>
        <text x="65" y="136" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">A = b · h</text>
      </g>
      <!-- Rombo -->
      <g transform="translate(145,15)">
        <rect x="0" y="0" width="130" height="148" rx="10" fill="#131c2e" stroke="#24324c"/>
        <polygon points="65,24 108,68 65,112 22,68" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="2.2"/>
        <line x1="65" y1="24" x2="65" y2="112" stroke="#34d399" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="22" y1="68" x2="108" y2="68" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="65" y="136" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">A = d₁·d₂ / 2</text>
      </g>
      <!-- Trapezio aree uguali -->
      <g transform="translate(280,15)">
        <rect x="0" y="0" width="130" height="148" rx="10" fill="#131c2e" stroke="#24324c"/>
        <!-- Vertici: D=(40,36) C=(92,36) B=(114,104) A=(16,104); incrocio diagonali O=(65.3,68.8) -->
        <polygon points="16,104 40,36 65.3,68.8" fill="rgba(251,113,133,0.34)" stroke="#fb7185" stroke-width="1.5"/>
        <polygon points="114,104 92,36 65.3,68.8" fill="rgba(251,113,133,0.34)" stroke="#fb7185" stroke-width="1.5"/>
        <polygon points="40,36 92,36 114,104 16,104" fill="none" stroke="#e2e8f0" stroke-width="2.1"/>
        <line x1="16" y1="104" x2="92" y2="36" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="114" y1="104" x2="40" y2="36" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="41" y="75" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">S</text>
        <text x="90" y="75" fill="#fecdd3" font-size="11" font-weight="700" text-anchor="middle">S</text>
        <text x="65" y="136" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">Aree laterali =</text>
      </g>
    </svg>`
  },

  "apotema-regolari": {
    caption: "L'apotema a è il segmento perpendicolare dal centro al lato (il raggio del cerchio inscritto nel poligono regolare).",
    svg: `<svg viewBox="0 0 340 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="246,102 208,167.8 132,167.8 94,102 132,36.2 208,36.2" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="2.4"/>
      <circle cx="170" cy="102" r="65.8" fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="5 4"/>
      <polygon points="170,102 132,167.8 208,167.8" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.8"/>
      <line x1="170" y1="102" x2="170" y2="167.8" stroke="#34d399" stroke-width="2.8"/>
      <path d="M170 156 L182 156 L182 167.8" fill="none" stroke="#34d399" stroke-width="1.6"/>
      <circle cx="170" cy="102" r="4" fill="#fbbf24"/>
      <text x="178" y="140" fill="#6ee7b7" font-size="14" font-weight="700">a</text>
      <text x="170" y="187" fill="#fde68a" font-size="13.5" font-weight="700" text-anchor="middle">l (lato)</text>
      <text x="170" y="92" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">O</text>
    </svg>`
  },

  "pentagono-aureo": {
    caption: "Nel pentagono regolare il rapporto tra qualsiasi diagonale d e il lato l è sempre il numero aureo φ ≈ 1,618.",
    svg: `<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Pentagono centro (170,108) R=82 -->
      <polygon points="170,26 248,82.7 218.2,174.3 121.8,174.3 92,82.7" fill="rgba(251,191,36,0.08)" stroke="#38bdf8" stroke-width="2.5"/>
      <line x1="92" y1="82.7" x2="248" y2="82.7" stroke="#fbbf24" stroke-width="3"/>
      <text x="170" y="74" fill="#fde68a" font-size="14" font-weight="700" text-anchor="middle">d (diagonale)</text>
      <text x="170" y="193" fill="#7dd3fc" font-size="14" font-weight="700" text-anchor="middle">l (lato)</text>
      <text x="170" y="132" fill="#e2e8f0" font-size="13.5" font-weight="700" text-anchor="middle">d / l = φ ≈ 1,618</text>
    </svg>`
  },

  "esagono-apotema": {
    caption: "Ogni triangolo dell'esagono regolare è equilatero: conoscendo solo l'apotema a si ricava subito il lato l = 2a / √3.",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="256,100 218,165.8 142,165.8 104,100 142,34.2 218,34.2" fill="rgba(52,211,153,0.1)" stroke="#34d399" stroke-width="2.4"/>
      <polygon points="180,100 142,165.8 218,165.8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
      <line x1="180" y1="100" x2="180" y2="165.8" stroke="#fbbf24" stroke-width="2.8"/>
      <path d="M180 154 L192 154 L192 165.8" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="188" y="138" fill="#fde68a" font-size="14" font-weight="700">a</text>
      <text x="180" y="187" fill="#7dd3fc" font-size="13" font-weight="700" text-anchor="middle">l = 2a / √3</text>
      <text x="180" y="88" fill="#6ee7b7" font-size="12" font-weight="700" text-anchor="middle">6 triangoli =</text>
    </svg>`
  },

  // ---------- CIRCONFERENZA ----------
  "cerchio-base": {
    caption: "Il raggio r collega centro e bordo; il diametro d = 2r attraversa tutto il cerchio passando per O.",
    svg: `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <circle cx="180" cy="98" r="74" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="3"/>
      <line x1="106" y1="98" x2="254" y2="98" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="180" y1="98" x2="232" y2="46" stroke="#fbbf24" stroke-width="2.8"/>
      <circle cx="180" cy="98" r="4.5" fill="#edf2f7"/>
      <text x="168" y="90" fill="#e2e8f0" font-size="13" font-weight="700">O</text>
      <text x="200" y="66" fill="#fde68a" font-size="14" font-weight="700">r</text>
      <text x="150" y="116" fill="#ddd6fe" font-size="13" font-weight="700">d = 2r</text>
      <text x="266" y="76" fill="#7dd3fc" font-size="12.5" font-weight="700">C = 2πr</text>
      <text x="180" y="142" fill="#7dd3fc" font-size="12.5" font-weight="700" text-anchor="middle">A = πr²</text>
    </svg>`
  },

  "angolo-centro": {
    caption: "L'angolo al centro α è sempre il doppio dell'angolo alla circonferenza β che insiste sullo stesso arco AB.",
    svg: `<svg viewBox="0 0 380 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <circle cx="190" cy="104" r="78" fill="rgba(56,189,248,0.06)" stroke="#94a3b8" stroke-width="2.2"/>
      <!-- Arco evidenziato in basso: A=(126,149), B=(254,149) -->
      <path d="M126 149 A78 78 0 0 0 254 149" fill="none" stroke="#34d399" stroke-width="4"/>
      <!-- Angolo al centro O=(190,104) -->
      <line x1="190" y1="104" x2="126" y2="149" stroke="#fbbf24" stroke-width="2.3"/>
      <line x1="190" y1="104" x2="254" y2="149" stroke="#fbbf24" stroke-width="2.3"/>
      <!-- Angolo alla circonferenza V=(156,34) -->
      <line x1="156" y1="34" x2="126" y2="149" stroke="#38bdf8" stroke-width="2.3"/>
      <line x1="156" y1="34" x2="254" y2="149" stroke="#38bdf8" stroke-width="2.3"/>
      <circle cx="190" cy="104" r="4" fill="#fbbf24"/>
      <circle cx="156" cy="34" r="4" fill="#38bdf8"/>
      <text x="190" y="94" fill="#fde68a" font-size="12" font-weight="700" text-anchor="middle">O</text>
      <text x="190" y="131" fill="#fde68a" font-size="14" font-weight="700" text-anchor="middle">α = 2β</text>
      <text x="159" y="64" fill="#7dd3fc" font-size="14" font-weight="700">β</text>
      <text x="111" y="159" fill="#6ee7b7" font-size="13" font-weight="700">A</text>
      <text x="260" y="159" fill="#6ee7b7" font-size="13" font-weight="700">B</text>
      <text x="154" y="22" fill="#7dd3fc" font-size="13" font-weight="700" text-anchor="middle">V</text>
    </svg>`
  },

  "inscritti-circoscritti": {
    caption: "Inscrivibile (ciclico): assi nello stesso centro O. Circoscrivibile: bisettrici nello stesso centro I.",
    svg: `<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g transform="translate(15,10)">
        <rect x="0" y="0" width="185" height="160" rx="12" fill="#131c2e" stroke="#24324c"/>
        <circle cx="92" cy="74" r="52" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="2.2"/>
        <polygon points="92,22 140,62 118,120 52,110 44,54" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
        <circle cx="92" cy="74" r="3.8" fill="#fbbf24"/>
        <text x="92" y="145" fill="#7dd3fc" font-size="11.5" font-weight="700" text-anchor="middle">Inscritto (circocentro)</text>
      </g>
      <g transform="translate(220,10)">
        <rect x="0" y="0" width="185" height="160" rx="12" fill="#131c2e" stroke="#24324c"/>
        <polygon points="50,30 144,34 156,118 32,114" fill="rgba(52,211,153,0.08)" stroke="#e2e8f0" stroke-width="2.2"/>
        <circle cx="93" cy="74" r="41.5" fill="none" stroke="#34d399" stroke-width="2.2"/>
        <circle cx="93" cy="74" r="3.8" fill="#fbbf24"/>
        <text x="92" y="145" fill="#6ee7b7" font-size="11.5" font-weight="700" text-anchor="middle">Circoscritto (incentro)</text>
      </g>
    </svg>`
  },

  "poligono-circoscritto": {
    caption: "Collegando il centro O ai vertici si ottengono triangoli che hanno tutti la stessa altezza r: la somma delle aree è p · r.",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="105,30 265,38 292,165 78,162" fill="rgba(52,211,153,0.1)" stroke="#e2e8f0" stroke-width="2.4"/>
      <circle cx="184" cy="99" r="64.5" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" stroke-width="2"/>
      <line x1="184" y1="99" x2="105" y2="30" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="184" y1="99" x2="265" y2="38" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="184" y1="99" x2="292" y2="165" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="184" y1="99" x2="78" y2="162" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="184" y1="99" x2="184" y2="163.5" stroke="#fbbf24" stroke-width="2.8"/>
      <path d="M184 152 L196 152 L196 163.5" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
      <circle cx="184" cy="99" r="4" fill="#fbbf24"/>
      <text x="193" y="138" fill="#fde68a" font-size="14" font-weight="700">r</text>
      <text x="184" y="185" fill="#e2e8f0" font-size="13" font-weight="700" text-anchor="middle">Area = (Perimetro × r) / 2 = p · r</text>
    </svg>`
  },

  "raggio-inscritta-rettangolo": {
    caption: "In un triangolo rettangolo di cateti a, b e ipotenusa c, i segmenti di tangenza mostrano che r = (a + b − c) / 2.",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Triangolo 3-4-5 scalato x36: (80,170), (224,170), (80,62) -> r=36, incentro=(116,134) -->
      <polygon points="80,170 224,170 80,62" fill="rgba(56,189,248,0.1)" stroke="#e2e8f0" stroke-width="2.4"/>
      <circle cx="116" cy="134" r="36" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="2.2"/>
      <!-- Quadrato r x r nell'angolo retto -->
      <rect x="80" y="134" width="36" height="36" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.8"/>
      <circle cx="116" cy="134" r="3.5" fill="#fbbf24"/>
      <text x="98" y="157" fill="#fde68a" font-size="12" font-weight="700" text-anchor="middle">r</text>
      <text x="64" y="120" fill="#7dd3fc" font-size="14" font-weight="700" text-anchor="end">a</text>
      <text x="152" y="190" fill="#a78bfa" font-size="14" font-weight="700" text-anchor="middle">b</text>
      <text x="165" y="106" fill="#f9a8d4" font-size="14" font-weight="700">c</text>
      <text x="275" y="110" fill="#cbd5e1" font-size="12">Es. 3-4-5:</text>
      <text x="275" y="130" fill="#6ee7b7" font-size="12.5" font-weight="700">r = (3+4−5)/2 = 1</text>
    </svg>`
  },

  "teorema-corde": {
    caption: "Due corde AB e CD che si incrociano in O dentro il cerchio soddisfano sempre AO · OB = CO · OD.",
    svg: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <circle cx="180" cy="100" r="76" fill="rgba(56,189,248,0.08)" stroke="#94a3b8" stroke-width="2.2"/>
      <line x1="112" y1="134" x2="251" y2="73" stroke="#38bdf8" stroke-width="2.8"/>
      <line x1="146" y1="32" x2="218" y2="166" stroke="#fbbf24" stroke-width="2.8"/>
      <circle cx="183.7" cy="102.5" r="4.8" fill="#edf2f7" stroke="#090d14" stroke-width="1.5"/>
      <text x="97" y="142" fill="#7dd3fc" font-size="13" font-weight="700">A</text>
      <text x="257" y="74" fill="#7dd3fc" font-size="13" font-weight="700">B</text>
      <text x="135" y="27" fill="#fde68a" font-size="13" font-weight="700">C</text>
      <text x="223" y="179" fill="#fde68a" font-size="13" font-weight="700">D</text>
      <text x="195" y="114" fill="#e2e8f0" font-size="12.5" font-weight="700">O</text>
    </svg>`
  },

  "tangente-secante": {
    caption: "Da un punto esterno P, il quadrato della tangente PA è uguale al prodotto PC · PD della secante.",
    svg: `<svg viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <circle cx="255" cy="112" r="68" fill="rgba(56,189,248,0.08)" stroke="#94a3b8" stroke-width="2.2"/>
      <!-- P=(52,118), tangente alto circa A=(232,48) exact: dist=203.1, t=sqrt(203.1^2-68^2)=191.4 -->
      <line x1="52" y1="118" x2="232" y2="47.9" stroke="#fbbf24" stroke-width="2.8"/>
      <line x1="52" y1="118" x2="320" y2="136" stroke="#38bdf8" stroke-width="2.8"/>
      <circle cx="52" cy="118" r="4.5" fill="#edf2f7"/>
      <circle cx="232" cy="47.9" r="4.5" fill="#fbbf24"/>
      <circle cx="187.5" cy="127" r="4.2" fill="#38bdf8"/>
      <circle cx="318.8" cy="135.9" r="4.2" fill="#38bdf8"/>
      <text x="38" y="123" fill="#e2e8f0" font-size="13.5" font-weight="700">P</text>
      <text x="235" y="37" fill="#fde68a" font-size="13.5" font-weight="700">A (tangenza)</text>
      <text x="184" y="148" fill="#7dd3fc" font-size="13" font-weight="700">C</text>
      <text x="326" y="142" fill="#7dd3fc" font-size="13" font-weight="700">D</text>
    </svg>`
  },

  "secanti": {
    caption: "Due secanti uscenti da P soddisfano sempre: PA · PB = PC · PD (pezzo esterno × intero segmento).",
    svg: `<svg viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <circle cx="258" cy="105" r="70" fill="rgba(56,189,248,0.08)" stroke="#94a3b8" stroke-width="2.2"/>
      <line x1="48" y1="108" x2="324" y2="66" stroke="#38bdf8" stroke-width="2.7"/>
      <line x1="48" y1="108" x2="318" y2="146" stroke="#a78bfa" stroke-width="2.7"/>
      <circle cx="48" cy="108" r="4.5" fill="#edf2f7"/>
      <circle cx="190" cy="86.4" r="4.2" fill="#38bdf8"/>
      <circle cx="318.2" cy="66.9" r="4.2" fill="#38bdf8"/>
      <circle cx="195.8" cy="128.7" r="4.2" fill="#a78bfa"/>
      <circle cx="316" cy="145.6" r="4.2" fill="#a78bfa"/>
      <text x="34" y="113" fill="#e2e8f0" font-size="13.5" font-weight="700">P</text>
      <text x="184" y="75" fill="#7dd3fc" font-size="13" font-weight="700">A</text>
      <text x="326" y="64" fill="#7dd3fc" font-size="13" font-weight="700">B</text>
      <text x="190" y="149" fill="#ddd6fe" font-size="13" font-weight="700">C</text>
      <text x="324" y="156" fill="#ddd6fe" font-size="13" font-weight="700">D</text>
    </svg>`
  },

  "tre-cerchi-tangenti": {
    caption: "Tre circonferenze tangenti tra loro e appoggiate sulla stessa retta: se r₃ è in mezzo, 1/√r₃ = 1/√r₁ + 1/√r₂.",
    svg: `<svg viewBox="0 0 420 185" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Linea base y=155. r1=52 (x=120), r2=52 (x=224 -> no wait, r3 nestled: d13=2*sqrt(r1*r3), d12=2*sqrt(r1*r2)). Let r1=52, r2=52 => r3=13! x3=210, x1=210-52=158, x2=210+52=262 -->
      <line x1="30" y1="155" x2="390" y2="155" stroke="#cbd5e1" stroke-width="2.5"/>
      <circle cx="158" cy="103" r="52" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.4"/>
      <circle cx="262" cy="103" r="52" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="2.4"/>
      <circle cx="210" cy="142" r="13" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2.2"/>
      <text x="158" y="107" fill="#7dd3fc" font-size="14" font-weight="700" text-anchor="middle">r₁</text>
      <text x="262" y="107" fill="#ddd6fe" font-size="14" font-weight="700" text-anchor="middle">r₂</text>
      <text x="210" y="122" fill="#fde68a" font-size="12" font-weight="700" text-anchor="middle">r₃</text>
      <text x="210" y="176" fill="#94a3b8" font-size="12" text-anchor="middle">d(r₁,r₂) = 2√(r₁r₂) = 2√(r₁r₃) + 2√(r₂r₃)</text>
    </svg>`
  },

  "equazione-circonferenza": {
    caption: "La circonferenza x² + y² = r² ha centro in (0,0): i punti dentro soddisfano x² + y² < r² (distanza < r).",
    svg: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Assi -->
      <line x1="60" y1="112" x2="305" y2="112" stroke="#64748b" stroke-width="1.8"/>
      <line x1="180" y1="20" x2="180" y2="205" stroke="#64748b" stroke-width="1.8"/>
      <text x="310" y="116" fill="#94a3b8" font-size="13" font-weight="700">x</text>
      <text x="186" y="24" fill="#94a3b8" font-size="13" font-weight="700">y</text>
      <!-- Cerchio -->
      <circle cx="180" cy="112" r="72" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="180" y1="112" x2="231" y2="61" stroke="#fbbf24" stroke-width="2.4"/>
      <circle cx="180" cy="112" r="4" fill="#edf2f7"/>
      <circle cx="204" cy="136" r="4" fill="#34d399"/>
      <text x="164" y="128" fill="#cbd5e1" font-size="11.5">(0,0)</text>
      <text x="204" y="79" fill="#fde68a" font-size="13" font-weight="700">r</text>
      <text x="212" y="140" fill="#6ee7b7" font-size="11.5" font-weight="700">x²+y² &lt; r²</text>
      <text x="256" y="54" fill="#7dd3fc" font-size="11.5" font-weight="700">x²+y² = r²</text>
    </svg>`
  },

  "baricentro-cartesiano": {
    caption: "Il baricentro G di un triangolo nel piano cartesiano ha come coordinate la media aritmetica delle coordinate dei vertici.",
    svg: `<svg viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <line x1="40" y1="180" x2="335" y2="180" stroke="#64748b" stroke-width="1.8"/>
      <line x1="58" y1="20" x2="58" y2="196" stroke="#64748b" stroke-width="1.8"/>
      <polygon points="88,150 298,120 148,46" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.3"/>
      <!-- G=(178,105.3) -->
      <circle cx="88" cy="150" r="4.2" fill="#e2e8f0"/>
      <circle cx="298" cy="120" r="4.2" fill="#e2e8f0"/>
      <circle cx="148" cy="46" r="4.2" fill="#e2e8f0"/>
      <circle cx="178" cy="105.3" r="5.5" fill="#fbbf24"/>
      <text x="72" y="167" fill="#cbd5e1" font-size="11.5">A(x₁,y₁)</text>
      <text x="266" y="139" fill="#cbd5e1" font-size="11.5">B(x₂,y₂)</text>
      <text x="155" y="42" fill="#cbd5e1" font-size="11.5">C(x₃,y₃)</text>
      <text x="188" y="109" fill="#fde68a" font-size="13" font-weight="700">G</text>
    </svg>`
  },

  // ---------- GEOMETRIA SOLIDA ----------
  "eulero-poliedri": {
    caption: "Per il cubo: V = 8 vertici, S = 12 spigoli, F = 6 facce ⇒ 8 − 12 + 6 = 2.",
    svg: `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <!-- Cubo -->
      <polygon points="118,68 208,68 208,158 118,158" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.2"/>
      <polygon points="154,36 244,36 244,126 154,126" fill="rgba(167,139,250,0.08)" stroke="#94a3b8" stroke-width="1.8"/>
      <line x1="118" y1="68" x2="154" y2="36" stroke="#38bdf8" stroke-width="2.2"/>
      <line x1="208" y1="68" x2="244" y2="36" stroke="#38bdf8" stroke-width="2.2"/>
      <line x1="208" y1="158" x2="244" y2="126" stroke="#38bdf8" stroke-width="2.2"/>
      <line x1="118" y1="158" x2="154" y2="126" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 4"/>
      <circle cx="118" cy="68" r="3.8" fill="#fbbf24"/>
      <circle cx="208" cy="68" r="3.8" fill="#fbbf24"/>
      <circle cx="208" cy="158" r="3.8" fill="#fbbf24"/>
      <circle cx="118" cy="158" r="3.8" fill="#fbbf24"/>
      <circle cx="154" cy="36" r="3.8" fill="#fbbf24"/>
      <circle cx="244" cy="36" r="3.8" fill="#fbbf24"/>
      <circle cx="244" cy="126" r="3.8" fill="#fbbf24"/>
      <circle cx="154" cy="126" r="3.8" fill="#fbbf24"/>
      <text x="180" y="182" fill="#e2e8f0" font-size="12.5" font-weight="700" text-anchor="middle">V (8) − S (12) + F (6) = 2</text>
    </svg>`
  },

  "prisma": {
    caption: "Il parallelepipedo è come una pila di fogli tutti uguali alla base A_b, alta h.",
    svg: `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="96,154 226,154 268,122 138,122" fill="rgba(52,211,153,0.2)" stroke="#34d399" stroke-width="2"/>
      <polygon points="96,62 226,62 268,30 138,30" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.2"/>
      <line x1="96" y1="62" x2="96" y2="154" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="226" y1="62" x2="226" y2="154" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="268" y1="30" x2="268" y2="122" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="138" y1="30" x2="138" y2="122" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 4"/>
      <text x="168" y="143" fill="#6ee7b7" font-size="12.5" font-weight="700">A_b</text>
      <text x="278" y="80" fill="#fde68a" font-size="14" font-weight="700">h</text>
      <text x="160" y="175" fill="#7dd3fc" font-size="12.5" font-weight="700" text-anchor="middle">a</text>
      <text x="256" y="145" fill="#a78bfa" font-size="12.5" font-weight="700">b</text>
    </svg>`
  },

  "piramide": {
    caption: "h è l'altezza interna (perpendicolare alla base), mentre a è l'apotema (altezza di una faccia triangolare).",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="90,162 214,162 262,126 138,126" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2"/>
      <line x1="176" y1="28" x2="90" y2="162" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="176" y1="28" x2="214" y2="162" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="176" y1="28" x2="262" y2="126" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="176" y1="28" x2="138" y2="126" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 4"/>
      <line x1="176" y1="28" x2="176" y2="144" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>
      <line x1="176" y1="28" x2="238" y2="144" stroke="#34d399" stroke-width="2.4"/>
      <text x="167" y="102" fill="#fde68a" font-size="14" font-weight="700" text-anchor="end">h</text>
      <text x="218" y="96" fill="#6ee7b7" font-size="14" font-weight="700">a</text>
      <text x="150" y="182" fill="#7dd3fc" font-size="12.5" font-weight="700">Base A_b</text>
    </svg>`
  },

  "tronco-piramide": {
    caption: "Si ottiene tagliando la punta di una piramide con un piano parallelo alla base (basi A_B e A_b, altezza h).",
    svg: `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="80,158 232,158 280,122 128,122" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.2"/>
      <polygon points="134,76 206,76 232,56 160,56" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
      <line x1="80" y1="158" x2="134" y2="76" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="232" y1="158" x2="206" y2="76" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="280" y1="122" x2="232" y2="56" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="128" y1="122" x2="160" y2="56" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
      <line x1="180" y1="66" x2="180" y2="140" stroke="#34d399" stroke-width="2.4" stroke-dasharray="5 3"/>
      <text x="190" y="108" fill="#6ee7b7" font-size="14" font-weight="700">h</text>
      <text x="180" y="50" fill="#fde68a" font-size="12.5" font-weight="700" text-anchor="middle">A_b</text>
      <text x="180" y="177" fill="#7dd3fc" font-size="12.5" font-weight="700" text-anchor="middle">A_B</text>
    </svg>`
  },

  "cilindro": {
    caption: "Aprendo la superficie laterale di un cilindro si ottiene un rettangolo largo 2πr e alto h.",
    svg: `<svg viewBox="0 0 420 185" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g transform="translate(20,10)">
        <ellipse cx="75" cy="138" rx="54" ry="18" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="21" y1="36" x2="21" y2="138" stroke="#e2e8f0" stroke-width="2.2"/>
        <line x1="129" y1="36" x2="129" y2="138" stroke="#e2e8f0" stroke-width="2.2"/>
        <ellipse cx="75" cy="36" rx="54" ry="18" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="75" y1="36" x2="129" y2="36" stroke="#fbbf24" stroke-width="2.4"/>
        <text x="102" y="30" fill="#fde68a" font-size="12.5" font-weight="700" text-anchor="middle">r</text>
        <text x="139" y="92" fill="#6ee7b7" font-size="13" font-weight="700">h</text>
      </g>
      <text x="200" y="100" fill="#94a3b8" font-size="22">→</text>
      <g transform="translate(232,38)">
        <rect x="0" y="10" width="164" height="96" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" stroke-width="2.2"/>
        <text x="82" y="64" fill="#ddd6fe" font-size="13" font-weight="700" text-anchor="middle">A_L = 2πr · h</text>
        <text x="82" y="126" fill="#7dd3fc" font-size="12" font-weight="700" text-anchor="middle">2πr</text>
        <text x="-10" y="62" fill="#6ee7b7" font-size="12" font-weight="700" text-anchor="end">h</text>
      </g>
    </svg>`
  },

  "cono": {
    caption: "Altezza h, raggio di base r e apotema a formano un triangolo rettangolo: a² = h² + r².",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <ellipse cx="180" cy="154" rx="74" ry="22" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="2.2"/>
      <line x1="180" y1="26" x2="106" y2="154" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="180" y1="26" x2="254" y2="154" stroke="#34d399" stroke-width="2.8"/>
      <line x1="180" y1="26" x2="180" y2="154" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>
      <line x1="180" y1="154" x2="254" y2="154" stroke="#a78bfa" stroke-width="2.4"/>
      <path d="M180 140 L194 140 L194 154" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
      <text x="169" y="102" fill="#fde68a" font-size="14" font-weight="700" text-anchor="end">h</text>
      <text x="228" y="92" fill="#6ee7b7" font-size="14" font-weight="700">a</text>
      <text x="218" y="148" fill="#ddd6fe" font-size="14" font-weight="700" text-anchor="middle">r</text>
    </svg>`
  },

  "tronco-cono": {
    caption: "Cono tagliato in cima: raggio grande R, raggio piccolo r, altezza h e apotema a.",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <ellipse cx="180" cy="156" rx="84" ry="22" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.2"/>
      <ellipse cx="180" cy="54" rx="44" ry="13" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
      <line x1="136" y1="54" x2="96" y2="156" stroke="#e2e8f0" stroke-width="2.2"/>
      <line x1="224" y1="54" x2="264" y2="156" stroke="#34d399" stroke-width="2.8"/>
      <line x1="180" y1="54" x2="180" y2="156" stroke="#a78bfa" stroke-width="2.2" stroke-dasharray="5 3"/>
      <line x1="180" y1="54" x2="224" y2="54" stroke="#fbbf24" stroke-width="2.2"/>
      <line x1="180" y1="156" x2="264" y2="156" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="202" y="48" fill="#fde68a" font-size="13" font-weight="700" text-anchor="middle">r</text>
      <text x="222" y="149" fill="#7dd3fc" font-size="13" font-weight="700" text-anchor="middle">R</text>
      <text x="171" y="112" fill="#ddd6fe" font-size="14" font-weight="700" text-anchor="end">h</text>
      <text x="255" y="106" fill="#6ee7b7" font-size="14" font-weight="700">a</text>
    </svg>`
  },

  "sfera": {
    caption: "La sfera dipende da un solo numero: il raggio r dal centro O a qualsiasi punto della superficie.",
    svg: `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs>
        <radialGradient id="sg" cx="35%" cy="32%" r="70%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.25"/>
        </radialGradient>
      </defs>
      <circle cx="180" cy="98" r="74" fill="url(#sg)" stroke="#38bdf8" stroke-width="2.4"/>
      <ellipse cx="180" cy="98" rx="74" ry="22" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>
      <line x1="180" y1="98" x2="254" y2="98" stroke="#fbbf24" stroke-width="2.8"/>
      <circle cx="180" cy="98" r="4.2" fill="#edf2f7"/>
      <text x="217" y="90" fill="#fde68a" font-size="15" font-weight="700" text-anchor="middle">r</text>
      <text x="167" y="92" fill="#e2e8f0" font-size="12.5" font-weight="700">O</text>
    </svg>`
  },

  // ---------- TRIGONOMETRIA ----------
  "cerchio-trig": {
    caption: "Sulla circonferenza di raggio 1, cos(α) è la proiezione orizzontale (x) e sin(α) quella verticale (y).",
    svg: `<svg viewBox="0 0 380 225" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <line x1="55" y1="120" x2="325" y2="120" stroke="#64748b" stroke-width="1.8"/>
      <line x1="175" y1="18" x2="175" y2="210" stroke="#64748b" stroke-width="1.8"/>
      <circle cx="175" cy="120" r="82" fill="rgba(56,189,248,0.06)" stroke="#94a3b8" stroke-width="2"/>
      <!-- Punto a 40°: x=175+82*0.766=237.8, y=120-82*0.643=67.3 -->
      <line x1="175" y1="120" x2="237.8" y2="67.3" stroke="#e2e8f0" stroke-width="2.5"/>
      <line x1="237.8" y1="67.3" x2="237.8" y2="120" stroke="#34d399" stroke-width="3.2"/>
      <line x1="175" y1="120" x2="237.8" y2="120" stroke="#fbbf24" stroke-width="3.2"/>
      <path d="M198 120 A23 23 0 0 0 192.6 105.2" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.8"/>
      <circle cx="237.8" cy="67.3" r="4.5" fill="#38bdf8"/>
      <text x="206" y="114" fill="#7dd3fc" font-size="13" font-weight="700">α</text>
      <text x="206" y="140" fill="#fde68a" font-size="13" font-weight="700" text-anchor="middle">cos α</text>
      <text x="247" y="96" fill="#6ee7b7" font-size="13" font-weight="700">sin α</text>
      <text x="198" y="83" fill="#e2e8f0" font-size="12" font-weight="700">1</text>
      <text x="246" y="61" fill="#7dd3fc" font-size="12">P(cos α, sin α)</text>
    </svg>`
  },

  "triangolo-generico-trig": {
    caption: "In ogni triangolo qualunque il lato a è opposto ad α, b è opposto a β e c è opposto a γ.",
    svg: `<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <polygon points="155,32 62,168 338,168" fill="rgba(45,212,191,0.1)" stroke="#cbd5e1" stroke-width="2.4"/>
      <path d="M90 168 A28 28 0 0 0 78 145" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.8"/>
      <path d="M310 168 A28 28 0 0 1 317 151" fill="rgba(167,139,250,0.28)" stroke="#a78bfa" stroke-width="1.8"/>
      <path d="M139 55 A28 28 0 0 0 178 49" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="100" y="159" fill="#7dd3fc" font-size="13.5" font-weight="700">α</text>
      <text x="295" y="159" fill="#ddd6fe" font-size="13.5" font-weight="700">β</text>
      <text x="157" y="72" fill="#fde68a" font-size="13.5" font-weight="700">γ</text>
      <text x="255" y="92" fill="#7dd3fc" font-size="15" font-weight="700">a</text>
      <text x="95" y="94" fill="#ddd6fe" font-size="15" font-weight="700">b</text>
      <text x="200" y="189" fill="#fde68a" font-size="15" font-weight="700" text-anchor="middle">c</text>
      <text x="48" y="176" fill="#e2e8f0" font-size="12.5" font-weight="700">A</text>
      <text x="346" y="176" fill="#e2e8f0" font-size="12.5" font-weight="700">B</text>
      <text x="155" y="21" fill="#e2e8f0" font-size="12.5" font-weight="700" text-anchor="middle">C</text>
    </svg>`
  },

  "corda-cerchio": {
    caption: "I due raggi r e la corda c formano un triangolo isoscele con angolo al centro α: si applica Carnot oppure c = 2r·sin(α/2).",
    svg: `<svg viewBox="0 0 360 205" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <circle cx="180" cy="106" r="78" fill="rgba(45,212,191,0.08)" stroke="#94a3b8" stroke-width="2.2"/>
      <!-- O=(180,106), A=(120,56), B=(245,62) -->
      <line x1="180" y1="106" x2="120" y2="56" stroke="#38bdf8" stroke-width="2.4"/>
      <line x1="180" y1="106" x2="245" y2="62" stroke="#38bdf8" stroke-width="2.4"/>
      <line x1="120" y1="56" x2="245" y2="62" stroke="#fbbf24" stroke-width="3.2"/>
      <path d="M161 90 A25 25 0 0 1 200 92" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="1.8"/>
      <circle cx="180" cy="106" r="4" fill="#edf2f7"/>
      <text x="180" y="126" fill="#e2e8f0" font-size="12.5" font-weight="700" text-anchor="middle">O</text>
      <text x="180" y="83" fill="#6ee7b7" font-size="13.5" font-weight="700" text-anchor="middle">α</text>
      <text x="140" y="92" fill="#7dd3fc" font-size="13.5" font-weight="700">r</text>
      <text x="220" y="95" fill="#7dd3fc" font-size="13.5" font-weight="700">r</text>
      <text x="183" y="48" fill="#fde68a" font-size="14" font-weight="700" text-anchor="middle">corda c</text>
    </svg>`
  }
};
