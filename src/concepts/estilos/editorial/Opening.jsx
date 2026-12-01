import { INTRO, MEASURE, SCALES, measureVerdict } from './data.js'
import Note from './parts/Note.jsx'
import photo from './rotativa-1942.webp'
import styles from './opening.module.css'

/*
 * A abertura é uma página de rosto de revista e, ao mesmo tempo, o
 * laboratório. No alto, o fio duplo de cabeçalho; depois o título enorme e a
 * linha fina; no meio, a mesa de diagramação, um boxe com três controles que
 * mudam a página inteira; embaixo, o começo da matéria, com capitular.
 *
 * O título desenhado é enfeite para leitores de tela: o título de verdade é o
 * da moldura comum, escondido na tela.
 */
export default function Opening({ lab }) {
  const scale = SCALES.find((s) => s.id === lab.scale)
  const { ratio, cpl, fonts } = lab.readout

  return (
    <div className={styles.opening}>
      <div className={`${styles.wrap} ${styles.masthead}`}>
        <p className={styles.section}>Estilos visuais</p>
        <p className={styles.time}>Leitura de cinco minutos</p>
      </div>

      <div className={styles.wrap}>
        <p className={styles.cover} data-ed-title aria-hidden="true">
          Editorial
        </p>
        <p className={styles.standfirst}>
          A cara de revista na web: a letra grande conduz, a coluna de texto tem a largura certa e cada página é
          diagramada como uma matéria.
        </p>
      </div>

      <section className={`${styles.wrap} ${styles.desk}`} aria-labelledby="mesa-titulo">
        <div className={styles.deskHead}>
          <h2 id="mesa-titulo" className={styles.deskTitle}>
            Mesa de diagramação
          </h2>
          <p className={styles.deskHint}>Mexa e a página inteira muda, menu incluído.</p>
          {!lab.pristine && (
            <button type="button" className={styles.reset} onClick={lab.reset}>
              Voltar à revista
            </button>
          )}
        </div>

        <div className={styles.controls}>
          <fieldset className={styles.control}>
            <legend className={styles.legend}>Escala do título</legend>
            <div className={styles.scales}>
              {SCALES.map((s) => (
                <label key={s.id} className={styles.scale}>
                  <input
                    type="radio"
                    name="ed-escala"
                    value={s.id}
                    checked={lab.scale === s.id}
                    onChange={() => lab.setScale(s.id)}
                    className={styles.radio}
                  />
                  <span className={styles.scaleName}>{s.name}</span>
                </label>
              ))}
            </div>
            <p className={styles.say}>{scale.text}</p>
          </fieldset>

          <div className={styles.control}>
            <label htmlFor="ed-coluna" className={styles.legend}>
              Largura da coluna
            </label>
            <input
              id="ed-coluna"
              type="range"
              min={MEASURE.min}
              max={MEASURE.max}
              step="1"
              value={lab.measure}
              onChange={(e) => lab.setMeasure(e.target.value)}
              aria-valuetext={`${lab.measure} caracteres pedidos`}
              className={styles.ruler}
            />
            <p className={styles.rulerEnds} aria-hidden="true">
              <span>{MEASURE.min}</span>
              <span>{MEASURE.max} caracteres</span>
            </p>
            <p className={styles.say}>{measureVerdict(cpl)}</p>
          </div>

          <div className={styles.control}>
            <p className={styles.legend} id="ed-pecas-rotulo">
              Peças de revista
            </p>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={lab.pieces}
                onChange={(e) => lab.setPieces(e.target.checked)}
                aria-labelledby="ed-pecas-rotulo"
                className={styles.check}
              />
              <span className={styles.box} aria-hidden="true" />
              <span>{lab.pieces ? 'Ligadas' : 'Desligadas'}</span>
            </label>
            <p className={styles.say}>
              {lab.pieces
                ? 'Capitular, citação em destaque, chapéus, fios e notas de margem.'
                : 'Uma letra só, tudo em fila: o blog de modelo pronto.'}
            </p>
          </div>
        </div>

        <dl className={styles.readout}>
          <div>
            <dt>Título ÷ texto</dt>
            <dd>{ratio == null ? '…' : `${String(ratio).replace('.', ',')}×`}</dd>
          </div>
          <div>
            <dt>Caracteres por linha</dt>
            <dd>{cpl ?? '…'}</dd>
          </div>
          <div>
            <dt>Famílias de letra</dt>
            <dd>{fonts ?? '…'}</dd>
          </div>
        </dl>

      </section>

      <div className={`${styles.wrap} ${styles.story}`}>
        <Note label="Foto e legenda">A foto ocupa a coluna inteira; a legenda diz o quê, onde, quando e de quem.</Note>
        <figure className={styles.photo}>
          <img
            src={photo}
            width="880"
            height="587"
            alt="Páginas de jornal recém-impressas correm pelos rolos de uma rotativa enquanto operários observam."
          />
          <figcaption className={styles.caption}>
            A rotativa do New York Times começa a rodar. Nova York, setembro de 1942. Foto de Marjory Collins, Biblioteca
            do Congresso dos Estados Unidos, domínio público.
          </figcaption>
        </figure>

        <Note label="O que é">Começo da matéria: a primeira letra marca a entrada.</Note>
        <div className={styles.storyText}>
          <p className={styles.dropcap}>{INTRO[0]}</p>
          <p data-ed-reference>{INTRO[1]}</p>
        </div>
      </div>
    </div>
  )
}
