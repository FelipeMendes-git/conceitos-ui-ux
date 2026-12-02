import { useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { CODE, COSTS, DICTIONARY, MARKETS, NOT_THIS, ORIGIN, RELATED, TEST, WHERE } from './data.js'
import Signal from './parts/Signal.jsx'
import styles from './sections.module.css'

/* Uma seção: um fio da tinta em cima, o título e a frase de abertura. */
function Block({ id, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`} className={styles.title}>
        {title}
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}

/* ---------- Qual é a boa notícia? ----------
   Duas mensagens vermelhas do mesmo site de Xangai. O leitor escolhe; as
   traduções aparecem depois. */
const VERDICT = {
  segunda: 'Acertou, mas a cor não ajudou: as duas são vermelhas, no mesmo site.',
  primeira:
    'Era a segunda. As duas são vermelhas, no mesmo site. Você leu a cor antes da palavra, com olhos de quem aprendeu que vermelho é problema.',
  pulou: 'As duas são vermelhas, no mesmo site.',
}

export function Context() {
  const [answer, setAnswer] = useState(null)
  const answered = answer !== null

  return (
    <Block
      id="boa-noticia"
      title="Qual é a boa notícia?"
      lede="Duas mensagens do mesmo site de Xangai, as duas em vermelho. Uma delas é uma boa notícia. Qual?"
    >
      <div className={styles.test}>
        {TEST.map((m) => (
          <button
            key={m.id}
            type="button"
            className={styles.message}
            aria-pressed={answer === m.id}
            disabled={answered}
            onClick={() => setAnswer(m.id)}
          >
            <span className="sr-only">{m.label}: </span>
            <span lang="zh-Hans" className={styles.han} style={{ color: m.color }}>
              {m.text}
            </span>
            <span className={styles.translation} data-shown={answered || undefined}>
              {answered ? (
                <>
                  <strong>{m.translation}</strong> {m.where}
                </>
              ) : (
                'Escolher esta'
              )}
            </span>
          </button>
        ))}
      </div>

      <div className={styles.testFoot} aria-live="polite">
        {answered ? (
          <p className={styles.verdict}>{VERDICT[answer]} E na bolsa, cada país pinta a alta de um jeito:</p>
        ) : (
          <button type="button" className={styles.textButton} onClick={() => setAnswer('pulou')}>
            Mostrar a tradução
          </button>
        )}
      </div>

      <table className={styles.markets}>
        <caption className="sr-only">A cor da alta e da baixa em sites de cotação</caption>
        <thead>
          <tr>
            <th scope="col">País</th>
            <th scope="col">Site</th>
            <th scope="col">Sobe</th>
            <th scope="col">Cai</th>
          </tr>
        </thead>
        <tbody>
          {MARKETS.map((m) => (
            <tr key={m.site}>
              <th scope="row">{m.country}</th>
              <td>{m.site}</td>
              {[m.up, m.down].map(([color, name], i) => (
                <td key={i}>
                  <span className={styles.move}>
                    <span className={styles.swatch} style={{ background: color }} aria-hidden="true" />
                    <span aria-hidden="true">{i === 0 ? '▲' : '▼'}</span> {name}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pair}>
        <Signal kind="certo" term="A seta diz o que a cor não diz.">
          Num estudo do Nielsen Norman Group (2016), em tabelas de ações, as setas foram achadas mais depressa que o
          vermelho e o verde. E corretoras que atendem vários países deixam a pessoa inverter as cores.
        </Signal>
        <Signal kind="nota">
          Cores lidas por nós nas páginas de cotação em 29 de novembro de 2026. No sistema da InfoMoney, a cor da queda
          se chama “erro”.
        </Signal>
      </div>
    </Block>
  )
}

/* ---------- O que cada cor costuma dizer ----------
   O dicionário: cada linha na própria cor, com as duas emoções mais ligadas
   a ela. As amostras não mudam com o clima. */
export function Dictionary() {
  return (
    <Block
      id="dicionario"
      title="O que cada cor costuma dizer"
      lede="4.598 pessoas de 30 países leram o nome de cada cor e marcaram as emoções que ela traz. Nenhuma cor quer dizer uma coisa só."
    >
      <table className={styles.dictionary}>
        <thead>
          <tr>
            <th scope="col">Cor</th>
            <th scope="col">O que as pessoas sentem</th>
            <th scope="col">Num site</th>
          </tr>
        </thead>
        <tbody>
          {DICTIONARY.map((c) => (
            <tr key={c.id}>
              <th scope="row">
                <span className={styles.colorName}>
                  <span className={styles.bigSwatch} style={{ background: c.swatch }} aria-hidden="true" />
                  {c.name}
                </span>
              </th>
              <td>
                <ul className={styles.feelings}>
                  {c.feel.map(([emotion, share]) => (
                    <li key={emotion}>
                      <span className={styles.feelLabel}>
                        {emotion} <strong>{share}%</strong>
                      </span>
                      <span className={styles.bar} aria-hidden="true">
                        <span style={{ width: `${share}%`, background: c.swatch }} />
                      </span>
                    </li>
                  ))}
                </ul>
              </td>
              <td className={styles.onSite}>{c.site}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pair}>
        <Signal kind="certo" term="O tom fala mais alto.">
          As escuras e apagadas ficaram com as emoções ruins; as claras e vivas, com as boas. Nas pesquisas de tom, a
          claridade decide o quanto a cor agrada, e a intensidade, o quanto agita.
        </Signal>
        <Signal kind="nota">
          Jonauskaite e colegas, Psychological Science, 2020. O Brasil não estava entre os 30 países, e não há pesquisa
          brasileira comparável.
        </Signal>
      </div>
    </Block>
  )
}

/* ---------- O código de cores desta página ----------
   Os quatro sinais, cada um explicado num aviso do próprio tipo, e o
   interruptor "Só a cor", que tira a palavra e a forma de todos os avisos
   da página. */
export function Code({ onlyColor, setOnlyColor }) {
  return (
    <Block
      id="codigo"
      title="O código de cores desta página"
      lede="Todo site tem um. Quatro sinais, cada um com cor, forma e palavra, e cada cor usada só para o que diz."
    >
      <div className={styles.code}>
        {CODE.map((c) => (
          <Signal key={c.kind} kind={c.kind}>
            {c.text}
          </Signal>
        ))}
      </div>

      <p className={styles.convention}>
        O erro é vermelho nos 14 sistemas de design que lemos, do Google ao gov.br, e o certo é verde em todos que o
        definem. É convenção aprendida, e é a parte mais firme da psicologia das cores.
      </p>

      <div className={styles.switchRow}>
        <label className={styles.switch}>
          <input type="checkbox" checked={onlyColor} onChange={(e) => setOnlyColor(e.target.checked)} />
          <span className={styles.switchTrack} aria-hidden="true" />
          <span>Só a cor: tirar a palavra e a forma de todos os avisos da página</span>
        </label>
        <p className={styles.switchNote} aria-live="polite">
          {onlyColor
            ? 'Agora só a cor separa um erro de um acerto. Cerca de 1 em cada 12 homens tem dificuldade para distinguir vermelho de verde: para eles, os avisos ficaram iguais.'
            : 'É o que não se faz. Ligue para ver o que sobra.'}
        </p>
      </div>

      <Signal kind="certo" term="Cor, forma e palavra juntas.">
        As diretrizes de acessibilidade da web pedem que a cor nunca seja o único jeito de dar uma informação.
      </Signal>
    </Block>
  )
}

/* ---------- O que não é ----------
   Cada mito é um aviso de erro, com a correção dentro. */
export function NotThis() {
  return (
    <Block id="o-que-nao-e" title="O que não é">
      <ul className={styles.stack}>
        {NOT_THIS.map((n) => (
          <Signal key={n.term} as="li" kind="erro" term={n.term}>
            {n.text}
          </Signal>
        ))}
      </ul>
    </Block>
  )
}

/* ---------- Onde a cor mais trabalha ----------
   Todo site usa cor com significado; o que muda é qual emprego pesa mais. */
export function Where() {
  return (
    <Block
      id="onde-trabalha"
      title="Onde a cor mais trabalha"
      lede="Todo site usa cor com significado. Muda o que ela tem de dizer e o cuidado que pede."
    >
      <dl className={styles.where}>
        {WHERE.map((w) => (
          <div key={w.type} className={styles.whereRow}>
            <dt>{w.type}</dt>
            <dd>
              <strong>{w.work}</strong> {w.care}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* ---------- Quanto custa ----------
   Cada custo é um aviso de atenção; a velocidade, que não custa, uma nota. */
export function Cost({ weight }) {
  return (
    <Block id="quanto-custa" title="Quanto custa">
      <ul className={styles.costs}>
        <Signal as="li" kind="nota" term="Velocidade.">
          Nenhum custo: cor não pesa. Esta página inteira tem {weight}, quase tudo letra.
        </Signal>
        {COSTS.map((c) => (
          <Signal key={c.term} as="li" kind="atencao" term={c.term}>
            {c.text}
          </Signal>
        ))}
      </ul>
    </Block>
  )
}

/* ---------- De onde vem e para ir além ---------- */
export function Closing() {
  return (
    <Block
      id="de-onde-vem"
      title="De onde vem"
      lede="Goethe escreveu sobre o efeito das cores no ânimo em 1810, mais por intuição que por experimento. Na web, a cor ganhou significado assim:"
    >
      <ol className={styles.origin}>
        {ORIGIN.map((o) => (
          <li key={o.year}>
            <span className={styles.year}>{o.year}</span>
            <span>{o.text}</span>
          </li>
        ))}
      </ol>

      <h3 className={styles.subhead}>Para ir além</h3>
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
