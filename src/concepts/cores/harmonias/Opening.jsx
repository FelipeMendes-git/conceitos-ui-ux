import { HARMONIES, ROLES } from './harmony.js'
import { RECIPES } from './data.js'
import Ruler from './parts/Ruler.jsx'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. Em cima, na cor de partida quase preta, o
 * título e o "acorde": as cores da receita que está pintando a página, cada
 * uma com o seu papel. Embaixo, os controles: a receita e a cor de partida,
 * escolhida na régua de matizes. Tudo o que muda aqui muda a página inteira,
 * do menu ao rodapé.
 */
export default function Opening({ lab }) {
  const { harmony, colors } = lab

  return (
    <section id="abertura" className={styles.opening} aria-labelledby="abertura-titulo">
      <div className={styles.deep}>
        <div className={styles.column}>
          <p className={styles.eyebrow}>Cores</p>
          <h1 id="abertura-titulo" className={styles.title}>
            Harmonias de cores
          </h1>
          <p className={styles.lede}>
            Receitas para escolher cores que combinam: a partir de uma, onde estão as outras. Esta página
            está pintada com uma delas. Troque a receita e veja o site inteiro mudar.
          </p>

          {/* O acorde: as cores que estão na página agora. A primeira, que
              manda, é a mais larga. */}
          <ol className={styles.chord} aria-label="As cores desta página agora">
            {colors.map((c, i) => (
              <li key={i} className={styles.note} style={{ '--note': c.strong, '--note-on': c.on }} data-lead={i === 0 || undefined}>
                <span className={styles.noteNumber}>{i + 1}</span>
                <span>
                  <span className={styles.noteRole}>{ROLES[i]}</span>
                  <span className={styles.noteName}>{c.name}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className={styles.column}>
        <div className={styles.lab}>
          <fieldset className={styles.group}>
            <legend className={styles.legend}>A receita</legend>
            <div className={styles.recipes}>
              {HARMONIES.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className={styles.recipe}
                  aria-pressed={h.id === harmony.id}
                  onClick={() => lab.chooseHarmony(h.id)}
                >
                  {h.name}
                </button>
              ))}
            </div>
            <p className={styles.how}>
              <strong>{harmony.name}.</strong> {RECIPES[harmony.id].how}
            </p>
          </fieldset>

          <div className={styles.group}>
            <p className={styles.legend} id="partida">
              A cor de partida: <span className={styles.value}>{colors[0].name}</span>
            </p>
            <Ruler
              large
              hues={colors.map((c) => c.hue)}
              onBase={lab.chooseBase}
              label="Cor de partida, em graus de matiz"
            />
            <p className={styles.hint}>Arraste a moldura branca. Os outros pinos andam junto: a distância entre eles é a receita.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
