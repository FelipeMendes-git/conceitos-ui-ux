import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, HISTORY, NOT_THIS, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import Tile, { tile } from './parts/Tile.jsx'
import ui from './parts/ui.module.css'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }
// A medida de cada tipo de site em "Onde aplicar", na ordem da lista.
const FIT_SIZES = ['block', 'half', 'half', 'sq', 'sq', 'sq']

/* A dose como uma marmita de três compartimentos: cheios, dois ou nenhum. */
function Dose({ dose }) {
  const filled = { cheia: 3, meia: 2, sem: 0 }[dose]
  return (
    <p className={styles.dose}>
      <span className={styles.doseBoxes} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} data-filled={i < filled} />
        ))}
      </span>
      {DOSES[dose]}
    </p>
  )
}

/* "Num site de verdade": cada parte de um site, com a dose e onde ela está
   nesta página. A lista de recursos, onde o bento rende mais, é a âncora. */
export function Site({ index, total }) {
  const sizes = { abertura: 'sq', recursos: 'block', painel: 'half', links: 'half' }
  return (
    <Block
      id="num-site"
      index={index}
      total={total}
      title="Num site de verdade"
      lede="Quase nenhum site é bento do começo ao fim. Ele entra nos blocos que resumem, e sai onde a pessoa lê ou preenche."
    >
      {SITE_PIECES.map((p) => (
        <Tile key={p.id} as="article" size={sizes[p.id] ?? 'sq'} anchor={p.anchor} className={styles.part}>
          <Dose dose={p.dose} />
          <h3 className={tile.name}>{p.name}</h3>
          <p className={tile.text}>{p.how}</p>
          <p className={`${styles.here} ${tile.push}`}>
            <span className={tile.label}>Nesta página</span>
            {p.here}
          </p>
        </Tile>
      ))}
    </Block>
  )
}

/* "O que comunica". */
export function Says({ index, total }) {
  const entry = (s, size, extra = {}) => (
    <Tile size={size} {...extra}>
      <p className={tile.label}>{s.term}</p>
      <p className={extra.anchor ? `${tile.big} ${tile.push}` : tile.text}>{s.text}</p>
    </Tile>
  )
  return (
    <Block id="o-que-comunica" index={index} total={total} title="O que comunica">
      {entry(SAYS.combina, 'sq', { tone: 'soft' })}
      {entry(SAYS.passa, 'block', { anchor: true })}
      {entry(SAYS.diz, 'half')}
      {entry(SAYS.naoCombina, 'half')}
    </Block>
  )
}

/* "Onde aplicar": os seis tipos de site. Landing page, o melhor uso, é a
   âncora. */
export function Fit({ index, total }) {
  const order = ['landing', 'dashboard', 'portfolio', 'ecommerce', 'app', 'blog']
  return (
    <Block
      id="onde-aplicar"
      index={index}
      total={total}
      title="Onde aplicar"
      lede="Onde há muitas coisas para mostrar ao mesmo tempo. Onde a pessoa lê ou segue passos, ele sai de cena."
    >
      <Tile size="sq" tone="soft" className={styles.legend}>
        <p className={tile.label}>Como ler</p>
        <ul>
          {['ok', 'warn', 'avoid'].map((v) => (
            <li key={v} data-verdict={v}>
              <span className={styles.mark} aria-hidden="true">
                {MARKS[v]}
              </span>
              {VERDICTS[v]}
            </li>
          ))}
        </ul>
      </Tile>
      {order.map((id, i) => {
        const type = SITE_TYPES.find((t) => t.id === id)
        const v = FIT[id]
        return (
          <Tile key={id} as="article" size={FIT_SIZES[i]} anchor={i === 0}>
            <h3 className={tile.name}>{type.label}</h3>
            <p className={styles.verdict} data-verdict={v.verdict}>
              <span className={styles.mark} aria-hidden="true">
                {MARKS[v.verdict]}
              </span>
              {VERDICTS[v.verdict]}
            </p>
            <p className={`${tile.text} ${tile.push}`}>{v.why}</p>
          </Tile>
        )
      })}
    </Block>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, total, weight }) {
  const entry = (c, size, extra = {}) => (
    <Tile size={size} {...extra}>
      <p className={tile.label}>{c.term}</p>
      <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
      <p className={`${tile.text} ${tile.push}`}>{c.text}</p>
    </Tile>
  )
  return (
    <Block
      id="quanto-custa"
      index={index}
      total={total}
      title="Quanto custa"
      lede="Arrumar em caixas é de graça. O custo está no celular, que desmonta a arrumação, e no conteúdo, que precisa caber."
    >
      {entry(COSTS.velocidade, 'sq', { tone: 'accent' })}
      {entry(COSTS.producao, 'half')}
      {entry(COSTS.leitura, 'block', { anchor: true })}
      {entry(COSTS.durabilidade, 'half')}
    </Block>
  )
}

