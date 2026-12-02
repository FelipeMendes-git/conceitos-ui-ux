import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useMode } from './mode.js'
import Opening from './Opening.jsx'
import { Choice, Closing, Cost, Fit, Invert, Makers, Pairs } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * MODO CLARO E MODO ESCURO
 *
 * A página tem os dois modos e o visitante troca entre eles: claro, escuro,
 * automático (segue o aparelho) e invertido (o atalho errado). Tudo muda,
 * menu e ilustração incluídos, e a troca varre a página na diagonal.
 *
 *   Opening   título nos dois modos, o seletor, a ilustração de dia e de noite
 *   Pairs     a paleta da página em pares, com a versão invertida ao lado
 *   Invert    o que a inversão estraga, na própria página
 *   Choice    as quatro regras do seletor, com o seletor de novo
 *   Fit       onde vale ter os dois
 *   Cost      o que comunica e quanto custa
 *   Makers    quem faz bem
 *   Closing   para ir além
 */
export default function ClaroEEscuro() {
  const mode = useMode()

  return (
    <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
      <Opening mode={mode} />
      <Pairs mode={mode} />
      <Invert mode={mode} />
      <Choice mode={mode} />
      <Fit />
      <Cost />
      <Makers />
      <Closing />
    </ConceptPage>
  )
}
