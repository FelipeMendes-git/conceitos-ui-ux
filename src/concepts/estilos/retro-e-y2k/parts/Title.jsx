import styles from './title.module.css'

/*
 * Um título desenhado na letra de época, com o acabamento de cada passado.
 *
 * Três cópias do mesmo texto, uma sobre a outra, porque alguns acabamentos
 * precisam de camadas: nos anos 70, contornos em volta da letra, um maior que
 * o outro; no Y2K, a sombra e o contorno por baixo do cromo. Os passados que
 * não precisam de camadas escondem as de baixo.
 *
 * É só desenho: fica escondido dos leitores de tela, e quem usa o título
 * coloca o texto de verdade ao lado (o título da página, um rótulo).
 *
 * `sobre` diz em que cor ele está: no fundo da página ("chao") ou no painel
 * de leitura ("painel"). Nos anos 70 as cores das camadas se invertem no
 * painel chocolate, senão a letra chocolate sumiria nele.
 */
export default function Title({ texto, sabor, sobre = 'chao', className = '' }) {
  return (
    <span className={`${styles.title} ${className}`} data-letra={sabor} data-sobre={sobre} aria-hidden="true">
      <span className={styles.back}>{texto}</span>
      <span className={styles.mid}>{texto}</span>
      <span className={styles.top}>{texto}</span>
    </span>
  )
}
