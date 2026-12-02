import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useTricks } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Places, Says, World } from './Sections.jsx'
import Tricks from './Tricks.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * DARK PATTERNS (SPEC-910)
 *
 * A página usa seis truques no leitor, avisa isso na abertura e desliga todos
 * com um clique. O que ela "vende" são mudanças na própria aparência (listras,
 * títulos em maiúsculas): nada é cobrado, guardado nem enviado.
 *
 *   Opening   o aviso e a chave entre truque e honesto
 *   Tricks    os seis truques, com as peças que funcionam
 *   Says      o que comunica
 *   Places    onde aparece, com a troca honesta
 *   Cost      quanto custa
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 */
export default function DarkPatterns() {
  const lab = useTricks()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Tricks lab={lab} />
        <Says />
        <Places />
        <Cost />
        <World />
        <Closing />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
