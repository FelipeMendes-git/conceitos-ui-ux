import { Link } from '../../../app/router.jsx'
import { NOTES } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura: a trilha, o título e uma placa de sinalização, como as de
 * aeroporto e metrô. Cada linha da placa aponta para uma peça de navegação
 * real desta página. A seta do menu muda de direção quando o laboratório
 * muda o menu de lugar.
 */

/* Para onde a seta do menu aponta em cada padrão (no computador). */
const MENU_DIRECTION = { lateral: 'left', topo: 'up', gaveta: 'up-right', abas: 'down' }
const DIRECTION = { trilha: 'up', sequencia: 'down' }

export function Arrow({ dir }) {
  return (
    <svg className={styles.arrow} data-dir={dir} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M8 20h22M20 9l11 11-11 11" />
    </svg>
  )
}

export default function Opening({ lab }) {
  return (
    <section className={styles.opening} aria-label="Abertura">
      <nav aria-label="Trilha" className={styles.crumbs}>
        <ol>
          <li>
            <Link to="/">Início</Link>
          </li>
          <li>Padrões de interface</li>
          <li aria-current="page">Padrões de navegação</li>
        </ol>
      </nav>

      {/* O título de verdade (h1) é o da moldura comum, escondido da vista. */}
      <p className={styles.title} aria-hidden="true">
        Padrões de navegação
      </p>
      <p className={styles.lede}>
        Como um site mostra o que existe nele, onde você está e como chegar ao resto. Esta página
        não tem um menu de exemplo: o exemplo é a navegação do próprio guia. A placa aponta para
        cada peça.
      </p>

      <ul className={styles.sign} aria-label="As peças de navegação desta página">
        {NOTES.map((n) => (
          <li key={n.id} className={styles.row} data-note={n.id}>
            {n.id === 'aqui' ? (
              <span className={styles.here} aria-hidden="true" />
            ) : (
              <Arrow dir={n.id === 'menu' ? MENU_DIRECTION[lab.pattern] : DIRECTION[n.id]} />
            )}
            <span className={styles.rowText}>
              <strong>{n.term}</strong> {n.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
