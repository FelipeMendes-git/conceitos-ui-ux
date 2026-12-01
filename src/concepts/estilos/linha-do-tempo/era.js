import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ERAS } from './data.js'

/* Quanto tempo cada época fica na página quando a linha está tocando. */
const PLAY_STEP = 2600

const prefersLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
 * A época que a página está vestindo.
 *
 * O nome da época fica escrito no elemento raiz (data-lt-era) e o theme.css
 * veste a página e o menu a partir dali. A troca passa por uma transição de
 * página do navegador, que funde a época antiga na nova. Se o navegador não
 * desenhar o próximo quadro (aba oculta), a troca acontece mesmo assim depois
 * de 250 ms, sem a fusão.
 */
export function useEra() {
  const [index, setIndexState] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const timer = useRef(null)

  // Antes de pintar: a época errada não aparece nem por um instante.
  useLayoutEffect(() => {
    document.documentElement.dataset.ltEra = ERAS[index].era
  }, [index])

  // Ao sair da tela, as outras não herdam a época.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.ltEra
      clearTimeout(timer.current)
    },
    [],
  )

  const go = useCallback((next, { announce = true } = {}) => {
    const i = Math.max(0, Math.min(ERAS.length - 1, next))
    const apply = () => {
      if (apply.done) return
      apply.done = true
      flushSync(() => setIndexState(i))
    }
    if (document.startViewTransition && !prefersLessMotion()) {
      document.startViewTransition(apply)
      setTimeout(apply, 250)
    } else {
      apply()
    }
    if (announce) setAnnouncement(`${ERAS[i].year}, ${ERAS[i].name}. A página agora veste esta época.`)
  }, [])

  // Escolher uma época à mão para a linha que estava tocando.
  const choose = useCallback(
    (i) => {
      setPlaying(false)
      go(i)
    },
    [go],
  )

  // Tocar: avança uma época por vez até a última. Se já está na última,
  // recomeça do começo.
  useEffect(() => {
    if (!playing) return undefined
    timer.current = setTimeout(() => {
      if (index >= ERAS.length - 1) setPlaying(false)
      else go(index + 1, { announce: false })
    }, PLAY_STEP)
    return () => clearTimeout(timer.current)
  }, [playing, index, go])

  const togglePlay = useCallback(() => {
    if (playing) {
      setPlaying(false)
      setAnnouncement('Linha parada.')
      return
    }
    if (index >= ERAS.length - 1) go(0, { announce: false })
    setPlaying(true)
    setAnnouncement('Tocando a linha do tempo.')
  }, [playing, index, go])

  return { index, era: ERAS[index], playing, announcement, choose, togglePlay }
}
