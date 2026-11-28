import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MAX_VOLUME } from './data.js'

/*
 * O volume da página.
 *
 * O número fica escrito no elemento raiz (data-volume="3"), e o theme.css usa
 * esse número para ligar e desligar as camadas. Como o menu é vestido pelas
 * mesmas variáveis, ele muda junto, sem que a tela toque nele.
 *
 * Na chegada, a página sobe sozinha do volume 0 ao 5: é a única animação que
 * acontece sem o leitor pedir, e apresenta o controle antes de ele ser
 * explicado. Quem pediu menos movimento no aparelho já recebe a página pronta.
 */

const STEP_MS = 340

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useVolume() {
  // Calculado uma vez: com menos movimento, a página não se veste aos poucos.
  const [calm] = useState(prefersReducedMotion)
  const [volume, setVolumeState] = useState(calm ? MAX_VOLUME : 0)
  // "Subindo sozinha": verdadeiro só durante a entrada.
  const [arriving, setArriving] = useState(!calm)
  const timer = useRef(null)

  // Escreve o volume antes de o navegador pintar, para a pele errada não
  // aparecer nem por um instante.
  useLayoutEffect(() => {
    document.documentElement.dataset.volume = String(volume)
  }, [volume])

  // Ao sair da tela, as outras telas não herdam o volume.
  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.volume
    }
  }, [])

  // A entrada: um degrau de cada vez.
  useEffect(() => {
    if (!arriving) return undefined
    if (volume >= MAX_VOLUME) {
      setArriving(false)
      return undefined
    }
    timer.current = window.setTimeout(() => setVolumeState((v) => v + 1), STEP_MS)
    return () => window.clearTimeout(timer.current)
  }, [arriving, volume])

  // Qualquer escolha do leitor interrompe a entrada.
  const setVolume = useCallback((next) => {
    window.clearTimeout(timer.current)
    setArriving(false)
    setVolumeState((current) => {
      const value = typeof next === 'function' ? next(current) : next
      return Math.min(MAX_VOLUME, Math.max(0, value))
    })
  }, [])

  // "calm" vai junto: a tela avisa quem pediu menos movimento de que, por
  // isso, nada balança mesmo com a camada de movimento ligada.
  return { volume, setVolume, arriving, calm }
}
