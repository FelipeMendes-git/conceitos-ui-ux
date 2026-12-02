import { FONTS, TONES } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. O nome, grande, está na letra dos títulos; a
 * frase, na letra do texto; uma etiqueta coral anota cada uma. Embaixo, duas
 * fileiras de letras, uma para cada papel, e o veredito do par.
 */
export default function Opening({ lab }) {
  const { title, body, relation } = lab
  const tone = TONES[relation.tone]

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Tipografia</p>

        <div className={styles.titleRow}>
          <p className={styles.title} aria-hidden="true">
            Combinação <span className={styles.titleLine}>de fontes</span>
          </p>
          <span className={`${styles.callout} ${styles.calloutTitle}`} aria-hidden="true">
            Título em {title.name}
          </span>
        </div>

        <div className={styles.ledeRow}>
          <p className={styles.lede}>
            Quase todo site usa duas letras: uma para chamar, outra para ler. Combinar é dar um trabalho diferente a
            cada uma, sem que briguem. Esta página está escrita num par. Troque e veja.
          </p>
          <span className={`${styles.callout} ${styles.calloutBody}`} aria-hidden="true">
            Texto em {body.name}
          </span>
        </div>
      </div>

      <div className={styles.lab}>
        <p className={styles.labTitle}>Laboratório: monte o par desta página</p>

        <div className={styles.rows}>
          <Choice
            legend="Letra dos títulos"
            name="cf-titulo"
            value={title.id}
            onPick={(id) => lab.setPair({ title: id })}
            sample="Ag"
          />
          <span className={styles.plus} aria-hidden="true">
            +
          </span>
          <Choice
            legend="Letra do texto"
            name="cf-texto"
            value={body.id}
            onPick={(id) => lab.setPair({ body: id })}
            sample="Ag"
          />
        </div>

        <div className={styles.verdict} data-tone={relation.tone}>
          <p className={styles.specimen} aria-hidden="true">
            <span style={{ fontFamily: title.stack }}>Aa</span>
            <span style={{ fontFamily: body.stack }}>Aa</span>
          </p>
          <div>
            <p className={styles.verdictTone}>
              <span className={styles.mark} aria-hidden="true">
                {tone.mark}
              </span>
              {tone.label}: {relation.name}
            </p>
            <p className={styles.verdictText}>{relation.text}</p>
            <p className={styles.verdictSeen}>
              <span>Nos sites medidos:</span> {relation.seen}.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* Uma fileira de letras. Cada opção vem escrita na própria letra e diz para
   que ela foi desenhada. */
function Choice({ legend, name, value, onPick, sample }) {
  return (
    <fieldset className={styles.choice}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {FONTS.map((f) => (
          <label key={f.id} className={styles.option}>
            <input
              type="radio"
              name={name}
              checked={value === f.id}
              onChange={() => onPick(f.id)}
              className="sr-only"
            />
            <span className={styles.face}>
              <span className={styles.faceSample} style={{ fontFamily: f.stack }} aria-hidden="true">
                {sample}
              </span>
              <span className={styles.faceName} style={{ fontFamily: f.stack }}>
                {f.name}
              </span>
              <span className={styles.faceRole}>{f.role === 'display' ? 'para título' : 'para ler'}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
