import { MAX_VOLUME, systemAt } from './data.js'
import Sign from './parts/Sign.jsx'
import Tag from './parts/Tag.jsx'
import styles from './opening.module.css'

/*
 * A abertura: o letreiro, a frase e o botão que baixa o volume.
 *
 * É a primeira peça de uma página comercial (título, uma frase, uma chamada),
 * vestida de maximalismo. O título de verdade, para leitores de tela, é o h1
 * da moldura comum; o letreiro "Maximalismo" daqui é o desenho dele.
 */
export default function Opening({ volume, onVolume }) {
  const system = systemAt(volume)
  const atZero = volume === 0

  return (
    <section className={styles.hero}>
      {/* O campo de estampa, de ponta a ponta. */}
      <div className={styles.field} aria-hidden="true" />

      <div className={styles.stage}>
        <div className={styles.column}>
          <div className={styles.signPlate}>
            <div className={styles.lockup}>
              <Sign as="p" tone="title" print hidden className={styles.lineTitle}>
                Maximalismo
              </Sign>
              <Sign as="p" tone="sun" className={styles.lineMotto}>
                Mais é mais
              </Sign>
            </div>

            {/* Em janela larga, duas etiquetas pendem da placa do letreiro. */}
            <span className={styles.wideOnly}>
              <Tag value={system.inks} label="tintas" tilt={5} delay={0.1} className={styles.tagInks} />
              <Tag value={system.families} label="letras" tilt={-6} delay={0.35} className={styles.tagFamilies} />
            </span>
          </div>

          <div className={styles.ledePlate}>
            <p className={styles.lede}>
              Encher a página de propósito: cor, letra enorme, estampa e
              camadas. Por baixo, um sistema de poucas regras.
            </p>

            <div className={styles.actions}>
              {/* O botão principal é a peça mais simples da página: branco,
                  reto, com rótulo em texto. No meio do barulho, é o que
                  aparece. */}
              <button
                type="button"
                className={styles.button}
                onClick={() => onVolume(atZero ? MAX_VOLUME : (v) => v - 1)}
              >
                {atZero ? 'Devolver tudo' : 'Baixar o volume'}
              </button>
              <a className={styles.link} href="#camadas">
                Ver as cinco camadas
              </a>
            </div>

            <Tag value={system.prints} label="estampas" tilt={7} delay={0.6} className={styles.tagPrints} />

            {/* Em janela estreita, a placa da frase ocupa a largura toda e
                cobriria as duas etiquetas de cima; aqui elas pendem desta
                placa. Só um dos pares existe por vez, então nada é lido em
                dobro. */}
            <span className={styles.narrowOnly}>
              <Tag value={system.inks} label="tintas" tilt={-5} delay={0.1} className={styles.tagInksNarrow} />
              <Tag value={system.families} label="letras" tilt={4} delay={0.35} className={styles.tagFamiliesNarrow} />
            </span>
          </div>
        </div>
      </div>

      {/* O galão: uma tira de estampa que arremata a abertura. */}
      <div className={styles.trim} aria-hidden="true" />
    </section>
  )
}
