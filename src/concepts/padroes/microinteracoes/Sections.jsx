import { useEffect, useRef, useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { CASES, COSTS, FIT, IN_SYSTEMS, NOT_THIS, PARTS, RELATED, SAYS, SECTIONS } from './data.js'
import styles from './sections.module.css'

/*
 * As seções da tela. O cabeçalho de cada uma traz as duas microinterações
 * reais da página: "Copiar link" e "Lida".
 */

/* Copia o endereço da seção e responde no próprio botão. */
function CopyLink({ id, title }) {
  const [status, setStatus] = useState('idle') // idle | done | fail
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    const url = `${window.location.origin}${window.location.pathname}#${id}`
    try {
      await navigator.clipboard.writeText(url)
      setStatus('done')
    } catch {
      setStatus('fail')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus('idle'), 1800)
  }

  return (
    <button
      type="button"
      className={styles.copy}
      data-status={status}
      data-mi-trigger
      onClick={copy}
      aria-label={`Copiar link da seção ${title}`}
    >
      <svg className={styles.copyIcon} viewBox="0 0 24 24" aria-hidden="true">
        {/* Dois elos; ao copiar, viram um traço de certo. */}
        <path className={styles.link} d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
        <path className={styles.link} d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        <path className={styles.tick} d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
      </svg>
      <span className={styles.copyLabels} aria-hidden="true">
        <span data-label="idle">Copiar link</span>
        <span data-label="done">Copiado</span>
        <span data-label="fail">Não deu</span>
      </span>
      <span className="sr-only" aria-live="polite">
        {status === 'done' ? 'Link copiado.' : status === 'fail' ? 'Não foi possível copiar.' : ''}
      </span>
    </button>
  )
}

/* Marca a seção como lida. O estado fica no laboratório (lab.js). */
function ReadToggle({ id, title, lab }) {
  const on = lab.read.has(id)
  return (
    <button
      type="button"
      className={styles.read}
      aria-pressed={on}
      data-seen={lab.seen.has(id) || undefined}
      data-mi-trigger
      onClick={() => lab.toggleRead(id)}
      aria-label={`Marcar a seção ${title} como lida`}
    >
      <svg className={styles.ring} viewBox="0 0 32 32" aria-hidden="true" data-mi-feedback-el>
        <circle className={styles.ringBase} cx="16" cy="16" r="13" />
        <circle className={styles.ringFill} cx="16" cy="16" r="13" pathLength="1" />
        <path className={styles.ringTick} d="M10 16.5l4 4 8-9" pathLength="1" />
      </svg>
      <span aria-hidden="true">Lida</span>
    </button>
  )
}

function Block({ id, index, lab, lede, children }) {
  const title = SECTIONS.find((s) => s.id === id).title
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <header className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        <div className={styles.tools}>
          <CopyLink id={id} title={title} />
          <ReadToggle id={id} title={title} lab={lab} />
        </div>
      </header>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}

export function Parts({ index, lab }) {
  return (
    <Block
      id="quatro-partes"
      index={index}
      lab={lab}
      lede="Dan Saffer dividiu toda microinteração em quatro partes, no livro Microinteractions (2013). A desmontada aqui é o “Lida” no canto de cada seção. Acenda cada parte na página."
    >
      <ol className={styles.parts}>
        {PARTS.map((p, i) => (
          <li key={p.id} className={styles.part} data-part={p.id}>
            <span className={styles.partNumber} aria-hidden="true">
              {i + 1}
            </span>
            <h3 className={styles.partTerm}>{p.term}</h3>
            <p className={styles.partText}>{p.text}</p>
            {p.show ? (
              <button
                type="button"
                className={styles.show}
                aria-pressed={lab.show === p.id}
                onClick={() => lab.toggleShow(p.id)}
              >
                {lab.show === p.id ? 'Apagar na página' : 'Acender na página'}
              </button>
            ) : (
              <p className={styles.invisible}>Não tem o que acender: a regra não aparece.</p>
            )}
          </li>
        ))}
      </ol>
    </Block>
  )
}

export function Site({ index, lab }) {
  return (
    <Block
      id="num-site"
      index={index}
      lab={lab}
      lede="Ninguém escolhe um site por causa delas, mas é por elas que um site parece responder. Quatro que viraram padrão:"
    >
      <dl className={styles.cases}>
        {CASES.map((c) => (
          <div key={c.figure} className={styles.case}>
            <dt>{c.figure}</dt>
            <dd>
              {c.text}
              <span className={styles.source}>{c.source}</span>
            </dd>
          </div>
        ))}
      </dl>

      <h3 className={styles.sub}>Dentro de um sistema</h3>
      <dl className={styles.rules}>
        {IN_SYSTEMS.map((r) => (
          <div key={r.term}>
            <dt>{r.term}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

export function Fit({ index, lab }) {
  return (
    <Block id="onde-aplicar" index={index} lab={lab}>
      <dl className={styles.rules}>
        {SAYS.map((s) => (
          <div key={s.term}>
            <dt>{s.term}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
      <VerdictTable verdicts={FIT} className={styles.verdicts} />
    </Block>
  )
}

export function Cost({ index, lab, weight }) {
  return (
    <Block id="quanto-custa" index={index} lab={lab}>
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong>{c.figureKey === 'weight' ? weight : c.figure}</strong> {c.text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} lab={lab}>
      <dl className={styles.rules}>
        {NOT_THIS.map((n) => (
          <div key={n.term}>
            <dt>{n.term}</dt>
            <dd>{n.text}</dd>
          </div>
        ))}
      </dl>
      <h3 className={styles.sub}>Para ir além</h3>
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
