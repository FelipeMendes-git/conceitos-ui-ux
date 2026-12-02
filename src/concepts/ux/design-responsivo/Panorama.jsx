import { memo } from 'react'
import styles from './panorama.module.css'

/*
 * A imagem que muda de recorte. O desenho é um só, bem largo; a moldura muda de
 * proporção com a folha, e o assunto (sol e barco) fica no miolo, que aparece
 * em todos os recortes.
 */
export default memo(function Panorama() {
  return (
    <figure className={styles.figure}>
      <svg
        viewBox="0 0 2000 700"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Uma baía ao entardecer: sol amarelo sobre montanhas verde-azuladas e um barco a vela no centro."
      >
        <defs>
          <linearGradient id="dr-ceu" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fb9b4" />
            <stop offset="0.5" stopColor="#f6d9a4" />
            <stop offset="1" stopColor="#ffc879" />
          </linearGradient>
          <linearGradient id="dr-mar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#58a7a4" />
            <stop offset="0.5" stopColor="#1d6f78" />
            <stop offset="1" stopColor="#0b4650" />
          </linearGradient>
          <radialGradient id="dr-brilho">
            <stop offset="0" stopColor="#fff0bd" />
            <stop offset="1" stopColor="#fff0bd" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dr-longe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5d9f9e" />
            <stop offset="1" stopColor="#a5c8ae" />
          </linearGradient>
          <linearGradient id="dr-meio" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c6871" />
            <stop offset="1" stopColor="#4b9393" />
          </linearGradient>
          <linearGradient id="dr-perto" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a3942" />
            <stop offset="1" stopColor="#15545d" />
          </linearGradient>
          <linearGradient id="dr-vela" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffe9c4" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>

        <rect width="2000" height="700" fill="url(#dr-ceu)" />
        <circle cx="1060" cy="245" r="330" fill="url(#dr-brilho)" />
        <circle cx="1060" cy="245" r="88" fill="#ffdc6b" />

        <g fill="#fff3df" opacity="0.6">
          <path d="M180 150q70-34 150-8 62-30 128 2 46-4 70 20H120q18-20 60-14z" />
          <path d="M1420 110q60-30 126-6 70-22 120 10 40 0 54 18h-350q14-22 50-22z" />
          <path d="M720 92q40-20 92-4 44-10 74 12H688q10-10 32-8z" />
        </g>

        <path
          d="M0 400C90 350 150 300 240 290S380 350 470 338 620 232 700 228s130 96 220 112 160-40 250-28 140 46 220 40 190-124 290-122 190 92 320 88V470H0z"
          fill="url(#dr-longe)"
        />
        <path
          d="M0 340C60 300 110 210 190 206s110 116 190 160 170 22 260 52 120 40 190 42H0zM2000 300c-70-20-130-122-206-130-92-10-120 128-190 190s-180 30-260 64c-50 22-90 34-130 36h786z"
          fill="url(#dr-meio)"
        />

        <rect y="456" width="2000" height="244" fill="url(#dr-mar)" />

        <g fill="#ffdc6b">
          <rect x="968" y="466" width="184" height="5" rx="2.5" opacity="0.95" />
          <rect x="1080" y="484" width="90" height="5" rx="2.5" opacity="0.85" />
          <rect x="1060" y="504" width="130" height="6" rx="3" opacity="0.7" />
          <rect x="1076" y="528" width="84" height="6" rx="3" opacity="0.6" />
          <rect x="1070" y="566" width="120" height="7" rx="3.5" opacity="0.45" />
          <rect x="1000" y="622" width="130" height="7" rx="3.5" opacity="0.3" />
        </g>
        <g fill="#a9ded4" opacity="0.4">
          <rect x="420" y="520" width="170" height="4" rx="2" />
          <rect x="690" y="508" width="130" height="4" rx="2" />
          <rect x="640" y="612" width="180" height="5" rx="2.5" />
          <rect x="1330" y="520" width="210" height="4" rx="2" />
          <rect x="1260" y="594" width="170" height="5" rx="2.5" />
          <rect x="840" y="660" width="220" height="5" rx="2.5" />
        </g>

        {/* O barco */}
        <path d="M885 586q60 12 130 0l-18 40q-46 10-92 0z" fill="#062b33" opacity="0.4" />
        <path d="M942 318v218h-78q60-84 78-218z" fill="#f2d19b" />
        <path d="M956 296q96 112 84 240h-84z" fill="url(#dr-vela)" />
        <rect x="945" y="286" width="7" height="262" rx="2" fill="#062b33" />
        <path d="M858 544h196q-12 34-40 40H896q-28-6-38-40z" fill="#062b33" />
        <path d="M858 544h196l-4 9H862z" fill="#fff3df" />

        {/* As margens, que só aparecem nos recortes largos */}
        <path
          d="M0 700V560c60-22 130-18 200 12s150 52 260 60 170 34 220 68zM2000 700V520c-90-12-150 30-220 70s-170 46-260 62-130 26-170 48z"
          fill="url(#dr-perto)"
        />
      </svg>
    </figure>
  )
})
