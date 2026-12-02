import { TYPES } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura. À esquerda, o nome e um esquema das duas camadas desta tela,
 * a página e a janela, que muda conforme a escolha do laboratório. À
 * direita, o laboratório: escolhe a janela e a abre por cima da página.
 */
const cap = (s) => s.toUpperCase()

export default function Opening({ lab }) {
  const isBalloon = lab.type === 'balao'
  const info = TYPES.find((t) => t.id === lab.type)

  const status = isBalloon
    ? 'O balão nunca bloqueia: abre colado no botão e some quando você clica em qualquer outro lugar.'
    : lab.blocking
      ? `${cap(info.art)} ${info.name.toLowerCase()} vai cobrir o guia inteiro, menu incluído. Enquanto a janela estiver aberta, a página não rola nem responde.`
      : `${cap(info.art)} ${info.name.toLowerCase()} vai abrir por cima, mas a página continua viva: dá para rolar, clicar e usar o menu.`

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Padrões de interface</p>
        <p className={styles.title} aria-hidden="true">
          Janelas sobrepostas
        </p>
        <p className={styles.lede}>
          Modais, gavetas, folhas e balões: as janelas que um site abre por cima de si mesmo, para pedir uma
          decisão ou mostrar um detalhe sem sair do lugar.
        </p>

        {/* O esquema: a página é a camada 1; a janela, a camada 2. */}
        <div className={styles.stack} data-type={lab.type} data-blocking={lab.blocking} aria-hidden="true">
          <div className={styles.sheet}>
            <span className={styles.sheetLabel}>Camada 1 · a página</span>
            <span className={styles.line} />
            <span className={styles.line} />
            <span className={`${styles.line} ${styles.short}`} />
            <span className={styles.anchor} />
          </div>
          <div className={styles.veil} />
          <div className={styles.win}>
            <span className={styles.winLabel}>Camada 2 · {info.name.toLowerCase()}</span>
            <span className={styles.winTitle} />
            <span className={styles.line} />
            <span className={`${styles.line} ${styles.short}`} />
            <span className={styles.winButton} />
          </div>
        </div>
      </div>

      <div className={styles.lab} role="group" aria-labelledby="js-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="js-lab-titulo" className={styles.labTitle}>
          Abra uma janela sobre esta página
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>A janela</legend>
          <div className={styles.options}>
            {TYPES.map((t) => (
              <label key={t.id} className={styles.option}>
                <input
                  type="radio"
                  name="js-tipo"
                  checked={lab.type === t.id}
                  onChange={() => lab.setType(t.id)}
                  className="sr-only"
                />
                <span className={styles.face}>
                  <span className={styles.optionName}>{t.name}</span>
                  <span className={styles.optionCap}>{t.where}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group} disabled={isBalloon}>
          <legend className={styles.legend}>A página atrás</legend>
          <div className={styles.options2}>
            {[
              { value: true, name: 'Bloqueada', cap: 'escurece e para' },
              { value: false, name: 'Livre', cap: 'continua usável' },
            ].map((o) => (
              <label key={o.name} className={styles.option}>
                <input
                  type="radio"
                  name="js-bloqueio"
                  checked={lab.blocking === o.value}
                  onChange={() => lab.setBlocking(o.value)}
                  className="sr-only"
                />
                <span className={styles.face}>
                  <span className={styles.optionName}>{o.name}</span>
                  <span className={styles.optionCap}>{o.cap}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className={styles.status}>{status}</p>

        <button
          type="button"
          className="js-action"
          aria-haspopup="dialog"
          aria-expanded={lab.open}
          onClick={(e) => (lab.open ? lab.close() : lab.openFrom(e.currentTarget))}
        >
          {lab.open ? 'Fechar a janela' : `Abrir ${info.art} ${info.name.toLowerCase()}`}
        </button>
      </div>
    </div>
  )
}
