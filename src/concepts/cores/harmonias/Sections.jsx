import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { COSTS, FIT, NOT_THIS, ORIGIN, RECIPES, RELATED, RULES, SITES } from './data.js'
import { HARMONIES, harmonyColors } from './harmony.js'
import Block from './parts/Block.jsx'
import Ruler from './parts/Ruler.jsx'
import styles from './sections.module.css'

// A cor de cada faixa gira pela receita: seção 1 pega a cor 2, e assim por diante.
const tone = (index) => index % 4

/* ---------- As seis receitas ----------
   Cada cartão mostra a receita a partir da cor de partida atual, e pinta a
   página com ela. */
export function Recipes({ index, lab }) {
  return (
    <Block
      id="receitas"
      index={index}
      tone={tone(index)}
      title="As seis receitas"
      lede="Todas partem da mesma cor. Muda a distância até as outras, e com ela o que a página diz."
    >
      <ul className={styles.recipes}>
        {HARMONIES.map((h) => {
          const hues = harmonyColors(h, lab.base, lab.dose).map((c) => c.hue)
          const active = h.id === lab.harmony.id
          return (
            <li key={h.id} className={styles.recipe} data-active={active || undefined}>
              <h3 className={styles.recipeName}>{h.name}</h3>
              <Ruler hues={hues} />
              <p className={styles.recipeHow}>{RECIPES[h.id].how}</p>
              <p className={styles.recipeSays}>{RECIPES[h.id].says}</p>
              <button
                type="button"
                className={styles.paint}
                aria-pressed={active}
                onClick={() => lab.chooseHarmony(h.id)}
              >
                {active ? 'Pintando a página' : 'Pintar a página com esta'}
              </button>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

/* ---------- Quem manda ----------
   O segundo controle: a dose. "Todas iguais" dá a força cheia a todas as
   faixas da página, e a mesma receita vira briga. */
export function Dose({ index, lab }) {
  const options = [
    { id: 'manda', label: 'Uma manda' },
    { id: 'iguais', label: 'Todas com a mesma força' },
  ]
  return (
    <Block
      id="quem-manda"
      index={index}
      tone={tone(index)}
      title="Uma cor manda"
      lede="A receita diz quais cores. O site decide quanto de cada uma, e quem faz o quê."
    >
      <div className={styles.dose} role="group" aria-label="A dose das cores na página">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className={styles.doseButton}
            aria-pressed={lab.dose === o.id}
            onClick={() => lab.chooseDose(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className={styles.doseNote}>
        {lab.dose === 'iguais'
          ? 'Agora cada faixa tem a força cheia da sua cor. Role a página: ninguém sabe para onde olhar.'
          : 'Agora a cor de partida tem os fundos; as outras ficam no botão, no número e no pino.'}
      </p>

      <ol className={styles.rules}>
        {RULES.map((r, i) => (
          <li key={r.term} className={styles.rule}>
            <span className={styles.ruleMark} style={{ background: `var(--hm-c${i})` }} aria-hidden="true" />
            <p>
              <strong>{r.term}</strong> {r.text}
            </p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* ---------- Nos sites ----------
   Medidos por nós: cada barra é a área com cor do topo da página. */
export function Sites({ index }) {
  return (
    <Block
      id="nos-sites"
      index={index}
      tone={tone(index)}
      title="Nos sites"
      lede="Seis sites medidos em dezembro de 2026: a área de cada cor no topo da página, sem branco, cinza e preto."
    >
      <ul className={styles.sites}>
        {SITES.map((s) => (
          <li key={s.name} className={styles.site}>
            <div className={styles.siteHead}>
              <h3 className={styles.siteName}>{s.name}</h3>
              <p className={styles.siteRecipe}>{s.recipe}</p>
            </div>
            <div
              className={styles.bar}
              role="img"
              aria-label={s.bars.map(([, share, name]) => `${name} ${share}%`).join(', ')}
            >
              {s.bars.map(([color, share, name]) => (
                <span key={color} style={{ background: color, flexGrow: Math.max(share, 1.5) }} title={`${name}: ${share}%`} />
              ))}
            </div>
            <p className={styles.shares} aria-hidden="true">
              {s.bars.slice(0, 3).map(([, share, name]) => (
                <span key={name}>
                  {name} <strong>{share}%</strong>
                </span>
              ))}
            </p>
            <p className={styles.siteNote}>{s.note}</p>
          </li>
        ))}
      </ul>
      <p className={styles.finding}>
        Nenhum dos seis usa tríade ou tétrade pura. Os que têm muitas cores deixam uma ficar com mais da metade.
      </p>
    </Block>
  )
}

/* ---------- Onde aplicar ---------- */
export function Fit({ index }) {
  return (
    <Block id="onde-aplicar" index={index} tone={tone(index)} title="Onde aplicar">
      <VerdictTable verdicts={FIT} className={styles.verdicts} />
    </Block>
  )
}

/* ---------- Quanto custa ---------- */
export function Cost({ index, weight }) {
  return (
    <Block id="quanto-custa" index={index} tone={tone(index)} title="Quanto custa">
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</strong>{' '}
              {c.text}
            </dd>
          </div>
        ))}
      </dl>
      {/* Azul e âmbar opostos, com o mesmo claro no OKLCH (0,6): a letra
          some. Embaixo, o mesmo par com o claro separado. */}
      <div className={styles.vibrate}>
        <p style={{ background: 'oklch(0.6 0.15 260)', color: 'oklch(0.6 0.15 80)' }}>
          Opostas com o mesmo claro <strong>1 : 1</strong>
        </p>
        <p style={{ background: 'oklch(0.3 0.12 260)', color: 'oklch(0.86 0.15 80)' }}>
          As mesmas, uma clara e uma escura <strong>8,8 : 1</strong>
        </p>
      </div>
    </Block>
  )
}

/* ---------- O que não é, de onde vem e para ir além ---------- */
export function Closing({ index }) {
  return (
    <Block id="o-que-nao-e" index={index} tone={tone(index)} title="O que não é">
      <ul className={styles.notList}>
        {NOT_THIS.map((n) => (
          <li key={n.term}>
            <strong>{n.term}</strong> {n.text}
          </li>
        ))}
      </ul>
      <p className={styles.origin}>
        <strong>De onde vem.</strong> {ORIGIN}
      </p>

      <h3 className={styles.subhead}>Para ir além</h3>
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
