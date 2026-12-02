import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { ANSWERS, ATTENTION, COSTS, OPENINGS, RELATED, SCREENS, SITES, VERDICTS } from './data.js'
import { EndNote } from './Opening.jsx'
import styles from './styles.module.css'

/*
 * Um bloco da página. "mood" é o título que ele ganha em "Só clima": bonito e
 * vago, como o resto daquela abertura.
 */
function Block({ lab, id, title, mood, className = '', children }) {
  return (
    <section className={`${styles.block} ${className}`} aria-labelledby={`pd-${id}`}>
      <div className={styles.wrap}>
        <h2 id={`pd-${id}`} className={styles.title}>
          {lab.opening === 'clima' ? mood : title}
        </h2>
        {children}
      </div>
      {lab.opening === 'falso' && <EndNote />}
    </section>
  )
}

/* O título deste bloco é partido ao meio pela dobra: é o sinal de que há mais. */
export function Attention({ lab }) {
  return (
    <Block lab={lab} id="atencao" title="O olho fica em cima" mood="Um olhar" className={styles.cut}>
      <p className={styles.intro}>
        Do tempo que as pessoas passam olhando uma página, mais da metade fica na primeira janela. Esta página foi
        pintada com essa conta: a cor esfria a cada janela, e não a cada assunto.
      </p>
      <ol className={styles.attention}>
        {ATTENTION.map((item) => (
          <li key={item.where} style={{ '--share': item.share }}>
            <b>{item.share}%</b> <span>{item.where}</span>
          </li>
        ))}
      </ol>
      <p className={styles.source}>Nielsen Norman Group, 120 pessoas em monitor de 1920 × 1080, 2018</p>
      <p className={styles.body}>
        E é rápido. O agrado visual se forma em 50 milésimos de segundo, segundo um estudo de 2006. Para dizer o que
        você oferece, a conta da Nielsen Norman Group é de dez segundos.
      </p>
      <p className={styles.body}>
        O nome vem do jornal, vendido dobrado na banca: era a metade de cima da capa que vendia o exemplar.
      </p>
    </Block>
  )
}

export function Answers({ lab }) {
  return (
    <Block lab={lab} id="respostas" title="Cinco respostas antes de rolar" mood="Cinco sopros">
      <dl className={styles.answers}>
        {ANSWERS.map((item) => (
          <div key={item.ask}>
            <dt>{item.ask}</dt>
            <dd>{item.text}</dd>
            <dd className={styles.here}>
              <span>Nesta página</span> {item.here}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

export function Where({ lab, fold }) {
  return (
    <Block lab={lab} id="onde-cai" title="A dobra muda de lugar" mood="Sem lugar">
      <p className={styles.intro}>
        Cada aparelho dobra a página numa altura. Por isso não se desenha para uma linha: põe-se o essencial bem no alto
        e deixa-se algo cortado na borda, seja ela qual for.
      </p>
      <ul className={styles.screens}>
        <li className={styles.mine}>
          <b>
            {fold.width} × {fold.height}
          </b>
          <span>
            A sua janela, agora. Nela esta página tem {fold.total.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}{' '}
            janelas. Mude o tamanho e veja as faixas andarem.
          </span>
        </li>
        {SCREENS.map((s) => (
          <li key={s.size}>
            <b>{s.size}</b>
            <span>{s.who}</span>
          </li>
        ))}
      </ul>
      <p className={styles.source}>
        Telas no Brasil, StatCounter, novembro de 2026. A janela é sempre mais baixa: o navegador fica com uma parte.
      </p>
    </Block>
  )
}

export function World({ lab, fold }) {
  return (
    <Block lab={lab} id="mundo" title="Cinco primeiras janelas" mood="Horizontes">
      <p className={styles.intro}>
        Palavras visíveis sem rolar, com menu e avisos, em janela de computador e de celular. Medido em 2 de dezembro de
        2026.
      </p>
      <ul className={styles.sites}>
        <li className={styles.sitesHead} aria-hidden="true">
          <span>Computador</span>
          <span>Celular</span>
        </li>
        {SITES.map((site) => (
          <li key={site.name}>
            <b>
              {site.wide}
              <span className="sr-only"> no computador</span>
            </b>
            <b>
              {site.narrow}
              <span className="sr-only"> no celular</span>
            </b>
            <div>
              <h3>{site.name}</h3>
              <p>{site.text}</p>
            </div>
          </li>
        ))}
        <li className={styles.mine}>
          <b className={styles.both}>{fold.words}</b>
          <div>
            <h3>Esta página</h3>
            <p>Contado agora, na sua janela. Em janela larga, boa parte é o menu do guia.</p>
          </div>
        </li>
      </ul>
    </Block>
  )
}

export function Kinds({ lab }) {
  return (
    <Block lab={lab} id="comunica" title="O que cada abertura comunica" mood="Sensações">
      <p className={styles.intro}>Aplique nesta página e compare.</p>
      <ul className={styles.kinds}>
        {OPENINGS.map((o) => (
          <li key={o.id}>
            <button type="button" aria-pressed={lab.opening === o.id} onClick={() => lab.choose(o.id)}>
              {o.name}
            </button>
            <p>{o.says}</p>
          </li>
        ))}
      </ul>
      <p className={styles.body}>
        O fundo falso quase nunca é de propósito. Nasce de foto que ocupa a janela inteira, de linha grossa de lado a
        lado ou de um vazio grande bem na borda.
      </p>
    </Block>
  )
}

export function Fit({ lab }) {
  return (
    <Block lab={lab} id="onde" title="Onde funciona" mood="Aqui, ali">
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Block>
  )
}

export function Cost({ lab }) {
  return (
    <Block lab={lab} id="custo" title="Quanto custa" mood="O valor do instante">
      <ul className={styles.costs}>
        {COSTS.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Closing({ lab }) {
  return (
    <Block lab={lab} id="alem" title="Para ir além" mood="Infinito">
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
