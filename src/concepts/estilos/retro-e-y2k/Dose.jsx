import { DOSES, DOSE_DA_PAGINA, ESTA_PAGINA } from './data.js'
import Block from './parts/Block.jsx'
import Frame from './parts/Frame.jsx'
import styles from './dose.module.css'

/*
 * "Quanto de passado": as três doses (toque, tema, imersão), cada uma com o
 * que veste, onde cabe e dois sites medidos que a praticam. Esta página
 * aparece na coluna do tema, que é a dose dela.
 */
export default function Dose({ atual }) {
  return (
    <Block
      id="dose"
      titulo="Quanto de passado"
      atual={atual}
      lede="A mesma época entra num site em três doses. Quanto mais curta a vida da página, mais passado ela aguenta."
    >
      <Frame className={styles.frame}>
        <div className={styles.doses}>
          {DOSES.map((d) => (
            <div key={d.id} className={styles.dose}>
              <div className={styles.meter} style={{ '--nivel': d.nivel }} aria-hidden="true">
                <span className={styles.fill} />
              </div>
              <h3 className={styles.name}>
                {d.nome}
                {d.id === DOSE_DA_PAGINA && <span className={styles.here}>Esta página</span>}
              </h3>
              <p className={styles.what}>{d.veste}</p>
              <p className={styles.fit}>
                <strong>Onde cabe:</strong> {d.cabe}
              </p>
              <ul className={styles.sites}>
                {d.sites.map((s) => (
                  <li key={s.nome}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-describedby="dose-metodo">
                      {s.nome}
                    </a>
                    <p>{s.viu}</p>
                    <p className={styles.numbers}>{s.numeros}</p>
                  </li>
                ))}
                {/* Esta página, na mesma régua dos sites. */}
                {d.id === DOSE_DA_PAGINA && (
                  <li className={styles.self}>
                    <strong>Esta página</strong>
                    <p className={styles.numbers}>{ESTA_PAGINA}</p>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <p id="dose-metodo" className={styles.method}>
          Medição nossa, em 28 de novembro de 2026: página inicial, janela de 1440 por 900, sem rolar. Para comparar, a
          página inicial mediana da web tem 2,9 MB. Os nomes abrem os sites em outra aba.
        </p>
      </Frame>
    </Block>
  )
}
