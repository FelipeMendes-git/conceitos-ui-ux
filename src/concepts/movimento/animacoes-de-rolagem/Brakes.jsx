import { useId } from 'react'
import { BRAKES } from './data.js'
import MotionSwitch from './parts/MotionSwitch.jsx'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './brakes.module.css'

/*
 * Cinco freios: as regras que seguram a animação de rolagem num site.
 *
 * É o único bloco da tela sem nenhum movimento, logo depois da cena presa:
 * a pausa faz parte da lição. Cada regra traz a origem dela (um estudo, uma
 * medição, a norma de acessibilidade). O interruptor de movimento da página
 * aparece aqui de novo, ao lado da regra que o justifica.
 */
export default function Brakes({ motion }) {
  const headingId = useId()

  return (
    <section className={`${shared.tone} ${shared.block}`} data-hue={258} style={{ '--h': 258 }} aria-labelledby={headingId}>
      <div className={`${shared.wrap} ${styles.layout}`}>
        <div className={styles.intro}>
          <Title id={headingId} still>Cinco freios</Title>
          <p className={shared.lead}>
            Este bloco não se mexe, e é de propósito: movimento bom tem pausa.
          </p>
          <div className={styles.control}>
            <MotionSwitch motion={motion} />
            <p className={shared.small}>
              Reduzido, nada gira, desliza nem prende. Ficam a cor, a barra do alto e todo o
              conteúdo.
            </p>
          </div>
        </div>

        <ul className={styles.list}>
          {BRAKES.map((brake) => (
            <li key={brake.rule}>
              <h3 className={shared.h3}>{brake.rule}</h3>
              <p className={shared.body}>{brake.why}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
