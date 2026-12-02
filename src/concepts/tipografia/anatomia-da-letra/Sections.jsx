import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES } from '../../../shared/siteTypes.js'
import { COSTS, FIT, GROUPS, LINES, NOT_THIS, ORIGIN, PARTS, RELATED, WEIGHTS, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/* "As linhas da letra": uma palavra grande com as cinco réguas e, embaixo,
   o nome de cada uma, com a cor da sua régua. */
export function Lines({ index }) {
  return (
    <Block
      id="as-linhas"
      index={index}
      title="As linhas da letra"
      lede="Toda fonte se apoia em cinco linhas invisíveis. São elas que decidem se a letra parece grande, se alinha com o ícone e se cabe na linha."
    >
      <p className={`${styles.specimen} al-ruled`} aria-hidden="true">
        Tipografia
      </p>
      <ul className={styles.lines}>
        {LINES.map((l) => (
          <li key={l.key} className={styles.line} data-line={l.key}>
            <h3 className={styles.name}>{l.name}</h3>
            <p className={styles.text}>{l.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "As partes do desenho": cada parte pintada na própria letra da página. A
   letra aparece duas vezes, uma sobre a outra; a de cima, colorida, é
   recortada só na região da parte. No olho, a cor fica atrás da letra. */
export function Parts({ index }) {
  return (
    <Block
      id="as-partes"
      index={index}
      title="As partes do desenho"
      lede="Seis nomes bastam para descrever quase qualquer fonte. Cada parte está pintada numa letra desta página."
    >
      <ul className={styles.cells}>
        {PARTS.map((p) => (
          <li key={p.id} className={styles.cell}>
            <div className={`${styles.glyph} al-ruled`} data-part={p.id} aria-hidden="true">
              {p.id === 'olho' && <span className={styles.counter} />}
              <span className={styles.ink}>{p.glyph}</span>
              {p.id !== 'olho' && <span className={styles.mark}>{p.glyph}</span>}
            </div>
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.text}>{p.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "Uma família": os nove pesos da letra desta página, cada um um botão que
   veste a página com ele; ao lado, o itálico e o tamanho óptico. */
export function Family({ index, lab }) {
  return (
    <Block
      id="uma-familia"
      index={index}
      title="Uma família, muitos estilos"
      lede="Família é o mesmo desenho em vários pesos, larguras e estilos. Esta página usa uma só, a Roboto Serif. Escolha um peso e a página inteira passa a usá-lo."
    >
      <div className={styles.family}>
        <ul className={styles.ladder}>
          {WEIGHTS.map((w) => (
            <li key={w.value}>
              <button
                type="button"
                className={styles.step}
                aria-pressed={w.value === lab.weight}
                onClick={() => lab.setWeight(w.value)}
              >
                <span className={styles.stepSample} style={{ fontWeight: w.value }} aria-hidden="true">
                  Anatomia
                </span>
                <span className={styles.stepName}>
                  {w.name} <span className={styles.stepValue}>{w.value}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.pairs}>
          <article className={styles.pair}>
            <div className={styles.pairGlyphs} aria-hidden="true">
              <span className={styles.roman}>a</span>
              <span className={styles.italic}>a</span>
            </div>
            <h3 className={styles.name}>Itálico</h3>
            <p className={styles.text}>
              Não é a letra entortada: é outro desenho da mesma família. Repare no a, que perde o andar de cima.
            </p>
          </article>

          <article className={styles.pair}>
            <div className={styles.pairGlyphs} aria-hidden="true">
              <span className={styles.opszSmall}>a</span>
              <span className={styles.opszBig}>a</span>
            </div>
            <h3 className={styles.name}>Tamanho óptico</h3>
            <p className={styles.text}>
              À esquerda, o a do texto miúdo; à direita, o dos títulos, no mesmo tamanho. O pequeno é mais largo, mais
              aberto e menos contrastado. A família se ajusta sozinha.
            </p>
          </article>
        </div>
      </div>
    </Block>
  )
}

/* "As famílias de letra": os seis grupos, cada nome escrito no próprio. */
export function Groups({ index }) {
  return (
    <Block
      id="as-familias"
      index={index}
      title="As famílias de letra"
      lede="A anatomia separa as fontes em seis grandes grupos. Reconhecer o grupo é o primeiro passo para escolher."
    >
      <ul className={styles.groups}>
        {GROUPS.map((g) => (
          <li key={g.id} className={styles.group}>
            <p className={styles.groupSample} style={{ fontFamily: g.family }} aria-hidden="true">
              {g.sample}
            </p>
            <h3 className={styles.groupName} style={{ fontFamily: g.family }}>
              {g.name}
              {g.note && <span className={styles.tag}>{g.note}</span>}
            </h3>
            <dl className={styles.facts}>
              <div>
                <dt>Reconhece-se pela</dt>
                <dd>{g.clue}</dd>
              </div>
              <div>
                <dt>Num site</dt>
                <dd>{g.site}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "Onde aplicar": uma tabela de comparação, como as de um site. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Cada tipo de site pede uma família para o texto, outra para os títulos e um detalhe da anatomia para conferir."
    >
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Site</th>
            <th scope="col">Texto</th>
            <th scope="col">Títulos</th>
            <th scope="col">Olhe na letra</th>
          </tr>
        </thead>
        <tbody>
          {SITE_TYPES.map((t) => (
            <tr key={t.id}>
              <th scope="row">{t.label}</th>
              <td data-label="Texto">{FIT[t.id].text}</td>
              <td data-label="Títulos">{FIT[t.id].titles}</td>
              <td data-label="Olhe na letra">{FIT[t.id].look}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Block>
  )
}

/* "Quanto custa": cada custo com o número que o resume. */
export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="O custo de uma família está nos arquivos que o visitante baixa e no tamanho que a letra pede para ser lida."
    >
      <ul className={styles.costs}>
        {COSTS.map((c) => (
          <li key={c.term} className={styles.cost}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "No mundo real": o que cinco sites baixam de letra, medido por nós. */
export function World({ index }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <table className={`${styles.table} ${styles.world}`}>
        <caption className={styles.caption}>
          O que cada página inicial baixou de letra em 1º de dezembro de 2026, ícones fora da conta.
        </caption>
        <thead>
          <tr>
            <th scope="col">Site</th>
            <th scope="col">Família</th>
            <th scope="col">Baixa</th>
          </tr>
        </thead>
        <tbody>
          {WORLD.map((w) => (
            <tr key={w.name}>
              <th scope="row">{w.name}</th>
              <td data-label="Família">{w.fonts}</td>
              <td data-label="Baixa" className={styles.files}>
                {w.files}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além". */
export function Closing({ index }) {
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <ul className={styles.nots}>
        {NOT_THIS.map((n) => (
          <li key={n.term} className={styles.not}>
            <h3 className={styles.name}>{n.term}</h3>
            <p className={styles.text}>{n.text}</p>
          </li>
        ))}
      </ul>

      <h3 className={styles.subhead}>Para ir além</h3>
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
