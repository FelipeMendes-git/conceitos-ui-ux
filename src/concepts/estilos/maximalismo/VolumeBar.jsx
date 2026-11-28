import { useState } from 'react'
import { MAX_VOLUME, VOLUME_NAMES } from './data.js'
import styles from './volumeBar.module.css'

/*
 * A barra do pé da janela. Só aparece quando o volume não está no máximo:
 * lembra em que volume a página está e deixa mexer nele de qualquer ponto,
 * sem voltar ao controle principal.
 *
 * Um cuidado com quem usa o teclado: se a pessoa devolve o volume ao máximo
 * por um botão daqui, a barra sumiria com o foco dentro dela, e o foco se
 * perderia. Por isso a barra espera: continua na tela enquanto o foco do
 * teclado estiver nela, e só some quando ele sai.
 */
export default function VolumeBar({ volume, onVolume, hidden }) {
  const [keyboardInside, setKeyboardInside] = useState(false)

  if (hidden && !keyboardInside) return null

  const atMax = volume === MAX_VOLUME

  return (
    <div
      className={styles.bar}
      role="group"
      aria-label="Volume da página"
      // Só o foco do teclado segura a barra; o clique do mouse, não.
      onFocus={(event) => setKeyboardInside(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardInside(false)
      }}
    >
      <p className={styles.now}>
        Volume {volume} de {MAX_VOLUME}: {VOLUME_NAMES[volume]}
      </p>
      <div className={styles.buttons}>
        {/* Nas pontas da escala, o botão avisa que está desligado, mas
            continua alcançável pelo teclado: ninguém perde o lugar. */}
        <button
          type="button"
          className={styles.button}
          onClick={() => onVolume((v) => v - 1)}
          aria-disabled={volume === 0}
        >
          Menos
        </button>
        <button type="button" className={styles.button} onClick={() => onVolume((v) => v + 1)} aria-disabled={atMax}>
          Mais
        </button>
        <button type="button" className={styles.button} onClick={() => onVolume(MAX_VOLUME)} aria-disabled={atMax}>
          Devolver tudo
        </button>
      </div>
    </div>
  )
}
