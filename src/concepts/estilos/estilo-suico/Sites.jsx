import { useId } from 'react'
import { SITE_COLUMNS, SITES, THIS_PAGE } from './data.js'
import Ficha from './parts/Ficha.jsx'
import GridSection from './parts/GridSection.jsx'
import text from './parts/text.module.css'
import styles from './sites.module.css'

/*
 * Sete sites medidos: o quadro de dados, com esta página na última linha,
 * medida do mesmo jeito. Nenhum logotipo nem captura: cada nome abre o site
 * de verdade, em outra aba.
 */

function Accent({ accent }) {
  if (!accent) return 'nenhum'
  return (
    <span className={styles.accent}>
      {/* A amostra tem a cor medida no site. */}
      <span className={styles.swatch} style={{ background: accent.color }} aria-hidden="true" />
      {accent.name}
    </span>
  )
}

export default function Sites() {
  const noteId = useId()

  const rows = SITES.map((site) => ({
    id: site.id,
    head: (
      <>
        <a href={site.url} target="_blank" rel="noopener noreferrer" aria-describedby={noteId}>
          {site.name}
        </a>
        <span className={styles.what}>{site.what}</span>
      </>
    ),
    cells: {
      font: site.font,
      left: site.left,
      corners: site.corners,
      accent: <Accent accent={site.accent} />,
      cols: site.cols,
    },
  }))

  rows.push({
    id: 'esta-pagina',
    current: true,
    head: (
      <>
        Esta página
        <span className={styles.what}>tela do guia</span>
      </>
    ),
    cells: {
      font: 'Schibsted Grotesk',
      left: THIS_PAGE.left,
      corners: '0 px',
      accent: <Accent accent={{ name: 'vermelho', color: 'var(--sw-red)' }} />,
      cols: '12',
    },
  })

  return (
    <GridSection id="sete-sites-medidos" number={3} title="Sete sites medidos">
      <p className={text.lead}>
        Medição nossa em 29 de novembro de 2026: a página inicial de cada site,
        numa janela de 1440 × 900 px.
      </p>
      <p id={noteId} className={`${text.note} ${styles.noteSpace}`}>
        Os nomes abrem os sites em outra aba.
      </p>

      <Ficha columns={SITE_COLUMNS} rows={rows} className={styles.table} />

      <ul className={styles.findings}>
        <li>
          <strong>Uma família de letra em todos os sete.</strong> O que muda de uma
          parte para outra é o tamanho e o peso.
        </li>
        <li>
          <strong>Texto à esquerda e quase nada em caixa alta:</strong> de 0% a 4%
          do texto.
        </li>
        <li>
          <strong>O canto é o que mais afrouxa:</strong> reto ou quase em quatro
          sites, pílula em três, inclusive no museu de design.
        </li>
        <li>
          <strong>Nenhum vermelho é o puro da bandeira:</strong> os três sites
          suíços escurecem o seu para passar no contraste.
        </li>
      </ul>

      <p className={`${text.body} ${styles.systems}`}>
        Os sistemas de design fazem o mesmo: o da IBM usa 16 colunas e botões de
        canto reto; o da Confederação Suíça, uma letra só.
      </p>
    </GridSection>
  )
}
