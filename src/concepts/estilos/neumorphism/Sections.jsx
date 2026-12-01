import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import {
  CONTRASTS,
  COSTS,
  FIT,
  FIT_MARKS,
  FIT_WORDS,
  MEASURES,
  METERS,
  MILESTONES,
  NOT_THIS,
  ORIGIN,
  PARTS,
  RELATED,
  SAYS,
  SITE_PIECES,
  TUTORIAL,
} from './data.js'
import Block from './parts/Block.jsx'
import Choices from './parts/Choices.jsx'
import neu from './parts/neu.module.css'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }
const ratio = (n) => `${n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}:1`

/* 1. "Uma superfície, duas sombras": as quatro partes, cada uma com a peça
   desenhada só com aquela parte. Todas seguem a luz da abertura. */
export function Parts({ index }) {
  return (
    <Block
      id="o-que-e"
      index={index}
      title="Uma superfície, duas sombras"
      lede="Toda peça desta página é da cor do fundo. Quem desenha cada uma são duas sombras, e a luz que decide para onde elas caem é a do botão giratório lá em cima."
    >
      <div className={styles.parts}>
        {PARTS.map((p) => (
          <article key={p.id} className={`${neu.raised} ${styles.part}`}>
            <div className={styles.specimen} data-part={p.id} aria-hidden="true">
              <span />
              {p.id === 'lados' && <span data-sunk />}
            </div>
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.text}>{p.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* 2. "O preço é o contraste": as réguas medem esta página, ao vivo. */
export function Contrast({ index, lab }) {
  const values = MEASURES[lab.surface][lab.contrast]
  // Sem relevo e sem contorno, nada separa o botão do fundo: 1:1.
  const flat = lab.depth === 0 && lab.contrast !== 'acessivel'

  return (
    <Block
      id="contraste"
      index={index}
      title="O preço é o contraste"
      lede="As regras de acessibilidade pedem 4,5 para 1 entre o texto e o fundo, e 3 para 1 no contorno do que se clica. As réguas medem esta página agora."
    >
      <div className={styles.contrast}>
        <div className={styles.meters}>
          {METERS.map((m) => {
            const value = m.id === 'contorno' && flat ? 1 : values[m.id]
            const pass = value >= m.min
            return (
              <div key={m.id} className={styles.meter}>
                <p className={styles.meterHead}>
                  <span className={styles.meterName}>{m.name}</span>
                  <span className={styles.meterValue}>{ratio(value)}</span>
                  <span className={styles.meterVerdict} data-pass={pass}>
                    <span aria-hidden="true">{pass ? '●' : '✕'}</span> {pass ? 'passa' : 'reprova'}
                  </span>
                </p>
                <div className={styles.track} aria-hidden="true">
                  <span className={styles.fill} style={{ '--v': Math.min(value, 12) / 12 }} />
                  <span className={styles.min} style={{ '--v': m.min / 12 }}>
                    <span>mínimo {ratio(m.min)}</span>
                  </span>
                </div>
              </div>
            )
          })}

          <Choices
            name="nm-contraste-2"
            legend="Troque o contraste da página"
            options={CONTRASTS.map(({ id, name }) => ({ id, name }))}
            value={lab.contrast}
            onChange={lab.setContrast}
            className={styles.choices}
            legendClassName={styles.choicesLegend}
          />
        </div>

        <div className={`${neu.sunk} ${styles.measured}`}>
          <h3 className={styles.label}>Medido por nós</h3>
          <p className={styles.text}>A paleta cinza-azulada mais copiada dos tutoriais, com as duas sombras de sempre:</p>
          <dl className={styles.ratios}>
            {TUTORIAL.map((t) => (
              <div key={t.what}>
                <dt>{t.what}</dt>
                <dd>{t.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.text}>
            Em 2020, Michał Malewicz, o designer que espalhou o estilo, estimava que 80% dos conceitos publicados no
            Dribbble não passavam nessas regras.
          </p>
        </div>
      </div>
    </Block>
  )
}

/* 3. "Num site de verdade": cada parte de um site, se entra, e onde está
   nesta página. Um painel só, com sulcos entre as linhas. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="O relevo entra onde a pessoa toca e sai de onde ela lê. Hoje ele vive mais em aparelhos do que em sites inteiros."
    >
      <ul className={`${neu.raised} ${styles.rows}`}>
        {SITE_PIECES.map((p) => (
          <li key={p.name} className={styles.siteRow}>
            <div>
              <p className={styles.fit} data-fit={p.fit}>
                <span aria-hidden="true">{FIT_MARKS[p.fit]}</span> {FIT_WORDS[p.fit]}
              </p>
              <h3 className={styles.name}>{p.name}</h3>
            </div>
            <p className={styles.text}>{p.how}</p>
            <p className={styles.here}>
              <span>Nesta página</span>
              {p.here}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* 4. "O que comunica e onde aplicar". */
export function Fit({ index }) {
  return (
    <Block id="onde-aplicar" index={index} title="O que comunica e onde aplicar">
      <div className={styles.says}>
        <p className={styles.saysBig}>{SAYS.passa}</p>
        <dl className={styles.saysList}>
          <div>
            <dt>Combina com</dt>
            <dd>{SAYS.combina}</dd>
          </div>
          <div>
            <dt>Não combina com</dt>
            <dd>{SAYS.naoCombina}</dd>
          </div>
        </dl>
      </div>

      <ul className={styles.verdicts}>
        {FIT.map((f) => (
          <li key={f.id} className={`${neu.sunk} ${styles.verdict}`}>
            <h3 className={styles.name}>{SITE_TYPES.find((t) => t.id === f.id).label}</h3>
            <p className={styles.fit} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span> {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* 5. "Quanto custa": quatro números gravados numa régua só. */
export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Fazer é barato. Caro é deixar legível sem perder o efeito."
    >
      <div className={`${neu.raised} ${styles.costs}`}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.cost}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* 6. "De onde veio", com o que não é e para ir além. */
export function Origin({ index }) {
  return (
    <Block id="de-onde-veio" index={index} title="De onde veio" lede={ORIGIN}>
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
        <div className={`${neu.sunk} ${styles.related}`}>
          <h3 className={styles.subhead}>Para ir além</h3>
          <RelatedLinks items={RELATED} />
        </div>
      </div>
    </Block>
  )
}
