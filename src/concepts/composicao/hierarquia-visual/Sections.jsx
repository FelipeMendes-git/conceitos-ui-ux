import { useEffect, useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { COSTS, DEMOS, LEVELS, RELATED, RESEARCH, SAYS, SITES, STEPS, TOOLS, VERDICTS } from './data.js'
import { look } from './hierarchy.js'
import styles from './styles.module.css'

/*
 * Um bloco da página. "data-hv-grupo" delimita uma ordem do olhar: cada bloco
 * tem o seu 1, 2 e 3.
 *
 * titleRole diz o papel do título:
 *   'lead'   ele é o número 1 do bloco e leva a tangerina
 *   'second' o número 1 é algo dentro do bloco, e o título vem depois dele
 *   'quiet'  ele só dá o assunto; os três níveis estão no conteúdo
 */
const TITLE_ROLES = {
  lead: { className: `${styles.title} ${styles.slab}`, mark: look(1) },
  second: { className: styles.title, mark: look(2) },
  quiet: { className: styles.quietTitle, mark: {} },
}

function Block({ id, title, titleRole = 'second', deep = false, intro, children }) {
  const { className, mark } = TITLE_ROLES[titleRole]
  return (
    <section className={`${styles.block} ${deep ? styles.deep : ''}`} data-hv-grupo={id} aria-labelledby={`hv-${id}`}>
      <div className={styles.wrap}>
        <h2 id={`hv-${id}`} className={className} {...mark}>
          {title}
        </h2>
        {intro && <p className={styles.intro}>{intro}</p>}
        {children}
      </div>
    </section>
  )
}

// Nas listas em que o primeiro item é o número 1 e o título do bloco é o 2,
// o segundo item é o 3 e os demais ficam sem marca.
const listMark = (i) => (i === 0 ? look(1) : i === 1 ? look(3) : {})

/* A abertura, logo abaixo do nome da tela. */
export function Opening() {
  return (
    <div className={styles.opening} data-hv-grupo="abertura">
      <div className={styles.wrap}>
        <p className={styles.lede} {...look(2)}>
          Tamanho, peso, cor e posição dizem ao olho o que ver primeiro, o que vem depois e o que pode esperar.
        </p>
        <p className={styles.note} {...look(3)}>
          Esta página usa as quatro o tempo todo, e a tangerina só marca o número 1 de cada bloco. Na barra aqui
          embaixo, desligue uma e veja a ordem se desfazer, menu incluído.
        </p>
      </div>
    </div>
  )
}

/* Os quatro quadros: em cada um, só uma ferramenta diferencia os três textos. */
export function Tools() {
  return (
    <Block
      id="ferramentas"
      title="As quatro ferramentas"
      intro="Em cada quadro só uma trabalha. As outras três estão empatadas."
    >
      <div className={styles.demos}>
        {DEMOS.map(({ tool, lines }) => {
          // Nível 1, 2 ou 3 na ferramenta do quadro; empate nas demais.
          const mark = (level) => look(...TOOLS.map((t) => (t.id === tool ? level : 2)))
          return (
            <div key={tool} className={styles.demo} data-demo={tool} data-hv-grupo={`quadro-${tool}`}>
              <h3 {...mark(1)}>{lines[0]}</h3>
              <p {...mark(2)}>{lines[1]}</p>
              <p {...mark(3)}>{lines[2]}</p>
            </div>
          )
        })}
      </div>
    </Block>
  )
}

/* Três níveis, escritos nos três níveis. */
export function Levels() {
  return (
    <Block id="niveis" title="Quantos níveis cabem? Três." titleRole="quiet">
      <ol className={styles.levels}>
        {LEVELS.map((level, i) => (
          <li key={level.name} data-level={i + 1}>
            <h3 {...look(i + 1)}>{level.name}</h3>
            <p>{level.text}</p>
          </li>
        ))}
      </ol>
      <p className={styles.source}>
        A Nielsen Norman Group recomenda até três tamanhos e, no máximo, dois elementos grandes.
      </p>
      <h3 className={styles.sub}>Para montar a ordem</h3>
      <ol className={styles.steps}>
        {STEPS.map((step) => (
          <li key={step.when}>
            <strong>{step.when}</strong> {step.text}
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* O teste do olho apertado. Aqui o número 1 é o botão. */
export function Squint({ lab }) {
  return (
    <Block id="olho" title="O teste do olho apertado" deep>
      <div className={styles.squint}>
        <p className={styles.body} {...look(3)}>
          Aperte os olhos até o texto virar mancha. A mancha mais forte tem de ser a coisa mais importante da página.
        </p>
        <button type="button" className={`${styles.action} ${styles.slab}`} onClick={lab.toggleSquint} {...look(1)}>
          {lab.squint ? 'Voltar ao foco' : 'Desfocar por 5 segundos'}
        </button>
        <p className={styles.body}>
          Sobraram várias manchas iguais? Falta um número 1. A mais forte é um enfeite? Ele está tomando o lugar do que
          importa.
        </p>
      </div>
    </Block>
  )
}

export function Research() {
  return (
    <Block
      id="pesquisa"
      title="O que a pesquisa viu"
      intro="Em 2006, a Nielsen Norman Group acompanhou o olhar de 232 pessoas e viu que elas varrem a página em vez de ler tudo. De lá para cá:"
    >
      <ul className={styles.research}>
        {RESEARCH.map((item, i) => (
          <li key={item.figure}>
            <h3 className={i ? styles.sub : `${styles.figure} ${styles.slab}`} {...(i ? {} : look(1))}>
              {item.figure}
            </h3>
            <p className={styles.body} {...(i ? {} : look(3))}>
              {item.text}
            </p>
            <p className={styles.source}>{item.source}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

const ratio = (title, body) => `${(title / body).toFixed(1).replace('.', ',')}×`

/*
 * Sites medidos. Cada "Aa" aparece no tamanho real do site; a última linha é
 * esta página, medida de novo a cada mudança do laboratório.
 */
export function World({ lab }) {
  const [mine, setMine] = useState({ title: 1, body: 1 })

  useEffect(() => {
    const sizeOf = (selector) => parseFloat(getComputedStyle(document.querySelector(selector)).fontSize)
    const read = () => setMine({ title: sizeOf('main header h1'), body: sizeOf('[data-hv-corpo]') })
    read()
    window.addEventListener('resize', read)
    return () => window.removeEventListener('resize', read)
  }, [lab.off, lab.shout])

  const rows = [
    ...SITES,
    { name: 'Esta página', ...mine, text: 'Medida agora, nesta janela. Desligue o tamanho e veja o número cair.', live: true },
  ]

  return (
    <Block
      id="mundo"
      title="Em sites de verdade"
      intro="Quantas vezes o título é maior que o texto, medido em 2 de dezembro de 2026 numa janela de notebook."
    >
      <ul className={styles.sites}>
        {rows.map((site, i) => (
          <li key={site.name}>
            <p className={i ? styles.ratio : `${styles.ratio} ${styles.slab}`} {...listMark(i)}>
              {ratio(site.title, site.body)}
            </p>
            <span
              className={styles.specimen}
              aria-hidden="true"
              style={{ '--title': `${Math.min(site.title, 128)}px`, '--body': `${site.body}px` }}
            >
              <span>A</span>
              <span>a</span>
            </span>
            <div>
              <h3 className={styles.small}>{site.name}</h3>
              <p className={styles.body} data-hv-corpo={site.live ? '' : undefined}>
                {site.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Says() {
  return (
    <Block id="comunica" title="O que cada ordem comunica" titleRole="quiet">
      <ul className={styles.says}>
        {SAYS.map((item, i) => (
          <li key={item.name}>
            <h3 className={i ? styles.sub : `${styles.title} ${styles.slab}`} {...look(i + 1)}>
              {item.name}
            </h3>
            <p className={styles.body}>{item.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Fit() {
  return (
    <Block id="onde" title="Onde funciona" titleRole="lead">
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Block>
  )
}

export function Cost() {
  return (
    <Block id="custo" title="Quanto custa">
      <ul className={styles.costs}>
        {COSTS.map((item, i) => (
          <li key={item.name}>
            <h3 className={i ? styles.sub : `${styles.sub} ${styles.slab}`} {...listMark(i)}>
              {item.name}
            </h3>
            <p className={styles.body}>{item.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Closing() {
  return (
    <Block id="alem" title="Para ir além" titleRole="lead">
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
