import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { MEASURE, SCALES, START_SCALE, measureVerdict } from './data.js'

/*
 * O estado da mesa de diagramação: escala do título (1 a 4), largura da
 * coluna (em caracteres) e peças de revista (ligadas ou não).
 *
 * Tudo é escrito no elemento raiz, para que a página inteira e o menu mudem
 * juntos: data-ed-scale, data-ed-pieces e a variável --ed-measure, que é a
 * largura da coluna em pixels. Os números do painel são medidos na própria
 * página depois de cada troca, para serem sempre os de verdade.
 */
export function useEdition() {
  const [scale, setScaleState] = useState(START_SCALE)
  const [measure, setMeasureState] = useState(MEASURE.start)
  const [pieces, setPiecesState] = useState(true)
  const [readout, setReadout] = useState({ ratio: null, cpl: null, fonts: null })
  // O que um leitor de tela ouve quando algo muda.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.edScale = scale
    root.dataset.edPieces = pieces ? 'on' : 'off'
  }, [scale, pieces])

  // A largura da coluna depende da letra do texto, que muda quando as peças
  // saem (a sem serifa é mais larga) e só vale depois que a letra carregou.
  useLayoutEffect(() => {
    let alive = true
    const apply = () => {
      if (!alive) return
      document.documentElement.style.setProperty('--ed-measure', `${Math.round(measure * averageLetterWidth())}px`)
    }
    apply()
    document.fonts?.ready.then(apply)
    return () => {
      alive = false
    }
  }, [measure, pieces])

  // Mede depois que as transições de tamanho (0,35 s) terminam, e de novo
  // quando a janela muda de largura.
  useEffect(() => {
    const run = () => setReadout(readPage())
    // Também quando uma mudança de tamanho ou de largura termina de animar.
    const onEnd = (e) => {
      if (e.propertyName === 'font-size' || e.propertyName === 'max-width') run()
    }
    const timer = setTimeout(run, 450)
    document.fonts?.ready.then(run)
    window.addEventListener('resize', run)
    document.addEventListener('transitionend', onEnd)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', run)
      document.removeEventListener('transitionend', onEnd)
    }
  }, [scale, measure, pieces])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.edScale
      delete root.dataset.edPieces
      root.style.removeProperty('--ed-measure')
    },
    [],
  )

  const setScale = useCallback((id) => {
    const next = SCALES.find((s) => s.id === Number(id))
    setScaleState(next.id)
    setAnnouncement(`Escala do título: ${next.name}. ${next.text}`)
  }, [])

  const setMeasure = useCallback((value) => {
    setMeasureState(Number(value))
  }, [])

  const setPieces = useCallback((on) => {
    setPiecesState(on)
    setAnnouncement(on ? 'Peças de revista ligadas.' : 'Peças de revista desligadas: a página virou um blog de modelo pronto.')
  }, [])

  const reset = useCallback(() => {
    setScaleState(START_SCALE)
    setMeasureState(MEASURE.start)
    setPiecesState(true)
    setAnnouncement('A página voltou a ser revista.')
  }, [])

  // A régua anuncia o número contado, não o pedido, quando a pessoa solta.
  useEffect(() => {
    if (readout.cpl == null) return
    const timer = setTimeout(
      () => setAnnouncement(`${readout.cpl} caracteres por linha. ${measureVerdict(readout.cpl)}`),
      600,
    )
    return () => clearTimeout(timer)
  }, [readout.cpl])

  return {
    scale,
    measure,
    pieces,
    readout,
    announcement,
    setScale,
    setMeasure,
    setPieces,
    reset,
    pristine: scale === START_SCALE && measure === MEASURE.start && pieces,
  }
}

/* A largura média de uma letra do texto corrido, medida com a letra que a
   página está usando agora: o próprio parágrafo de referência, numa linha só,
   dentro de uma cópia invisível. */
function averageLetterWidth() {
  const sample = document.querySelector('[data-ed-reference]')
  if (!sample) return 9
  const probe = sample.cloneNode(true)
  probe.removeAttribute('data-ed-reference')
  probe.setAttribute('aria-hidden', 'true')
  Object.assign(probe.style, { position: 'absolute', visibility: 'hidden', whiteSpace: 'nowrap', maxWidth: 'none', width: 'auto' })
  sample.parentElement.appendChild(probe)
  const width = probe.getBoundingClientRect().width
  probe.remove()
  return width / sample.textContent.trim().length
}

/* Os três números do painel. */
function readPage() {
  const main = document.querySelector('main')
  const title = document.querySelector('[data-ed-title]')
  const reference = document.querySelector('[data-ed-reference]')
  if (!main || !title || !reference) return { ratio: null, cpl: null, fonts: null }

  const ratio = parseFloat(getComputedStyle(title).fontSize) / parseFloat(getComputedStyle(reference).fontSize)

  // Caracteres por linha: letras do parágrafo ÷ linhas que ele ocupa. A
  // última linha costuma ser curta, por isso conta só a fração que ocupa.
  const range = document.createRange()
  range.selectNodeContents(reference)
  const widths = new Map()
  for (const r of range.getClientRects()) {
    if (r.width < 1) continue
    const line = Math.round(r.bottom)
    widths.set(line, (widths.get(line) || 0) + r.width)
  }
  const full = Math.max(...widths.values(), 1)
  const lines = [...widths.values()].reduce((sum, w) => sum + w / full, 0)
  const cpl = Math.round(reference.textContent.trim().length / Math.max(1, lines))

  // Famílias de letra do texto que se vê e que um leitor de tela leria.
  const families = new Set()
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement
    if (!walker.currentNode.textContent.trim() || !el || el.closest('.sr-only')) continue
    if (el.getClientRects().length === 0) continue
    families.add(getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim())
  }

  return { ratio: Math.round(ratio * 10) / 10, cpl, fonts: families.size }
}
