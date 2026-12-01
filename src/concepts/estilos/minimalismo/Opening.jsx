import { LEVELS } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. Quase tudo é vazio: o nome grande, uma frase e
 * o mostrador "quanto tirar desta página". Os cinco pontos mudam a página
 * inteira, menu incluído, do site cheio de enfeite ao vazio que já atrapalha.
 *
 * Os selos e os botões a mais só aparecem no ponto "Tudo": são o que o
 * minimalismo tirou, e por isso não fazem nada nem são lidos.
 */
export default function Opening({ lab }) {
  const current = LEVELS.find((l) => l.id === lab.level)

  return (
    <div className={styles.opening}>
      <div className={styles.top}>
        <p className={styles.eyebrow} data-cut>
          Estilos visuais
        </p>
        <p className={styles.ribbon} aria-hidden="true">
          <span>Novo</span>
          <span>Atualizado em 2026</span>
          <span>Mais lido da semana</span>
        </p>
      </div>

      <p className={styles.title} aria-hidden="true">
        Minimalismo
      </p>

      <div className={styles.foot}>
        <p className={styles.lede}>
          Tirar da página tudo o que não ajuda quem está nela. O que sobra precisa ser perfeito, porque agora aparece
          sozinho.
        </p>

        <div className={styles.lab}>
          <fieldset className={styles.dial}>
            <legend className={styles.legend}>Quanto tirar desta página</legend>
            <div className={styles.stops}>
              {LEVELS.map((l) => (
                <label key={l.id} className={styles.stop}>
                  <input
                    type="radio"
                    name="mn-nivel"
                    value={l.id}
                    checked={lab.level === l.id}
                    onChange={() => lab.setLevel(l.id)}
                    className={styles.radio}
                  />
                  <span className={styles.dot} aria-hidden="true" />
                  <span className={styles.stopName}>{l.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <p className={styles.state}>{current.text}</p>

          <dl className={styles.counts}>
            <div>
              <dt>Cores</dt>
              <dd>{current.colors}</dd>
            </div>
            <div>
              <dt>Letras</dt>
              <dd>{current.fonts}</dd>
            </div>
            <div>
              <dt>Peças desenhadas</dt>
              <dd>{lab.pieces ?? '…'}</dd>
            </div>
          </dl>

          <div className={styles.actions}>
            {!lab.pristine && (
              <button type="button" className={styles.reset} onClick={lab.reset}>
                Voltar ao essencial
              </button>
            )}
            <span className={styles.fake} aria-hidden="true">
              <span>Compartilhar</span>
              <span>Salvar</span>
              <span>Imprimir</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
