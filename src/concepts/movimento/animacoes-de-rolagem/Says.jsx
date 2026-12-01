import { useId } from 'react'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './says.module.css'

/*
 * O que comunica: o que a animação de rolagem diz de uma marca, bem feita e
 * em excesso, e o que os estudos dizem que ela não faz.
 *
 * O título é enorme, maior que a janela, e atravessa o bloco de lado enquanto
 * a página rola: desce a página, o título anda para a esquerda; sobe, ele
 * volta. A frase de abertura cresce até o tamanho dela enquanto entra. São as
 * duas peças de letra das páginas de lançamento: o título que desliza e o
 * título que cresce.
 */
export default function Says() {
  const headingId = useId()

  return (
    <section
      className={`${shared.tone} ${shared.block} ${styles.says}`}
      data-hue={195}
      style={{ '--h': 195 }}
      aria-labelledby={headingId}
    >
      <Title id={headingId} className={styles.giant}>
        O que comunica
      </Title>

      <div className={`${shared.wrap} ${styles.text}`}>
        <p className={`${shared.lead} ${styles.grow}`}>
          Cuidado e controle: alguém pensou em cada trecho, e a página responde à mão de quem lê.
        </p>
        <div className={styles.rest}>
          <p className={shared.body}>
            Em toda seção, diz o contrário: modelo pronto. Em 2026, o bloco que surge de baixo em
            cada rolagem já é lido como página montada às pressas, ou gerada.
          </p>
          <p className={shared.body}>
            E há o que ela não faz. Nos estudos, a narrativa conduzida pela rolagem melhora a
            experiência de quem lê, não a compreensão.
          </p>
        </div>
      </div>
    </section>
  )
}
