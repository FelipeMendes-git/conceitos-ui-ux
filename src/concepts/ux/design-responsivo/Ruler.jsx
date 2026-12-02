import { BODY_SIZE, PRESETS } from './data.js'
import styles from './ruler.module.css'

const MODES = [
  { id: 'adapta', name: 'Se adapta' },
  { id: 'encolhe', name: 'Só encolhe' },
]

/* O que mudou, em uma linha. */
function changeLine(sheet) {
  if (sheet.squeezed) {
    if (sheet.scale > 0.97) return 'Nesta largura os dois jeitos empatam. Escolha “Celular”.'
    return `Nada mudou de lugar. O texto de ${BODY_SIZE} px aparece com ${Math.round(BODY_SIZE * sheet.scale)} px.`
  }
  if (sheet.scale < 0.99) {
    return `${sheet.arrangement.change} Vista a ${Math.round(sheet.scale * 100)}%.`
  }
  return sheet.arrangement.change
}

/*
 * A régua: fica sempre à vista (no alto da mesa; no celular, embaixo, perto do
 * polegar) e fora da folha, para continuar do tamanho normal quando a folha
 * encolhe.
 */
export default function Ruler({ sheet }) {
  return (
    <div className={styles.ruler} role="group" aria-label="Largura da página">
      <div className={styles.controls}>
        <div className={styles.modes}>
          {MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              aria-pressed={sheet.mode === mode.id}
              onClick={() => sheet.chooseMode(mode.id)}
            >
              {mode.name}
            </button>
          ))}
        </div>
        <div className={styles.presets}>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={sheet.width === sheet.presetWidth(preset)}
              data-near={sheet.device.id === preset.id}
              onClick={() => sheet.choosePreset(preset.id)}
            >
              {preset.name}
            </button>
          ))}
        </div>
        <p className={styles.change}>{changeLine(sheet)}</p>
      </div>

      <div className={styles.scale} aria-hidden="true">
        <span className={styles.span}>
          <b>{sheet.width} px</b>
        </span>
      </div>
    </div>
  )
}
