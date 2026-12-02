import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { ALIGN, CARDS, COSTS, FIT, MEASURES, NOT_THIS, RELATED, SAYS, WORLD, WORLD_LEDE, WORLD_NOTE } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/* O veredito de uma medida: dentro da faixa, abaixo ou acima. Vai em texto e
   em símbolo, não só em cor. */
function verdict(id, value) {
  const [lo, hi] = MEASURES[id].good
  if (value < lo - 1e-9) return 'low'
  if (value > hi + 1e-9) return 'high'
  return 'ok'
}

const SYMBOL = { ok: '✓', low: '↓', high: '↑' }

/* Onde fica cada ponta da faixa boa, em % do controle: o verde no trilho. */
function band(id) {
  const { min, max, good } = MEASURES[id]
  const at = (v) => `${((v - min) / (max - min)) * 100}%`
  return { '--g0': at(good[0]), '--g1': at(good[1]) }
}

/* "01 · As quatro medidas": a anatomia e o laboratório num bloco só. Cada
   controle mexe na página inteira, menu incluído. */
export function Measures({ index, lab }) {
  const { values, fmt } = lab

  return (
    <Block
      id="as-quatro-medidas"
      index={index}
      title="As quatro medidas"
      lede="Legibilidade é a facilidade de ler um texto corrido sem perceber o esforço. Não depende da fonte tanto quanto destas quatro medidas. Mexa em qualquer uma e a página toda muda junto."
    >
      <div className={styles.grid2}>
        {CARDS.map((c) => {
          const value = values[c.id]
          const v = verdict(c.id, value)
          const m = MEASURES[c.id]
          const shown = c.id === 'size' || c.id === 'measure' ? value : fmt(value)

          return (
            <article key={c.id} className={styles.card}>
              <h3 className={styles.name}>{c.name}</h3>
              <p className={styles.text}>{c.text}</p>

              <div className={styles.control}>
                <label htmlFor={`lg-${c.id}`} className={styles.controlLabel}>
                  {c.name}
                  <output htmlFor={`lg-${c.id}`} className={styles.value}>
                    {shown} {c.unit}
                  </output>
                </label>
                <input
                  id={`lg-${c.id}`}
                  type="range"
                  min={m.min}
                  max={m.max}
                  step={m.step}
                  value={value}
                  onChange={(e) => lab.setValue(c.id, e.target.value)}
                  className={styles.range}
                  style={band(c.id)}
                />
              </div>

              <p className={styles.meta}>
                <span>Faixa boa: {c.range}</span>
                <span className={styles.verdict} data-v={v}>
                  <span aria-hidden="true">{SYMBOL[v]}</span> {v === 'ok' ? 'Na faixa' : c[v]}
                </span>
              </p>
            </article>
          )
        })}
      </div>

      <fieldset className={styles.align}>
        <legend className={styles.name}>E o alinhamento</legend>
        <div className={styles.alignOptions}>
          {Object.entries(ALIGN).map(([id, a]) => (
            <label key={id} className={styles.alignOption}>
              <input
                type="radio"
                name="lg-alinhamento"
                checked={lab.align === id}
                onChange={() => lab.setAlign(id)}
                className="sr-only"
              />
              <span className={styles.alignFace} data-align={id}>
                <span className={styles.alignIcon} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                {a.name}
              </span>
            </label>
          ))}
        </div>
        <p className={styles.text}>{ALIGN[lab.align].text}</p>
      </fieldset>
    </Block>
  )
}

