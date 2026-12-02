import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { WEIGHTS, WIDTHS } from './data.js'

/*
 * O estado do laboratório: o peso e o estilo da família desta página e as
 * réguas ligadas ou não.
 *
 * Tudo vai para o elemento raiz, porque o menu também veste a família:
 *   --al-wght          o peso (100 a 900)
 *   --al-wdth          a largura (50% a 150%)
 *   --al-wdth-n        a mesma largura em fração, para os títulos grandes
 *                      encolherem quando a letra alarga e não vazarem
 *   data-al-italic     romano ou itálico
 *   data-al-rulers     réguas em todo o texto
 *
 * E as medidas da letra, tiradas do próprio desenho da fonte num canvas, em
 * frações do tamanho da letra (theme.css as transforma em réguas):
 *   --al-{t|s}-fa / -fd   altura da caixa da fonte, acima e abaixo da base
 *   --al-{t|s}-x          altura-x
 *   --al-{t|s}-cap        altura das maiúsculas
 *   --al-{t|s}-asc        ascendente
 *   --al-{t|s}-desc       descendente
 * "t" é a letra de título; "s", a de texto. São medidas separadas porque a
 * Roboto Serif muda o desenho conforme o tamanho (tamanho óptico).
 */
const START_WEIGHT = 400
const START_WIDTH = 100
const SIZES = { t: 144, s: 18 }

function measure(weight, italic) {
  const ctx = document.createElement('canvas').getContext('2d')
  const out = {}
  for (const [key, px] of Object.entries(SIZES)) {
    ctx.font = `${italic ? 'italic ' : ''}${weight} ${px}px 'Roboto Serif'`
    const up = (ch) => ctx.measureText(ch).actualBoundingBoxAscent / px
    const box = ctx.measureText('H')
    out[`--al-${key}-fa`] = box.fontBoundingBoxAscent / px
    out[`--al-${key}-fd`] = box.fontBoundingBoxDescent / px
    out[`--al-${key}-x`] = up('x')
    out[`--al-${key}-cap`] = up('H')
    out[`--al-${key}-asc`] = up('d')
    out[`--al-${key}-desc`] = ctx.measureText('p').actualBoundingBoxDescent / px
  }
  return out
}

export function useAnatomy() {
  const [weight, setWeightState] = useState(START_WEIGHT)
  const [width, setWidthState] = useState(START_WIDTH)
  const [italic, setItalicState] = useState(false)
  const [rulers, setRulersState] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--al-wght', weight)
    root.style.setProperty('--al-wdth', `${width}%`)
    root.style.setProperty('--al-wdth-n', width / 100)
    root.dataset.alItalic = italic ? 'on' : 'off'
    root.dataset.alRulers = rulers ? 'on' : 'off'
  }, [weight, width, italic, rulers])

  // Mede a letra de novo a cada troca: o itálico e o peso mudam o desenho.
  useEffect(() => {
    let alive = true
    const style = italic ? 'italic ' : ''
    Promise.all([
      document.fonts.load(`${style}${weight} ${SIZES.t}px 'Roboto Serif'`),
      document.fonts.load(`${style}${weight} ${SIZES.s}px 'Roboto Serif'`),
    ])
      .catch(() => {})
      .then(() => {
        if (!alive) return
        const root = document.documentElement
        for (const [k, v] of Object.entries(measure(weight, italic))) {
          if (Number.isFinite(v) && v > 0) root.style.setProperty(k, v.toFixed(4))
        }
      })
    return () => {
      alive = false
    }
  }, [weight, italic])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.alItalic
      delete root.dataset.alRulers
      for (const name of [...root.style]) if (name.startsWith('--al-')) root.style.removeProperty(name)
    },
    [],
  )

  const setWeight = useCallback((value) => {
    const w = WEIGHTS.find((x) => x.value === value)
    setWeightState(value)
    setAnnouncement(`A página agora está no peso ${w.name.toLowerCase()}, ${value}.`)
  }, [])

  const setWidth = useCallback((value) => {
    const w = WIDTHS.find((x) => x.value === value)
    setWidthState(value)
    setAnnouncement(`A página agora está na largura ${w.name.toLowerCase()}.`)
  }, [])

  const setItalic = useCallback((on) => {
    setItalicState(on)
    setAnnouncement(on ? 'A página agora está em itálico.' : 'A página voltou ao romano.')
  }, [])

  const setRulers = useCallback((on) => {
    setRulersState(on)
    setAnnouncement(on ? 'Réguas ligadas em todo o texto.' : 'Réguas desligadas.')
  }, [])

  const reset = useCallback(() => {
    setWeightState(START_WEIGHT)
    setWidthState(START_WIDTH)
    setItalicState(false)
    setAnnouncement('A página voltou ao regular, normal e romano.')
  }, [])

  return { weight, width, italic, rulers, setWeight, setWidth, setItalic, setRulers, reset, announcement }
}
