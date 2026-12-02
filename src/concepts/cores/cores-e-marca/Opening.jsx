import { BRANDS, SHELVES, STRATEGIES } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura: o campo de cor da marca desta página, de ponta a ponta, e o
 * laboratório "A prateleira". As nove cores medidas ficam lado a lado, como
 * numa prateleira de loja; a última amostra é a desta página. Escolher a
 * prateleira e a estratégia troca a cor de marca da página inteira.
 */
export default function Opening({ lab }) {
  const { choice, near } = lab
  const shelfName = choice.shelf.id === 'todas' ? 'entre as nove marcas' : `na prateleira de ${choice.shelf.name.toLowerCase()}`

  return (
    <section id="abertura" className={styles.opening} aria-labelledby="abertura-titulo">
      <div className={styles.field}>
        <div className={styles.fieldInner}>
          <p className={styles.eyebrow}>Cores</p>
          <h1 id="abertura-titulo" className={styles.title}>
            Cores e marca
          </h1>
          <p className={styles.lede}>
            Uma cor vira marca quando a pessoa reconhece quem é antes de ler o nome. Esta página também tem a sua,
            escolhida olhando a cor de nove marcas brasileiras. Logo abaixo, dá para trocá-la.
          </p>
          <p className={styles.swatchLabel}>
            <span>A cor desta página</span>
            <strong>{lab.withoutColor ? 'Retirada' : choice.hex}</strong>
          </p>
        </div>
      </div>

      <div className={styles.lab}>
        <div className={styles.labHead}>
          <h2 className={styles.labTitle}>A prateleira</h2>
          <p className={styles.labLede}>
            Cores medidas na página inicial de cada site, em dezembro de 2026. Escolha a prateleira e a estratégia: a
            página inteira troca de cor, do menu ao rodapé.
          </p>
        </div>

        <div className={styles.controls}>
          <fieldset className={styles.group}>
            <legend className={styles.legend}>Prateleira</legend>
            <div className={styles.buttons}>
              {SHELVES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={styles.button}
                  aria-pressed={s.id === lab.shelfId}
                  onClick={() => lab.chooseShelf(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className={styles.group}>
            <legend className={styles.legend}>Estratégia</legend>
            <div className={styles.buttons}>
              {STRATEGIES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={styles.button}
                  aria-pressed={s.id === lab.strategyId}
                  onClick={() => lab.chooseStrategy(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <ul className={styles.shelf}>
          {BRANDS.map((b) => (
            <li key={b.id} className={styles.strip} data-out={!lab.inShelf(b) || undefined}>
              <span className={styles.paint} style={{ background: b.hex }} aria-hidden="true" />
              <span className={styles.stripName}>{b.name}</span>
              <span className={styles.stripHex}>{b.hex}</span>
            </li>
          ))}
          <li className={`${styles.strip} ${styles.own}`}>
            <span className={`${styles.paint} ${styles.ownPaint}`} aria-hidden="true" />
            <span className={styles.stripName}>Esta página</span>
            <span className={styles.stripHex}>{lab.withoutColor ? 'sem cor' : choice.hex}</span>
          </li>
        </ul>

        <p className={styles.reading} aria-live="off">
          {lab.strategyId === 'fugir' ? (
            <>
              O maior vão {shelfName} fica entre <strong>{choice.gap.from.name}</strong> e{' '}
              <strong>{choice.gap.to.name}</strong>. A página ocupou o meio dele: a marca mais parecida,{' '}
              {near.brand.name}, está a {Math.round(near.d)} graus de distância no círculo das cores.
            </>
          ) : (
            <>
              A página vestiu {choice.shelf.custom}. Agora parece do setor, e quem passar rápido pode achar que é{' '}
              <strong>{choice.leader.name}</strong>.
            </>
          )}
        </p>
      </div>
    </section>
  )
}
