import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

/*
 * A grade à mostra.
 *
 * O estado fica escrito no elemento raiz (data-grid="on" ou "off"): o
 * theme.css usa esse atributo para o menu desenhar as suas linhas, sem que a
 * tela toque no código do menu.
 *
 * Na chegada, uma vez, as linhas da grade se desenham sobre a página já
 * pronta e somem: é a única animação que acontece sem o leitor pedir. Quem
 * pediu menos movimento no aparelho não vê a entrada.
 */

const ARRIVAL_MS = 1500

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useGrid() {
  const [calm, setCalm] = useState(prefersReducedMotion)
  const [shown, setShown] = useState(false)
  const [arriving, setArriving] = useState(!calm)

  // A preferência pode mudar com a página aberta (no aparelho, sem
  // recarregar): a página acompanha, e a entrada para se ainda estiver
  // acontecendo.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => {
      setCalm(query.matches)
      if (query.matches) setArriving(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // Escreve o estado antes de o navegador pintar.
  useLayoutEffect(() => {
    document.documentElement.dataset.grid = shown ? 'on' : 'off'
  }, [shown])

  // Ao sair da tela, as outras telas não herdam o atributo.
  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.grid
    }
  }, [])

  // Com a grade à mostra, Esc a esconde de qualquer ponto da página, sem
  // precisar voltar a um dos botões.
  useEffect(() => {
    if (!shown) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setShown(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [shown])

  // A entrada termina sozinha, ou no primeiro toque, clique ou tecla.
  useEffect(() => {
    if (!arriving) return undefined
    const stop = () => setArriving(false)
    const timer = window.setTimeout(stop, ARRIVAL_MS)
    window.addEventListener('pointerdown', stop, { once: true })
    window.addEventListener('keydown', stop, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pointerdown', stop)
      window.removeEventListener('keydown', stop)
    }
  }, [arriving])

  const toggle = useCallback(() => {
    setArriving(false)
    setShown((value) => !value)
  }, [])

  const state = shown ? 'on' : arriving ? 'arriving' : 'off'

  return { shown, toggle, state, calm }
}

/* As medidas da grade na janela de quem lê, lidas da própria grade. */
export function readMeasures(grid, page) {
  const style = getComputedStyle(grid)
  const tracks = style.gridTemplateColumns
    .split(' ')
    .map(parseFloat)
    .filter((value) => Number.isFinite(value))
  if (!tracks.length) return null

  return {
    cols: tracks.length,
    col: Math.round(tracks[0]),
    gap: Math.round(parseFloat(style.columnGap)),
    margin: Math.round(grid.getBoundingClientRect().left - page.getBoundingClientRect().left),
  }
}

/* "12 colunas de 63 px, com 24 px entre elas, e margens de 48 px". O vão entre
   colunas tem nome técnico (medianiz); a página diz o que ele é. */
export function describeMeasures(m) {
  return `${m.cols} colunas de ${m.col} px, com ${m.gap} px entre elas, e margens de ${m.margin} px`
}
