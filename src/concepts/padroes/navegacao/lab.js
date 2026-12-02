import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { DEFAULT_PATTERN, PATTERNS } from './data.js'

/*
 * O laboratório: troca a navegação do guia inteiro.
 *
 *   lateral  a coluna de sempre
 *   topo     os temas numa linha no alto; cada um abre um painel por baixo
 *   gaveta   o menu atrás de um botão, em qualquer largura
 *   abas     uma barra de abas no pé da tela (TabBar.jsx); o menu vira gaveta
 *
 * O padrão escolhido fica no elemento raiz (data-nav); o theme.css rearruma a
 * casca e o menu a partir dele. O menu do guia não sabe de nada disso: o que
 * este arquivo faz nele é só abrir e fechar grupos, como um clique faria.
 */

const CURRENT_GROUP = 'menu-padroes'

/* Os botões de grupo do menu que estão abertos. */
function openGroupButtons() {
  return [...document.querySelectorAll('#menu h2 > button[aria-expanded="true"]')]
}

/* Abre (ou fecha) o menu-gaveta da casca, pelo mesmo botão do celular. */
export function toggleDrawer() {
  document.querySelector('button[aria-controls="menu"]')?.click()
}

export function useNavLab() {
  const [pattern, setPattern] = useState(DEFAULT_PATTERN)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    document.documentElement.dataset.nav = pattern
  }, [pattern])

  // Na barra do topo, os grupos viram painéis que cobrem a página: começam
  // fechados, um de cada vez, e fecham com Esc ou com um clique fora. Nos
  // outros padrões, o grupo desta tela volta a ficar aberto.
  useEffect(() => {
    if (pattern !== 'topo') {
      const own = document.querySelector(`#menu button[aria-controls="${CURRENT_GROUP}"]`)
      if (own?.getAttribute('aria-expanded') === 'false') own.click()
      return
    }
    openGroupButtons().forEach((b) => b.click())

    let closing = false
    function closeOthers(keep) {
      if (closing) return
      closing = true
      openGroupButtons()
        .filter((b) => b !== keep)
        .forEach((b) => b.click())
      closing = false
    }
    function onClick(event) {
      const groupButton = event.target.closest?.('#menu h2 > button')
      if (groupButton) closeOthers(groupButton)
      else if (!event.target.closest?.('#menu')) closeOthers(null)
    }
    function onKey(event) {
      if (event.key === 'Escape') closeOthers(null)
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [pattern])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(() => () => delete document.documentElement.dataset.nav, [])

  const set = useCallback((id) => {
    setPattern(id)
    const p = PATTERNS.find((x) => x.id === id)
    setAnnouncement(`Navegação do guia: ${p.label}.`)
  }, [])

  const reset = useCallback(() => {
    setPattern(DEFAULT_PATTERN)
    setAnnouncement('A navegação do guia voltou ao menu lateral.')
  }, [])

  return { pattern, pristine: pattern === DEFAULT_PATTERN, announcement, set, reset }
}
