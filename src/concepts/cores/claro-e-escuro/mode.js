import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'

/*
 * O seletor de modo da página, feito como um site de verdade deveria:
 *
 *   - três escolhas (claro, escuro, automático), com "automático" como ponto
 *     de partida: na primeira visita, a página segue o aparelho;
 *   - a escolha fica guardada neste navegador e vale na próxima visita;
 *   - o modo é aplicado antes de a página ser desenhada (useLayoutEffect),
 *     para não haver o clarão de um instante no modo errado.
 *
 * "Invertido" é a quarta opção, só desta tela: mostra o atalho que não se
 * deve tomar. Ela não é guardada.
 */

const KEY = 'conceitos:claro-e-escuro'
const SAVED = ['claro', 'escuro', 'auto']
const query = () => window.matchMedia('(prefers-color-scheme: dark)')

const readSaved = () => {
  try {
    const value = localStorage.getItem(KEY)
    return SAVED.includes(value) ? value : 'auto'
  } catch {
    return 'auto'
  }
}

export function useMode() {
  const [choice, setChoice] = useState(readSaved)
  const [systemDark, setSystemDark] = useState(() => query().matches)
  // Para o botão "voltar" do bloco da inversão.
  const [beforeInvert, setBeforeInvert] = useState('auto')

  // O aparelho pode mudar de modo com a página aberta (no fim da tarde, por exemplo).
  useEffect(() => {
    const mq = query()
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const resolved = choice === 'auto' ? (systemDark ? 'escuro' : 'claro') : choice

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.cleMode = resolved
    return () => delete root.dataset.cleMode
  }, [resolved])

  const choose = useCallback(
    (next) => {
      if (next === choice) return
      if (next === 'invertido') setBeforeInvert(choice)
      if (SAVED.includes(next)) {
        try {
          localStorage.setItem(KEY, next)
        } catch {
          /* navegação privada: a escolha vale só nesta visita */
        }
      }

      const apply = () => flushSync(() => setChoice(next))
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (calm || !document.startViewTransition || document.hidden) {
        apply()
        return
      }
      const t = document.startViewTransition(apply)
      const ignore = () => {}
      t.ready.catch(ignore)
      t.finished.catch(ignore)
      t.updateCallbackDone.catch(ignore)
    },
    [choice],
  )

  return { choice, resolved, systemDark, choose, beforeInvert }
}
