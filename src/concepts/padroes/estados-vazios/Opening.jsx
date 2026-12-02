import { KINDS } from './data.js'
import styles from './opening.module.css'

/* Quantos blocos da página o laboratório consegue esvaziar. */
export const EMPTYABLE = 5

/*
 * A abertura é o laboratório. À esquerda, o nome e um contador grande de
 * blocos vazios nesta página. À direita, os controles que esvaziam a página
 * inteira, menu incluído.
 */
export default function Opening({ lab, labRef }) {
  const emptyCount = lab.kind === 'cheia' ? 0 : EMPTYABLE - lab.filledCount
  const kind = KINDS.find((k) => k.id === lab.kind)

  const status =
    lab.kind === 'cheia'
      ? 'Escolha um tipo de vazio. Os blocos de baixo e o menu ficam vazios do mesmo jeito.'
      : lab.mute
        ? 'Role a página: cada bloco diz só “Nenhum item.” Não dá para saber se é defeito, nem como sair dali.'
        : emptyCount > 0
          ? `Role a página: cada bloco vazio diz o que houve e tem um botão para enchê-lo de novo. Faltam ${emptyCount}.`
          : 'Você encheu todos os blocos pelos próprios vazios. O menu continua vazio até você voltar ao normal.'

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Padrões de interface</p>
        <p className={styles.title} aria-hidden="true">
          Estados vazios
        </p>
        <p className={styles.lede}>
          Toda lista, busca e painel um dia fica sem nada para mostrar. O estado vazio é o que o site diz nessa
          hora: o que aconteceu e o que fazer agora.
        </p>

        <p className={styles.counter} aria-hidden="true">
          <span className={styles.digit} data-on={emptyCount > 0}>
            {emptyCount}
          </span>
          <span className={styles.counterCap}>
            {emptyCount === 1 ? 'bloco vazio' : 'blocos vazios'}
            <br />
            nesta página
            {kind && <em>{kind.name}</em>}
          </span>
        </p>
      </div>

      <div ref={labRef} className={styles.lab} role="group" aria-labelledby="ev-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="ev-lab-titulo" className={styles.labTitle}>
          Esvazie esta página
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>A página fica</legend>
          <div className={styles.options}>
            {[{ id: 'cheia', name: 'Cheia', zero: 'como é normalmente' }, ...KINDS].map((k) => (
              <label key={k.id} className={`${styles.option} ${k.id === 'cheia' ? styles.wide : ''}`}>
                <input
                  type="radio"
                  name="ev-tipo"
                  checked={lab.kind === k.id}
                  onChange={() => lab.setKind(k.id)}
                  className="sr-only"
                />
                <span className={styles.face}>
                  <span className={styles.optionName}>{k.name}</span>
                  <span className={styles.optionCap}>{k.zero}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>O vazio</legend>
          <div className={styles.options2}>
            {[
              { id: 'orienta', name: 'Que orienta', cap: 'diz o que houve e o que fazer' },
              { id: 'muda', name: 'Mudo', cap: '“Nenhum item.” e mais nada' },
            ].map((v) => (
              <label key={v.id} className={styles.option}>
                <input
                  type="radio"
                  name="ev-voz"
                  checked={lab.voice === v.id}
                  onChange={() => lab.setVoice(v.id)}
                  className="sr-only"
                />
                <span className={styles.face}>
                  <span className={styles.optionName}>{v.name}</span>
                  <span className={styles.optionCap}>{v.cap}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className={styles.status} aria-hidden="true">
          {status}
        </p>

        <button type="button" className={styles.reset} onClick={lab.reset} disabled={lab.pristine}>
          Voltar ao normal
        </button>
      </div>
    </div>
  )
}
