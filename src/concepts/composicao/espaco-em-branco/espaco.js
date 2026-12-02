import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { STOPS, VOIDS } from './data.js'
import { startMeter } from './meter.js'

/*
 * O estado do laboratório: a parada do Respiro, a cor do vazio, a pintura e a
 * chave que iguala os vãos. Tudo é escrito no elemento raiz; o theme.css e os
 * estilos da página fazem o resto, menu incluído.
 */
export function useEspaco() {
  const [stop, setStop] = useState('medida')
  const [color, setColor] = useState(VOIDS[0].id)
  const [painted, setPainted] = useState(false)
  const [equal, setEqual] = useState(false)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const { factor } = STOPS.find((s) => s.id === stop)
    document.documentElement.style.setProperty('--eb-r', factor)
  }, [stop])

  useLayoutEffect(() => {
    document.documentElement.dataset.ebVazio = color
  }, [color])

  useLayoutEffect(() => {
    document.documentElement.toggleAttribute('data-eb-pintar', painted)
  }, [painted])

  useLayoutEffect(() => {
    document.documentElement.toggleAttribute('data-eb-igual', equal)
  }, [equal])

  useEffect(() => {
    const stopMeter = startMeter(document.getElementById('root') ?? document.body)
    return () => {
      stopMeter()
      // Ao sair, as outras telas não herdam nada daqui.
      const root = document.documentElement
      root.style.removeProperty('--eb-r')
      root.removeAttribute('data-eb-vazio')
      root.removeAttribute('data-eb-pintar')
      root.removeAttribute('data-eb-igual')
    }
  }, [])

  // Com a pintura ligada, cada vão mostra o próprio tamanho, medido na página.
  useEffect(() => {
    if (!painted) return undefined
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const size = target.dataset.ebGap === 'across' ? target.offsetWidth : target.offsetHeight
        // Abaixo de 12 px o número não cabe dentro do vão.
        target.dataset.px = size < 12 ? '' : size
      }
    })
    document.querySelectorAll('[data-eb-gap]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [painted])

  const chooseStop = useCallback((id) => {
    holdPlace()
    const item = STOPS.find((s) => s.id === id)
    setStop(id)
    setAnnouncement(`Respiro: ${item.name}. ${item.text}`)
  }, [])

  const chooseColor = useCallback((id) => {
    setColor(id)
    setAnnouncement(`Cor do vazio: ${VOIDS.find((v) => v.id === id).name}.`)
  }, [])

  const togglePaint = useCallback(() => {
    setPainted(!painted)
    setAnnouncement(painted ? 'Pintura desligada.' : 'Vazio pintado: cada cor é uma função.')
  }, [painted])

  const toggleEqual = useCallback(() => {
    holdPlace()
    setEqual(!equal)
    setAnnouncement(equal ? 'Os vãos voltaram à escala.' : 'Todos os vãos da página têm o mesmo tamanho.')
  }, [equal])

  return { stop, color, painted, equal, announcement, chooseStop, chooseColor, togglePaint, toggleEqual }
}

/*
 * Mudar o espaço muda a altura da página inteira, e quem está no meio dela
 * iria parar em outro assunto. Enquanto os vãos crescem ou encolhem, o bloco
 * que a pessoa estava vendo fica preso no mesmo lugar da janela.
 */
function holdPlace() {
  if (window.scrollY < 40) return
  const blocks = [...document.querySelectorAll('[data-eb-hold]')]
  const line = window.innerHeight * 0.3
  const distance = (el) => Math.abs(el.getBoundingClientRect().top - line)
  const anchor = blocks.reduce((best, el) => (distance(el) < distance(best) ? el : best), blocks[0])
  if (!anchor) return

  const wanted = anchor.getBoundingClientRect().top
  const until = performance.now() + 750
  let held = true
  const release = () => {
    held = false
  }
  // Se a pessoa rolar no meio do caminho, a vez é dela.
  window.addEventListener('wheel', release, { once: true, passive: true })
  window.addEventListener('touchmove', release, { once: true, passive: true })

  const follow = (now) => {
    if (held) {
      const drift = anchor.getBoundingClientRect().top - wanted
      if (Math.abs(drift) >= 1) window.scrollBy({ top: drift, behavior: 'instant' })
    }
    if (held && now < until) requestAnimationFrame(follow)
    else {
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchmove', release)
    }
  }
  requestAnimationFrame(follow)
}