/* "No mundo real". */
export function World({ index, total }) {
  const entry = (w, size, extra = {}) => (
    <Tile as="article" size={size} {...extra}>
      <p className={tile.label}>{w.year}</p>
      <h3 className={extra.anchor ? styles.caseBig : tile.name}>{w.name}</h3>
      <p className={`${tile.text} ${tile.push}`}>{w.text}</p>
    </Tile>
  )
  return (
    <Block
      id="no-mundo-real"
      index={index}
      total={total}
      title="No mundo real"
      lede="Começou num celular, ficou famoso nas páginas de aparelhos e virou até nome de empresa."
    >
      {entry(WORLD.windows, 'sq')}
      {entry(WORLD.apple, 'block', { anchor: true })}
      {entry(WORLD.linear, 'half')}
      {entry(WORLD.github, 'half')}
      {entry(WORLD.bento, 'full', { tone: 'soft' })}
    </Block>
  )
}

/* "De onde vem": pouca história, em seis marcos. */
export function History({ index, total }) {
  const sizes = ['sq', 'sq', 'sq', 'sq', 'half', 'half']
  return (
    <Block id="de-onde-vem" index={index} total={total} title="De onde vem">
      {HISTORY.map((h, i) => (
        <Tile key={h.term} size={sizes[i]} tone={i === 0 ? 'accent' : undefined}>
          <p className={styles.year}>{h.term}</p>
          <p className={`${tile.text} ${tile.push}`}>{h.text}</p>
        </Tile>
      ))}
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além", com a última troca. */
export function Closing({ index, total, lab }) {
  const allOn = lab.off.length === 0
  return (
    <>
      <Block id="o-que-nao-e" index={index} total={total} title="O que não é">
        {NOT_THIS.map((n) => (
          <Tile key={n.term} size="sq" className={styles.not}>
            <span className={styles.notMark} aria-hidden="true">
              ✕
            </span>
            <h3 className={tile.name}>{n.term}</h3>
            <p className={tile.text}>{n.text}</p>
          </Tile>
        ))}
      </Block>

      <Block id="para-ir-alem" index={index + 1} total={total} title="Para ir além">
        <Tile size="sq" tone="accent" className={styles.again}>
          <p className={tile.label}>Uma última vez</p>
          <p className={tile.text}>
            {allOn
              ? 'Desligue as seis peças e repare: o texto é o mesmo, só a arrumação some.'
              : `${PIECES.length - lab.off.length} de ${PIECES.length} peças ligadas. Ligue todas para a página voltar a ser um bento.`}
          </p>
          <button type="button" className={`${ui.button} ${tile.push}`} onClick={() => lab.setAll(!allOn)}>
            {allOn ? 'Desligar o bento' : 'Ligar o bento'}
          </button>
        </Tile>
        <Tile size="full" className={styles.related}>
          <RelatedLinks items={RELATED} />
        </Tile>
      </Block>
    </>
  )
}
