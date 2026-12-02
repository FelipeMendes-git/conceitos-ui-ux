import styles from './signal.module.css'

/*
 * Um aviso do código de cores da página. Cada sinal tem três coisas: a cor,
 * uma forma e uma palavra. A cor sozinha não basta (quem não distingue
 * vermelho de verde perderia o aviso), por isso as três andam juntas.
 *
 * Com o interruptor "Só a cor", a forma e a palavra saem da vista, mas
 * continuam para o leitor de tela: a demonstração é visual e não tira
 * informação de quem não a vê.
 */

export const SIGNAL_WORDS = {
  erro: 'Erro',
  atencao: 'Atenção',
  certo: 'Certo',
  nota: 'Nota',
}

// As formas: octógono com x, triângulo com !, círculo com visto, quadrado com i.
function Shape({ kind }) {
  return (
    <svg className={styles.shape} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      {kind === 'erro' && (
        <>
          <polygon points="6,1 14,1 19,6 19,14 14,19 6,19 1,14 1,6" />
          <path d="M7 7l6 6M13 7l-6 6" className={styles.glyph} />
        </>
      )}
      {kind === 'atencao' && (
        <>
          <polygon points="10,1 19.5,18.5 0.5,18.5" />
          <path d="M10 7.5v5M10 14.8v.6" className={styles.glyph} />
        </>
      )}
      {kind === 'certo' && (
        <>
          <circle cx="10" cy="10" r="9.2" />
          <path d="M5.8 10.3l2.8 2.8 5.6-6" className={styles.glyph} />
        </>
      )}
      {kind === 'nota' && (
        <>
          <rect x="1" y="1" width="18" height="18" />
          <path d="M10 9v6M10 5.6v.6" className={styles.glyph} />
        </>
      )}
    </svg>
  )
}

export default function Signal({ kind, term, children, as: Tag = 'div', className = '' }) {
  return (
    <Tag className={`${styles.signal} ${className}`} data-kind={kind}>
      <p className={styles.tag}>
        <Shape kind={kind} />
        <span className={styles.word}>{SIGNAL_WORDS[kind]}</span>
      </p>
      <div className={styles.body}>
        {term && <strong className={styles.term}>{term}</strong>} {children}
      </div>
    </Tag>
  )
}
