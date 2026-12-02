import { useMemo, useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, KINDS, MISSING_WORD, NOT_THIS, ORIGIN, PARTS, RELATED, SAYS, SUGGESTIONS, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "Os quatro vazios". Cada cartão esvazia a página no seu tipo, a começar
   por este próprio bloco. */
export function Kinds({ index, lab }) {
  return (
    <Block
      id="os-quatro-vazios"
      index={index}
      title="Os quatro vazios"
      lede="Um lugar fica vazio por quatro motivos diferentes, e cada um pede uma frase diferente."
      lab={lab}
      thing="os quatro vazios"
      ghosts={4}
    >
      <div className={styles.grid4}>
        {KINDS.map((k) => (
          <article key={k.id} className={styles.card}>
            <p className={styles.tag}>{k.zero}</p>
            <h3 className={styles.name}>{k.name}</h3>
            <p className={styles.text}>
              <strong>Quando:</strong> {k.when}
            </p>
            <p className={styles.text}>
              <strong>O que diz:</strong> {k.says}
            </p>
            <button type="button" className={styles.try} onClick={() => lab.setKind(k.id)}>
              Esvaziar a página assim
            </button>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* Tira acentos e maiúsculas, para a busca achar "botao" em "botão". */
function plain(s) {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

/* O que a busca procura: o texto dos blocos desta página. */
const INDEX = [
  ...KINDS.map((k) => ({ where: 'Os quatro vazios', anchor: 'os-quatro-vazios', title: k.name, text: `${k.when} ${k.says}` })),
  ...FIT.map((f) => ({ where: 'Onde aplicar', anchor: 'onde-aplicar', title: f.label, text: f.why })),
  ...COSTS.map((c) => ({ where: 'Quanto custa', anchor: 'quanto-custa', title: c.term, text: `${c.figure} ${c.text}` })),
  ...WORLD.map((w) => ({ where: 'No mundo real', anchor: 'no-mundo-real', title: w.name, text: w.text })),
  ...NOT_THIS.map((n) => ({ where: 'O que não é', anchor: 'o-que-nao-e', title: n.term, text: n.text })),
]

const BLOCKS = [...new Map(INDEX.map((i) => [i.anchor, i.where])).entries()]

/* "As peças de um vazio": uma busca de verdade no texto desta página. Vem
   com uma palavra que não está aqui, e o vazio que aparece é a anatomia. */
export function Search({ index, lab }) {
  const [query, setQuery] = useState(MISSING_WORD)
  const q = plain(query.trim())

  const results = useMemo(() => (q ? INDEX.filter((i) => plain(`${i.title} ${i.text}`).includes(q)) : []), [q])

  return (
    <Block
      id="as-pecas"
      index={index}
      title="As peças de um vazio"
      lede="Uma busca de verdade no texto desta página. Ela já vem com uma palavra que não aparece aqui."
    >
      <div className={styles.searchWrap}>
        <div className={styles.searchCol}>
          <label className={styles.searchLabel} htmlFor="ev-busca">
            Procurar nesta página
          </label>
          <input
            id="ev-busca"
            type="search"
            className={styles.searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck="false"
          />

          <div className={styles.results} aria-live="polite">
            {!q && (
              <>
                <p className={styles.count}>Todos os blocos</p>
                <ul className={styles.list}>
                  {BLOCKS.map(([anchor, where]) => (
                    <li key={anchor}>
                      <a href={`#${anchor}`}>{where}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {q && results.length > 0 && (
              <>
                <p className={styles.count}>
                  {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
                </p>
                <ul className={styles.list}>
                  {results.slice(0, 5).map((r) => (
                    <li key={`${r.anchor}-${r.title}`}>
                      <a href={`#${r.anchor}`}>{r.title}</a>
                      <span>em {r.where}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {q && results.length === 0 && lab.mute && <p className={styles.muteLine}>0 resultados.</p>}

            {q && results.length === 0 && !lab.mute && (
              <div className={styles.noResults}>
                <p className={styles.part}>
                  <span className={styles.pin} aria-hidden="true">
                    1
                  </span>
                  <span className={styles.nrTitle}>Nada para “{query.trim()}” nesta página</span>
                </p>
                <p className={styles.part}>
                  <span className={styles.pin} aria-hidden="true">
                    2
                  </span>
                  <span className={styles.nrWhy}>
                    A palavra não aparece em nenhum bloco. Talvez esteja escrita de outro jeito.
                  </span>
                </p>
                <p className={styles.part}>
                  <span className={styles.pin} aria-hidden="true">
                    3
                  </span>
                  <button type="button" className="ev-action" onClick={() => setQuery('')}>
                    Ver todos os blocos
                  </button>
                </p>
                <div className={styles.part}>
                  <span className={styles.pin} aria-hidden="true">
                    4
                  </span>
                  <p className={styles.tryWords}>
                    <span>Tente:</span>
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" className={styles.chip} onClick={() => setQuery(s)}>
                        {s}
                      </button>
                    ))}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <ol className={styles.parts}>
          {PARTS.map((p) => (
            <li key={p.n}>
              <span className={styles.pin} aria-hidden="true">
                {p.n}
              </span>
              <div>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.text}>{p.text}</p>
              </div>
            </li>
          ))}
          <li className={styles.optional}>
            <span className={styles.pin} aria-hidden="true">
              +
            </span>
            <div>
              <h3 className={styles.name}>Desenho, se quiser</h3>
              <p className={styles.text}>Opcional. Esta página usa só um zero.</p>
            </div>
          </li>
        </ol>
      </div>
    </Block>
  )
}

/* "Onde aplicar", com o que o padrão comunica. */
export function Fit({ index, lab }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Em todo site que tem lista, busca ou painel. O que muda é qual vazio aparece mais."
      lab={lab}
      thing="os vereditos"
      ghosts={3}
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

      <div className={`${styles.grid3} ${styles.after}`}>
        {FIT.map((f) => (
          <article key={f.id} className={styles.card}>
            <h3 className={styles.name}>{f.label}</h3>
            <p className={styles.verdict} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span>
              {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, lab }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Quase nada para carregar. O trabalho é escrever: cada lista do produto pede quatro frases."
      lab={lab}
      thing="os custos"
      ghosts={4}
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
export function World({ index, lab }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN} lab={lab} thing="os casos" ghosts={4}>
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

/* "O que não é". "Para ir além" fica fora do laboratório, para ninguém perder
   o caminho. */
export function Closing({ index, lab }) {
  return (
    <>
      <Block id="o-que-nao-e" index={index} title="O que não é" lab={lab} thing="as comparações" ghosts={2}>
        <div className={styles.grid2}>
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
