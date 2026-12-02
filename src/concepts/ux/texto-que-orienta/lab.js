import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { VOICES } from './data.js'

/*
 * O estado do laboratório: a redação da página. Ela escolhe os textos e vai
 * para o elemento raiz (data-to-voice), onde o theme.css troca a cor das
 * placas e do menu.
 */
export function useVoice() {
  const [voice, setVoiceId] = useState('orienta')
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    document.documentElement.dataset.toVoice = voice
  }, [voice])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.toVoice
    },
    [],
  )

  const setVoice = useCallback((id) => {
    const next = VOICES.find((v) => v.id === id)
    setVoiceId(id)
    setAnnouncement(`Redação da página: ${next.name}. ${next.note}`)
  }, [])

  return { voice, current: VOICES.find((v) => v.id === voice), setVoice, announcement }
}
