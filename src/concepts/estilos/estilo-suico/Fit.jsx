import VerdictTable from '../../../shared/VerdictTable.jsx'
import { FIT_VERDICTS } from './data.js'
import GridSection from './parts/GridSection.jsx'
import text from './parts/text.module.css'
import styles from './fit.module.css'

/*
 * Cartaz e sistema: onde o estilo serve. Para chamar atenção, ele não troca
 * de regras: muda de tom, e o tom se mede pela proporção entre o maior título
 * e o texto.
 *
 * A proporção aparece desenhada com os tamanhos da própria página: "Cartaz"
 * no tamanho do título da abertura (medido na janela de quem lê) e "Sistema"
 * no tamanho dos títulos das seções, cada um ao lado de "texto", no tamanho
 * do texto. A abertura é cartaz; as seções, sistema.
 */

// Os tamanhos da escala da página (ver TYPE_SCALE): texto e título de seção.
const TEXT_PX = 18
const SECTION_PX = 36

function ratio(px) {
  return (px / TEXT_PX).toLocaleString('pt-BR', { maximumFractionDigits: 1 })
}

export default function Fit({ titleSize }) {
  return (
    <GridSection id="cartaz-e-sistema" number={4} title="Cartaz e sistema">
      <p className={text.lead}>Cartaz na vitrine, sistema na tarefa.</p>
      <p className={`${text.body} ${text.after}`}>
        Para chamar atenção, o estilo não troca de regras: muda de tom. Nos sites
        medidos, o maior título vai de 1,9 a 6 vezes o texto.
        {titleSize &&
          ` Nesta página: ${ratio(titleSize)} vezes na abertura, ${ratio(SECTION_PX)} nos títulos das seções.`}
      </p>

      {/* As duas proporções desenhadas. O parágrafo acima já diz os números,
          então o desenho fica escondido dos leitores de tela. */}
      {titleSize && (
        <div className={styles.ratios} aria-hidden="true">
          <p className={styles.ratio}>
            <span className={styles.poster} style={{ fontSize: `${titleSize}px` }}>
              Cartaz
            </span>
            <span className={styles.base}>texto</span>
            <span className={styles.caption}>{ratio(titleSize)} para 1: a abertura, nesta janela</span>
          </p>
          <p className={styles.ratio}>
            <span className={styles.system}>Sistema</span>
            <span className={styles.base}>texto</span>
            <span className={styles.caption}>{ratio(SECTION_PX)} para 1: os títulos das seções</span>
          </p>
        </div>
      )}

      <VerdictTable verdicts={FIT_VERDICTS} className={styles.verdicts} />
    </GridSection>
  )
}