/* "02 · O que comunica": cada cartão é escrito na condição que descreve. */
export function Says({ index }) {
  return (
    <Block
      id="o-que-comunica"
      index={index}
      title="O que comunica"
      lede="Antes de entender uma palavra, a pessoa já sentiu o texto. Cada cartão abaixo está escrito do jeito que descreve."
    >
      <div className={styles.grid3}>
        {SAYS.map((s) => (
          <article key={s.id} className={`${styles.card} ${styles.say}`}>
            <h3 className={styles.name}>{s.name}</h3>
            <p className={styles.quote}>{s.quote}</p>
            <p className={styles.sayText} data-say={s.id}>
              {s.text}
            </p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "03 · Onde aplicar": as medidas por tipo de site, numa tabela. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Legibilidade vale em todo site. O que muda é a dose: quanto se lê de uma vez, em que tela e com que pressa."
    >
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Tipo de site</th>
              <th scope="col">Letra do texto</th>
              <th scope="col">Caracteres por linha</th>
              <th scope="col">O que mais pesa</th>
            </tr>
          </thead>
          <tbody>
            {FIT.map((f) => (
              <tr key={f.site}>
                <th scope="row">{f.site}</th>
                <td data-label="Letra do texto">{f.size}</td>
                <td data-label="Caracteres por linha">{f.line}</td>
                <td data-label="O que mais pesa">{f.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Block>
  )
}

/* A barra de uma linha da tabela do mundo real: de 0 a 100 caracteres, com a
   faixa boa em verde e a linha do site em vermelho. */
function LineBar({ cpl }) {
  return (
    <span className={styles.bar} aria-hidden="true">
      <span className={styles.barZone} />
      <span className={styles.barMark} style={{ '--at': Math.min(cpl, 100) }} />
    </span>
  )
}

/* "04 · No mundo real": quatro sites medidos e esta página, ao vivo. */
export function World({ index, lab }) {
  const { values, cpl, fmt } = lab

  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={WORLD_LEDE}>
      <div className={styles.tableWrap}>
        <table className={`${styles.table} ${styles.world}`}>
          <thead>
            <tr>
              <th scope="col">Site</th>
              <th scope="col">Letra</th>
              <th scope="col">Tamanho</th>
              <th scope="col">Entrelinha</th>
              <th scope="col">Caracteres por linha</th>
            </tr>
          </thead>
          <tbody>
            {WORLD.map((w) => (
              <tr key={w.site}>
                <th scope="row">
                  {w.site}
                  <small>{w.page}</small>
                </th>
                <td data-label="Letra">{w.font}</td>
                <td data-label="Tamanho">{w.size} px</td>
                <td data-label="Entrelinha">{fmt(w.lh)}</td>
                <td data-label="Caracteres por linha">
                  <span className={styles.cpl}>{w.cpl}</span>
                  <LineBar cpl={w.cpl} />
                </td>
              </tr>
            ))}
            <tr className={styles.self}>
              <th scope="row">
                Esta página
                <small>agora, com as suas medidas</small>
              </th>
              <td data-label="Letra">Merriweather</td>
              <td data-label="Tamanho">{values.size} px</td>
              <td data-label="Entrelinha">{fmt(values.lh)}</td>
              <td data-label="Caracteres por linha">
                <span className={styles.cpl}>{cpl}</span>
                <LineBar cpl={cpl} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={`${styles.text} ${styles.after} ${styles.read}`}>{WORLD_NOTE}</p>
    </Block>
  )
}

/* "05 · Quanto custa". */
export function Cost({ index }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Acertar as medidas é quase de graça. O preço está no espaço que elas ocupam e no que custa ignorá-las."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.cost}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "06 · O que não é", "Para ir além" e a última troca. */
export function Closing({ index, lab }) {
  const small = lab.preset?.id === 'miuda'

  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={styles.not}>
            <h3 className={styles.name}>{n.term}</h3>
            <p className={styles.text}>{n.text}</p>
          </article>
        ))}
      </div>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={`${styles.grid2} ${styles.closing}`}>
        <div className={styles.card}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${styles.card} ${styles.again}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            {small
              ? 'Conseguiu ler até aqui? É assim que um termo de uso chega a quem compra. Devolva as medidas e sinta a diferença.'
              : 'Ponha a página em letra miúda e tente ler este parágrafo até o fim sem aproximar o rosto da tela.'}
          </p>
          <button
            type="button"
            className={styles.primary}
            onClick={() => lab.choosePreset(small ? 'bem' : 'miuda')}
          >
            {small ? 'Devolver as medidas' : 'Usar letra miúda'}
          </button>
        </div>
      </div>
    </Block>
  )
}
