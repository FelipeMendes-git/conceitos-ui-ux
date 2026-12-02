import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

/*
 * O estado do laboratório.
 *
 * A abertura escolhida vai para o elemento raiz (data-pd-abertura), e o
 * theme.css veste a página e o menu. Na página como ela é, não há atributo.
 */
export function useOpeningLab(sheetRef) {
  const [opening, setOpening] = useState('promessa')

  useLayoutEffect(() => {
    const root = document.documentElement
    if (opening === 'promessa') delete root.dataset.pdAbertura
    else root.dataset.pdAbertura = opening
    if (opening !== 'espremida') return undefined

    // A letra pode chegar depois de a pessoa já ter trocado de abertura.
    let active = true
    const fit = () => active && squeeze(sheetRef.current)
    fit()
    // De novo logo depois, com todas as medidas já assentadas.
    const settled = setTimeout(fit, 120)
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => {
      active = false
      clearTimeout(settled)
      window.removeEventListener('resize', fit)
      root.style.removeProperty('--pd-zoom')
    }
  }, [opening, sheetRef])

  // Ao sair da tela, as outras não herdam nada daqui.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.pdAbertura
      root.style.removeProperty('--pd-zoom')
    },
    [],
  )

  // Trocar de abertura sempre leva ao alto: é lá que a mudança acontece. A
  // página nova se desdobra de cima para baixo, uma vez.
  const choose = useCallback(
    (id) => {
      setOpening(id)
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        sheetRef.current?.animate(
          [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 calc(100% - 100vh) 0)' }],
          { duration: 520, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
        )
      })
    },
    [sheetRef],
  )

  return { opening, choose }
}

/*
 * "Tudo espremido": a página inteira encolhe até caber na primeira janela, em
 * colunas. O tamanho certo depende da janela, então é procurado por tentativa.
 */
function squeeze(sheet) {
  if (!sheet) return
  const root = document.documentElement
  // Cada tentativa precisa valer na hora. Para quem pede menos movimento, a
  // base do guia dá a toda mudança uma passagem curtíssima, que atrasaria a medida.
  sheet.style.setProperty('transition', 'none', 'important')
  let low = 0.08
  let high = 0.9
  for (let i = 0; i < 9; i++) {
    const zoom = (low + high) / 2
    root.style.setProperty('--pd-zoom', zoom)
    if (sheet.scrollWidth > sheet.clientWidth + 1) high = zoom
    else low = zoom
  }
  root.style.setProperty('--pd-zoom', low)
}

/*
 * A janela de quem lê: tamanho, quantas janelas a página tem, em qual a pessoa
 * está e quantas palavras aparecem antes de rolar.
 */
export function useFold(opening) {
  const [fold, setFold] = useState({ width: 0, height: 0, total: 1, current: 1, words: 0 })

  useEffect(() => {
    let words = 0

    const read = () => {
      const height = window.innerHeight
      const total = document.documentElement.scrollHeight / height
      const next = {
        width: window.innerWidth,
        height,
        total,
        current: Math.min(Math.ceil(total - 0.02), Math.floor(window.scrollY / height + 0.5) + 1),
        words,
      }
      setFold((old) => (Object.keys(next).every((k) => old[k] === next[k]) ? old : next))
    }
    // Contar palavras é caro: só quando o tamanho muda, nunca ao rolar.
    const recount = () => {
      words = countWords()
      read()
    }

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(read)
    }
    recount()
    const observer = new ResizeObserver(recount)
    observer.observe(document.querySelector('main'))
    window.addEventListener('resize', recount)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', recount)
      window.removeEventListener('scroll', onScroll)
    }
  }, [opening])

  return fold
}

/*
 * Palavras que aparecem antes de rolar, menu incluído: a mesma conta feita nos
 * sites medidos.
 */
function countWords() {
  const height = window.innerHeight
  const wide = window.innerWidth > 900
  let words = 0

  const count = (node, scrolled) => {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent.trim()
      const parent = walker.currentNode.parentElement
      if (!text || parent.closest('.sr-only, [data-pd-control]')) continue
      const box = parent.getBoundingClientRect()
      if (box.width > 2 && box.height > 2 && box.top + scrolled < height) words += text.split(/\s+/).length
    }
  }

  // Na janela estreita o menu é gaveta fechada; o que se vê é a barra do topo.
  const chrome = wide ? document.getElementById('menu') : document.querySelector('#root header')
  if (chrome) count(chrome, 0)
  count(document.querySelector('main'), window.scrollY)
  return words
}
