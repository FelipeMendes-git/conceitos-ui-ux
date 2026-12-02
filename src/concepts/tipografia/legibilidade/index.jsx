import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useLegibilidade } from './legibilidade.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Measures, Says, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * LEGIBILIDADE
 *
 * A página é uma folha de leitura bem medida, e os números que ela ensina
 * são os dela. O laboratório troca tamanho da letra, entrelinha, largura da
 * coluna, espaço entre letras e alinhamento da página inteira, menu incluído.
 *
 *   Opening   abertura: ficha ao vivo, régua de caracteres, receitas
 *   Measures  as quatro medidas: anatomia e laboratório num bloco só
 *   Says      o que comunica, cada cartão escrito na condição que descreve
 *   Fit       onde aplicar, por tipo de site
 *   World     no mundo real: quatro sites medidos e esta página, ao vivo
 *   Cost      quanto custa
 *   Closing   o que não é e para ir além
 */
export default function Legibilidade() {
  const lab = useLegibilidade()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Measures index={1} lab={lab} />
        <Says index={2} />
        <Fit index={3} />
        <World index={4} lab={lab} />
        <Cost index={5} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
