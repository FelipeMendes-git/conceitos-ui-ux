import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { ROLES, TONES, contrast, families, tone } from './color.js'
import {
  COSTS,
  FAMILIES,
  FIT,
  LAYERS,
  MEASURED,
  MILESTONES,
  NOT_THIS,
  ORIGIN,
  PIECES,
  RELATED,
  SAYS,
} from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }
const ratio = (n) => `${n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}:1`

/* 1. "Uma cor vira a página inteira": as famílias de tons que saem da cor
   de origem, com os tons que esta página usa agora marcados, e o contraste
   medido ao vivo. */
export function Palette({ index, lab }) {
  const fam = families(lab.hue, lab.era)
  const dark = lab.theme === 'escuro'
  const used = (family) =>
    new Set(Object.values(ROLES).filter(([f]) => f === family || (family === 'neutral' && f === 'variant')).map((r) => r[dark ? 2 : 1]))
  const c = lab.colors
  const checks = [
    { name: 'Texto do botão sobre o botão', value: contrast(c['on-primary'], c.primary) },
    { name: 'Texto sobre o fundo', value: contrast(c['on-surface'], c.surface) },
    { name: 'Texto de apoio sobre um painel', value: contrast(c['on-surface-variant'], c['surface-container']) },
  ]

  return (
    <Block
      id="uma-cor"
      index={index}
      era={lab.era}
      title="Uma cor vira a página inteira"
      lede="Tudo o que tem cor aqui saiu da cor de origem lá de cima. O sistema tira dela quatro famílias de tons, de 0 (preto) a 100 (branco), e dá a cada peça um tom fixo."
    >
      <div className={styles.palette}>
        <div className={styles.families}>
          {FAMILIES.map((f) => {
            const marks = used(f.id)
            return (
              <div key={f.id} className={styles.family}>
                <p className={styles.familyName}>
                  {f.name} <span>{f.use}</span>
                </p>
                <ol className={styles.tones} aria-label={`Tons da família ${f.name.toLowerCase()}`}>
                  {TONES.map((t) => (
                    <li
                      key={t}
                      className={styles.tone}
                      data-used={marks.has(t)}
                      style={{
                        background: tone(t, fam[f.id].chroma, fam[f.id].hue),
                        color: t < 50 ? '#fff' : '#000',
                      }}
                    >
                      <span>{t}</span>
                      {marks.has(t) && <span className="sr-only"> (em uso nesta página)</span>}
                    </li>
                  ))}
                </ol>
              </div>
            )
          })}
          <p className={styles.legendNote}>
            <span className={styles.dot} aria-hidden="true" /> tons em uso nesta página agora
          </p>
        </div>

        <div className={styles.checks}>
          <h3 className={styles.label}>Contraste garantido</h3>
          <p className={styles.text}>
            Os papéis ficam a uma distância fixa de tons. Troque a cor de origem: o contraste muda pouco e não cai abaixo
            do mínimo de 4,5:1.
          </p>
          <ul className={styles.checkList}>
            {checks.map((k) => (
              <li key={k.name}>
                <span>{k.name}</span>
                <strong>{ratio(k.value)}</strong>
              </li>
            ))}
          </ul>
          {lab.era === '2014' && (
            <p className={styles.note}>
              Em 2014 não havia famílias: a cor vinha de uma tabela fixa, escolhida à mão, e o cinza era cinza.
            </p>
          )}
        </div>
      </div>
    </Block>
  )
}

/* 2. "A altura virou tom": as cinco camadas de superfície, cada uma com a
   peça desta página que a usa. Em 2014, a altura volta a ser sombra. */
