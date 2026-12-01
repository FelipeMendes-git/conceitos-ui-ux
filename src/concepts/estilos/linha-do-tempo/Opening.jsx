import { concepts } from '../../../app/catalog.js'
import { isReady } from '../../../app/pages.js'
import { Link } from '../../../app/router.jsx'
import { ERAS } from './data.js'
import skin from './parts/skin.module.css'
import styles from './opening.module.css'

/* Os anos entre uma parada e a seguinte: o longo reinado de 2007 a 2013 e a
   troca quase anual de 2019 a 2021 aparecem na própria régua. */
const GAPS = ERAS.slice(1).map((e, i) => e.year - ERAS[i].year)

/*
 * A abertura é o laboratório. A régua tem as sete épocas; escolher uma veste
 * a página inteira, menu incluído. Embaixo, o ano grande (na mesma letra em
 * todas as épocas) e o que aquela época respondeu, trouxe e deixou.
 */
export default function Opening({ lab }) {
  const { era, index } = lab
  const page = concepts.find((c) => c.key === era.to)
  const last = ERAS.length - 1

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Estilos visuais</p>
          <p className={`${skin.head} ${styles.title}`} aria-hidden="true">
            Linha do tempo dos estilos
          </p>
          <p className={styles.lede}>
            De 2007 a 2025, cada estilo de interface nasceu para corrigir o anterior e deixou um problema para o
            próximo. Escolha uma época na régua: esta página inteira passa a vestir aquele estilo.
          </p>
        </div>
      </div>

      <div className={styles.inner}>
        <fieldset className={styles.ruler}>
          <legend className="sr-only">Escolha a época que a página veste</legend>
          <div className={styles.stops}>
            {ERAS.map((e, i) => (
              <label key={e.era} className={styles.stop} data-current={i === index}>
                <input
                  type="radio"
                  name="lt-era"
                  className="sr-only"
                  checked={i === index}
                  onChange={() => lab.choose(i)}
                />
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.year}>{e.year}</span>
                <span className={styles.stopName}>{e.name}</span>
              </label>
            ))}
          </div>
          <ol className={styles.gaps} aria-hidden="true">
            {GAPS.map((g, i) => (
              <li key={i}>
                +{g}
                <span className={styles.gapWord}> {g === 1 ? 'ano' : 'anos'}</span>
              </li>
            ))}
          </ol>
        </fieldset>

        <section className={`${skin.card} ${styles.now}`} aria-labelledby="lt-agora">
          <p className={styles.bigYear} aria-hidden="true">
            {era.year}
          </p>

          <div className={styles.nowText}>
            <h2 id="lt-agora" className={`${skin.head} ${styles.nowName}`}>
              <span className="sr-only">{era.year}: </span>
              {era.name}
            </h2>
            <p className={styles.who}>{era.who}</p>

            <dl className={styles.facts}>
              <div>
                <dt>Respondeu</dt>
                <dd>{era.answered}</dd>
              </div>
              <div>
                <dt>Trouxe</dt>
                <dd>{era.brought}</dd>
              </div>
              <div>
                <dt>Deixou</dt>
                <dd>{era.left}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.actions}>
            <div className={styles.steps}>
              <button
                type="button"
                className={skin.button2}
                onClick={() => lab.choose(index - 1)}
                disabled={index === 0}
              >
                Época anterior
              </button>
              <button
                type="button"
                className={skin.button2}
                onClick={() => lab.choose(index + 1)}
                disabled={index === last}
              >
                Próxima época
              </button>
              <button type="button" className={skin.button} onClick={lab.togglePlay} aria-pressed={lab.playing}>
                {lab.playing ? 'Parar' : index === last ? 'Tocar desde 2007' : 'Tocar a linha'}
              </button>
            </div>
            {page && isReady(page.key) && (
              <Link to={page.path} className={styles.open}>
                Abrir a tela de {page.title}
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
