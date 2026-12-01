import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { VOICES } from './data.js'

/*
 * O estado do laboratório: a voz da página.
 *
 * A escolha fica escrita no elemento raiz (data-pf-voice). O theme.css troca
 * as letras da página e do menu a partir daí, de uma vez só.
 */
const START = 'classica'

export function useVoice() {
  const [voiceId, setVoiceId] = useState(START)
  const [announcement, setAnnouncement] = useState('')
  const voice = VOICES.find((v) => v.id === voiceId)

  useLayoutEffect(() => {
    document.documentElement.dataset.pfVoice = voiceId
  }, [voiceId])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.pfVoice
    },
    [],
  )

  const setVoice = useCallback((id) => {
    const v = VOICES.find((x) => x.id === id)
    setVoiceId(id)
    setAnnouncement(`A página agora fala na voz ${v.name.toLowerCase()}, com ${v.fonts}.`)
  }, [])

  return { voice, voiceId, setVoice, announcement, pristine: voiceId === START, reset: () => setVoice(START) }
}
