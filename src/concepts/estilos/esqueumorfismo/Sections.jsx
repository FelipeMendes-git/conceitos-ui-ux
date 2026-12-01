import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import {
  COSTS,
  FIT,
  FIT_MARKS,
  FIT_WORDS,
  MILESTONES,
  NOT_THIS,
  ORIGIN,
  PARTS,
  RELATED,
  RELICS,
  SAYS,
  SITE_PIECES,
} from './data.js'
import Relic from './parts/Relic.jsx'
import Sheet from './parts/Sheet.jsx'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* 1. O que faz uma tela parecer objeto: os quatro ingredientes, cada um com
   uma janelinha para a peça desta página que o usa. As janelas seguem a
   chave da abertura: no Plano, ficam todas lisas. */
export function Anatomy({ index }) {
  return (
    <Sheet
      id="o-que-e"
      index={index}
      title="O que faz uma tela parecer objeto"
      lede="Quatro ingredientes. Com os quatro, a tela vira coisa; sem nenhum, sobra a página na posição Plano."
    >
      <ul className={styles.parts}>
        {PARTS.map((p) => (
          <li key={p.id} className={styles.part}>
            <div className={styles.specimen} data-part={p.id} aria-hidden="true">
              <span />
            </div>
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.text}>{p.text}</p>
            <p className={styles.here}>
              <span>Nesta página: </span>
              {p.here}
            </p>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}

/* 2. O objeto ensina o uso: por que o estilo existiu, e os ícones que
   sobreviveram aos objetos. */
export function Signals({ index }) {
  return (
    <Sheet
      id="ensina-o-uso"
      index={index}
      title="O objeto ensina o uso"
      lede="Em 2007 ninguém tinha usado uma tela de toque. Um botão que parecia botão dispensava o manual."
    >
      <div className={styles.signals}>
        <div className={styles.signalsText}>
          <p className={styles.text}>
            Quando o plano tomou conta, os sinais de clique foram junto. A Nielsen Norman Group acompanhou o olhar de
            pessoas usando sites planos: botão e link sem sinal pedem mais esforço e mais cliques de tentativa. Num
            estudo antigo que eles citam, trocar botões planos por botões em relevo multiplicou os cliques por cinco.
          </p>
          <p className={styles.text}>
            Ponha a chave da abertura no Plano e procure o que se aperta nesta página: ainda dá para achar, mas pela
            cor e pela posição, não pela forma.
          </p>
        </div>

        <div className={styles.relics}>
          <h3 className={styles.subhead}>Os objetos sumiram; os desenhos ficaram</h3>
          <ul className={styles.relicList}>
            {RELICS.map((r) => (
              <li key={r.id} className={styles.relic}>
                <Relic id={r.id} />
                <p className={styles.text}>
                  <strong>{r.name}</strong> {r.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Sheet>
  )
}

/* 3. Num site, hoje: cada parte de um site, se entra, e onde está nesta
   página. As linhas são a pauta azul da ficha. */
export function Site({ index }) {
  return (
    <Sheet
      id="num-site"
      index={index}
      title="Num site, hoje"
      lede="A volta é em dose pequena: base lisa, objeto no que se aperta e nos ícones. É a posição Só o toque, lá em cima."
    >
      <ul className={styles.rows}>
        {SITE_PIECES.map((p) => (
          <li key={p.name} className={styles.row}>
            <div>
              <p className={styles.fit} data-fit={p.fit}>
                <span aria-hidden="true">{FIT_MARKS[p.fit]}</span> {FIT_WORDS[p.fit]}
              </p>
              <h3 className={styles.name}>{p.name}</h3>
            </div>
            <p className={styles.text}>{p.how}</p>
            <p className={styles.here}>
              <span>Nesta página: </span>
              {p.here}
            </p>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}

/* 4. O que comunica e onde aplicar. */
export function Fit({ index }) {
  return (
    <Sheet id="onde-aplicar" index={index} title="O que comunica e onde aplicar" lede={SAYS.passa}>
      <dl className={styles.says}>
        <div>
          <dt>Combina com</dt>
          <dd>{SAYS.combina}</dd>
        </div>
        <div>
          <dt>Não combina com</dt>
          <dd>{SAYS.naoCombina}</dd>
        </div>
      </dl>

      <ul className={styles.verdicts}>
        {FIT.map((f) => (
          <li key={f.id} className={styles.verdict}>
            <h3 className={styles.name}>{SITE_TYPES.find((t) => t.id === f.id).label}</h3>
            <p className={styles.fit} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span> {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}

/* 5. Quanto custa: cada número batido com carimbo na ficha. */
export function Cost({ index, weight }) {
  return (
    <Sheet
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Fazer um objeto convincente dá trabalho. Caro mesmo é mantê-lo atual."
    >
      <div className={styles.costs}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.cost}>
            <h3 className={styles.name}>{c.term}</h3>
            <p className={styles.stamp}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Sheet>
  )
}

/* 6. De onde veio, com o que não é e para ir além. */
export function Origin({ index }) {
  return (
    <Sheet id="de-onde-veio" index={index} title="De onde veio" lede={ORIGIN}>
      <ol className={styles.timeline}>
        {MILESTONES.map((m) => (
          <li key={m.text} className={styles.milestone}>
            <span className={styles.year}>{m.year}</span>
            <p className={styles.text}>{m.text}</p>
          </li>
        ))}
      </ol>

      <div className={styles.closing}>
        <div>
          <h3 className={styles.subhead}>O que não é</h3>
          <ul className={styles.nots}>
            {NOT_THIS.map((n) => (
              <li key={n.term}>
                <p className={styles.name}>{n.term}</p>
                <p className={styles.text}>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={styles.subhead}>Para ir além</h3>
          <RelatedLinks items={RELATED} className={styles.related} />
        </div>
      </div>
    </Sheet>
  )
}
