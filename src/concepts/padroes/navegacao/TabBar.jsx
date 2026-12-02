import { concepts } from '../../../app/catalog.js'
import { isReady } from '../../../app/pages.js'
import { Link } from '../../../app/router.jsx'
import { toggleDrawer } from './lab.js'

/*
 * A barra de abas do padrão "Abas embaixo": a navegação do guia como a de um
 * aplicativo. Quatro destinos de verdade, o atual marcado. O resto do guia
 * fica atrás da aba "Temas", que abre o menu em gaveta.
 *
 * Os desenhos são feitos com bordas e formas em CSS (theme.css), sem ícones
 * de biblioteca.
 */
const KEY = 'padroes/navegacao'

export default function TabBar() {
  const ready = concepts.filter((c) => isReady(c.key) && !c.category.devOnly)
  const index = ready.findIndex((c) => c.key === KEY)
  const next = ready[index + 1]

  return (
    <nav className="nv-tabs" aria-label="Abas do guia">
      <Link to="/" className="nv-tab">
        <span className="nv-glyph" data-glyph="inicio" aria-hidden="true" />
        Início
      </Link>
      <button type="button" className="nv-tab" onClick={toggleDrawer}>
        <span className="nv-glyph" data-glyph="temas" aria-hidden="true" />
        Temas
      </button>
      <span className="nv-tab" aria-current="page">
        <span className="nv-glyph" data-glyph="aqui" aria-hidden="true" />
        Esta tela
      </span>
      {next && (
        <Link to={next.path} className="nv-tab">
          <span className="nv-glyph" data-glyph="proxima" aria-hidden="true" />
          Próxima
        </Link>
      )}
    </nav>
  )
}
