import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { contrast, hexToOklch, hueDistance, oklchToHex, widestGap } from './color.js'
import { BRANDS, SHELVES } from './data.js'

/*
 * A cor de marca da página, escolhida pelo laboratório "A prateleira".
 *
 *   Fugir do setor   acha o maior vão entre os matizes das marcas da
 *                    prateleira e pinta a página no meio dele, com claridade
 *                    e intensidade fixas. Na prateleira "Todas", essa é a cor
 *                    de saída da página.
 *   Seguir o setor   veste a cor de quem dá o costume da prateleira.
 *
 * A cor vai para o elemento raiz, para o menu mudar junto. Dela saem três
 * tons: a cor em si, a tinta que vai sobre ela (preta ou branca, a que
 * contrastar mais) e uma versão para letra sobre o papel, escurecida até
 * passar do contraste mínimo de leitura.
 */

const PAPER = '#F3F1EC'
const INK = '#141414'
const GRAY = '#8A8780'
const ROOT_VARS = ['--cm-brand', '--cm-on-brand', '--cm-brand-text']

// Claridade e intensidade da cor "fugir": viva, mas ainda boa sob letra.
const ESCAPE = { l: 0.6, c: 0.16 }

const shelfBrands = (shelfId) => (shelfId === 'todas' ? BRANDS : BRANDS.filter((b) => b.shelf === shelfId))

/** A versão da cor que pode ser letra sobre o papel. */
function textTone(hex) {
  const { c, h } = hexToOklch(hex)
  let { l } = hexToOklch(hex)
  let tone = hex
  while (contrast(tone, PAPER) < 4.8 && l > 0.2) {
    l -= 0.02
    tone = oklchToHex({ l, c: Math.min(c, 0.2), h })
  }
  return tone
}

function choose(shelfId, strategyId) {
  const shelf = SHELVES.find((s) => s.id === shelfId)
  const brands = shelfBrands(shelfId)

  if (strategyId === 'seguir') {
    const leader = BRANDS.find((b) => b.id === shelf.follow)
    return { hex: leader.hex, leader, shelf, brands }
  }

  const gap = widestGap(brands)
  return { hex: oklchToHex({ ...ESCAPE, h: gap.h }), gap, shelf, brands }
}

/** A marca medida de matiz mais próximo, para a leitura dizer com quem a página ficou parecida. */
function nearest(hex) {
  const h = hexToOklch(hex).h
  return BRANDS.reduce((best, b) => {
    const d = hueDistance(h, hexToOklch(b.hex).h)
    return d < best.d ? { brand: b, d } : best
  }, { d: 999 })
}

export function useBrand() {
  const [shelfId, setShelfId] = useState('todas')
  const [strategyId, setStrategyId] = useState('fugir')
  const [withoutColor, setWithoutColor] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  const choice = useMemo(() => choose(shelfId, strategyId), [shelfId, strategyId])
  const near = useMemo(() => nearest(choice.hex), [choice.hex])

  useLayoutEffect(() => {
    const root = document.documentElement.style
    const brand = withoutColor ? GRAY : choice.hex
    const onBrand = contrast(brand, '#FFFFFF') >= contrast(brand, INK) ? '#FFFFFF' : INK
    root.setProperty('--cm-brand', brand)
    root.setProperty('--cm-on-brand', onBrand)
    root.setProperty('--cm-brand-text', withoutColor ? INK : textTone(brand))
  }, [choice.hex, withoutColor])

  // Ao sair da tela, as outras não herdam a marca.
  useEffect(
    () => () => {
      const root = document.documentElement.style
      ROOT_VARS.forEach((name) => root.removeProperty(name))
    },
    [],
  )

  const chooseShelf = (id) => {
    setShelfId(id)
    const next = choose(id, strategyId)
    setAnnouncement(`${next.shelf.name}: a página agora usa ${next.hex}.`)
  }

  const chooseStrategy = (id) => {
    setStrategyId(id)
    const next = choose(shelfId, id)
    setAnnouncement(`${id === 'fugir' ? 'Fugindo do setor' : 'Seguindo o setor'}: a página agora usa ${next.hex}.`)
  }

  const toggleColor = () => {
    setWithoutColor((v) => !v)
    setAnnouncement(withoutColor ? 'A cor da marca voltou.' : 'A página está sem a cor da marca.')
  }

  return {
    shelfId,
    strategyId,
    withoutColor,
    choice,
    near,
    announcement,
    chooseShelf,
    chooseStrategy,
    toggleColor,
    inShelf: (brand) => shelfId === 'todas' || brand.shelf === shelfId,
  }
}
