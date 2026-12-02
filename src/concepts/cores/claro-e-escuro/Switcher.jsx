import { MODES } from './data.js'
import styles from './opening.module.css'

/*
 * O seletor de modo. Aparece na abertura e de novo no bloco 03, onde o
 * visitante testa as regras que acabou de ler. Os dois mexem no mesmo modo.
 */
export default function Switcher({ mode, label = 'Modo da página' }) {
  return (
    <div className={styles.switcher} role="group" aria-label={label}>
      {MODES.map((m) => (
        <button
          key={m.id}
          type="button"
          className={styles.option}
          data-mode={m.id}
          aria-pressed={mode.choice === m.id}
          onClick={() => mode.choose(m.id)}
        >
          {m.name}
          {m.detail && <span className={styles.optionDetail}>{m.detail}</span>}
        </button>
      ))}
    </div>
  )
}

/* A frase que diz por que a página está como está. */
export function statusText(mode) {
  const system = mode.systemDark ? 'escuro' : 'claro'
  if (mode.choice === 'auto') return `Automático: seu aparelho pede o modo ${system}, e a página segue.`
  if (mode.choice === 'invertido') return 'Invertido: a página clara virada do avesso. O bloco 02 mostra o que quebra.'
  return `Escolhido por você: ${mode.choice}. A página guarda a escolha para a próxima visita.`
}
