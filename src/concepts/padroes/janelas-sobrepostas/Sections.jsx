import { useId, useLayoutEffect, useRef, useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { CLOSING, COSTS, FIT, NOT_THIS, ORIGIN, RELATED, SAYS, TASKS, TYPES, WORLD } from './data.js'
import styles from './sections.module.css'

/* Uma seção: número, título, uma frase curta e o conteúdo. */
function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`} tabIndex={-1}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

/*
 * Um termo com balão. É um balão de verdade, do próprio navegador: fica por
 * cima de tudo, some ao clicar fora ou com Esc. A posição, presa à palavra,
 * é calculada aqui.
 */
function Term({ word, children }) {
  const id = useId()
  const button = useRef(null)
  const pop = useRef(null)
  const [pos, setPos] = useState(null)

  useLayoutEffect(() => {
    const el = pop.current
    if (!el || !('showPopover' in el)) return
    function place() {
      const r = button.current.getBoundingClientRect()
      const width = Math.min(288, window.innerWidth - 24)
      const left = Math.max(12, Math.min(r.left + r.width / 2 - width / 2, window.innerWidth - width - 12))
      setPos({ left, top: r.bottom + 12, width, arrow: r.left + r.width / 2 - left })
    }
    function onToggle(e) {
      if (e.newState === 'open') {
        place()
        window.addEventListener('scroll', place, { passive: true })
      } else {
        window.removeEventListener('scroll', place)
      }
    }
    el.addEventListener('beforetoggle', onToggle)
    return () => {
      el.removeEventListener('beforetoggle', onToggle)
      window.removeEventListener('scroll', place)
    }
  }, [])

  return (
    <>
      <button ref={button} type="button" className={styles.term} popoverTarget={id}>
        {word}
      </button>
      <span
        ref={pop}
        id={id}
        popover="auto"
        className={styles.termPop}
        style={pos ? { left: pos.left, top: pos.top, width: pos.width, '--arrow': `${pos.arrow}px` } : undefined}
      >
        {children}
      </span>
    </>
  )
}

/* "Qual janela para qual tarefa". Cada linha abre a janela que recomenda. */
export function Tasks({ index, lab }) {
  return (
    <Block
      id="qual-janela"
      index={index}
      title="Qual janela para qual tarefa"
      lede="A pergunta é sempre a mesma: a pessoa precisa parar tudo, ou só olhar um detalhe ao lado?"
    >
      <ul className={styles.tasks}>
        {TASKS.map((t) => {
          const type = TYPES.find((x) => x.id === t.type)
          return (
            <li key={t.task} className={styles.task} data-none={!type}>
              <p className={styles.taskName}>{t.task}</p>
              <p className={styles.taskAnswer}>{t.answer}</p>
              <p className={styles.taskWhy}>{t.why}</p>
              {type ? (
                <button
                  type="button"
                  className={styles.try}
                  aria-haspopup="dialog"
                  onClick={(e) => lab.openFrom(e.currentTarget, t.type, t.blocking)}
                >
                  Abrir {type.art} {type.name.toLowerCase()}
                </button>
              ) : (
                <span className={styles.noTry}>Sem janela</span>
              )}
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

/* "Como uma janela se fecha": as quatro saídas. Todas funcionam nas janelas
   desta página. */
export function HowToClose({ index }) {
  return (
    <Block
      id="como-fecha"
      index={index}
      title="Toda janela precisa de saída"
      lede="Uma janela que prende a pessoa vira armadilha. As quatro saídas abaixo funcionam em todas as janelas desta página."
    >
      <ol className={styles.exits}>
        {CLOSING.map((c) => (
          <li key={c.key} className={styles.exit}>
            <span className={styles.key} aria-hidden="true">
              {c.key}
            </span>
            <p className={styles.text}>{c.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* "Onde aplicar", com o que o padrão comunica. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Em todo site. O que muda é qual janela e com que frequência."
    >
      <div className={styles.says}>
        <p className={styles.saysBig}>{SAYS.big}</p>
        <dl className={styles.saysList}>
          <div>
            <dt>O que comunica</dt>
            <dd>{SAYS.trust}</dd>
          </div>
          <div>
            <dt>A marca aparece</dt>
            <dd>{SAYS.brand}</dd>
          </div>
        </dl>
      </div>
      <VerdictTable verdicts={FIT} className={styles.verdicts} />
    </Block>
  )
}

/* "Quanto custa". */
export function Cost({ index }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede={
        <>
          Pouco para carregar. O preço é a interrupção: cada janela que{' '}
          <Term word="bloqueia">
            Bloquear é parar a página atrás: ela escurece, não rola e não responde até a janela fechar.
          </Term>{' '}
          tira a pessoa do que ela estava fazendo.
        </>
      }
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.card}>
            <p className={styles.tag}>{c.term}</p>
            <p className={styles.figure}>{c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real". */
export function World({ index }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={styles.card}>
            <h3 className={styles.name}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "O que não é" e "Para ir além". */
export function Closing({ index }) {
  return (
    <>
      <Block id="o-que-nao-e" index={index} title="O que não é">
        <div className={styles.grid3}>
          {NOT_THIS.map((n) => (
            <article key={n.term} className={styles.card}>
              <h3 className={styles.name}>{n.term}</h3>
              <p className={styles.text}>{n.text}</p>
            </article>
          ))}
        </div>
      </Block>

      <div className={styles.beyond}>
        <h2 className={styles.subhead}>Para ir além</h2>
        <RelatedLinks items={RELATED} className={styles.related} />
      </div>
    </>
  )
}
