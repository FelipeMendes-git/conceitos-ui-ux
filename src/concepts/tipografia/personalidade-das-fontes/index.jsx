import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Traits, Voices, World } from './Sections.jsx'
import { useVoice } from './voice.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * PERSONALIDADE DAS FONTES (SPEC-203)
 *
 * A página fala com a voz da letra escolhida. O laboratório, na abertura,
 * troca só a fonte: títulos, texto, números e menu mudam juntos, e a cor, a
 * coluna e as palavras ficam paradas. Assim se vê que a voz vem da letra.
 *
 *   Opening   abertura e laboratório
 *   Traits    de onde vem a voz: os seis traços (a anatomia)
 *   Voices    seis vozes lado a lado, com a frase do leitor (o que comunica)
 *   Fit       onde aplicar: quanta voz cada tipo de site aguenta
 *   Cost      quanto custa: peso, licença, leitura, durabilidade
 *   World     no mundo real, com a origem em uma linha
 *   Closing   o que não é e para ir além
 */

/* O peso das letras desta página, medido em 2026-12-01 na versão de
   produção servida localmente (janela de 1440 × 900 px, rolando até o fim):
   as sete famílias em woff2, como o Google Fonts entrega a um navegador
   atual. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '≈ 400 kB'

export default function PersonalidadeDasFontes() {
  const lab = useVoice()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Traits index={1} voice={lab.voice} />
        <Voices index={2} voiceId={lab.voiceId} />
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
