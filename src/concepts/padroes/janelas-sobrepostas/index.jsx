import { useCallback, useMemo, useState } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, HowToClose, Tasks, World } from './Sections.jsx'
import Window from './Window.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * JANELAS SOBREPOSTAS
 *
 * A página abre janelas sobre si mesma. O laboratório escolhe o tipo
 * (modal, gaveta, folha de baixo, balão) e se ele bloqueia a página ou a
 * deixa livre, e abre a janela por cima de tudo, menu incluído. Cada janela
 * mostra, numeradas nela mesma, as peças que toda janela precisa ter.
 *
 *   Opening     abertura e laboratório, com o esquema das camadas
 *   Tasks       qual janela para qual tarefa; cada linha abre a sua
 *   HowToClose  as quatro saídas de toda janela
 *   Fit         onde aplicar, com o que comunica
 *   Cost        quanto custa
 *   World       no mundo real, com a origem em uma linha
 *   Closing     o que não é e para ir além
 *
 * Window é a janela: um <dialog> de verdade, num portal no <body>.
 */
export default function JanelasSobrepostas() {
  const lab = useWindowLab()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Tasks index={1} lab={lab} />
        <HowToClose index={2} lab={lab} />
        <Fit index={3} />
        <Cost index={4} />
        <World index={5} />
        <Closing index={6} />
      </ConceptPage>

      <Window lab={lab} />
    </>
  )
}

/* O estado do laboratório: que janela, se bloqueia, se está aberta e quem a
   abriu (o foco volta para ele quando ela fecha). */
function useWindowLab() {
  const [type, setTypeState] = useState('modal')
  const [blockingChoice, setBlocking] = useState(true)
  const [open, setOpen] = useState(false)
  const [opener, setOpener] = useState(null)

  // Um balão nunca bloqueia a página: é a regra dele.
  const blocking = type === 'balao' ? false : blockingChoice

  const close = useCallback(() => {
    setOpen(false)
    opener?.focus({ preventScroll: true })
  }, [opener])

  const openFrom = useCallback((button, nextType, nextBlocking) => {
    if (nextType) setTypeState(nextType)
    if (nextBlocking !== undefined) setBlocking(nextBlocking)
    setOpener(button)
    setOpen(true)
  }, [])

  const setType = useCallback((id) => {
    setOpen(false)
    setTypeState(id)
  }, [])

  const setBlockingChoice = useCallback((value) => {
    setOpen(false)
    setBlocking(value)
  }, [])

  const goToTasks = useCallback(() => {
    setOpen(false)
    // Espera a janela fechar e a página voltar a rolar antes de descer.
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setTimeout(() => {
      const target = document.getElementById('qual-janela')
      target?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
      target?.focus({ preventScroll: true })
    }, 60)
  }, [])

  return useMemo(
    () => ({
      type,
      blocking,
      blockingChoice,
      open,
      opener,
      setType,
      setBlocking: setBlockingChoice,
      openFrom,
      close,
      goToTasks,
    }),
    [type, blocking, blockingChoice, open, opener, setType, setBlockingChoice, openFrom, close, goToTasks],
  )
}
