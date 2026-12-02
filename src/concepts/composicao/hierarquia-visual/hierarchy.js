import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { TOOLS } from './data.js'

/* Quanto tempo a página fica desfocada no teste do olho apertado. */
const SQUINT_SECONDS = 5

/*
 * O estado do laboratório. Tudo é escrito no elemento raiz:
 *   data-hv-off    ferramentas desligadas ("tamanho cor")
 *   data-hv-grita  tudo grande, pesado e colorido
 *   data-hv-olho   página desfocada por alguns segundos
 * O theme.css veste a página e o menu a partir daí.
 */
export function useHierarchy() {
  const [off, setOff] = useState([])
  const [shout, setShout] = useState(false)
  const [gaze, setGaze] = useState(false)
  // Segundos que faltam para a página voltar ao foco; 0 = olhos abertos.
  const [squint, setSquint] = useState(0)
  const anchor = useRef(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    if (off.length) root.dataset.hvOff = off.join(' ')
    else delete root.dataset.hvOff
    if (shout) root.dataset.hvGrita = ''
    else delete root.dataset.hvGrita

    // A altura da página muda muito. O bloco que a pessoa estava lendo volta
    // para o mesmo lugar da janela, senão ela se perde a cada clique.
    if (anchor.current) {
      const { element, top } = anchor.current
      window.scrollBy({ top: element.getBoundingClientRect().top - top, behavior: 'instant' })
      anchor.current = null
    }
  }, [off, shout])

  useLayoutEffect(() => {
    const root = document.documentElement
    if (squint) root.dataset.hvOlho = ''
    else delete root.dataset.hvOlho
  }, [squint])

  // A contagem do teste, e o Esc para sair antes.
  useEffect(() => {
    if (!squint) return undefined
    const timer = setTimeout(() => setSquint((s) => Math.max(0, s - 1)), 1000)
    const onKey = (event) => event.key === 'Escape' && setSquint(0)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [squint])

  // Ao sair da tela, as outras não herdam nada daqui.
  useEffect(
    () => () => {
      const { dataset } = document.documentElement
      delete dataset.hvOff
      delete dataset.hvGrita
      delete dataset.hvOlho
    },
    [],
  )

  const toggleTool = useCallback((id) => {
    anchor.current = findAnchor()
    setShout(false)
    setOff((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  }, [])

  const toggleAll = useCallback(() => {
    anchor.current = findAnchor()
    setShout(false)
    setOff((list) => (list.length === TOOLS.length ? [] : TOOLS.map((t) => t.id)))
  }, [])

  const toggleShout = useCallback(() => {
    anchor.current = findAnchor()
    setOff([])
    setShout((s) => !s)
  }, [])

  const toggleGaze = useCallback(() => setGaze((g) => !g), [])
  const toggleSquint = useCallback(() => setSquint((s) => (s ? 0 : SQUINT_SECONDS)), [])

  return { off, shout, gaze, squint, toggleTool, toggleAll, toggleShout, toggleGaze, toggleSquint }
}

/* O bloco que ocupa o alto da janela agora. No começo da página não há o que segurar. */
function findAnchor() {
  if (window.scrollY < 80) return null
  const line = window.innerHeight * 0.3
  const blocks = [...document.querySelectorAll('[data-hv-grupo]')]
  const element = blocks.find((b) => b.getBoundingClientRect().bottom > line)
  return element ? { element, top: element.getBoundingClientRect().top } : null
}

/* A frase que resume o que a página virou. Aparece na barra e é lida em voz alta. */
export function describe({ off, shout, squint, gaze }) {
  if (squint) return 'Olho apertado: qual mancha sobrou mais forte?'
  if (shout) return 'Tudo grita: cada texto quer ser o número 1, então não há número 1.'
  if (off.length === TOOLS.length) return 'As quatro desligadas: tudo pesa igual, e não há ordem para o olho seguir.'
  if (off.length === 1) return TOOLS.find((t) => t.id === off[0]).off
  if (off.length) {
    const left = TOOLS.filter((t) => !off.includes(t.id)).map((t) => t.name.toLowerCase())
    return `Só ${left.join(' e ')} ${left.length > 1 ? 'seguram' : 'segura'} a ordem agora.`
  }
  if (gaze) return 'Siga os números: é a ordem em que cada bloco quer ser visto.'
  return 'Desligue uma ferramenta e veja a página inteira mudar.'
}

/*
 * Marca um elemento para a "ordem do olhar". Os números dizem o nível dele
 * (1 a 3) em cada ferramenta: tamanho, peso, cor e posição.
 */
export function look(size, weight = size, color = size, place = size) {
  return { 'data-hv-olhar': [size, weight, color, place].join(' ') }
}

// Tamanho e cor puxam o olho com mais força que peso e posição.
const STRENGTH = { tamanho: 4, cor: 3, peso: 2, posicao: 1 }

/*
 * A ordem de um grupo de elementos com as ferramentas ligadas agora.
 * Devolve null quando todos empatam: aí não existe primeiro.
 */
export function rank(elements, off) {
  const scored = elements.map((element, index) => {
    const levels = element.dataset.hvOlhar.split(' ').map(Number)
    const score = TOOLS.reduce(
      (sum, tool, i) => (off.includes(tool.id) ? sum : sum + STRENGTH[tool.id] * (4 - levels[i])),
      0,
    )
    return { element, index, score }
  })
  if (scored.every((s) => s.score === scored[0].score)) return null
  return scored.sort((a, b) => b.score - a.score || a.index - b.index).map((s) => s.element)
}
