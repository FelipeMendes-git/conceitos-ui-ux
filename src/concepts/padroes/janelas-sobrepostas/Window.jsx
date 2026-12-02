import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PARTS, TYPES } from './data.js'
import styles from './window.module.css'

/*
 * A janela que o laboratório abre por cima desta página.
 *
 * É um <dialog> de verdade. Quando bloqueia, abre com showModal(): o
 * navegador põe a janela acima de tudo (menu incluído), desliga o resto da
 * página para o teclado e o leitor de tela, e o Esc fecha. Quando deixa a
 * página livre, abre com show(): a janela fica por cima, mas a página atrás
 * continua clicável e rolando.
 *
 * O <dialog> ocupa a tela inteira e é transparente; o painel dentro dele é
 * que tem a forma de cada tipo. Assim, clicar fora do painel é clicar no
 * próprio <dialog>, e dá para saber quando a pessoa clicou no fundo.
 *
 * Fica num portal, direto no <body>: dentro do conteúdo, a janela livre
 * ficaria atrás do menu.
 */
export default function Window({ lab }) {
  const { open, type, blocking, opener } = lab
  const ref = useRef(null)
  const [tip, setTip] = useState(null)
  const info = TYPES.find((t) => t.id === type)
  const isBalloon = type === 'balao'

  // Abre e fecha o <dialog> conforme o laboratório.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      if (blocking) dialog.showModal()
      else dialog.show()
    }
    if (!open && dialog.open) dialog.close()
  }, [open, blocking])

  // Página bloqueada não rola. O navegador não faz isso sozinho.
  useEffect(() => {
    if (!open || !blocking) return
    const root = document.documentElement
    const before = root.style.overflow
    // A barra de rolagem some com o bloqueio; a reserva do espaço dela evita
    // que a página pule para o lado.
    root.style.scrollbarGutter = 'stable'
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = before
      root.style.scrollbarGutter = ''
    }
  }, [open, blocking])

  // Esc também fecha a janela livre (a que bloqueia já ganha isso do navegador),
  // e o balão some ao clicar fora dele, como um balão de verdade.
  useEffect(() => {
    if (!open || blocking) return
    function onKey(e) {
      if (e.key === 'Escape') lab.close()
    }
    function onPointer(e) {
      if (!isBalloon) return
      const panel = ref.current?.querySelector('[data-panel]')
      if (panel?.contains(e.target) || opener?.contains(e.target)) return
      lab.close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, blocking, isBalloon, opener, lab])

  // O balão acompanha o botão que o abriu, também enquanto a página rola.
  useLayoutEffect(() => {
    if (!open || !isBalloon || !opener) return
    function place() {
      const r = opener.getBoundingClientRect()
      const width = Math.min(352, window.innerWidth - 24)
      const left = Math.max(12, Math.min(r.left + r.width / 2 - width / 2, window.innerWidth - width - 12))
      const below = r.bottom + 14
      const fitsBelow = below + 320 < window.innerHeight
      setTip({
        left,
        width,
        top: fitsBelow ? below : undefined,
        bottom: fitsBelow ? undefined : window.innerHeight - r.top + 14,
        arrow: r.left + r.width / 2 - left,
        side: fitsBelow ? 'top' : 'bottom',
      })
    }
    place()
    window.addEventListener('scroll', place, { passive: true })
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place)
      window.removeEventListener('resize', place)
    }
  }, [open, isBalloon, opener])

  // Clique no fundo: só a janela que bloqueia tem fundo.
  function onBackdrop(e) {
    if (blocking && e.target === ref.current) lab.close()
  }

  const balloonStyle =
    isBalloon && tip
      ? { left: tip.left, width: tip.width, top: tip.top, bottom: tip.bottom, '--arrow': `${tip.arrow}px` }
      : undefined

  return createPortal(
    <dialog
      ref={ref}
      className={styles.dialog}
      data-type={type}
      data-blocking={blocking}
      aria-labelledby="js-janela-titulo"
      onCancel={(e) => {
        e.preventDefault()
        lab.close()
      }}
      onClick={onBackdrop}
    >
      {open && blocking && (
        <p className={styles.scrimNote} aria-hidden="true">
          <span className={styles.pin}>4</span>
          Fundo escurecido<span className={styles.scrimMore}> · clique para fechar</span>
        </p>
      )}

      {open && info && (
        <div
          className={styles.panel}
          data-panel
          data-side={tip?.side}
          style={balloonStyle}
          key={`${type}-${blocking}`}
        >
          {type === 'folha' && <span className={styles.grabber} aria-hidden="true" />}

          <header className={styles.head}>
            <p className={styles.layer} aria-hidden="true">
              Camada 2 · {blocking ? 'bloqueia a página' : 'página livre'}
            </p>
            <h2 id="js-janela-titulo" className={styles.title}>
              <span className={styles.pin} aria-hidden="true">
                1
              </span>
              {info.title}
            </h2>
            <button type="button" className={styles.close} onClick={lab.close}>
              <span className={styles.pin} aria-hidden="true">
                2
              </span>
              Fechar
            </button>
          </header>

          <p className={styles.use}>{info.use}</p>

          <ol className={styles.parts}>
            <li>
              <span className={styles.pin}>1</span>
              {PARTS.title}
            </li>
            <li>
              <span className={styles.pin}>2</span>
              {PARTS.close}
            </li>
            <li>
              <span className={styles.pin}>3</span>
              {PARTS.action}
            </li>
            <li>
              <span className={styles.pin}>4</span>
              {isBalloon ? PARTS.tip : blocking ? PARTS.blocked : PARTS.free}
            </li>
          </ol>

          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={lab.goToTasks}>
              <span className={styles.pin} aria-hidden="true">
                3
              </span>
              Ver qual janela usar
            </button>
          </div>

          {isBalloon && (
            <span className={styles.arrow} aria-hidden="true">
              <span className={styles.pin}>4</span>
            </span>
          )}
        </div>
      )}
    </dialog>,
    document.body,
  )
}
