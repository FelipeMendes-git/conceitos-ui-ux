import { VOLUMES } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. À esquerda, o nome e um contador vermelho de
 * verdade: quantos avisos esta página já deu nesta visita. À direita, o
 * volume da página inteira.
 */
export default function Opening({ nn }) {
  const shown = nn.count > 99 ? '99+' : nn.count

  const status =
    nn.volume === 'muda'
      ? nn.ignored > 0
        ? `Você agiu ${nn.ignored} ${nn.ignored === 1 ? 'vez' : 'vezes'} e a página não respondeu. Deu certo? Não dá para saber.`
        : 'Aperte qualquer botão dos blocos abaixo: nada vai confirmar que funcionou.'
      : nn.noisy
        ? 'Faixa de promoção no topo, números no menu, um aviso a cada seção. Role e veja quanto você ainda lê.'
        : 'A página só avisa quando você faz algo. Aperte os botões do bloco 01.'

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Padrões de interface</p>
        <p className={styles.title} aria-hidden="true">
          Avisos e notificações
        </p>
        <p className={styles.lede}>
          Salvou, falhou, mudou, chegou coisa nova. O aviso é como o site conta o que aconteceu, no lugar certo e
          pelo tempo certo.
        </p>

        <p className={styles.counter}>
          <span className={styles.badge} data-zero={nn.count === 0} key={nn.count} aria-hidden="true">
            {shown}
          </span>
          <span className={styles.counterCap}>
            {nn.count === 1 ? 'aviso' : 'avisos'} desta página
            <br />
            nesta visita
          </span>
          <span className="sr-only">{`${nn.count} avisos desta página nesta visita`}</span>
        </p>
      </div>

      <div className={styles.lab} role="group" aria-labelledby="nn-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="nn-lab-titulo" className={styles.labTitle}>
          Quanto esta página avisa
        </h2>

        <fieldset className={styles.group}>
          <legend className="sr-only">Volume de avisos da página</legend>
          <div className={styles.dial} data-volume={nn.volume}>
            {VOLUMES.map((v) => (
              <label key={v.id} className={styles.option}>
                <input
                  type="radio"
                  name="nn-volume"
                  checked={nn.volume === v.id}
                  onChange={() => nn.setVolume(v.id)}
                  className="sr-only"
                />
                <span className={styles.face}>
                  <span className={styles.bars} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.optionName}>{v.name}</span>
                  <span className={styles.optionCap}>{v.cap}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className={styles.status} aria-live="polite">
          {status}
        </p>
      </div>
    </div>
  )
}
