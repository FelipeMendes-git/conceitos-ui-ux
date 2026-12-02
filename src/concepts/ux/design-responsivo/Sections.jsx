import { memo } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import Section from '../../../shared/Section.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { CASES, COSTS, MIXUPS, REASONS, RELATED, SAYS, STEPS, VERDICTS } from './data.js'
import styles from './sections.module.css'

/*
 * As seções que não dependem do laboratório: o CSS delas reage sozinho à
 * largura da folha. Por isso ficam guardadas (memo) e não são refeitas a cada
 * passo do puxador.
 */

export const Reasons = memo(function Reasons() {
  return (
    <Section title="Por que o celular vem primeiro" className={styles.reasons}>
      <ul className={styles.reasonGrid}>
        {REASONS.map((reason) => (
          <li key={reason.title}>
            <p className={styles.value}>{reason.value}</p>
            <h3>{reason.title}</h3>
            <p>{reason.text}</p>
            <p className={styles.source}>{reason.source}</p>
          </li>
        ))}
      </ul>
      <p className={styles.punch}>
        Na tela estreita só cabe o que importa. Quem começa por ela decide a ordem; depois, alargar é dar espaço ao que
        já está resolvido.
      </p>
    </Section>
  )
})

export const Steps = memo(function Steps() {
  return (
    <Section title="Quando falta espaço, nesta ordem">
      <ol className={styles.steps}>
        {STEPS.map((step) => (
          <li key={step.name}>
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <p className={styles.punch}>
        E em que largura mudar? Quando o conteúdo pedir: a linha ficou comprida, o botão quebrou em duas. Modelos de
        aparelho passam; o aperto do texto continua. Confira em 375, 768, 1024, 1440 e 1920 px.
      </p>
    </Section>
  )
})

export const Says = memo(function Says() {
  return (
    <Section title="O que comunica" className={styles.says}>
      <dl className={styles.sayList}>
        {SAYS.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
})

/* Os papéis (role) são escritos à mão porque a tabela muda de forma na folha
   estreita, e o navegador deixaria de anunciá-la como tabela. */
export const World = memo(function World() {
  return (
    <Section title="No mundo real">
      <p>Seis sites medidos em 2 de dezembro de 2026, em telas de 375 px e de 1440 px de largura.</p>
      <table role="table" className={styles.table}>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader">Site</th>
            <th role="columnheader">No celular</th>
            <th role="columnheader">No notebook</th>
            <th role="columnheader">Repare</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {CASES.map((item) => (
            <tr role="row" key={item.site}>
              <th role="rowheader" scope="row">
                {item.site}
              </th>
              <td role="cell" data-label="No celular">
                {item.phone}
              </td>
              <td role="cell" data-label="No notebook">
                {item.laptop}
              </td>
              <td role="cell" data-label="Repare">
                {item.lesson}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
})

export const Fit = memo(function Fit() {
  return (
    <Section title="Onde funciona" className={styles.fit}>
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Section>
  )
})

export const Cost = memo(function Cost() {
  return (
    <Section title="Quanto custa" className={styles.cost}>
      <ul className={styles.costGrid}>
        {COSTS.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
})

export const Mixups = memo(function Mixups() {
  return (
    <Section title="O que não é responsivo" className={styles.mixups}>
      <dl className={styles.sayList}>
        {MIXUPS.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
})

export const Closing = memo(function Closing() {
  return (
    <Section title="Para ir além">
      <p>
        O nome vem de um artigo de Ethan Marcotte, de 2010. Em 2011, o jornal Boston Globe pôs a ideia em escala, com
        um site só para todos os aparelhos.
      </p>
      <RelatedLinks items={RELATED} className={styles.related} />
    </Section>
  )
})
