import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { ONDE } from './data.js'
import Block, { placa } from './parts/Block.jsx'
import VerdictIcon from './parts/Icons.jsx'
import styles from './onde.module.css'

/*
 * "Onde serve": os seis tipos de site de todas as telas do guia, com o
 * veredito desenhado no traço do passado em vista (carimbo, 8 bits, ícone de
 * sistema ou cromo) e dito em palavras.
 */
export default function Onde({ atual }) {
  return (
    <Block
      id="onde"
      titulo="Onde serve"
      atual={atual}
      lede="A regra que organiza esta página: a época na pele, a tarefa de hoje."
    >
      <ul className={`${styles.list} ${placa}`}>
        {SITE_TYPES.map((tipo) => {
          const v = ONDE[tipo.id]
          return (
            <li key={tipo.id} className={styles.item}>
              <h3 className={styles.type}>{tipo.label}</h3>
              <p className={styles.verdict}>
                <VerdictIcon sabor={atual} tipo={v.verdict} className={styles.icon} />
                {VERDICTS[v.verdict]}
              </p>
              <p className={styles.why}>{v.why}</p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
