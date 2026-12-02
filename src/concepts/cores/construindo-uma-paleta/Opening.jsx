import { contrast } from './color.js'
import { SEEDS } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura: a cor de partida e a escada que sai dela.
 *
 * A escada são os doze tons da cor principal, de ponta a ponta da janela,
 * cada degrau mais alto e mais escuro que o anterior. Embaixo, os doze
 * cinzas e as quatro cores de aviso: as 28 cores que pintam esta página.
 * Trocar a cor de partida refaz tudo.
 */

const inkFor = (hex, dark) => (contrast(hex, '#FFFFFF') >= contrast(hex, dark) ? '#FFFFFF' : dark)
const fmt = (n) => n.toFixed(1).replace('.', ',')

export default function Opening({ lab }) {
  const { palette, seed } = lab
  const seedName = SEEDS.find((s) => s.hex === seed)?.name

  return (
    <section id="abertura" className={styles.opening} aria-labelledby="abertura-titulo">
      <div className={styles.band}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Cores</p>
          <h1 id="abertura-titulo" className={styles.title}>
            Construindo uma paleta
          </h1>
          <p className={styles.lede}>
            Esta página foi pintada com uma cor só. Dela saíram doze tons, doze cinzas e quatro cores de aviso: 28
            cores, cada uma com um trabalho certo. Não há nenhuma outra cor aqui. Troque a cor de partida e a paleta
            se refaz, do menu ao rodapé.
          </p>

          <fieldset className={styles.seeds}>
            <legend className={styles.legend}>Cor de partida</legend>
            <div className={styles.seedList}>
              {SEEDS.map((s) => (
                <button
                  key={s.hex}
                  type="button"
                  className={styles.seed}
                  aria-pressed={s.hex === seed}
                  onClick={() => lab.chooseSeed(s.hex, s.name)}
                >
                  <span className={styles.seedChip} style={{ background: s.hex }} aria-hidden="true" />
                  {s.name}
                </button>
              ))}
              <label className={styles.custom}>
                <input
                  type="color"
                  className={styles.customInput}
                  value={seed.toLowerCase()}
                  onChange={(e) => lab.chooseSeed(e.target.value)}
                />
                Outra cor
              </label>
            </div>
          </fieldset>
        </div>
      </div>

      <div className={styles.stairs} role="img" aria-label={`Os doze tons da cor de partida ${seedName ?? seed}, do mais claro ao mais escuro`}>
        {palette.scale.map((hex, i) => (
          <div
            key={i}
            className={styles.step}
            style={{ '--h': `${22 + i * 7}%`, background: hex, color: inkFor(hex, palette.neutrals[11]) }}
          >
            <span className={styles.stepNumber}>{i + 1}</span>
            <span className={styles.stepHex}>{hex}</span>
          </div>
        ))}
      </div>

      <ul className={styles.neutralRow} aria-label="Os doze cinzas">
        {palette.neutrals.map((hex, i) => (
          <li key={i} style={{ background: hex }}>
            <span className="sr-only">Cinza {i + 1}</span>
          </li>
        ))}
      </ul>

      <div className={styles.rest}>
        <ul className={styles.stateRow} aria-label="As quatro cores de aviso">
          {palette.states.map((s) => (
            <li key={s.id} style={{ background: s.solid, color: inkFor(s.solid, palette.neutrals[11]) }}>
              {s.name}
            </li>
          ))}
        </ul>
        <p className={styles.reading}>
          Partida <strong>{seedName ?? seed}</strong>. Na escada, o tom 9 é a própria cor; os de cima viram fundos e
          bordas, os de baixo viram texto. Letra sobre o botão cheio: {fmt(palette.checks.button)} para 1 de
          contraste{palette.checks.button >= 4.5 ? ', legível.' : '.'}
          {palette.onSolid !== '#FFFFFF' && ' A cor é clara demais para letra branca, então o botão leva letra escura.'}
        </p>
      </div>
    </section>
  )
}
