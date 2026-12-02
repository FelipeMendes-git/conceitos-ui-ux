import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MODES } from './data.js'
import { tabStops } from './lab.js'
import Reader from './Reader.jsx'
import styles from './controls.module.css'

/*
 * O que fica por cima da página: os véus das simulações, o leitor de tela e o
 * controle fixo, que sempre permite voltar.
 *
 * Mora fora da casca, como primeiro elemento do corpo do documento. Assim o
 * controle nunca fica embaçado, não cresce com a letra, e é a primeira parada
 * do teclado mesmo com a página mal feita.
 */
export default function Controls({ lab }) {
  const [host, setHost] = useState(null)
  useLayoutEffect(() => {
    const el = document.createElement('div')
    el.dataset.acPortal = ''
    document.body.prepend(el)
    setHost(el)
    return () => el.remove()
  }, [])

  // O controle aparece quando o laboratório saiu de vista ou há algo ligado.
  const [away, setAway] = useState(false)
  useEffect(() => {
    const panel = document.querySelector('[aria-labelledby="ac-lab"]')
    const watch = new IntersectionObserver(([entry]) =>
      setAway(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    )
    watch.observe(panel)
    return () => watch.disconnect()
  }, [])

  if (!host) return null
  const on = lab.mode !== 'normal' || lab.bad

  return createPortal(
    <>
      {(on || away) && <Bar lab={lab} on={on} />}
      {lab.mode === 'embacada' && <div className={styles.blur} aria-hidden="true" />}
      {lab.mode === 'campo' && <div className={styles.tunnel} aria-hidden="true" />}
      {lab.mode === 'teclado' && !lab.bad && <TabMap />}
      {lab.mode === 'leitor' && <Reader bad={lab.bad} />}
      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>,
    host,
  )
}

function Bar({ lab, on }) {
  const current = MODES.find((m) => m.id === lab.mode)
  return (
    <div className={styles.bar} role="group" aria-label="Controle do laboratório">
      {lab.mode === 'teclado' && <Keys />}
      <div className={styles.row}>
        <label>
          <span className="sr-only">Usar a página como</span>
          <select value={lab.mode} onChange={(event) => lab.setMode(event.target.value)}>
            {MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => lab.setBad(!lab.bad)}>
          {lab.bad ? 'Consertar a página' : 'Estragar a página'}
        </button>
        {on && (
          <button type="button" className={styles.back} onClick={lab.reset}>
            Voltar ao normal <kbd>Esc</kbd>
          </button>
        )}
      </div>
      {on && (
        <p className={styles.tell} role={lab.blocked ? 'alert' : undefined}>
          {lab.blocked ? 'O mouse está desligado. Use Tab e Enter.' : lab.bad ? current.mal : current.bem}
        </p>
      )}
    </div>
  )
}

/*
 * As teclas na tela, para quem está no celular e não tem teclado. Elas guardam
 * a última parada da página, porque usá-las tira o foco de lá.
 */
function Keys() {
  const last = useRef(-1)

  useEffect(() => {
    const remember = () => {
      const at = tabStops().indexOf(document.activeElement)
      if (at >= 0) last.current = at
    }
    remember()
    document.addEventListener('focusin', remember)
    return () => document.removeEventListener('focusin', remember)
  }, [])

  const step = (by) => {
    const stops = tabStops()
    last.current = Math.max(0, Math.min(stops.length - 1, last.current + by))
    stops[last.current]?.focus()
  }

  return (
    <div className={styles.keys}>
      <button type="button" onClick={() => step(-1)}>
        Anterior
      </button>
      <button type="button" onClick={() => step(1)}>
        Próximo <kbd>Tab</kbd>
      </button>
      <button type="button" onClick={() => tabStops()[last.current]?.click()}>
        Acionar <kbd>Enter</kbd>
      </button>
    </div>
  )
}

/*
 * O mapa do teclado: um número em cada parada visível e uma moldura de piso
 * tátil em volta da parada atual. É redesenhado a cada quadro, porque a página
 * e o menu rolam por baixo dele.
 */
function TabMap() {
  const ref = useRef(null)

  useEffect(() => {
    const layer = ref.current
    const frame = layer.firstElementChild
    const tags = []
    let handle

    const draw = () => {
      const stops = tabStops()
      frame.hidden = true
      stops.forEach((el, i) => {
        if (!tags[i]) {
          tags[i] = document.createElement('b')
          tags[i].textContent = i + 1
          layer.append(tags[i])
        }
        // A opção tem desenho próprio: a moldura vai no rótulo, que é o que se vê.
        const box = (el.type === 'radio' ? el.closest('label') : el).getBoundingClientRect()
        const seen = box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.width > 1
        tags[i].hidden = !seen
        if (!seen) return
        const on = el === document.activeElement
        tags[i].dataset.on = on
        tags[i].style.transform = `translate(${Math.max(2, box.left - 34)}px, ${box.top - 3}px)`
        if (!on) return
        frame.hidden = false
        frame.style.transform = `translate(${box.left - 14}px, ${box.top - 14}px)`
        frame.style.width = `${box.width + 28}px`
        frame.style.height = `${box.height + 28}px`
      })
      tags.slice(stops.length).forEach((tag) => {
        tag.hidden = true
      })
      handle = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(handle)
      tags.forEach((tag) => tag.remove())
    }
  }, [])

  return (
    <div ref={ref} className={styles.map} aria-hidden="true">
      <i />
    </div>
  )
}
