import { useLayoutEffect, useRef } from 'react'
import { readMeasures } from './grid.js'
import frame from './styles.module.css'
import styles from './gridOverlay.module.css'

/*
 * A grade à mostra, em duas peças:
 *
 *  - as linhas: fios vermelhos nas bordas de cada coluna, presos à janela,
 *    por cima da página inteira enquanto ela rola;
 *  - a régua: o número de cada coluna, no alto da página, no espaço livre
 *    acima da abertura. Ela não acompanha a rolagem, para nunca cobrir texto.
 *
 * As duas são feitas com a mesma grade das seções (a classe .grid da
 * moldura), e não com listras desenhadas à parte: por isso as linhas batem
 * com o conteúdo em qualquer largura de janela. As medidas que a página
 * escreve ("12 colunas de 63 px...") são lidas daqui.
 *
 * Ficam sempre na página, invisíveis quando desligadas, para as medidas
 * continuarem certas. São enfeite para leitores de tela: as medidas chegam a
 * eles como texto, junto do botão que liga a grade.
 */

// O máximo de colunas da grade; com 8 ou 4, as sobras não aparecem.
const COLUMNS = Array.from({ length: 12 }, (_, index) => index)

export default function GridOverlay({ state, onMeasure }) {
  const gridRef = useRef(null)

  useLayoutEffect(() => {
    const grid = gridRef.current
    const page = grid.closest('article') ?? grid.parentElement
    // A página só redesenha as frases quando um dos quatro números muda, e
    // não a cada mudança de tamanho que não mexe neles.
    let last = null
    const measure = () => {
      const measures = readMeasures(grid, page)
      if (!measures) return
      const same =
        last &&
        last.cols === measures.cols &&
        last.col === measures.col &&
        last.gap === measures.gap &&
        last.margin === measures.margin
      if (same) return
      last = measures
      onMeasure(measures)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(grid)
    observer.observe(page)
    return () => observer.disconnect()
  }, [onMeasure])

  return (
    <>
      <div className={styles.overlay} data-state={state} aria-hidden="true">
        <div ref={gridRef} className={`${frame.grid} ${styles.columns}`}>
          {COLUMNS.map((index) => (
            <span key={index} className={styles.column} style={{ '--i': index }} />
          ))}
        </div>
      </div>

      <div className={styles.ruler} data-state={state} aria-hidden="true">
        <div className={`${frame.grid} ${styles.columns}`}>
          {COLUMNS.map((index) => (
            <span key={index} className={styles.number}>
              {index + 1}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
