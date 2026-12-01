import styles from './motionSwitch.module.css'

/*
 * O interruptor de movimento da página.
 *
 * Quem já pediu menos movimento ao aparelho é atendido sem precisar dele; o
 * interruptor existe para quem não conhece essa opção. Reduzido, nada gira,
 * desliza, inclina ou prende; a cor, a barra do alto e o conteúdo ficam.
 */
export default function MotionSwitch({ motion }) {
  const { motionOn, deviceReduce, toggle } = motion

  return (
    <button
      type="button"
      role="switch"
      aria-checked={motionOn}
      // O pedido do aparelho vence: com ele ligado, o interruptor só informa.
      disabled={deviceReduce}
      className={styles.switch}
      onClick={toggle}
    >
      <span className={styles.label}>Movimento</span>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.knob} />
      </span>
      <span className={styles.state}>
        {motionOn ? 'ligado' : deviceReduce ? 'reduzido pelo aparelho' : 'reduzido'}
      </span>
    </button>
  )
}
