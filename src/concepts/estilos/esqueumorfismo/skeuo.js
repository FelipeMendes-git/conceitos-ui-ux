import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { LEVELS, MATERIALS, START } from './data.js'

/*
 * O estado do laboratório: quanto de objeto a página tem e de que material é
 * a mesa.
 *
 * As duas escolhas ficam escritas no elemento raiz (data-sk-level e
 * data-sk-material), e o theme.css veste a página e o menu a partir dali.
 * Por isso uma troca muda tudo de uma vez, do menu ao rodapé.
 */
export function useSkeuo() {
  const [level, setLevelState] = useState(START.level)
  const [material, setMaterialState] = useState(START.material)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.skLevel = level
    root.dataset.skMaterial = material
  }, [level, material])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.skLevel
      delete root.dataset.skMaterial
    },
    [],
  )

  const setLevel = useCallback((id) => {
    setLevelState(id)
    setAnnouncement(`Página em ${LEVELS.find((l) => l.id === id).name.toLowerCase()}.`)
  }, [])

  const setMaterial = useCallback((id) => {
    setMaterialState(id)
    setAnnouncement(`Mesa e menu de ${MATERIALS.find((m) => m.id === id).name.toLowerCase()}.`)
  }, [])

  const reset = useCallback(() => {
    setLevelState(START.level)
    setMaterialState(START.material)
    setAnnouncement('A página voltou ao começo: objeto inteiro, em couro.')
  }, [])

  const pristine = level === START.level && material === START.material

  return { level, material, pristine, announcement, setLevel, setMaterial, reset }
}
