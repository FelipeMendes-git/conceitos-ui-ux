import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import Collection from './Collection.jsx'
import { COSTS, FIT, FORMS, KINDS, NOT_THIS, ORIGIN, PARTS, RELATED, RULES, WORLD } from './data.js'
import styles from './sections.module.css'

/* Quantos itens a página tem nas coleções que mudam de forma. */
const COLLECTIONS = [KINDS, RULES, FIT, COSTS, WORLD, NOT_THIS]
const ITEM_COUNT = COLLECTIONS.reduce((sum, c) => sum + c.items.length, 0)

/* Uma seção: número, título, uma frase curta e o conteúdo. */
function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`} tabIndex={-1}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

/* Um desenho pequeno de cada forma, para o botão de escolha. */
function Glyph({ form }) {
  const count = form === 'tabela' ? 9 : 4
  return (
    <span className={styles.glyph} data-form={form} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} />
      ))}
    </span>
  )
}

/* ---------- A abertura e o laboratório ---------- */
export function Opening({ lab, labRef }) {
  const current = FORMS.find((f) => f.id === lab.form)

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Padrões de interface</p>
        <p className={styles.bigTitle} aria-hidden="true">
          Cartões <span>e</span> listas
        </p>
        <p className={styles.heroLede}>
          A mesma coleção de itens pode virar uma grade de cartões, uma lista ou uma tabela. A escolha decide o
          que fica fácil: folhear, procurar ou comparar.
        </p>
        <p className={styles.count}>
          <strong>{ITEM_COUNT}</strong> itens em <strong>{COLLECTIONS.length}</strong> coleções, mais o menu
        </p>
      </div>

      <div ref={labRef} className={styles.lab} role="group" aria-labelledby="cl-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="cl-lab-titulo" className={styles.labTitle}>
          Mostre esta página em
        </h2>

        <fieldset className={styles.choices}>
          <legend className="sr-only">Forma das coleções</legend>
          {FORMS.map((f) => (
            <label key={f.id} className={styles.choice}>
              <input
                type="radio"
                name="cl-forma"
                checked={lab.form === f.id}
                onChange={() => lab.setForm(f.id)}
                className="sr-only"
              />
              <span className={styles.face}>
                <Glyph form={f.id} />
                <span className={styles.choiceName}>{f.name}</span>
                <span className={styles.choiceVerb}>para {f.verb.toLowerCase()}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <p className={styles.status}>{current.status}</p>
      </div>
    </div>
  )
}

/* ---------- 01 ---------- */
export function Kinds({ index, form }) {
  return (
    <Block
      id="tres-formas"
      index={index}
      title="Folhear, procurar ou comparar"
      lede="Antes de desenhar, pergunte o que a pessoa vai fazer com os itens. Cada forma responde bem a uma das três."
    >
      <Collection data={KINDS} form={form} className={styles.three} />
    </Block>
  )
}

/* ---------- 02 ---------- */
export function Parts({ index, form }) {
  const card = KINDS.items[0]

  return (
    <Block
      id="pecas"
      index={index}
      title="As peças de um cartão"
      lede="Este é o primeiro cartão da seção anterior, desmontado. Ele não muda com o laboratório: é a planta."
    >
      <div className={styles.anatomy}>
        {/* O cartão de verdade, com o número de cada peça preso nela. */}
        <figure className={styles.specimen} aria-label="O cartão Cartão, com as cinco peças numeradas">
          <p className={styles.sTag}>
            <i>1</i>
            {card.verb}
          </p>
          <p className={styles.sFigure}>
            <i>2</i>
            {card.density}
          </p>
          <p className={styles.sTitle}>
            <i>3</i>
            {card.name}
          </p>
          <p className={styles.sText}>
            <i>4</i>
            {card.when}
          </p>
          <p className={styles.sMeta}>
            <i>5</i>
            {card.says}
          </p>
        </figure>

        <ol className={styles.parts}>
          {PARTS.map((p) => (
            <li key={p.n}>
              <span className={styles.partN} aria-hidden="true">
                {p.n}
              </span>
              <p>
                <strong>{p.name}:</strong> {p.text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <h3 className={styles.subhead}>Quatro regras</h3>
      <Collection data={RULES} form={form} className={styles.four} />
    </Block>
  )
}

/* ---------- 03 ---------- */
export function Fit({ index, form }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Todo site tem coleções. O que muda é a forma que cada tipo de site pede."
    >
      <Collection data={FIT} form={form} className={styles.three} />
    </Block>
  )
}

/* ---------- 04 ---------- */
export function Cost({ index, form }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Nenhuma das três pesa no carregamento. O preço está no espaço, nas imagens e no celular."
    >
      <Collection data={COSTS} form={form} className={styles.four} />
    </Block>
  )
}

/* ---------- 05 ---------- */
export function World({ index, form }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <Collection data={WORLD} form={form} className={styles.three} />
    </Block>
  )
}

/* ---------- 06 ---------- */
export function Closing({ index, form }) {
  return (
    <>
      <Block id="o-que-nao-e" index={index} title="O que não é">
        <Collection data={NOT_THIS} form={form} className={styles.three} />
      </Block>

      <div className={styles.beyond}>
        <h2 className={styles.subhead}>Para ir além</h2>
        <RelatedLinks items={RELATED} className={styles.related} />
      </div>
    </>
  )
}
