import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import { useNotify } from './notify.js'
import Alert from './parts/Alert.jsx'
import Toaster from './parts/Toaster.jsx'
import { Anatomy, Closing, Cost, Fit, Kinds, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * AVISOS E NOTIFICAÇÕES
 *
 * A página avisa de verdade. Os quatro tipos de aviso (o que passa, a faixa,
 * o no lugar e o contador) aparecem nela mesma, e o laboratório decide
 * quanto ela avisa: na medida, barulhenta ou muda.
 *
 *   Opening   abertura e laboratório: o contador de avisos e o volume
 *   Kinds     os quatro avisos, cada um com um botão que o mostra aqui
 *   Anatomy   as peças de um aviso e o tempo dele
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * O estado mora em notify.js. A faixa fica presa no topo da página; os avisos
 * que passam, no canto (parts/Toaster); o contador do menu, no theme.css.
 */
export default function AvisosENotificacoes() {
  const nn = useNotify()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        {nn.banner && (
          <div className={styles.banner} data-noise={!!nn.banner.noise} role="region" aria-label="Faixa de aviso">
            <Alert
              variant="banner"
              tone={nn.banner.tone}
              text={nn.banner.text}
              action={nn.banner.noise ? 'Deixar na medida' : undefined}
              onAction={() => nn.setVolume('medida')}
              onClose={nn.closeBanner}
            />
          </div>
        )}

        <Opening nn={nn} />
        <Kinds index={1} nn={nn} />
        <Anatomy index={2} nn={nn} />
        <Fit index={3} nn={nn} />
        <Cost index={4} nn={nn} />
        <World index={5} nn={nn} />
        <Closing index={6} nn={nn} />
      </ConceptPage>

      <Toaster toasts={nn.toasts} onDismiss={nn.dismiss} />
    </>
  )
}
