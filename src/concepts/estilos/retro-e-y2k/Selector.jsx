import { SABORES } from './data.js'
import Title from './parts/Title.jsx'
import styles from './selector.module.css'

/*
 * O seletor de passado: o laboratório da tela.
 *
 * Um grupo de opções de verdade (rádio), que funciona por clique, toque e
 * pelas setas do teclado. Cada opção é uma amostra do seu passado, desenhada
 * nele mesmo seja qual for o da página (data-amostra, no theme.css). A opção
 * em vista é marcada pela forma (um anel e a etiqueta "Nesta página"), não
 * só pela cor.
 *
 * As opções mostram a escolha, não o passado já vestido: com o freio entre
 * as trocas (sabor.js), quem anda pelas setas vê a opção marcada na hora, e
 * a página chega logo depois.
 */
export default function Selector({ escolha, vestir }) {
  return (
    <fieldset className={styles.selector} id="seletor">
      <legend className={styles.legend}>Passado desta página</legend>
      <div className={styles.options}>
        {SABORES.map((s) => {
          const marcado = s.id === escolha
          return (
            <label key={s.id} className={styles.option} data-amostra={s.id} data-marcado={marcado}>
              <input
                type="radio"
                name="passado"
                value={s.id}
                checked={marcado}
                onChange={() => vestir(s.id)}
                className={styles.radio}
              />
              <Title texto={s.curto} sabor={s.id} className={styles.big} />
              <span className={styles.name}>{s.nome}</span>
              <span className={styles.mood}>{s.jeito}</span>
              <span className={styles.current} aria-hidden="true">
                {marcado ? 'Nesta página' : ''}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
