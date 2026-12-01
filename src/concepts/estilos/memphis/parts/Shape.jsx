import styles from './shape.module.css'

/*
 * Uma forma solta do Memphis, desenhada pelo navegador (nada de imagem).
 *
 * As formas cheias têm o contorno preto da página (some quando o contorno é
 * desligado). As de linha (rabisco e zigue-zague) são o próprio traço. As de
 * padrão (pontos, grade, listras) são um recorte de estampa: com o padrão
 * desligado, viram cor lisa.
 *
 * "color" é c1 a c5: a cor vem da paleta em vista.
 */
export default function Shape({ shape, color = 'c1', className = '', style }) {
  const common = {
    className: `${styles.shape} ${className}`,
    style: { '--fill': `var(--mp-${color})`, ...style },
    'data-forma': shape,
    'aria-hidden': true,
  }

  if (shape === 'pontos' || shape === 'grade' || shape === 'listras') {
    return <span {...common} />
  }

  return (
    <svg {...common} viewBox="0 0 100 100" focusable="false">
      {SVG[shape]}
    </svg>
  )
}

const SVG = {
  circulo: <circle className={styles.solid} cx="50" cy="50" r="44" />,
  anel: (
    <>
      <circle className={styles.ring} cx="50" cy="50" r="37" />
      <circle className={styles.ringEdge} cx="50" cy="50" r="46" />
      <circle className={styles.ringEdge} cx="50" cy="50" r="28" />
    </>
  ),
  triangulo: <path className={styles.solid} d="M50 8 L94 88 L6 88 Z" strokeLinejoin="round" />,
  meialua: <path className={styles.solid} d="M6 70 A44 44 0 0 1 94 70 Z" strokeLinejoin="round" />,
  cruz: <path className={styles.solid} d="M38 8 H62 V38 H92 V62 H62 V92 H38 V62 H8 V38 H38 Z" strokeLinejoin="round" />,
  rabisco: <path className={styles.line} d="M4 50 Q16 22 28 50 T52 50 T76 50 T100 50" />,
  zigue: <path className={styles.line} d="M4 62 L20 38 L36 62 L52 38 L68 62 L84 38 L98 58" />,
}
