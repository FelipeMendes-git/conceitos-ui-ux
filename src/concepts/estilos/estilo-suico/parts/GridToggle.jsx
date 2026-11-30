import { describeMeasures } from '../grid.js'
import styles from './gridToggle.module.css'

/*
 * O botão que mostra e esconde a grade da página inteira, com as medidas dela
 * na janela de quem lê. Aparece na abertura e na regra "Uma grade para tudo";
 * os dois mexem na mesma grade.
 *
 * "alwaysMeasure": na regra, as medidas ficam sempre à vista; na abertura, só
 * com a grade ligada. Mesmo escondida, a linha das medidas guarda o lugar
 * dela, para os comandos de baixo não pularem quando a grade liga.
 */
export default function GridToggle({ grid, measures, alwaysMeasure = false, className = '' }) {
  const visible = alwaysMeasure || grid.shown

  return (
    <div className={`${styles.toggle} ${className}`}>
      {/* "data-grid-toggle": o botão preso ao pé da janela some quando um
          destes está à vista. */}
      <button type="button" className={styles.button} onClick={grid.toggle} data-grid-toggle>
        {grid.shown ? 'Esconder a grade' : 'Mostrar a grade'}
      </button>
      {measures && (
        <p className={styles.measures} data-visible={visible} aria-hidden={!visible}>
          Na sua janela: {describeMeasures(measures)}.
        </p>
      )}
    </div>
  )
}
