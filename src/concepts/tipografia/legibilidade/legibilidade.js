import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PRESETS } from './data.js'

/*
 * O estado do laboratório: as medidas do texto da página inteira.
 *
 * Tudo fica escrito no elemento raiz, e o theme.css e os estilos da página
 * leem dali:
 *   --lg-size     tamanho da letra do texto, em px
 *   --lg-lh       entrelinha, em vezes o tamanho da letra
 *   --lg-measure  largura da coluna, em caracteres
 *   --lg-char     largura média de um caractere da letra atual, em px
 *   --lg-track    espaço entre letras, em em
 *   --lg-word     espaço extra entre palavras, em em
 *   --lg-para     espaço entre parágrafos, em vezes o tamanho da letra
 *   data-lg-align  left | justify
 *   data-lg-guias  presente quando as linhas de medida estão à mostra
 */

const START = PRESETS[0]

// Uma frase comum em português. A largura média de um caractere sai dela,
// porque o "ch" do navegador mede só o algarismo zero.
const SAMPLE = 'A pessoa lê a linha até o fim, volta ao começo da próxima e segue sem procurar onde estava.'
const SPACES = SAMPLE.split(' ').length - 1

let canvas
function charWidth(size, track, word) {
  canvas ??= document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  ctx.font = `400 ${size}px Merriweather, Georgia, serif`
  const base = ctx.measureText(SAMPLE).width
  return (base + SAMPLE.length * track * size + SPACES * word * size) / SAMPLE.length
}

const fmt = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 })

export function useLegibilidade() {
  const [values, setValues] = useState(START.values)
  const [align, setAlignState] = useState(START.align)
  const [guides, setGuides] = useState(false)
  const [fontsReady, setFontsReady] = useState(0)
  const [cpl, setCpl] = useState(START.values.measure)
  const [announcement, setAnnouncement] = useState('')
  // O parágrafo de referência: é nele que se conta quantos caracteres cabem.
  const readRef = useRef(null)

  const char = typeof document === 'undefined' ? 10 : charWidth(values.size, values.track, values.word)
  // fontsReady entra na conta para recalcular quando a Merriweather chegar.
  void fontsReady

  useLayoutEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--lg-size', `${values.size}px`)
    root.style.setProperty('--lg-lh', values.lh)
    root.style.setProperty('--lg-measure', values.measure)
    root.style.setProperty('--lg-char', `${char}px`)
    root.style.setProperty('--lg-track', `${values.track}em`)
    root.style.setProperty('--lg-word', `${values.word}em`)
    root.style.setProperty('--lg-para', values.para)
    root.dataset.lgAlign = align
    if (guides) root.dataset.lgGuias = ''
    else delete root.dataset.lgGuias
  }, [values, char, align, guides])

  // Quantos caracteres cabem de fato: no celular, a tela corta antes da medida.
  useEffect(() => {
    const count = () => {
      const el = readRef.current
      if (el) setCpl(Math.round(el.clientWidth / charWidth(values.size, values.track, values.word)))
    }
    count()
    window.addEventListener('resize', count)
    const ro = readRef.current ? new ResizeObserver(count) : null
    if (ro) ro.observe(readRef.current)
    return () => {
      window.removeEventListener('resize', count)
      ro?.disconnect()
    }
  }, [values, fontsReady])

  useEffect(() => {
    document.fonts?.load('400 19px Merriweather').then(() => setFontsReady((n) => n + 1))
  }, [])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      for (const v of ['size', 'lh', 'measure', 'char', 'track', 'word', 'para']) root.style.removeProperty(`--lg-${v}`)
      delete root.dataset.lgAlign
      delete root.dataset.lgGuias
    },
    [],
  )

  const preset = PRESETS.find(
    (p) => p.align === align && Object.keys(p.values).every((k) => Math.abs(p.values[k] - values[k]) < 0.001),
  )

  const choosePreset = useCallback((id) => {
    const p = PRESETS.find((x) => x.id === id)
    setValues(p.values)
    setAlignState(p.align)
    setAnnouncement(
      `${p.name}: letra de ${p.values.size} pixels, entrelinha ${fmt(p.values.lh)}, coluna de ${p.values.measure} caracteres.`,
    )
  }, [])

  const setValue = useCallback((key, v) => setValues((old) => ({ ...old, [key]: Number(v) })), [])

  const setAlign = useCallback((a) => {
    setAlignState(a)
    setAnnouncement(a === 'justify' ? 'Texto justificado.' : 'Texto alinhado à esquerda.')
  }, [])

  const toggleGuides = useCallback(() => {
    setGuides(!guides)
    setAnnouncement(guides ? 'Linhas de medida escondidas.' : 'Linhas de medida à mostra.')
  }, [guides])

  return {
    values,
    align,
    guides,
    cpl,
    preset,
    readRef,
    announcement,
    choosePreset,
    setValue,
    setAlign,
    toggleGuides,
    fmt,
  }
}
