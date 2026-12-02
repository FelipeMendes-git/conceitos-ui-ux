import { Link } from '../../../app/router.jsx'
import { LABELS } from './data.js'

/*
 * A chamada principal da página. Leva de verdade para a próxima tela do guia.
 * O rótulo segue a escolha de texto do laboratório; o desenho (destaque,
 * contorno ou só texto) vem do theme.css, pela classe .cta.
 */
export default function Cta({ lab, next, size = 'm', className = '' }) {
  return (
    <Link to={next.path} className={`cta cta-${size} ${className}`} data-cta="main">
      <span className="cta-label">{LABELS[lab.text]}</span>
      <span className="cta-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  )
}

/* A alternativa mais fraca: o código do guia, no GitHub. */
export function AltLink({ className = '' }) {
  return (
    <a
      className={`cta-alt ${className}`}
      href="https://github.com/FelipeMendes-git/conceitos-ui-ux"
      target="_blank"
      rel="noreferrer"
    >
      Ver o código no GitHub
    </a>
  )
}
