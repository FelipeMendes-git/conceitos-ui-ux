import flat from './flat.module.css'

/*
 * Os ícones de silhueta: cada um feito só de círculos, retângulos e
 * triângulos, de uma cor só. Somem quando a peça "Ícones de silhueta" é
 * desligada.
 */
const GLYPHS = {
  drop: (
    <>
      <path d="M12 2 L19 13 A7 7 0 1 1 5 13 Z" />
    </>
  ),
  blocks: (
    <>
      <rect x="2" y="2" width="9" height="9" />
      <rect x="13" y="2" width="9" height="9" opacity="0.55" />
      <rect x="2" y="13" width="9" height="9" opacity="0.55" />
      <rect x="13" y="13" width="9" height="9" />
    </>
  ),
  type: (
    <>
      <path d="M2 22 L9 2 H12 L19 22 H15 L13.4 17 H7.6 L6 22 Z M8.7 13.5 H12.3 L10.5 7.6 Z" fillRule="evenodd" />
      <rect x="18" y="12" width="4" height="10" />
    </>
  ),
  shapes: (
    <>
      <circle cx="7" cy="7" r="5" />
      <rect x="13" y="2" width="9" height="9" opacity="0.55" />
      <path d="M12 13 L18 22 H6 Z" />
    </>
  ),
  button: (
    <>
      <rect x="1" y="7" width="22" height="10" rx="2" />
    </>
  ),
  chart: (
    <>
      <rect x="2" y="12" width="5" height="10" />
      <rect x="9.5" y="4" width="5" height="18" opacity="0.55" />
      <rect x="17" y="8" width="5" height="14" />
    </>
  ),
  menu: (
    <>
      <rect x="2" y="2" width="7" height="20" />
      <rect x="11" y="4" width="11" height="3" opacity="0.55" />
      <rect x="11" y="10.5" width="11" height="3" opacity="0.55" />
      <rect x="11" y="17" width="11" height="3" opacity="0.55" />
    </>
  ),
  field: (
    <>
      <path d="M2 6 H22 V18 H2 Z M4 8 V16 H20 V8 Z" fillRule="evenodd" />
      <rect x="6" y="10" width="2" height="4" />
    </>
  ),
  phone: (
    <>
      <path d="M6 1 H18 V23 H6 Z M8 4 V18 H16 V4 Z" fillRule="evenodd" />
      <circle cx="12" cy="20.5" r="1.2" />
    </>
  ),
  page: (
    <>
      <rect x="2" y="2" width="20" height="8" />
      <rect x="2" y="12" width="9" height="10" opacity="0.55" />
      <rect x="13" y="12" width="9" height="10" opacity="0.55" />
    </>
  ),
  book: (
    <>
      <path d="M2 4 H11 V21 H2 Z" />
      <path d="M13 4 H22 V21 H13 Z" opacity="0.55" />
    </>
  ),
  cart: (
    <>
      <path d="M1 2 H6 L6.8 5 H23 L20.5 15 H8.6 L5.6 4.6 H1 Z" />
      <circle cx="8.5" cy="19.5" r="2" />
      <circle cx="18" cy="19.5" r="2" />
    </>
  ),
  folder: (
    <>
      <path d="M2 4 H10 L12 6.5 H22 V20 H2 Z" />
    </>
  ),
  bolt: (
    <>
      <path d="M14 1 L4 14 H11 L9 23 L20 9 H13 Z" />
    </>
  ),
  eye: (
    <>
      <path d="M1 12 Q12 1 23 12 Q12 23 1 12 Z" opacity="0.55" />
      <circle cx="12" cy="12" r="4.5" />
    </>
  ),
  pointer: (
    <>
      <path d="M5 2 L19 13 H12.5 L16 21 L13 22.5 L9.5 14.5 L5 19 Z" />
    </>
  ),
  clock: (
    <>
      <path d="M12 1 A11 11 0 1 1 11.99 1 Z M12 4 A8 8 0 1 0 12.01 4 Z" fillRule="evenodd" />
      <rect x="11" y="6" width="2.4" height="7" />
      <rect x="11" y="11" width="6" height="2.4" />
    </>
  ),
  cross: (
    <>
      <path d="M4 1.5 L12 9.5 L20 1.5 L22.5 4 L14.5 12 L22.5 20 L20 22.5 L12 14.5 L4 22.5 L1.5 20 L9.5 12 L1.5 4 Z" />
    </>
  ),
}

export default function Icon({ name, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`${flat.icon} ${className}`}>
      {GLYPHS[name]}
    </svg>
  )
}
