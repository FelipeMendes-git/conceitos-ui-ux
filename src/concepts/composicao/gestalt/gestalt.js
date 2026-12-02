import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PRINCIPLES } from './data.js'

const ALL = PRINCIPLES.map((p) => p.id)

/*
 * O estado do laboratório, escrito no elemento raiz:
 *   data-ge-off    princípios desligados ("proximidade regiao")
 *   data-ge-massa  presente depois que os seis foram desligados
 *
 * Há dois caminhos. Saindo da página pronta, desligar um princípio ESTRAGA o
 * que ele fazia. Saindo da massa, ligar um princípio CONSTRÓI sobre um texto
 * neutro, sem os estragos dos outros: é assim que dá para ver cada um
 * trabalhando sozinho. A massa só termina quando os seis voltam.
 */
export function useGestalt() {
  const [{ off, mass }, setState] = useState({ off: [], mass: false })
  const anchor = useRef(null)
  // O trecho segurado da última vez e onde a rolagem parou.
  const held = useRef(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    if (off.length) root.dataset.geOff = off.join(' ')
    else delete root.dataset.geOff
    if (mass) root.dataset.geMassa = ''
    else delete root.dataset.geMassa

    // A altura da página muda muito: o trecho que a pessoa lia volta para o
    // mesmo lugar da janela.
    if (anchor.current) {
      const { element, top } = anchor.current
      window.scrollBy({ top: element.getBoundingClientRect().top - top, behavior: 'instant' })
      held.current = { element, y: window.scrollY }
      anchor.current = null
    }
  }, [off, mass])

  // Ao sair da tela, as outras não herdam nada daqui.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.geOff
      delete document.documentElement.dataset.geMassa
    },
    [],
  )

  const change = useCallback((next) => {
    // Quem desliga e religa sem rolar volta exatamente para onde estava.
    const last = held.current
    anchor.current =
      last && Math.abs(last.y - window.scrollY) < 4
        ? { element: last.element, top: last.element.getBoundingClientRect().top }
        : findAnchor()
    setState((state) => {
      const list = next(state.off)
      return { off: list, mass: list.length === ALL.length || (state.mass && list.length > 0) }
    })
  }, [])

  const toggle = useCallback(
    (id) => change((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    [change],
  )
  const toggleAll = useCallback(() => change((list) => (list.length ? [] : ALL)), [change])

  return { off, mass, toggle, toggleAll }
}

/* O título ou parágrafo que está sendo lido. No alto da página não há o que segurar. */
function findAnchor() {
  if (window.scrollY < 80) return null
  const line = window.innerHeight * 0.25
  const pieces = [...document.querySelectorAll('[data-ge-bloco] :is(h2, h3, p)')]
  const element = pieces.find((e) => e.offsetHeight > 2 && e.getBoundingClientRect().bottom > line)
  return element ? { element, top: element.getBoundingClientRect().top } : null
}

/* A frase que resume o que a página virou. Aparece no painel e é lida em voz alta. */
export function describe({ off, mass }) {
  const on = PRINCIPLES.filter((p) => !off.includes(p.id))
  if (!off.length) return 'Os seis estão trabalhando. Desligue um.'
  if (!on.length) return 'Mesmas palavras, nenhum grupo. Religue um de cada vez.'
  if (off.length === 1 && !mass) return PRINCIPLES.find((p) => p.id === off[0]).off
  if (on.length === 1) return on[0].on
  return mass
    ? `${on.length} de 6 de volta. Os grupos estão se formando.`
    : `${off.length} de 6 desligados. A página está se soltando.`
}