export function Layers({ index, lab }) {
  const dark = lab.theme === 'escuro'
  const old = lab.era === '2014'

  return (
    <Block
      id="altura"
      index={index}
      era={lab.era}
      title="A altura virou tom"
      lede="O Material nasceu como folhas empilhadas. Em 2014, a sombra dizia o que estava por cima. Desde 2021, quem diz é o tom: cada camada é um pouco mais escura no claro, um pouco mais clara no escuro."
    >
      <div className={styles.layersWrap}>
        <ol className={styles.layers}>
          {LAYERS.map((l, i) => (
            <li
              key={l.role}
              className={styles.layer}
              style={{
                '--i': i,
                background: old ? (i === 0 ? 'var(--md-surface)' : 'var(--md-surface-lowest)') : `var(--md-${l.role})`,
                boxShadow: old && i > 0 ? `var(--md-shadow-${Math.min(3, i)})` : 'none',
              }}
            >
              <p className={styles.layerName}>{l.name}</p>
              <p className={styles.layerHere}>{l.here}</p>
              <p className={styles.layerValue}>
                {old ? (i === 0 ? 'sem sombra' : `sombra de altura ${l.shadow}`) : `tom ${ROLES[l.role][dark ? 2 : 1]}`}
              </p>
            </li>
          ))}
        </ol>

        <div className={styles.measured}>
          <h3 className={styles.label}>Medido por nós</h3>
          <dl className={styles.measures}>
            {MEASURED.map((m) => (
              <div key={m.site}>
                <dt>{m.site}</dt>
                <dd>
                  <strong>{m.value}</strong> {m.what}
                </dd>
              </div>
            ))}
          </dl>
          <p className={styles.text}>Primeira tela, em 1º de dezembro de 2026. No próprio Google, a sombra quase sumiu.</p>
        </div>
      </div>
    </Block>
  )
}

/* 3. "As peças de um site": o kit, com a forma de cada peça e onde ela está
   nesta página. */
export function Pieces({ index, era }) {
  return (
    <Block
      id="pecas"
      index={index}
      era={era}
      title="Um kit de peças com regras"
      lede="Material não é só um visual. É um conjunto de peças com nome, forma e uso definidos. Todas estas estão nesta página."
    >
      <ul className={styles.pieces}>
        {PIECES.map((p) => (
          <li key={p.name} className={styles.piece}>
            <span
              className={styles.corner}
              style={{ '--r': p.corner === 'full' ? '999px' : `${p.corner}px` }}
              aria-hidden="true"
            />
            <div className={styles.pieceText}>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.text}>{p.how}</p>
              <p className={styles.here}>
                <span>Nesta página</span> {p.here}
              </p>
            </div>
            <p className={styles.cornerName}>
              Canto: {p.cornerName}
              {p.corner !== 'full' && `, ${p.corner}`}
            </p>
          </li>
        ))}
      </ul>

      <div className={styles.expressive}>
        <p className={styles.expressiveLead}>
          Em 2025, o Material Expressivo trouxe 35 formas, peças que mudam de forma ao toque e movimento com mola. Na
          versão 2025, aperte um botão desta página: ele se achata e volta.
        </p>
        <dl className={styles.research}>
          <div>
            <dt>estudos do Google</dt>
            <dd>46</dd>
          </div>
          <div>
            <dt>pessoas testaram</dt>
            <dd>18 mil</dd>
          </div>
          <div>
            <dt>mais rápido para achar o principal</dt>
            <dd>até 4×</dd>
          </div>
        </dl>
      </div>
    </Block>
  )
}

/* 4. "O que comunica e onde aplicar". Os vereditos vão em selos. */
export function Fit({ index, era }) {
  return (
    <Block id="onde-aplicar" index={index} era={era} title="O que comunica e onde aplicar">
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
          <li key={f.id} className={styles.verdict}>
            <h3 className={styles.name}>{SITE_TYPES.find((t) => t.id === f.id).label}</h3>
            <p className={styles.chip} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span> {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* 5. "Quanto custa": quatro números em cartões. */
export function Cost({ index, era, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      era={era}
      title="Quanto custa"
      lede="É o estilo mais barato de produzir. O preço é parecer de outra empresa."
    >
      <div className={styles.costs}>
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
export function Origin({ index, era }) {
  return (
    <Block id="de-onde-veio" index={index} era={era} title="De onde veio" lede={ORIGIN}>
      <ol className={styles.timeline}>
        {MILESTONES.map((m) => (
          <li key={m.year} className={styles.milestone}>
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
        <div className={styles.related}>
          <h3 className={styles.subhead}>Para ir além</h3>
          <RelatedLinks items={RELATED} />
        </div>
      </div>
    </Block>
  )
}
