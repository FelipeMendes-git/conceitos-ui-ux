import { useRef } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import Corner from './Corner.jsx'
import Ground from './Ground.jsx'
import { useFold, useOpeningLab } from './lab.js'
import Opening from './Opening.jsx'
import { Answers, Attention, Closing, Cost, Fit, Kinds, Where, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * PRIMEIRA DOBRA
 *
 * A página é pintada por janela, e não por assunto: vermelho até onde a
 * primeira janela de quem lê acaba, amarelo na segunda, e assim por diante,
 * esfriando como a atenção esfria. A cor troca exatamente na dobra.
 *
 *   Ground    as faixas de cor, uma por janela, inclusive atrás do menu
 *   Opening   a primeira dobra de verdade desta página
 *   Corner    o canto dobrado, com as quatro aberturas (o laboratório)
 *   Sections  os blocos abaixo da dobra (textos em data.js)
 *   lab.js    estado do laboratório e medida ao vivo da janela
 */
export default function PrimeiraDobra() {
  const sheet = useRef(null)
  const lab = useOpeningLab(sheet)
  const fold = useFold(lab.opening)

  return (
    <>
      <Ground total={Math.ceil(fold.total - 0.02)} />
      <div ref={sheet} className={styles.sheet}>
        <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
          <Opening lab={lab} fold={fold} />
          <Attention lab={lab} />
          <Answers lab={lab} />
          <Where lab={lab} fold={fold} />
          <World lab={lab} fold={fold} />
          <Kinds lab={lab} />
          <Fit lab={lab} />
          <Cost lab={lab} />
          <Closing lab={lab} />
        </ConceptPage>
      </div>
      <Corner lab={lab} fold={fold} />
    </>
  )
}
