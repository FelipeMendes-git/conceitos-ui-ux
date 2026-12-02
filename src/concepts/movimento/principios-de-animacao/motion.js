import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { MODES } from './data.js'

/*
 * O estado do laboratório: como a página se move (com propósito, por enfeite
 * ou parada) e o último movimento que aconteceu nela.
 *
 * O modo fica escrito no elemento raiz (data-pa-modo); o theme.css e os
 * estilos de cada bloco mudam a partir dali, inclusive o menu. Quem pediu
 * menos movimento no aparelho chega com a página parada.
 */

// Durações, em milissegundos, das animações que o JavaScript desenha. As do
// CSS ficam no theme.css, com os mesmos valores.
const TIMES = {
  proposito: { fast: 120, mid: 260, slow: 460 },
  enfeite: { fast: 900, mid: 1300, slow: 1800 },
  parada: { fast: 0, mid: 0, slow: 0 },
}

export const MotionContext = createContext(null)

export function useMotion() {
  return useContext(MotionContext)
}

function prefersLessMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useMotionLab() {
  const [mode, setMode] = useState(() => (prefersLessMotion() ? 'parada' : 'proposito'))
  // O aviso do pé da janela: qual trabalho o último movimento fez.
  const [last, setLast] = useState(null)
  // O que um leitor de tela ouve quando o modo muda.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página nunca aparece no modo errado.
  useLayoutEffect(() => {
    document.documentElement.dataset.paModo = mode
  }, [mode])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(() => () => delete document.documentElement.dataset.paModo, [])

  const chooseMode = useCallback((id) => {
    const item = MODES.find((m) => m.id === id)
    setMode(id)
    setLast(null)
    setAnnouncement(`Página ${item.name.toLowerCase()}. ${item.idle}`)
  }, [])

  // Cada animação da página conta o que fez. Por enfeite, nenhuma responde
  // a nada; parada, nenhuma acontece.
  const report = useCallback(
    (job, text) => {
      if (mode === 'parada') return
      setLast(
        mode === 'enfeite'
          ? { job: 'enfeite', name: 'Enfeite', text: 'girou, quicou e demorou, sem responder a pergunta nenhuma.', at: Date.now() }
          : { job: job.id, name: job.name, text, at: Date.now() },
      )
    },
    [mode],
  )

  return { mode, times: TIMES[mode], last, announcement, chooseMode, report }
}
