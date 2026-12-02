import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { KINDS } from './data.js'

/*
 * O estado do laboratório.
 *
 *   kind     'cheia' (a página normal) ou um dos quatro vazios, que todos os
 *            blocos da página e o menu mostram ao mesmo tempo
 *   voice    'orienta' (o vazio diz o que houve e o que fazer) ou 'muda'
 *            (só "Nenhum item.", sem saída)
 *   filled   os blocos que a pessoa já encheu de novo pelo botão do próprio
 *            vazio; zera a cada troca de tipo
 *
 * As escolhas ficam escritas no elemento raiz (data-ev-kind, data-ev-voice):
 * é por elas que o theme.css esvazia o menu, que fica fora da tela.
 */
export function useEmptyLab() {
  const [kind, setKindState] = useState('cheia')
  const [voice, setVoiceState] = useState('orienta')
  const [filled, setFilled] = useState(() => new Set())
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    if (kind === 'cheia') delete root.evKind
    else root.evKind = kind
    root.evVoice = voice
  }, [kind, voice])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement.dataset
      delete root.evKind
      delete root.evVoice
    },
    [],
  )

  const setKind = useCallback((id) => {
    setKindState(id)
    setFilled(new Set())
    setAnnouncement(
      id === 'cheia'
        ? 'A página voltou a ficar cheia.'
        : `Página vazia: ${KINDS.find((k) => k.id === id).name}. O menu também.`,
    )
  }, [])

  const setVoice = useCallback((v) => {
    setVoiceState(v)
    setAnnouncement(v === 'muda' ? 'Vazios mudos: nenhum diz o que fazer.' : 'Vazios que orientam.')
  }, [])

  const fill = useCallback((id, name) => {
    setFilled((s) => new Set(s).add(id))
    setAnnouncement(`${name} de volta.`)
  }, [])

  const reset = useCallback(() => {
    setKindState('cheia')
    setVoiceState('orienta')
    setFilled(new Set())
    setAnnouncement('A página voltou ao começo.')
  }, [])

  return {
    kind,
    voice,
    mute: voice === 'muda',
    pristine: kind === 'cheia' && voice === 'orienta',
    isEmpty: (id) => kind !== 'cheia' && !filled.has(id),
    filledCount: filled.size,
    setKind,
    setVoice,
    fill,
    reset,
    announcement,
  }
}
