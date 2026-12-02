import { useRef, useState } from 'react'
import { FORM, RULES, STOPS } from './data.js'
import Block from './parts/Block.jsx'
import styles from './guide.module.css'

/* O resumo que o botão copia: as regras desta tela. */
function summary(name) {
  return `${name}, quatro regras de texto que orienta: ${RULES.map((r) => r.term.toLowerCase()).join('; ')}.`
}

/*
 * Um formulário que funciona: copia um resumo da página. As mesmas etapas, nas
 * três redações. Ao lado, o trabalho de cada palavra; a da vez fica acesa.
 */
export default function Guide({ lab }) {
  const [name, setName] = useState('')
  const [state, setState] = useState('start')
  const input = useRef(null)
  const text = FORM[lab.voice]

  const lit = state === 'error' ? 'error' : state === 'start' ? (name.trim() ? 'action' : 'label') : 'done'

  async function submit(event) {
    event.preventDefault()
    if (!name.trim()) {
      setState('error')
      input.current.focus()
      return
    }
    try {
      await navigator.clipboard.writeText(summary(name.trim()))
      setState('done')
    } catch {
      setState('blocked')
    }
  }

  function restart() {
    setName('')
    setState('start')
    input.current.focus()
  }

  const finished = state === 'done' || state === 'blocked'

  return (
    <Block id="veja-funcionando" head="use" lab={lab}>
      <div className={styles.grid}>
        <form className={styles.form} onSubmit={submit} noValidate>
          <label htmlFor="to-nome" className={styles.label}>
            {text.label}
          </label>
          <p id="to-ajuda">{text.help}</p>
          <input
            ref={input}
            id="to-nome"
            type="text"
            className={styles.input}
            value={name}
            maxLength={24}
            autoComplete="off"
            aria-describedby="to-ajuda to-aviso"
            aria-invalid={state === 'error'}
            onChange={(e) => {
              setName(e.target.value)
              setState('start')
            }}
          />
          <p id="to-aviso" className={styles.message} data-state={state} role="status">
            {state !== 'start' && text[state]}
          </p>
          {finished && <p className={styles.summary}>{summary(name.trim())}</p>}
          <div className={styles.actions}>
            <button type="submit" className={styles.submit}>
              {text.action}
            </button>
            {finished && (
              <button type="button" className={styles.again} onClick={restart}>
                {text.undo}
              </button>
            )}
          </div>
        </form>

        <ol className={styles.stops}>
          {STOPS.map((s) => (
            <li key={s.id} data-lit={s.id === lit}>
              <strong>{s.name}</strong>
              <span>{s.job}</span>
              <q>{text[s.id]}</q>
            </li>
          ))}
        </ol>
      </div>
    </Block>
  )
}
