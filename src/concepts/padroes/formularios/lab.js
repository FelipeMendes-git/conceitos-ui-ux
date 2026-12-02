import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { DECISIONS, DEFAULTS } from './data.js'

/*
 * O estado do laboratório: as quatro decisões de um formulário.
 *
 *   label   acima | dentro
 *   check   ao-sair | ao-enviar | ao-digitar
 *   cols    uma | duas
 *   fields  necessario | tudo
 *
 * As escolhas ficam no elemento raiz (data-fm-label, data-fm-check,
 * data-fm-cols, data-fm-fields); o theme.css veste a página a partir delas.
 */
export function useFormLab() {
  const [choice, setChoice] = useState(DEFAULTS)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    root.fmLabel = choice.label
    root.fmCheck = choice.check
    root.fmCols = choice.cols
    root.fmFields = choice.fields
  }, [choice])

  const set = useCallback((decision, option) => {
    setChoice((c) => ({ ...c, [decision]: option }))
    const d = DECISIONS.find((x) => x.id === decision)
    const o = d.options.find((x) => x.id === option)
    setAnnouncement(`${d.title}: ${o.label}. A página mudou.`)
  }, [])

  const reset = useCallback(() => {
    setChoice(DEFAULTS)
    setAnnouncement('A página voltou ao normal.')
  }, [])

  const pristine = Object.keys(DEFAULTS).every((k) => choice[k] === DEFAULTS[k])

  return { ...choice, pristine, announcement, set, reset }
}

/*
 * O que o formulário "Ajuste esta página" muda depois de enviado: o tamanho
 * da letra (no elemento raiz, para o guia inteiro crescer, menu incluído) e
 * a linha do tipo de site na tabela "Onde aplicar".
 */
export function usePageSettings() {
  const [settings, setSettings] = useState(null)

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    if (settings?.textSize === 'grande') root.fmSize = 'grande'
    else delete root.fmSize
    if (settings?.siteType) root.fmSite = settings.siteType
    else delete root.fmSite
  }, [settings])

  return [settings, setSettings]
}

/* Ao sair da tela, as outras não herdam nada disto. */
export function useCleanRoot() {
  useEffect(
    () => () => {
      const root = document.documentElement.dataset
      for (const key of ['fmLabel', 'fmCheck', 'fmCols', 'fmFields', 'fmSize', 'fmSite']) {
        delete root[key]
      }
    },
    [],
  )
}
