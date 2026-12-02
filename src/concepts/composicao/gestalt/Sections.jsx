import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { COSTS, FOOTERS, PRINCIPLES, RELATED, SAYS, STEPS, VERDICTS } from './data.js'
import styles from './styles.module.css'

/*
 * Um bloco. "tone" é a região em que ele mora: 'open' (direto no fundo),
 * 'foam' (painel claro) ou 'wine' (faixa escura de ponta a ponta).
 */
function Block({ id, title, tone = 'open', intro, children }) {
  return (
    <section className={styles.block} data-ge-bloco data-tone={tone} aria-labelledby={`ge-${id}`}>
      <div className={styles.wrap}>
        <h2 id={`ge-${id}`} className={styles.title}>
          {title}
        </h2>
        {intro && <p className={styles.intro}>{intro}</p>}
        {children}
      </div>
    </section>
  )
}

/* A abertura, logo abaixo do nome da tela. */
export function Opening() {
  return (
    <div className={styles.opening} data-ge-bloco>
      <div className={styles.wrap}>
        <p className={styles.lede}>O olho junta as coisas antes de você ler.</p>
        <p className={styles.note}>
          O título aí em cima está cortado, e você o leu inteiro. Isso é Gestalt: a mente prefere grupos e formas
          completas a pedaços soltos. Um site bem desenhado aproveita esse hábito para se explicar sozinho.
        </p>
        <p className={styles.note}>
          Seis princípios seguram esta página, menu incluído. No canto da janela, desligue tudo e veja as mesmas
          palavras virarem uma massa.
        </p>
      </div>
    </div>
  )
}

/* Uma frase escrita sobre uma curva. Com a continuidade desligada, a curva se parte. */
const CURVE = 'M-60 205 C 150 -10, 330 30, 500 140 S 830 270, 1060 40'
// A mesma curva, com as pontas continuadas até as beiradas de um monitor largo.
const CURVE_DRAWN = `M-1400 100 C -1100 100, -900 60, -640 200 S -186 334, -60 205 ${CURVE.slice(8)} C 1130 -30, 1250 -20, 1400 60 S 2100 200, 2400 100`
const BROKEN = 'M-60 205 L 190 170 M 215 60 L 430 100 M 455 225 L 660 190 M 700 70 L 870 45 M 890 200 L 1060 235'

function Curve({ broken }) {
  const d = broken ? BROKEN : CURVE
  return (
    <>
      <p className={styles.curveText}>O olho segue a linha até o fim.</p>
      <svg className={styles.curve} data-ge-curva viewBox="0 0 1000 270" aria-hidden="true">
        <path d={broken ? BROKEN : CURVE_DRAWN} />
        <path id="ge-curva" className={styles.rail} d={d} />
        <text dy="19">
          <textPath href="#ge-curva" startOffset="9%">
            O olho segue a linha até o fim.
          </textPath>
        </text>
      </svg>
    </>
  )
}

/* A frase grande de cada princípio. Ela é o próprio princípio agindo. */
const PHRASES = {
  proximidade: () => (
    <div className={`${styles.phrase} ${styles.near}`}>
      <p>
        <span>Estas três linhas </span>
        <span>estão juntas e </span>
        <span>formam um grupo. </span>
      </p>
      <p>
        <span>Estas ficaram </span>
        <span>longe e formam </span>
        <span>outro. </span>
      </p>
    </div>
  ),
  semelhanca: () => (
    <p className={`${styles.phrase} ${styles.alike}`}>
      Este texto <b>tem</b> uma cor só? Não: <b>outra</b> aparece aqui e ali. A <b>frase</b> em coral estava{' '}
      <b>dentro</b> o tempo todo.
    </p>
  ),
  continuidade: ({ lab }) => <Curve broken={lab.off.includes('continuidade') && !lab.mass} />,
  fechamento: () => <p className={`${styles.phrase} ${styles.half}`}>Metade sumiu e você leu.</p>,
  figura: () => (
    <p className={`${styles.phrase} ${styles.flip}`}>
      <span>A cor que aqui é letra ali vira fundo.</span>
    </p>
  ),
  regiao: () => (
    <p className={`${styles.phrase} ${styles.inside}`}>
      Uma caixa <span>junta o que está dentro</span> e deixa o resto de fora.
    </p>
  ),
}

export function Principles({ lab }) {
  return (
    <div className={styles.principles}>
      {PRINCIPLES.map((p) => {
        const Phrase = PHRASES[p.id]
        return (
          <section
            key={p.id}
            className={styles.principle}
            data-ge-bloco
            data-principle={p.id}
            aria-labelledby={`ge-${p.id}`}
          >
            <div className={styles.wrap}>
              <Phrase lab={lab} />
              <div className={styles.rule}>
                <h2 id={`ge-${p.id}`}>{p.name}</h2>
                <p>{p.use}</p>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}

/* Quando dois princípios discordam. */
export function Duels() {
  return (
    <Block
      id="duelos"
      title="Quando dois brigam"
      tone="foam"
      intro="Para a Nielsen Norman Group, a distância pode vencer a cor, e a caixa pode vencer as duas."
    >
      <div className={styles.duels}>
        <div>
          <h3 className={styles.duel} data-duel="perto">
            <span>
              Perto <i>ganha</i>
            </span>{' '}
            <span>
              <i>de</i> parecido
            </span>
          </h3>
          <p>As cores são iguais dos dois lados. Você separou pela distância.</p>
        </div>
        <div>
          <h3 className={styles.duel} data-duel="caixa">
            Caixa ga<span>nha de perto</span>
          </h3>
          <p>As letras continuam juntas, mas a caixa partiu a palavra ao meio.</p>
        </div>
      </div>
      <h3 className={styles.stepsTitle}>Para agrupar uma página, nesta ordem</h3>
      <ol className={styles.steps}>
        {STEPS.map((step) => (
          <li key={step.name}>
            <h4>{step.name}</h4>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* Rodapés medidos: cada traço é um link, cada molho de traços é um grupo. */
export function World() {
  return (
    <Block
      id="mundo"
      title="Em rodapés de verdade"
      intro="Ninguém lê 87 links, mas sete grupos dá para olhar. Cada traço é um link, contado em 2 de dezembro de 2026 numa janela de notebook."
    >
      <ul className={styles.footers}>
        {FOOTERS.map((site) => (
          <li key={site.name}>
            <h3>{site.name}</h3>
            <p className={styles.count}>
              {site.groups.reduce((a, b) => a + b)} links, {site.groups.length} grupos
            </p>
            <span className={styles.ticks} data-ge-traco aria-hidden="true">
              {site.groups.map((n, i) => (
                <span key={i} style={{ '--n': n }} />
              ))}
            </span>
            <p className={styles.measure}>{site.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Says() {
  return (
    <Block id="comunica" title="O que comunica" tone="wine">
      <ul className={styles.says}>
        {SAYS.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Fit() {
  return (
    <Block id="onde" title="Onde funciona" tone="foam">
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Block>
  )
}

export function Cost() {
  return (
    <Block id="custo" title="Quanto custa">
      <ul className={styles.costs}>
        {COSTS.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Closing() {
  return (
    <Block
      id="alem"
      title="Para ir além"
      tone="foam"
      intro="Os princípios vêm da psicologia alemã: Max Wertheimer publicou um estudo fundador em 1923. A região comum só entrou na lista em 1992, com Stephen Palmer."
    >
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
