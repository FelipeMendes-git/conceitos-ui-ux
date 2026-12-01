/*
 * O movimento desta tela, sem biblioteca de animação.
 *
 * Quem anima é o próprio navegador: as animações amarradas à rolagem são
 * escritas nos arquivos de estilo e correm por conta dele. Este arquivo cuida
 * só do que o estilo sozinho não faz:
 *
 *   useMotion      a chave de movimento (o aparelho, ou o interruptor da tela)
 *   watchScroll    os sinais que a página lê do gesto: posição, sentido, pressa
 *   useCrossing    o aviso de que um elemento cruzou uma linha da janela
 *   useShellOffset a altura da barra do topo da casca, no celular
 *   useJourney     os pontos da jornada de cor, medidos na página
 *   countTo        um número que corre até o valor
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'
const STORAGE_KEY = 'conceitos-rolagem-movimento'

/** Este navegador anima pela rolagem sozinho? (Os três grandes, desde outubro de 2026.) */
export const NATIVE_SCROLL =
  typeof CSS !== 'undefined' &&
  CSS.supports('animation-timeline: view()') &&
  CSS.supports('animation-range: cover 0% cover 100%')

function readChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'reduzido' ? 'reduzido' : 'ligado'
  } catch {
    return 'ligado'
  }
}

function saveChoice(choice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // Sem armazenamento (janela anônima, por exemplo): a escolha vale só nesta visita.
  }
}

/**
 * Movimento ligado ou reduzido.
 *
 * Reduz sozinho quando o aparelho pede menos movimento; o interruptor da tela
 * faz o mesmo para quem não conhece essa opção. O estado vai para o elemento
 * raiz (data-ar-motion), e todo estilo de movimento da tela depende dele: sem
 * este programa, nada começa escondido nem fora do lugar.
 */
export function useMotion() {
  const [deviceReduce, setDeviceReduce] = useState(() => window.matchMedia(REDUCE_QUERY).matches)
  const [choice, setChoice] = useState(readChoice)

  useEffect(() => {
    const media = window.matchMedia(REDUCE_QUERY)
    const onChange = () => setDeviceReduce(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const motionOn = !deviceReduce && choice === 'ligado'

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.arMotion = motionOn ? 'full' : 'reduced'
    root.dataset.arNative = NATIVE_SCROLL ? 'yes' : 'no'
    return () => {
      delete root.dataset.arMotion
      delete root.dataset.arNative
    }
  }, [motionOn])

  function toggle() {
    const next = choice === 'ligado' ? 'reduzido' : 'ligado'
    setChoice(next)
    saveChoice(next)
  }

  return { motionOn, deviceReduce, toggle }
}

/** A janela atende a uma condição (largura mínima, por exemplo)? Acompanha as mudanças. */
export function useMedia(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/*
 * ---------- Os sinais da rolagem ----------
 *
 * Um ouvinte só para a tela inteira, que não segura a rolagem (passivo) e faz
 * as contas no máximo uma vez por quadro. Quem quiser os sinais se inscreve e
 * escreve direto no seu pedaço da página; nada passa pelo estado do React,
 * que redesenharia a tela a cada passo.
 */
const listeners = new Set()
const signal = { y: 0, max: 0, progress: 0, direction: 0, speed: 0 }
let frame = 0
let lastY = 0
let lastTime = 0

function tick(time) {
  frame = 0
  const y = window.scrollY
  const elapsed = Math.max(time - lastTime, 1)
  const instant = ((y - lastY) / elapsed) * 1000
  // A pressa é uma média que acompanha o gesto e cai aos poucos quando ele para.
  signal.speed += (instant - signal.speed) * 0.3
  if (Math.abs(signal.speed) < 6) signal.speed = 0
  if (Math.abs(y - lastY) >= 1) signal.direction = y > lastY ? 1 : -1

  const max = document.documentElement.scrollHeight - window.innerHeight
  signal.y = y
  signal.max = max
  signal.progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
  lastY = y
  lastTime = time

  listeners.forEach((listener) => listener(signal))
  // Enquanto a pressa não zera, continua contando, mesmo sem novo gesto.
  if (signal.speed !== 0) frame = requestAnimationFrame(tick)
}

function request() {
  if (!frame) frame = requestAnimationFrame(tick)
}

/** Inscreve uma função nos sinais da rolagem. Devolve a função que cancela. */
export function watchScroll(listener) {
  if (listeners.size === 0) {
    lastY = window.scrollY
    lastTime = performance.now()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
  }
  listeners.add(listener)
  request()

  return () => {
    listeners.delete(listener)
    if (listeners.size > 0) return
    window.removeEventListener('scroll', request)
    window.removeEventListener('resize', request)
    cancelAnimationFrame(frame)
    frame = 0
  }
}

/**
 * Chama onCross uma vez, quando o elemento cruza uma linha da janela.
 * "line" vai de 0 (o alto da janela) a 1 (o pé). É o gatilho de toda
 * animação disparada desta tela.
 */
export function useCrossing(ref, line, onCross, enabled = true) {
  const callback = useRef(onCross)
  useEffect(() => {
    callback.current = onCross
  })

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return undefined
    if (!('IntersectionObserver' in window)) {
      callback.current()
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        // Cruzou a linha agora, ou já estava acima dela quando a página abriu.
        const above = entry.boundingClientRect.top < window.innerHeight * line
        if (!entry.isIntersecting && !above) return
        observer.disconnect()
        callback.current()
      },
      { rootMargin: `0px 0px -${Math.round((1 - line) * 100)}% 0px`, threshold: 0 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, line, enabled])
}

/**
 * No celular, a barra do topo da casca ocupa o alto da janela. Tudo o que
 * gruda nesta tela desce essa altura (variável --ar-top).
 */
export function useShellOffset(ref) {
  useLayoutEffect(() => {
    const element = ref.current
    const bar = document.getElementById('conteudo')?.parentElement?.querySelector(':scope > header')
    if (!element || !bar) return undefined

    // Com o menu na lateral, a barra não é desenhada e mede zero.
    const apply = () => element.style.setProperty('--ar-top', `${bar.offsetHeight}px`)
    apply()
    const observer = new ResizeObserver(apply)
    observer.observe(bar)
    window.addEventListener('resize', apply)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', apply)
    }
  }, [ref])
}

