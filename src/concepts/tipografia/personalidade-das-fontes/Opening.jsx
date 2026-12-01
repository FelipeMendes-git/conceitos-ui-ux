import { VOICES } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. Em cima, o nome, grande, na voz escolhida; ao
 * lado, o que a página passa agora. Embaixo, as sete vozes, cada botão
 * escrito na própria letra. Escolher uma troca a letra da página inteira.
 */
export default function Opening({ lab }) {
  const { voice } = lab

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Tipografia</p>
        <p className={styles.title} aria-hidden="true">
          Personalidade <span className={styles.titleLine}>das fontes</span>
        </p>

        <div className={styles.under}>
          <p className={styles.lede}>
            Antes de alguém ler uma palavra, a letra já disse alguma coisa. Mesmo texto, mesma cor, outra fonte: outra
            voz.
          </p>

          <div className={styles.now} aria-live="off">
            <p className={styles.nowLabel}>A página agora fala como</p>
            <p className={styles.nowLike}>{voice.like}.</p>
            <p className={styles.nowPassa}>{voice.passa}</p>
            <p className={styles.nowFont}>Letra: {voice.fonts}</p>
          </div>
        </div>
      </div>

      <fieldset className={styles.lab}>
        <legend className={styles.labHead}>
          <span className={styles.eyebrow}>Laboratório</span>
          <span className={styles.labTitle}>Troque a voz desta página</span>
        </legend>

        <div className={styles.options}>
          {VOICES.map((v) => (
            <label key={v.id} className={styles.option}>
              <input
                type="radio"
                name="pf-voz"
                checked={lab.voiceId === v.id}
                onChange={() => lab.setVoice(v.id)}
                className="sr-only"
              />
              <span className={styles.optionFace} data-voice={v.id}>
                <span className={styles.optionAa} style={{ fontFamily: v.display }} aria-hidden="true">
                  Aa
                </span>
                <span className={styles.optionName}>{v.name}</span>
                <span className={styles.optionCaption}>{v.caption}</span>
              </span>
            </label>
          ))}
        </div>

        <p className={styles.hint}>Só a letra muda. A cor, a coluna e as palavras continuam iguais.</p>
      </fieldset>
    </div>
  )
}
