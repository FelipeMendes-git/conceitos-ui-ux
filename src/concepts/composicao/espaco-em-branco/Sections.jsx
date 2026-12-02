import { useId } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { JOBS, RELATED, SAYS, SITES, STEPS, VERDICTS } from './data.js'
import { SITE_MAPS } from './maps.js'
import { useMeter } from './meter.js'
import Gap from './parts/Gap.jsx'
import TileMap from './parts/TileMap.jsx'
import styles from './styles.module.css'

/*
 * Uma seção: vão grande, título, vão médio, conteúdo, vão grande. A faixa
 * (tone) troca a cor do vazio de ponta a ponta; nenhuma linha separa nada.
 */
function Part({ title, tone = 'field', children }) {
  const id = useId()
  return (
    <section className={styles.section} data-tone={tone} aria-labelledby={id}>
      <div className={styles.wrap}>
        <Gap step={6} kind="grupo" />
        <h2 id={id} className={styles.heading} data-eb-hold="">
          {title}
        </h2>
        <Gap step={4} />
        {children}
        <Gap step={6} kind="grupo" />
      </div>
    </section>
  )
}

/* Cada função é um desenho em que o vazio tem a cor dela na pintura. Os
   desenhos usam o mesmo Respiro da página. */
export function Jobs() {
  return (
    <Part title="O vazio trabalha em quatro lugares" tone="soft">
      <ul className={styles.jobs}>
        {JOBS.map((job) => (
          <li key={job.id} data-eb-hold="">
            <div className={styles.drawing} data-job={job.id} data-eb-solid="" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <Gap step={2} />
            <h3>{job.name}</h3>
            <Gap step={1} />
            <p>{job.text}</p>
          </li>
        ))}
      </ul>
      <Gap step={4} />
      <p className={styles.body}>
        Ligue <strong>Pintar o vazio</strong>: a página e o menu viram uma radiografia nessas quatro cores, e
        cada vão mostra o tamanho dele.
      </p>
    </Part>
  )
}

export function Near({ lab }) {
  return (
    <Part title="Perto é o mesmo assunto. Longe é outro.">
      <div className={styles.two}>
        <div>
          <p className={styles.body}>
            Antes de ler, o olho já juntou o que está próximo, e essa leitura vence até cor e forma diferentes. Por isso
            o título fica mais perto do texto dele que do bloco de cima.
          </p>
          <Gap step={3} />
          <button type="button" className={styles.action} aria-pressed={lab.equal} onClick={lab.toggleEqual}>
            Igualar todos os vãos
          </button>
          <Gap step={2} />
          <p className={styles.small}>
            {lab.equal
              ? 'A página e o menu estão com um vão só. Os textos são os mesmos, mas ficou difícil dizer o que pertence a quê. Aperte de novo para voltar.'
              : 'Vale para a página inteira e para o menu. Observe também a lista.'}
          </p>
        </div>

        <div>
          <h3>Aproxime</h3>
          <Gap step={1} />
          <p>Preço e botão de comprar</p>
          <Gap step={1} />
          <p>Campo e mensagem de erro</p>
          <Gap step={1} />
          <p>Foto e legenda</p>
          <Gap step={5} kind="grupo" />
          <h3>Afaste</h3>
          <Gap step={1} />
          <p>Salvar e excluir</p>
          <Gap step={1} />
          <p>Produto e anúncio</p>
          <Gap step={1} />
          <p>Fim de um assunto e título do próximo</p>
        </div>
      </div>
    </Part>
  )
}

export function Scale() {
  return (
    <Part title="Uma escala em vez de valores soltos" tone="soft">
      <p className={styles.body}>
        Um vão de 23 aqui e outro de 27 ali parecem descuido. Esta página inteira usa seis degraus, e cada um é bem
        maior que o anterior: a diferença se vê sem régua.
      </p>
      <Gap step={4} />
      {/* O vazio entre as duas barras é o degrau, no tamanho real. */}
      <ol className={styles.steps}>
        {STEPS.map((s) => (
          <li key={s.id}>
            <span className={styles.use}>{s.use}</span>
            <span className={styles.bar} data-eb-solid="" aria-hidden="true" />
            <span
              className={styles.across}
              data-eb-gap="across"
              style={{ '--step': `var(--eb-s${s.id})` }}
              aria-hidden="true"
            />
            <span className={styles.bar} data-eb-solid="" aria-hidden="true" />
          </li>
        ))}
      </ol>
      <Gap step={4} />
      <p className={styles.body}>
        A Atlassian, dona do Jira e do Trello, trabalha assim: parte de 8 pixels e tem uma lista fechada, de 0 a 80. Os
        pequenos ficam dentro das peças; os grandes, entre blocos da página.
      </p>
    </Part>
  )
}

