import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { CONTRASTS, DEPTH, LIGHT, SURFACES, depthWord, directionName } from './data.js'

/*
 * O estado do laboratório: de onde vem a luz, quanto relevo, o contraste e a
 * superfície.
 *
 * Tudo fica escrito no elemento raiz (data-nm-contrast, data-nm-surface e
 * três variáveis), e o theme.css veste a página e o menu a partir dali. Por
 * isso uma única luz vale para a página inteira: girar a luz gira todas as
 * sombras de uma vez.
 */
export function useNeu() {
  const [angle, setAngleState] = useState(LIGHT.start)
  const [depth, setDepthState] = useState(DEPTH.start)
  const [contrast, setContrastState] = useState('equilibrado')
  const [surface, setSurfaceState] = useState('clara')
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.nmContrast = contrast
    root.dataset.nmSurface = surface
  }, [contrast, surface])

  // A direção da luz vira um vetor (x, y) na tela: as sombras claras andam
  // para o lado da luz, as escuras para o lado oposto.
  useLayoutEffect(() => {
    const rad = (angle * Math.PI) / 180
    const style = document.documentElement.style
    style.setProperty('--nm-lx', Math.sin(rad).toFixed(3))
    style.setProperty('--nm-ly', (-Math.cos(rad)).toFixed(3))
    style.setProperty('--nm-depth-n', depth / 10)
  }, [angle, depth])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.nmContrast
      delete root.dataset.nmSurface
      for (const name of ['--nm-lx', '--nm-ly', '--nm-depth-n']) root.style.removeProperty(name)
    },
    [],
  )

  const setAngle = useCallback((value) => {
    setAngleState(((Math.round(value) % 360) + 360) % 360)
  }, [])

  // A luz só é anunciada quando o gesto termina, para não falar a cada grau.
  const announceAngle = useCallback((value) => {
    setAnnouncement(`Luz vindo ${directionName(value)}.`)
  }, [])

  const setDepth = useCallback((value) => {
    const v = Number(value)
    setDepthState(v)
    setAnnouncement(v === 0 ? 'Relevo plano: as peças somem no fundo.' : `Relevo ${depthWord(v)}.`)
  }, [])

  const setContrast = useCallback((id) => {
    setContrastState(id)
    setAnnouncement(`Contraste: ${CONTRASTS.find((c) => c.id === id).name}.`)
  }, [])

  const setSurface = useCallback((id) => {
    setSurfaceState(id)
    setAnnouncement(`Superfície ${SURFACES.find((s) => s.id === id).name.toLowerCase()}.`)
  }, [])

  const reset = useCallback(() => {
    setAngleState(LIGHT.start)
    setDepthState(DEPTH.start)
    setContrastState('equilibrado')
    setSurfaceState('clara')
    setAnnouncement('A página voltou ao começo.')
  }, [])

  const pristine =
    angle === LIGHT.start && depth === DEPTH.start && contrast === 'equilibrado' && surface === 'clara'

  return {
    angle,
    depth,
    contrast,
    surface,
    pristine,
    announcement,
    setAngle,
    announceAngle,
    setDepth,
    setContrast,
    setSurface,
    reset,
  }
}
