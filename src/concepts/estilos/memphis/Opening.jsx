import { PALETTES, SECTIONS } from './data.js'
import Confetti from './parts/Confetti.jsx'
import Shape from './parts/Shape.jsx'
import styles from './opening.module.css'

// As formas da abertura são maiores e ficam em volta do título, nunca em
// cima do texto de baixo.
// As zonas são do trecho do título (selo e palavra), em porcentagem dele.
const OPENING_ZONES = [
  { x: [72, 92], y: [2, 14] },
  { x: [40, 60], y: [0, 10] },
  { x: [94, 99], y: [35, 75] },
  { x: [62, 90], y: [96, 104] },
  { x: [8, 30], y: [98, 106] },
]

// As letras do título, cada uma com o seu giro (multiplicado pela peça
// "Fora do prumo") e a sua altura.
const LETTERS = [
  { ch: 'M', turn: -6, lift: 0 },
  { ch: 'e', turn: 5, lift: -0.06 },
  { ch: 'm', turn: -3, lift: 0.04 },
  { ch: 'p', turn: 7, lift: -0.04 },
  { ch: 'h', turn: -5, lift: 0.05 },
  { ch: 'i', turn: 4, lift: -0.07 },
  { ch: 's', turn: -8, lift: 0.02 },
]

// Um marcador diferente para cada item do sumário.
const BULLETS = [
  'circulo',
  'triangulo',
  'meialua',
  'cruz',
  'pontos',
  'anel',
  'grade',
  'circulo',
  'triangulo',
  'meialua',
]
const BULLET_COLORS = ['c1', 'c2', 'c3', 'c4', 'c5']

/*
 * A abertura: o título montado como uma composição Memphis, a frase que
 * define o estilo, o laboratório rápido (paleta e embaralhar) e o sumário.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <Confetti round={lab.round} seed={0} count={5} zones={OPENING_ZONES} sizes={[3, 5.5]} />
        <p className={styles.eyebrow}>Spec 115 · Estilos visuais</p>

        <p className={styles.title} aria-hidden="true">
          {LETTERS.map((l, i) => (
            <span
              key={i}
              className={styles.letter}
              style={{
                '--turn': `${l.turn}deg`,
                '--lift': `${l.lift}em`,
                '--tint': `var(--mp-${BULLET_COLORS[i % 5]})`,
              }}
            >
              {l.ch}
            </span>
          ))}
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.intro}>
          <p className={styles.lede}>
            Formas soltas, padrões em preto e branco e cores que brigam. Um estilo nascido em Milão para provocar o bom
            gosto, que hoje volta como tempero de marca.
          </p>

          <div className={styles.lab} role="group" aria-labelledby="mp-lab-titulo">
            <p id="mp-lab-titulo" className={styles.labTitle}>
              Mexa nesta página
            </p>

            <fieldset className={styles.palettes}>
              <legend className={styles.legend}>Paleta</legend>
              {PALETTES.map((p) => (
                <label key={p.id} className={styles.palette}>
                  <input
                    type="radio"
                    name="mp-paleta"
                    value={p.id}
                    checked={lab.palette === p.id}
                    onChange={() => lab.choosePalette(p.id)}
                    className={styles.radio}
                  />
                  <span className={styles.chips} aria-hidden="true">
                    {p.chips.map((c, i) => (
                      <span key={i} style={{ background: c }} />
                    ))}
                  </span>
                  <span className={styles.paletteName}>{p.name}</span>
                </label>
              ))}
            </fieldset>

            <button type="button" className={styles.shuffle} onClick={lab.shuffle}>
              <Shape shape="triangulo" color="c2" className={styles.shuffleIcon} />
              Embaralhar as formas
            </button>

            <p className={styles.labNote}>
              As seis peças do estilo ligam e desligam no bloco <a href="#as-pecas">As seis peças</a>.
            </p>
          </div>
        </div>

        <nav className={styles.toc} aria-label="Nesta página">
          <p className={styles.tocTitle}>Nesta página</p>
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <Shape shape={BULLETS[i]} color={BULLET_COLORS[i % 5]} className={styles.bullet} />
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
