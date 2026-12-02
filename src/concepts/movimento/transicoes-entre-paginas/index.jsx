import { useRef } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import { SHEETS } from './data.js'
import Sheet from './Sheets.jsx'
import Turner from './Turner.jsx'
import { useSheets } from './turn.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * TRANSIÇÕES ENTRE PÁGINAS
 *
 * A tela não rola de cima a baixo: é feita de cinco folhas, cada uma com
 * cor própria e endereço próprio (#folha-1 a #folha-5). Para passar de uma a
 * outra, a pessoa vira a página, e o pé de cada folha deixa escolher como:
 * corte seco, esmaecer, deslizar, cortina ou elemento compartilhado. A troca
 * acontece na área inteira ao lado do menu; o menu fica parado, que é o que
 * se espera de tudo o que é igual nas duas páginas.
 *
 *   Folha 1   abertura e os três tempos de uma troca
 *   Folha 2   os cinco jeitos e o que cada um comunica
 *   Folha 3   num site de verdade, com quatro marcos da web
 *   Folha 4   onde aplicar
 *   Folha 5   quanto custa e para ir além
 *
 * O motor da troca está em turn.js; o laboratório, em Turner.jsx.
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px): cerca de 100 kB de código e estilos (a maior parte da
   casca), mais as duas letras da tela (Dela Gothic One e Golos Text) e as da
   pele padrão, que a casca ainda baixa. Sem imagens. Se a tela mudar, medir
   de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function TransicoesEntrePaginas() {
  const curtainRef = useRef(null)
  const { sheet, style, setStyle, turn, announcement } = useSheets(SHEETS.length, curtainRef)
  const last = sheet === SHEETS.length - 1

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <section
          key={sheet}
          className={styles.sheet}
          data-tp-sheet
          data-folha={sheet + 1}
          data-last={last || undefined}
          aria-labelledby={`folha-${sheet + 1}-titulo`}
        >
          <div className={styles.column}>
            <Sheet sheet={sheet} style={style} onStyle={setStyle} weight={PAGE_WEIGHT} />
          </div>
          <Turner sheet={sheet} style={style} onStyle={setStyle} onTurn={turn} />
        </section>
      </ConceptPage>

      {/* A cortina: duas faixas fora da tela, à espera da troca. */}
      <div ref={curtainRef} className={styles.curtain} aria-hidden="true">
        <span className={styles.curtainAccent} />
        <span className={styles.curtainPage}>
          <span className={styles.curtainNumber} data-tp-curtain-number />
        </span>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </>
  )
}
