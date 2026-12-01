import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useButtonLab } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Site, States, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ESTADOS DE UM BOTÃO (SPEC-704)
 *
 * Os botões da própria página mostram os estados: cada um reage ao mouse, ao
 * dedo, ao teclado e ao que o site está fazendo. O laboratório põe todos os
 * botões da página, menu incluído, num mesmo estado, ou tira os estados de
 * todos de uma vez.
 *
 *   Opening   abertura e laboratório: o botão grande que diz o próprio
 *             estado, todos os botões em um estado, com ou sem estados
 *   States    os nove estados: a anatomia
 *   Site      num site de verdade: seis botões que funcionam
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real, com a origem em uma linha
 *   Closing   o que não é e para ir além
 *
 * O laboratório (lab.js) escreve as escolhas no elemento raiz; o theme.css
 * desenha os estados a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar): 646 kB sem compressão,
   letras incluídas. Com a
   compressão da Vercel, o código e os estilos encolhem. Se a tela mudar,
   medir de novo. */
const PAGE_WEIGHT = '0,4 MB'

export default function EstadosDeUmBotao() {
  const lab = useButtonLab()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <States index={1} />
        <Site index={2} lab={lab} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} />
        <World index={5} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
