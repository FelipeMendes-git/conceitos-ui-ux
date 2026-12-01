import styles from './options.module.css'

/*
 * Um grupo de opções: rádios de verdade, escondidos, com um rosto desenhado
 * por quem usa (render). A opção escolhida sobe um degrau de claridade e
 * ganha o fio na cor de destaque, como qualquer peça ativa desta página.
 */
export default function Options({ name, legend, options, value, onChange, render, className = '' }) {
  return (
    <fieldset className={`${styles.group} ${className}`}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.list}>
        {options.map((o) => (
          <label key={o.id} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            <span className={styles.face}>{render(o)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
