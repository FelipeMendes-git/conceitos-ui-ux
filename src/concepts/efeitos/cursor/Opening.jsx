import { MODES } from './data.js'
import Title from './parts/Title.jsx'
import ui from './parts/ui.module.css'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. No alto, o título que sente o cursor; embaixo,
 * a frase do conceito e os quatro cursores, que trocam o cursor da página
 * inteira, menu incluído. A leitura ao vivo mostra o que o site sabe da mão:
 * onde ela está e o que está embaixo dela.
 */
export default function Opening({ lab }) {
  const current = MODES.find((m) => m.id === lab.mode)

  return (
    <div className={styles.opening}>
      <p className={styles.eyebrow}>3D e efeitos</p>
      <Title reducedMotion={lab.reducedMotion} />

      <div className={styles.grid}>
        <div className={styles.intro}>
          <p className={styles.lede}>
            A seta do mouse trocada por uma peça da marca, e a página reagindo a onde ela está.{' '}
            {lab.finePointer
              ? 'Passe o mouse pelo título: as letras afinam quando ele chega perto.'
              : 'Toque no título: as letras afinam perto do dedo.'}
          </p>
          <p className={styles.modeNote}>
            <span className={styles.modeName}>{current.name}</span>
            {current.note}
          </p>
        </div>

        <div className={`${ui.panel} ${styles.lab}`} role="group" aria-labelledby="cu-lab-titulo">
          <h2 id="cu-lab-titulo" className={styles.labTitle}>
            Troque o cursor desta página
          </h2>

          {!lab.finePointer && (
            <p className={styles.note}>
              Sem mouse, não há cursor para trocar. Toque na página: a lente e a lanterna vão para onde o dedo tocar.
            </p>
          )}

          <fieldset className={styles.modes}>
            <legend className="sr-only">Cursor da página</legend>
            {MODES.map((m) => (
              <label key={m.id} className={ui.option}>
                <input
                  type="radio"
                  name="cu-mode"
                  checked={lab.mode === m.id}
                  onChange={() => lab.setMode(m.id)}
                  className="sr-only"
                />
                <span className={ui.optionFace}>
                  <span className={ui.optionName}>{m.name}</span>
                  <span className={ui.optionCaption}>{m.caption}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <p className={styles.readout}>
            <span className={styles.readoutLabel}>O site sabe</span>
            <span ref={lab.readoutRef}>mexa o mouse</span>
          </p>

          <div className={styles.actions}>
            <button
              type="button"
              data-magnet=""
              className={`${ui.button} ${ui.solid}`}
              onClick={() => lab.setMode(lab.mode === 'sistema' ? 'ponto' : 'sistema')}
            >
              {lab.mode === 'sistema' ? 'Usar o cursor da página' : 'Voltar à seta do sistema'}
            </button>
            <button type="button" data-magnet="" className={ui.button} onClick={lab.reset} disabled={lab.pristine}>
              Voltar ao começo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
