import { MODES } from './data.js'
import styles from './opening.module.css'

// "acessibilidade" em braille. Cada letra é uma célula de seis pontos,
// numerados de cima para baixo: 1, 2, 3 à esquerda e 4, 5, 6 à direita.
const CELLS = { a: '1', b: '12', c: '14', d: '145', e: '15', i: '24', l: '123', s: '234' }
// A ordem em que a grade desenha os pontos, linha por linha.
const GRID = ['1', '4', '2', '5', '3', '6']

/*
 * A abertura, logo abaixo do nome: o nome outra vez, em braille, com o relevo
 * do piso tátil, e o laboratório que faz a página ser usada por outra pessoa.
 */
export default function Opening({ lab }) {
  const current = MODES.find((m) => m.id === lab.mode)

  return (
    <div className={styles.opening}>
      <div
        className={styles.braille}
        role="img"
        aria-label={lab.bad ? 'braille_final_v2.png' : 'O nome desta página em braille, com o relevo do piso tátil'}
      >
        {[...'acessibilidade'].map((letter, i) => (
          <span key={i} className={styles.cell} style={{ '--i': i }}>
            {GRID.map((dot) => (
              <span key={dot} data-up={CELLS[letter].includes(dot)} />
            ))}
          </span>
        ))}
      </div>

      <div className={styles.lab} role="group" aria-labelledby="ac-lab">
        <p id="ac-lab" className={styles.labTitle}>
          Use esta página como outra pessoa
        </p>

        <fieldset className={styles.modes}>
          <legend className="sr-only">Quem está usando</legend>
          {MODES.map((m) => (
            <label key={m.id} className={styles.mode}>
              <input type="radio" name="ac-mode" checked={lab.mode === m.id} onChange={() => lab.setMode(m.id)} />
              <span className={styles.sample} data-sample={m.id} aria-hidden="true" />
              <span className={styles.modeName}>{m.name}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className={styles.made}>
          <legend>A página foi</legend>
          {[false, true].map((bad) => (
            <label key={String(bad)}>
              <input type="radio" name="ac-made" checked={lab.bad === bad} onChange={() => lab.setBad(bad)} />
              <span>{bad ? 'Mal feita' : 'Bem feita'}</span>
            </label>
          ))}
        </fieldset>

        <div className={styles.captions}>
          <p className={styles.caption}>{lab.bad ? current.mal : current.bem}</p>
          <p className={styles.note}>
            Isto dá só uma ideia: quem vive assim tem prática e ferramentas próprias. Para saber se um site funciona,
            chame essas pessoas para testar. A tecla Esc ou o botão amarelo no pé voltam ao normal.
          </p>
        </div>
      </div>
    </div>
  )
}
