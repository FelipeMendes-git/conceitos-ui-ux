import Section from '../../../shared/Section.jsx'
import { PIECES } from './data.js'
import styles from './sections.module.css'

const MENU_NOW = { aberto: 'Aberto', recolhido: 'Recolhido', miniatura: 'Miniatura' }

/*
 * As seis peças. Cada uma mostra, em coral, como está nesta folha agora.
 */
export default function Pieces({ sheet }) {
  // Abaixo de 900 px de janela o menu do guia é uma gaveta, aberta por um botão.
  const menu = window.innerWidth <= 900 ? 'Gaveta' : MENU_NOW[sheet.menu]
  const now = { ...sheet.arrangement.now, menu, letra: `${sheet.titleSize} px` }
  const onPhone = sheet.device.id === 'celular'

  return (
    <Section title="Seis peças que se rearrumam" className={styles.pieces}>
      <ul className={styles.pieceGrid}>
        {PIECES.map((piece) => (
          <li key={piece.id}>
            <h3>{piece.name}</h3>
            <p className={styles.now}>
              <span className="sr-only">Agora: </span>
              {now[piece.id]}
            </p>
            <p>{piece.text}</p>
            {piece.id === 'botao' && (
              <button
                type="button"
                className={styles.action}
                onClick={() => (onPhone ? sheet.choosePreset('tablet') : sheet.choosePreset('celular'))}
              >
                {onPhone ? 'Ver no tablet' : 'Ver no celular'}
              </button>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
