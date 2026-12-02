/*
 * O motor das folhas: guarda qual folha está aberta e qual jeito de virar a
 * pessoa escolheu, e faz a troca.
 *
 * Cada folha tem endereço próprio (#folha-1 a #folha-5): o botão voltar do
 * navegador volta uma folha, e voltar faz a troca no sentido contrário.
 *
 * Quatro dos cinco jeitos usam a troca animada do próprio navegador: ele
 * fotografa a folha que sai, a página muda por baixo, e as duas imagens
 * fazem a passagem conforme o theme.css (data-tp-virada no elemento raiz).
 * A folha que sai e a que entra recebem nomes diferentes, para o navegador
 * não tentar transformar uma na outra; no elemento compartilhado, só o
 * título tem o mesmo nome dos dois lados, e é ele que viaja.
 *
 * A cortina é desenhada à parte: uma faixa cobre a área ao lado do menu, a
 * folha muda escondida atrás dela, e a faixa sai.
 *
 * Toda troca tem limite de tempo. Com a aba sem desenhar quadros (painel
 * oculto, aba em segundo plano), a animação não começa, e a folha muda
 * assim mesmo.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const HASH = /^#folha-(\d+)$/

function sheetFromHash(count) {
  const match = window.location.hash.match(HASH)
  if (!match) return null
  const n = Number(match[1]) - 1
  return n >= 0 && n < count ? n : null
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/* Espera uma animação terminar, mas nunca mais que o limite. */
function settle(animation, limit) {
  return Promise.race([animation.finished.catch(() => {}), wait(limit)])
}

export function useSheets(count, curtainRef) {
  const [sheet, setSheet] = useState(() => sheetFromHash(count) ?? 0)
  const [style, setStyle] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'corte' : 'deslizar',
  )
  const [announcement, setAnnouncement] = useState('')

  const current = useRef(sheet)
  const chosen = useRef(style)
  const busy = useRef(false)
  current.current = sheet
  chosen.current = style

  // A cor da folha vai também para o elemento raiz: a casca pinta o fundo
  // com ela, e a sobra da rolagem tem a cor da folha aberta.
  useLayoutEffect(() => {
    document.documentElement.dataset.tpFolha = String(sheet + 1)
  }, [sheet])

  useEffect(() => {
    const root = document.documentElement
    return () => {
      delete root.dataset.tpFolha
      delete root.dataset.tpVirada
      delete root.dataset.tpSentido
    }
  }, [])

  const turn = useCallback(
    async (to, { push = true, trigger = null } = {}) => {
      if (busy.current || to === current.current || to < 0 || to >= count) return
      busy.current = true

      const root = document.documentElement
      const kind = chosen.current
      root.dataset.tpVirada = kind
      root.dataset.tpSentido = to > current.current ? 'frente' : 'tras'

      // A troca em si: muda a folha, o endereço e volta ao topo. O foco vai
      // para o título da folha nova, para quem usa teclado ou leitor de tela.
      const apply = () => {
        flushSync(() => setSheet(to))
        if (push) window.history.pushState(null, '', `#folha-${to + 1}`)
        window.scrollTo({ top: 0, behavior: 'instant' })
        document.getElementById(`folha-${to + 1}-titulo`)?.focus({ preventScroll: true })
        setAnnouncement(`Folha ${to + 1} de ${count}`)
      }

      try {
        if (kind === 'cortina') await curtain(apply, curtainRef.current, root.dataset.tpSentido, to)
        else if (kind === 'corte' || !document.startViewTransition) apply()
        else await viewTransition(apply, kind === 'compartilhado' ? trigger : null, to)
      } finally {
        busy.current = false
      }
    },
    [count, curtainRef],
  )

  // Voltar e avançar do navegador. Outros endereços com # (o "pular para o
  // conteúdo", por exemplo) não são folhas e ficam de fora.
  useEffect(() => {
    function onPopState() {
      const hash = window.location.hash
      if (hash && !HASH.test(hash)) return
      const to = sheetFromHash(count) ?? 0
      if (to !== current.current) turn(to, { push: false })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [count, turn])

  return { sheet, style, setStyle, turn, announcement }
}

/* Esmaecer, deslizar e elemento compartilhado: a troca do navegador. */
async function viewTransition(apply, trigger, to) {
  const leaving = document.querySelector('[data-tp-sheet]')
  const title = trigger?.querySelector('[data-tp-title]')
  if (leaving) leaving.style.viewTransitionName = 'tp-sai'
  if (title) title.style.viewTransitionName = 'tp-titulo'

  let applied = false
  const update = () => {
    if (applied) return
    applied = true
    apply()
    const entering = document.querySelector('[data-tp-sheet]')
    if (entering) entering.style.viewTransitionName = 'tp-entra'
    if (title) {
      document.getElementById(`folha-${to + 1}-titulo`).style.viewTransitionName = 'tp-titulo'
    }
  }

  const transition = document.startViewTransition(update)
  // Se a página não desenha, a foto nunca é tirada: muda sem animação.
  const guard = setTimeout(() => {
    if (!applied) {
      transition.skipTransition()
      update()
    }
  }, 300)

  await Promise.race([transition.finished.catch(() => {}), wait(1500)])
  clearTimeout(guard)
  // Limpa os nomes: na próxima troca, outras peças recebem os papéis.
  document.querySelectorAll('[style*="view-transition-name"]').forEach((el) => {
    el.style.viewTransitionName = ''
  })
}

/* Cortina: duas faixas (a cor de destaque e a cor da folha nova) cobrem a
   área do conteúdo, a folha muda atrás delas, e as duas saem pelo outro lado.
   Voltar faz o caminho inverso. O menu fica de fora, parado. */
async function curtain(apply, element, direction, to) {
  if (!element) return apply()
  const main = document.getElementById('conteudo')
  element.style.left = `${Math.max(0, main?.getBoundingClientRect().left ?? 0)}px`
  element.dataset.open = 'true'
  element.dataset.folha = String(to + 1)
  element.querySelector('[data-tp-curtain-number]').textContent = String(to + 1).padStart(2, '0')

  const from = direction === 'frente' ? '101%' : '-101%'
  const away = direction === 'frente' ? '-101%' : '101%'
  const layers = [...element.children]
  const cover = { duration: 420, easing: 'cubic-bezier(0.7, 0, 0.3, 1)', fill: 'forwards' }

  await Promise.all(
    layers.map((layer, i) =>
      settle(
        layer.animate([{ transform: `translateX(${from})` }, { transform: 'translateX(0)' }], {
          ...cover,
          delay: i * 70,
        }),
        900,
      ),
    ),
  )
  apply()
  await wait(120)
  await Promise.all(
    layers
      .slice()
      .reverse()
      .map((layer, i) =>
        settle(
          layer.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${away})` }], {
            ...cover,
            delay: i * 70,
          }),
          900,
        ),
      ),
  )
  layers.forEach((layer) => layer.getAnimations().forEach((a) => a.cancel()))
  delete element.dataset.open
}
