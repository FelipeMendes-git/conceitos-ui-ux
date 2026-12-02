import { Link } from '../../../app/router.jsx'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { CASES, FIT, PHASES, RELATED, REQUESTS, SITUATIONS } from './data.js'
import { Block, Heading, OutLink } from './parts.jsx'
import styles from './sections.module.css'

/** O que é, quem ganha e de onde veio o piso que guia a página. */
export function About({ bad }) {
  return (
    <Block bad={bad} title="Um site que todo mundo consegue usar">
      <p className={styles.big}>
        Acessível é o site que funciona para quem enxerga pouco, ouve a tela, não usa mouse ou não escuta o vídeo. Sem
        versão separada: é a mesma página, bem montada.
      </p>
      <p>
        No Brasil, 14,4 milhões de pessoas têm alguma deficiência (Censo 2022). Para 7,9 milhões, a dificuldade é
        enxergar, mesmo de óculos. E o que se faz por elas serve a muito mais gente:
      </p>

      <table className={styles.situations}>
        <thead>
          <tr>
            <td />
            <th scope="col">Sempre</th>
            <th scope="col">Por um tempo</th>
            <th scope="col">Agora</th>
          </tr>
        </thead>
        <tbody>
          {SITUATIONS.map((s) => (
            <tr key={s.id}>
              <th scope="row">{s.name}</th>
              <td data-col="Sempre">{s.always}</td>
              <td data-col="Por um tempo">{s.while}</td>
              <td data-col="Agora">{s.now}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>
        O piso tátil desta página veio do Japão, onde Seiichi Miyake o criou para um amigo que perdia a visão. Barras
        dizem “siga”; bolinhas, “atenção, algo muda”: aqui, uma nova seção.
      </p>
    </Block>
  )
}

/** A lista de pedidos. Cada um tem um botão que deixa sentir a falta dele. */
export function Requests({ bad, lab }) {
  return (
    <Block bad={bad} title="O que pedir a quem faz o seu site">
      <div className={styles.million}>
        <div className={styles.hundred} aria-hidden="true">
          {Array.from({ length: 100 }, (_, i) => (
            <span key={i} data-up={i >= 96} />
          ))}
        </div>
        <p className={styles.big}>
          De cada 100 páginas iniciais, 96 têm falha que um teste automático encontra. As quatro em relevo passam.
          <small>WebAIM, um milhão de sites, fevereiro de 2026</small>
        </p>
      </div>

      <ul className={styles.requests}>
        {REQUESTS.map((r) => (
          <li key={r.id}>
            <Heading bad={bad} level={3}>
              {r.name}
            </Heading>
            <p>{r.why}</p>
            <button type="button" className={styles.feel} onClick={() => lab.feel(r.feel, true)}>
              {bad ? (
                'Clique aqui'
              ) : (
                <>
                  Sentir a falta<span className="sr-only"> de: {r.name}</span>
                </>
              )}
            </button>
          </li>
        ))}
      </ul>

      <p>
        Peça também descrição nas imagens, rótulo em cada campo e legenda nos vídeos. O erro mais comum, texto sem
        contraste (83,9% das páginas), tem tela própria:{' '}
        <Link to="/cores/contraste-e-leitura">{bad ? 'clique aqui' : 'Contraste e leitura'}</Link>.
      </p>
    </Block>
  )
}

export function Says({ bad }) {
  return (
    <Block bad={bad} title="O que comunica">
      <p className={styles.big}>
        Letra que se lê, ordem clara, nada escondido: parece uma empresa séria, que conta com você.
      </p>
      <p>
        Combina com banco, saúde, escola, governo e qualquer loja que vende para todas as idades. O contrário também
        fala: um site que só funciona com mouse e vista boa manda parte dos clientes embora.
      </p>
    </Block>
  )
}

/** Os seis tipos de site de todas as telas do guia. */
export function Fit({ bad }) {
  return (
    <Block bad={bad} title="Onde funciona">
      <ul className={styles.verdicts}>
        {SITE_TYPES.map((type) => {
          const v = FIT[type.id]
          return (
            <li key={type.id}>
              <Heading bad={bad} level={3}>
                {type.label}
              </Heading>
              <p className={styles.verdict}>
                <span data-verdict={v.verdict} aria-hidden="true" />
                {VERDICTS[v.verdict]}
              </p>
              <p>{v.why}</p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

export function Cost({ bad }) {
  return (
    <Block bad={bad} title="Quanto custa">
      <p className={styles.big}>Corrigir uma falha com o site no ar custa 30 vezes o que custaria no desenho.</p>
      <ul className={styles.phases}>
        {PHASES.map((p) => (
          <li key={p.id}>
            <span>{p.name}</span>
            <span>
              <span className={styles.domes} style={{ '--times': p.times }} aria-hidden="true" />
              <strong>{p.label}</strong>
            </span>
          </li>
        ))}
      </ul>
      <p>
        A conta é da Deque, que vende testes de acessibilidade. Some o teste com pessoas com deficiência. O site não
        fica mais lento nem sai de moda por isso.
      </p>

      <div className={styles.pair}>
        <div>
          <Heading bad={bad} level={3}>
            O botão mágico não resolve
          </Heading>
          <p>
            Há quem venda um botão flutuante que promete consertar tudo. Num estudo de 2024, 24 de 34 pessoas cegas ou
            com baixa visão o acharam pouco ou nada eficaz. Em 2025, a accessiBe teve de pagar US$ 1 milhão nos EUA por
            propaganda enganosa.
          </p>
        </div>
        <div>
          <Heading bad={bad} level={3}>
            A lei já pede
          </Heading>
          <p>
            A Lei Brasileira de Inclusão (art. 63) obriga empresas com sede ou representação no país a ter site
            acessível. Em julho de 2026, ainda faltava a regra que fixa critérios e multas.
          </p>
        </div>
      </div>

      <div className={styles.contract}>
        <Heading bad={bad} level={3}>
          Para pôr no contrato
        </Heading>
        <p className={styles.big}>
          “Site conforme a NBR 17225 e a WCAG 2.2, nível AA, testado com teclado, com leitor de tela e por pessoas com
          deficiência.”
        </p>
        <p>
          A primeira é a norma brasileira, de março de 2025, gratuita. A segunda é a referência mundial, norma ISO desde
          outubro de 2025.
        </p>
      </div>
    </Block>
  )
}

export function World({ bad }) {
  return (
    <Block bad={bad} title="No mundo real">
      <ul className={styles.cases}>
        {CASES.map((c) => (
          <li key={c.id}>
            <Heading bad={bad} level={3}>
              {c.name}
            </Heading>
            <p>{c.text}</p>
            <OutLink bad={bad} href={c.href}>
              {c.link}
            </OutLink>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/** Na página mal feita, os nomes das telas viram texto e os links, "clique aqui". */
export function More({ bad }) {
  return (
    <Block bad={bad} title="Para ir além">
      {bad ? (
        <ul className={styles.vague}>
          {RELATED.map((r) => (
            <li key={r.to}>
              <b>{r.title}</b> {r.why} <Link to={`/${r.to}`}>Clique aqui</Link>
            </li>
          ))}
        </ul>
      ) : (
        <RelatedLinks items={RELATED} className={styles.related} />
      )}
    </Block>
  )
}