/* Vazio ativo: uma frase de letra comum ganha a maior área da página. */
export function Alone() {
  return (
    <section className={styles.section} data-tone="deep" aria-label="Vazio ativo">
      <div className={styles.wrap}>
        <Gap step={6} kind="grupo" />
        <Gap step={6} kind="grupo" />
        <p className={styles.whisper} data-eb-hold="">
          Com espaço em volta, ninguém precisa gritar.
        </p>
        <Gap step={6} kind="grupo" />
        <Gap step={6} kind="grupo" />
        <p className={styles.whisperNote}>
          A frase acima tem letra de texto comum e ocupa a faixa inteira. Antes de aumentar o botão principal ou trocar
          a cor dele, tire os vizinhos de perto.
        </p>
        <Gap step={5} kind="grupo" />
      </div>
    </section>
  )
}

export function Says() {
  return (
    <Part title="O vazio também fala de preço">
      <div className={styles.says}>
        {SAYS.map((s) => (
          <div key={s.id} data-say={s.id}>
            <h3>{s.title}</h3>
            <Gap step={2} />
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      <Gap step={4} kind="grupo" />
      <p className={styles.body} data-eb-hold="">
        Essa leitura foi aprendida. Um estudo de 2006 sobre anúncios mostrou que consumidores e diretores de criação
        ligam o vazio a gosto refinado e a coisa cara. Os autores atribuem isso à arte minimalista e ao gosto das grandes
        empresas do fim dos anos 1950.
      </p>
    </Part>
  )
}

function Site({ name, empty, note, cells }) {
  return (
    <li data-eb-hold="">
      <TileMap cells={cells} />
      <Gap step={2} />
      <h3 className={styles.site}>
        <span>{name}</span> <span>{empty}% vazio</span>
      </h3>
      <Gap step={1} />
      <p>{note}</p>
    </li>
  )
}

export function World() {
  const { empty, cells } = useMeter()
  return (
    <Part title="Cinco sites, só com a área ocupada" tone="soft">
      <p className={styles.body}>
        Medimos a primeira janela de cada um, como aparece no computador para quem chega. Onde há letra, foto ou borda,
        tinta. O resto é vazio, de qualquer cor.
      </p>
      <Gap step={4} />
      <ul className={styles.sites}>
        {SITES.map((s) => (
          <Site key={s.id} name={s.name} note={s.note} {...SITE_MAPS[s.id]} />
        ))}
        <Site name="Esta janela, agora" note="Role ou mexa no Respiro: o mapa acompanha." empty={empty} cells={cells} />
      </ul>
      <Gap step={4} />
      <p className={styles.small}>Medição nossa, em 2 de dezembro de 2026, em janela de 1440 por 900.</p>
    </Part>
  )
}

export function Fit() {
  return (
    <Part title="Onde aplicar">
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Part>
  )
}

export function Costs() {
  return (
    <Part title="Quanto custa" tone="soft">
      <div className={styles.costs}>
        <div>
          <h3 data-eb-hold="">Rolagem</h3>
          <Gap step={1} />
          <p>
            Vazio não pesa no carregamento, mas empurra o resto para baixo. No computador, esta página tem 5 janelas de
            altura no Apertado, 9 na medida e 16 no Vazio demais, com o mesmo conteúdo.
          </p>
        </div>
        <div>
          <h3>Densidade no trabalho</h3>
          <Gap step={1} />
          <p>
            Quem passa o dia num sistema precisa ver muito de uma vez. O sistema de design da nuvem da Amazon tem dois
            modos: confortável, o de chegada, e compacto, para telas cheias de dados. A pessoa escolhe.
          </p>
        </div>
        <div>
          <h3>Defesa em reunião</h3>
          <Gap step={1} />
          <p>
            Sempre alguém pede para “aproveitar o espaço”. Responda com a função: este vão separa o preço do frete. Se
            não houver função, pode cortar.
          </p>
        </div>
        <div>
          <h3>Um número para não repetir</h3>
          <Gap step={1} />
          <p>
            “Espaço em branco aumenta a compreensão em 20%” circula sem um estudo que conseguíssemos conferir. O que
            achamos é de 2004: as margens mudaram a velocidade e a compreensão da leitura, e o resumo não traz
            porcentagem.
          </p>
        </div>
      </div>
    </Part>
  )
}

export function Beyond() {
  return (
    <Part title="Para ir além">
      <RelatedLinks items={RELATED} className={styles.related} />
    </Part>
  )
}
