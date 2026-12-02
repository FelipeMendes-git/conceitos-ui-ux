import { useEffect, useRef, useState } from 'react'
import { OPENINGS } from './data.js'
import styles from './corner.module.css'

/*
 * O canto dobrado da janela: o laboratório da página.
 *
 * Na chegada ele não aparece, para a abertura ter uma ação só. Surge depois da
 * primeira rolagem, ou assim que a abertura muda. É a única peça que nenhuma
 * opção altera, para a volta ser sempre fácil.
 */
export default function Corner({ lab, fold }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const chosen = useRef(null)
  const normal = lab.opening === 'promessa'

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > window.innerHeight * 0.3)
      // Desceu de novo: a pessoa foi ler, e o painel sai da frente.
      if (y > last && y > window.innerHeight * 0.4) setOpen(false)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Uma abertura estragada traz o painel aberto e leva o foco para ela, porque
  // o botão em que a pessoa clicou pode ter sumido junto com a abertura.
  useEffect(() => {
    if (!normal) setOpen(true)
  }, [normal, lab.opening])

  useEffect(() => {
    if (!normal && open) chosen.current?.focus({ preventScroll: true })
  }, [normal, open, lab.opening])

  const back = () => {
    setOpen(false)
    lab.choose('promessa')
    document.getElementById('conteudo')?.focus({ preventScroll: true })
  }

  return (
    <div
      className={styles.corner}
      data-pd-control
      data-visible={!normal || scrolled || open}
      data-open={open}
      role="group"
      aria-label="Trocar a abertura da página"
    >
      <p className={styles.status} aria-live="polite">
        {open ? OPENINGS.find((o) => o.id === lab.opening).now : ''}
      </p>
      <div id="pd-aberturas" className={styles.options} hidden={!open}>
        {OPENINGS.map((o) => (
          <button
            key={o.id}
            ref={o.id === lab.opening ? chosen : undefined}
            type="button"
            className={styles.option}
            aria-pressed={o.id === lab.opening}
            onClick={() => (o.id === 'promessa' ? back() : lab.choose(o.id))}
          >
            {o.name}
          </button>
        ))}
      </div>
      <div className={styles.foot}>
        <span className={styles.place}>
          Janela {fold.current} de {Math.ceil(fold.total - 0.02)}
        </span>
        {!normal && (
          <button type="button" className={styles.toggle} onClick={back}>
            Desfazer
          </button>
        )}
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="pd-aberturas"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Recolher' : normal ? 'Trocar a abertura' : 'Trocar'}
        </button>
      </div>
    </div>
  )
}
