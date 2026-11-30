import { useLayoutEffect, useRef } from 'react'
import { COMPOSITIONS, SECTIONS, TITLE_COLUMNS } from './data.js'
import GridToggle from './parts/GridToggle.jsx'
import frame from './styles.module.css'
import styles from './opening.module.css'

/*
 * A abertura: o laboratório, numa faixa parada no alto, e o cartaz embaixo.
 *
 * A faixa tem os dois comandos, que mexem na própria página: "Mostrar a grade"
 * desenha as linhas de construção, e "Composição" rearruma o cartaz (o título,
 * a frase e o sumário) em quatro arranjos na mesma grade. A faixa não se
 * mexe: quem troca a composição não precisa reencontrar o seletor, e a
 * explicação de cada arranjo aparece sempre no mesmo lugar.
 *
 * A ordem no código (e na leitura por leitor de tela) é sempre a mesma; só a
 * posição do cartaz na tela muda. O título de verdade, para leitores de tela,
 * é o h1 da moldura comum; o daqui é o desenho dele.
 */
export default function Opening({ composition, selected, onCompose, grid, measures, onTitleSize }) {
  const openingRef = useRef(null)
  const toolbarRef = useRef(null)
  const titleRef = useRef(null)
  const current = COMPOSITIONS.find((item) => item.id === composition)

  // A altura da faixa entra na conta da altura do cartaz, para os dois caberem
  // juntos na primeira janela.
  useLayoutEffect(() => {
    const opening = openingRef.current
    const toolbar = toolbarRef.current
    const measure = () => {
      opening.style.setProperty('--toolbar-h', `${Math.round(toolbar.getBoundingClientRect().height)}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(toolbar)
    return () => observer.disconnect()
  }, [])

  // O tamanho do título acompanha a largura da grade; a regra "Hierarquia" e
  // a seção "Cartaz e sistema" mostram o valor desta janela.
  useLayoutEffect(() => {
    const title = titleRef.current
    const measure = () => onTitleSize(Math.round(parseFloat(getComputedStyle(title).fontSize)))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(title.parentElement)
    return () => observer.disconnect()
  }, [composition, onTitleSize])

  return (
    <div id="abertura" ref={openingRef} className={styles.opening}>
      <div ref={toolbarRef} className={`${frame.grid} ${styles.toolbar}`}>
        <GridToggle grid={grid} measures={measures} className={styles.toggle} />

        <fieldset className={styles.compose}>
          <legend className={styles.legend}>Composição da abertura</legend>
          <div className={styles.options}>
            {COMPOSITIONS.map((item) => (
              <label key={item.id} className={styles.option}>
                <input
                  type="radio"
                  name="composicao"
                  value={item.id}
                  checked={selected === item.id}
                  onChange={() => onCompose(item.id)}
                  className={styles.radio}
                />
                <span className={styles.optionName}>{item.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* O que olhar: a ideia da composição e, com a grade à mostra, as
            colunas do título; sem ela, o convite para ligá-la. */}
        <div className={styles.explain}>
          <p className={styles.caption}>{current.caption}</p>
          <p className={styles.hint}>
            {grid.shown && measures ? (
              <>
                {TITLE_COLUMNS[composition][measures.cols]}
                <span className={styles.escHint}> Esc esconde a grade.</span>
              </>
            ) : (
              'Mostre a grade para ver as colunas do título.'
            )}
          </p>
        </div>
      </div>

      <div className={`${frame.grid} ${styles.stage}`} data-composition={composition}>
        <p ref={titleRef} className={styles.title} aria-hidden="true">
          <span className={styles.word1}>Estilo</span> <span className={styles.word2}>suíço</span>
        </p>

        <p className={styles.lede}>
          A ordem como estilo: uma grade, uma família de letra, texto à esquerda.
          Diz ao visitante que a informação vem primeiro, e está por baixo de quase
          toda interface de hoje.
        </p>

        {/* O sumário da página. Uma seção ainda não construída apareceria sem
            link, para não levar a lugar nenhum. */}
        <nav className={styles.toc} aria-label="Nesta página">
          <ol className={styles.tocList}>
            {SECTIONS.map((section) => (
              <li key={section.id} className={styles.tocItem}>
                <span className={styles.tocNumber}>{section.number}</span>
                {section.ready ? (
                  <a href={`#${section.id}`}>{section.title}</a>
                ) : (
                  <span className={styles.tocSoon}>
                    {section.title}
                    <span className="sr-only"> (em breve)</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
