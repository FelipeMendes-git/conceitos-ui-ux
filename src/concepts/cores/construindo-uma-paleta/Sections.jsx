import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import {
  COSTS,
  COUNT_READINGS,
  NEUTRAL_TINTS,
  RELATED,
  ROLES,
  SYSTEMS,
  TINT_READINGS,
  VERDICTS,
} from './data.js'
import styles from './sections.module.css'

const fmt = (n) => n.toFixed(1).replace('.', ',')

/*
 * Cada bloco abre com o número numa placa de cor cheia (degrau 9), como as
 * amostras de uma paleta.
 */
function Block({ id, number, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {number}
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

/* Um grupo de botões de escolha, com os degraus 3, 4 e 5 da escala. */
function Choice({ legend, options, value, onChoose }) {
  return (
    <fieldset className={styles.choice}>
      <legend className={styles.choiceLegend}>{legend}</legend>
      <div className={styles.choiceButtons}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className={styles.choiceButton}
            aria-pressed={o.id === value}
            onClick={() => onChoose(o.id)}
          >
            {o.name}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

/* ---------- 01. Uma cor vira doze ---------- */
export function Scale({ lab }) {
  const { palette, count } = lab
  return (
    <Block
      id="escala"
      number="01"
      title="Uma cor vira doze"
      lede="Uma paleta de site não é uma lista de cores bonitas. É uma escada: cada degrau tem um trabalho, e o mesmo trabalho usa sempre o mesmo degrau. Tire degraus e veja a página perder estados."
    >
      <Choice
        legend="Tons por cor"
        options={[3, 5, 12].map((n) => ({ id: n, name: `${n} tons` }))}
        value={count}
        onChoose={lab.chooseCount}
      />
      <p className={styles.reading}>{COUNT_READINGS[count]}</p>

      <table className={styles.roles}>
        <caption className="sr-only">O trabalho de cada degrau da escala e onde ele aparece nesta página</caption>
        <thead>
          <tr>
            <th scope="col">Degrau</th>
            <th scope="col">Cor</th>
            <th scope="col">Cinza</th>
            <th scope="col">Trabalho</th>
            <th scope="col">Nesta página</th>
          </tr>
        </thead>
        <tbody>
          {ROLES.map((r, i) => (
            <tr key={r.job}>
              <th scope="row" className={styles.roleNumber}>
                {i + 1}
              </th>
              <td>
                <span className={styles.roleSwatch} style={{ background: palette.scale[i] }} aria-hidden="true" />
              </td>
              <td>
                <span className={styles.roleSwatch} style={{ background: palette.neutrals[i] }} aria-hidden="true" />
              </td>
              <td className={styles.roleJob}>{r.job}</td>
              <td className={styles.roleHere}>{r.here}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Block>
  )
}

/* ---------- 02. Os cinzas fazem quase tudo ---------- */
export function Neutrals({ lab }) {
  return (
    <Block
      id="cinzas"
      number="02"
      title="Os cinzas fazem quase tudo"
      lede="Fundo, texto, linhas, menu: quase toda a área de um site é cinza. A cor principal só aparece onde tem algo a dizer. Por isso a escala de cinzas pede o mesmo cuidado que a da cor."
    >
      <Choice legend="Os cinzas desta página" options={NEUTRAL_TINTS} value={lab.tintId} onChoose={lab.chooseTint} />
      <ol className={styles.ramp} aria-label="Os doze cinzas, do mais claro ao mais escuro">
        {lab.palette.neutrals.map((hex, i) => (
          <li key={i} style={{ background: hex }}>
            <span className={styles.rampNumber} data-dark={i >= 8 || undefined}>
              {i + 1}
            </span>
          </li>
        ))}
      </ol>
      <p className={styles.reading}>{TINT_READINGS[lab.tintId]}</p>
    </Block>
  )
}

/* ---------- 03. Cores que não são da marca ----------
   As quatro cores de aviso, usadas como avisos de verdade: cada um fala
   desta página. O texto muda quando a cor de partida se parece com uma
   delas. */
const STATE_TEXT = {
  ok: (p) =>
    `O texto desta página passa no teste de leitura: ${fmt(p.checks.text)} para 1 sobre o fundo; o discreto, ${fmt(p.checks.soft)} para 1; os links, ${fmt(p.checks.link)} para 1. O mínimo é 4,5.`,
  warn: () =>
    'Amarelo não aguenta letra branca. Por isso a cor cheia deste aviso leva letra escura, e o texto dele é um tom bem mais escuro do mesmo amarelo.',
  err: () =>
    'Vermelho fica guardado para erro e perigo, em qualquer marca. Escolha “Vermelho” como cor de partida, lá em cima, e veja este aviso reclamar.',
  info: () =>
    'Estas quatro cores não mudaram quando você trocou a cor de partida. É de propósito: verde, amarelo, vermelho e azul querem dizer a mesma coisa em qualquer site.',
}

const CLASH_TEXT = {
  ok: 'um botão principal pode ser lido como “deu certo”.',
  warn: 'o botão principal e um alerta vão disputar o mesmo olhar.',
  err: 'um botão principal e uma mensagem de erro vão parecer a mesma coisa. Quem tem marca vermelha puxa o erro para outro tom e põe sempre ícone e texto junto.',
  info: 'um link e um aviso informativo podem se confundir.',
}

export function States({ lab }) {
  const { palette } = lab
  return (
    <Block
      id="avisos"
      number="03"
      title="Cores que não são da marca"
      lede="Toda paleta completa tem quatro cores emprestadas: sucesso, atenção, erro e informação. Elas não seguem a marca, seguem o costume. Abaixo, os avisos desta página sobre ela mesma."
    >
      <ul className={styles.alerts}>
        {palette.states.map((s) => {
          const clash = palette.clashes.find((c) => c.state.id === s.id)
          return (
            <li key={s.id} className={styles.alert} data-state={s.id} data-clash={clash ? true : undefined}>
              <span className={styles.alertTag}>{s.name}</span>
              <p>
                {clash ? (
                  <>
                    <strong>Sua cor de partida está a {clash.degrees} graus desta.</strong> No mesmo site,{' '}
                    {CLASH_TEXT[s.id]}
                  </>
                ) : (
                  STATE_TEXT[s.id](palette)
                )}
              </p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

/* ---------- 04. Onde serve ---------- */
export function Fit() {
  return (
    <Block
      id="onde-serve"
      number="04"
      title="Quanto de paleta cada site pede"
      lede="Todo site precisa de uma. O que muda é quantos degraus e quantas cores de aviso ele usa de verdade."
    >
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Block>
  )
}

/* ---------- 05. O que comunica e quanto custa ---------- */
export function Cost() {
  return (
    <Block
      id="custo"
      number="05"
      title="O que comunica e quanto custa"
      lede="Uma paleta com papéis fixos passa cuidado: o mesmo botão tem a mesma cor em toda tela, e o visitante aprende rápido onde clicar. Sem ela, cada página inventa um tom e o site parece remendado."
    >
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.label} className={styles.cost}>
            <dt>{c.label}</dt>
            <dd>
              <span className={styles.costValue}>{c.value}</span> {c.note}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* ---------- 06. Quem faz assim ---------- */
export function Systems() {
  return (
    <Block
      id="quem-usa"
      number="06"
      title="Quem faz assim"
      lede="Os grandes sistemas de interface publicam suas paletas. Todos partem de poucas cores e as desdobram em escadas com função."
    >
      <ul className={styles.systems}>
        {SYSTEMS.map((s) => (
          <li key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.fact}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* ---------- Para ir além ---------- */
export function Closing() {
  return (
    <Block id="ir-alem" number="07" title="Para ir além">
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
