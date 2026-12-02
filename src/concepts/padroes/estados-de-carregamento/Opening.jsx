import { INDICATORS, WAITS, recommended } from './data.js'
import { progressOf, useClock } from './loading.js'
import styles from './opening.module.css'

const seconds = (ms) => `${(ms / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} s`

/* O que acontece quando a escolha manual foge da régua. */
function mismatch(ind, ms) {
  const rec = recommended(ms)
  if (ind === 'auto' || ind === rec) return null
  if (ind === 'nada') return 'Sem nenhum sinal, a pessoa clica de novo ou desiste.'
  if (ind === 'porcento' && ms < 2000) return 'Uma porcentagem que corre de 0 a 100 num piscar não dá para ler.'
  if (ind === 'giro' && ms >= 10000) return 'Girando por 15 segundos, a pessoa não sabe se vai acabar.'
  if (ind === 'topo' && ms >= 10000) return 'A barra freia perto do fim e parece travada. Aqui cabia a porcentagem.'
  if (rec === 'nada') return 'Tão rápido, qualquer indicador só pisca.'
  return null
}

/*
 * A abertura: o nome, que enche como uma barra quando a página carrega com
 * porcentagem, e o laboratório logo abaixo, numa faixa só.
 */
export default function Opening({ lab }) {
  const wait = WAITS.find((w) => w.id === lab.wait)
  const filling = lab.run?.ind === 'porcento' && (lab.visible || lab.finishing)
  const now = useClock(filling)
  const p = filling ? progressOf(lab.run, now, lab.finishing) : 0
  const warn = mismatch(lab.indicator, wait.ms)

  let status
  if (lab.busy) {
    status =
      lab.run.ind === 'nada'
        ? 'Carregando, sem nenhum sinal na página. Repare como ela parece parada.'
        : `Carregando com: ${lab.indicatorName(lab.run.ind).toLowerCase()}.`
  } else if (lab.result) {
    const r = lab.result
    status = `Chegou em ${seconds(r.end)}. ${
      r.ind === 'nada'
        ? 'Nenhum indicador.'
        : r.shownFor
          ? `O indicador ficou ${seconds(r.shownFor)} na tela.`
          : 'O indicador nem chegou a aparecer.'
    }`
  } else {
    status = `Para ${wait.caption}, a régua indica: ${lab.indicatorName(recommended(wait.ms)).toLowerCase()}.`
  }

  return (
    <div className={styles.opening}>
      <div className={`ld-part ${styles.hero}`}>
        <p className={styles.eyebrow}>Padrões de interface</p>
        <p className={styles.title} aria-hidden="true" style={{ '--p': p }} data-filling={filling || undefined}>
          Estados de carregamento
        </p>
        <p className={styles.lede}>
          O que a página mostra enquanto espera: nada, um ícone que gira, uma barra ou quanto falta. A escolha
          certa depende de quanto tempo a espera dura.
        </p>
      </div>

      <div className={styles.lab} role="group" aria-labelledby="ld-lab-titulo">
        <div className={styles.labHead}>
          <p className={styles.eyebrow}>Laboratório</p>
          <h2 id="ld-lab-titulo" className={styles.labTitle}>
            Carregue esta página
          </h2>
        </div>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Quanto demora</legend>
          <div className={styles.waits}>
            {WAITS.map((w) => (
              <label key={w.id} className={styles.option}>
                <input
                  type="radio"
                  name="ld-espera"
                  checked={lab.wait === w.id}
                  onChange={() => lab.chooseWait(w.id)}
                  className="sr-only"
                />
                <span className={styles.face} data-band={recommended(w.ms)}>
                  <span className={styles.time}>{w.caption}</span>
                  <span className={styles.optionName}>{w.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Indicador</legend>
          <div className={styles.indicators}>
            {INDICATORS.map((i) => (
              <label key={i.id} className={`${styles.option} ${i.id === 'auto' ? styles.auto : ''}`}>
                <input
                  type="radio"
                  name="ld-indicador"
                  checked={lab.indicator === i.id}
                  onChange={() => lab.chooseIndicator(i.id)}
                  className="sr-only"
                />
                <span className={`${styles.face} ${styles.small}`}>
                  <span className={styles.optionName}>{i.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.go}>
          <button
            type="button"
            className={styles.primary}
            onClick={() => {
              // Com indicador, o botão não aceita um segundo clique. Sem ele,
              // aceita, e a página recomeça: é o que acontece num site mudo.
              if (lab.busy && lab.run.ind !== 'nada') return
              lab.load()
            }}
            aria-disabled={lab.busy && lab.run.ind !== 'nada' ? 'true' : undefined}
            data-state={lab.busy && lab.visible ? 'busy' : undefined}
          >
            <span className={`ld-spin ${styles.btnSpin}`} aria-hidden="true" />
            <span>{lab.busy && lab.visible ? 'Carregando' : 'Carregar a página'}</span>
          </button>
          <button type="button" className={styles.secondary} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>

        <p className={styles.status} aria-hidden="true">
          <span className={styles.dot} data-busy={lab.busy || undefined} />
          <span>
            {status}
            {warn && !lab.busy && <strong className={styles.warn}> {warn}</strong>}
          </span>
        </p>
      </div>
    </div>
  )
}