/**
 * A jornada de cor: o fundo da página toma o papel do bloco que passa pelo
 * meio da janela.
 *
 * O arquivo de estilo já traz essa jornada com pontos fixos, medidos numa
 * janela de 1440 × 900. Aqui a conta é refeita com a posição real de cada
 * bloco (cada um diz o seu matiz em data-hue), para valer em qualquer largura,
 * e de novo sempre que a altura da página muda. A animação continua sendo do
 * navegador, ligada à rolagem; este código só entrega os pontos.
 */
export function useJourney(pageRef, backdropRef) {
  useEffect(() => {
    const page = pageRef.current
    const backdrop = backdropRef.current
    if (!page || !backdrop || typeof ScrollTimeline === 'undefined') return undefined

    let animation = null

    const build = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const blocks = [...page.querySelectorAll('[data-hue]')]
      if (max <= 0 || blocks.length < 2) return

      // O ponto de cada bloco: quanto da página já rolou quando o meio dele
      // está no meio da janela.
      let previous = 0
      const stops = blocks.map((block, index) => {
        const box = block.getBoundingClientRect()
        const middle = box.top + window.scrollY + box.height / 2
        let offset = Math.min(1, Math.max(previous, (middle - window.innerHeight / 2) / max))
        if (index === 0) offset = 0
        if (index === blocks.length - 1) offset = 1
        previous = offset
        return { offset, hue: block.dataset.hue }
      })

      animation?.cancel()
      animation = backdrop.animate(
        stops.map((stop) => ({ offset: stop.offset, backgroundColor: `oklch(0.94 0.05 ${stop.hue})` })),
        { timeline: new ScrollTimeline({ source: document.documentElement, axis: 'block' }), fill: 'both' },
      )
      backdrop.dataset.journey = 'measured'

      // A barra do alto é o mapa da mesma jornada.
      const map = stops
        .map((stop) => `oklch(0.6 0.2 ${stop.hue}) ${(stop.offset * 100).toFixed(1)}%`)
        .join(', ')
      page.style.setProperty('--ar-map', `linear-gradient(90deg in oklch, ${map})`)
    }

    build()
    const observer = new ResizeObserver(build)
    observer.observe(page)
    window.addEventListener('resize', build)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', build)
      animation?.cancel()
      delete backdrop.dataset.journey
      page.style.removeProperty('--ar-map')
    }
  }, [pageRef, backdropRef])
}

/** Escreve um número no formato do Brasil: 2.340 ou 1,3. */
export function formatNumber(value, decimals = 0) {
  return value.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

/**
 * Faz o texto de um elemento correr de um número a outro, em menos de um
 * segundo, desacelerando no fim. Devolve a função que interrompe.
 */
export function countTo(element, { from, to, duration = 800, format = formatNumber }) {
  const start = performance.now()
  let request = 0

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration)
    // Desaceleração forte: a maior parte do caminho logo no começo.
    const eased = 1 - (1 - t) ** 4
    element.textContent = format(Math.round(from + (to - from) * eased))
    if (t < 1) request = requestAnimationFrame(step)
  }
  request = requestAnimationFrame(step)

  return () => cancelAnimationFrame(request)
}
