import styles from './controls.module.css'

/*
 * Um grupo de opções: rádios de verdade, escondidos, com um rosto desenhado.
 * A opção escolhida acende. "swatch" desenha, ao lado do nome, um risco
 * borrado com as cores da opção. "compact" deixa as opções baixas e
 * centradas, para nomes de uma palavra.
 */
export default function Choices({ name, legend, options, value, onChange, compact = false, className = '' }) {
  return (
    <fieldset className={`${styles.choices} ${compact ? styles.compact : ''} ${className}`}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((o) => (
          <label key={o.id} className={styles.choice}>
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            <span className={styles.face}>
              {o.colors && (
                <span
                  className={styles.swatch}
                  aria-hidden="true"
                  style={{ '--s1': o.colors[0], '--s2': o.colors[1], '--s3': o.colors[2] }}
                />
              )}
              <span className={styles.name}>{o.name}</span>
              {o.caption && <span className={styles.caption}>{o.caption}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
