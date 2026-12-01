import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { LEVELS, START_LEVEL } from './data.js'

/*
 * O estado do mostrador: quanto a página tirou de si mesma, de 1 (tudo) a
 * 5 (vazio demais). O ponto 3 é o minimalismo.
 *
 * O ponto fica escrito no elemento raiz (data-mn-level), e o theme.css veste
 * a página e o menu a partir dali. A contagem de peças é feita na própria
 * página, depois de cada troca, para o número ser sempre o de verdade.
 */
export function useMinimal() {
  const [level, setLevelState] = useState(START_LEVEL)
  const [pieces, setPieces] = useState(null)
  // O que um leitor de tela ouve quando o ponto muda.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    document.documentElement.dataset.mnLevel = level
  }, [level])

  // Conta as peças que a página desenha agora: tudo o que tem letra própria,
  // fundo, contorno ou sombra. Espera a troca de cores (0,35 s) terminar.
  useEffect(() => {
    const timer = setTimeout(() => setPieces(countDrawnPieces()), 450)
    return () => clearTimeout(timer)
  }, [level])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.mnLevel
    },
    [],
  )

  const setLevel = useCallback((value) => {
    const next = LEVELS.find((l) => l.id === Number(value))
    setLevelState(next.id)
    setAnnouncement(`${next.name}. ${next.text}`)
  }, [])

  const reset = useCallback(() => setLevel(START_LEVEL), [setLevel])

  return { level, pieces, announcement, setLevel, reset, pristine: level === START_LEVEL }
}

/* Uma peça é um elemento visível que desenha alguma coisa por conta própria.
   Caixas que só agrupam outras não contam. */
function countDrawnPieces() {
  const main = document.querySelector('main')
  if (!main) return null
  let count = 0
  for (const el of main.querySelectorAll('*')) {
    if (el.closest('.sr-only')) continue
    const box = el.getBoundingClientRect()
    if (box.width < 1 || box.height < 1) continue
    const s = getComputedStyle(el)
    if (s.visibility === 'hidden' || Number(s.opacity) < 0.05) continue
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
    const paints =
      s.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
      s.backgroundImage !== 'none' ||
      s.boxShadow !== 'none' ||
      parseFloat(s.borderTopWidth) + parseFloat(s.borderBottomWidth) + parseFloat(s.borderLeftWidth) > 0
    if (ownText || paints) count++
  }
  return count
}
