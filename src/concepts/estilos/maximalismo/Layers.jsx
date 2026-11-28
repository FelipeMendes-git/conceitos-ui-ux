import { LAYERS, MAX_VOLUME, VOLUME_NAMES, systemAt } from './data.js'
import Sign from './parts/Sign.jsx'
import styles from './layers.module.css'

/*
 * "As cinco camadas": a anatomia do maximalismo e o laboratório da tela, numa
 * peça só. Numa página comercial, este é o lugar da lista de recursos.
 *
 * O controle de volume tira e devolve as camadas da página inteira, do menu
 * ao rodapé. Cada camada da lista sabe se está ligada e diz quanto pesa.
 */

// A frase do painel: o que mudou na página ao chegar neste volume.
function whatChanged(volume, calm) {
  if (volume === 0) {
    return 'A página é a mesma: mesmo texto, mesma ordem, mesmos botões. O que sobrou é o sistema que segura o excesso: a grade, a hierarquia e as peças.'
  }

  // Quem pediu menos movimento no aparelho não vê nada balançar. A página
  // diz isso em vez de descrever um movimento que não acontece.
  if (volume === MAX_VOLUME && calm) {
    return 'O seu aparelho pede menos movimento. Por isso as etiquetas ficam paradas: a página respeita o pedido.'
  }

  return LAYERS.find((layer) => layer.level === volume).changed
}
export default function Layers({ volume, onVolume, arriving, calm }) {
  const system = systemAt(volume)

  return (
    <section id="camadas" className={styles.band} aria-labelledby="camadas-titulo">
      <div className={styles.column}>
        <Sign id="camadas-titulo" tone="ink" className={styles.title}>
          As cinco camadas
        </Sign>

        <div className={styles.intro}>
          <p>
            No maximalismo, a página se enche de cor, de letra enorme, de
            estampa e de camadas, até quase não sobrar vazio.
          </p>
          <p>
            Esta página é montada assim, em cinco camadas. Baixe o volume e
            veja cada uma sair, daqui até o menu.
          </p>
        </div>

        {/* ---------- O volume ---------- */}
        <div className={styles.volume} role="group" aria-labelledby="volume-title">
          <h3 id="volume-title" className={styles.volumeTitle}>
            Volume da página
          </h3>

          <div className={styles.dial}>
            {/* No fim da escala o botão avisa que está desligado, mas continua
                alcançável pelo teclado: quem chegou ao zero apertando "Menos"
                não perde o lugar em que estava. */}
            <button
              type="button"
              className={styles.nudge}
              onClick={() => onVolume((v) => v - 1)}
              aria-disabled={volume === 0}
            >
              Menos
            </button>

            <ol className={styles.steps}>
              {VOLUME_NAMES.map((name, level) => (
                <li key={name}>
                  <button
                    type="button"
                    className={styles.step}
                    data-level={level}
                    data-on={level <= volume ? '' : undefined}
                    aria-pressed={level === volume}
                    onClick={() => onVolume(level)}
                  >
                    {/* O número fica na caixa de cor; o nome, fora dela, em
                        preto sobre branco, para ser lido em qualquer volume. */}
                    <span className={styles.stepBox}>{level}</span>
                    <span className={styles.stepName}>{name}</span>
                  </button>
                </li>
              ))}
            </ol>

            <button
              type="button"
              className={styles.nudge}
              onClick={() => onVolume((v) => v + 1)}
              aria-disabled={volume === MAX_VOLUME}
            >
              Mais
            </button>
          </div>

          <p className={styles.ends} aria-hidden="true">
            <span>menos é mais</span>
            <span>mais é mais</span>
          </p>

          <div className={styles.readout}>
            <div className={styles.readoutText}>
              <p className={styles.readoutNow}>
                Volume {volume} de {MAX_VOLUME}
              </p>
              <p>{whatChanged(volume, calm)}</p>
            </div>

            {/* Os números do sistema, que mudam com o volume. */}
            <div className={styles.system}>
              <p className={styles.systemTitle}>Em uso agora</p>
              <dl className={styles.stats}>
                <div className={styles.stat}>
                  <dt>{system.inks === 1 ? 'tinta' : 'tintas'}</dt>
                  <dd>{system.inks}</dd>
                </div>
                <div className={styles.stat}>
                  <dt>{system.families === 1 ? 'família de letra' : 'famílias de letra'}</dt>
                  <dd>{system.families}</dd>
                </div>
                <div className={styles.stat}>
                  <dt>{system.prints === 1 ? 'estampa' : 'estampas'}</dt>
                  <dd>{system.prints}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Anúncio para leitores de tela. Fica calado durante a entrada,
              senão leria seis volumes seguidos. */}
          <p className="sr-only" aria-live="polite">
            {arriving ? '' : `Volume ${volume} de ${MAX_VOLUME}: ${VOLUME_NAMES[volume]}.`}
          </p>
        </div>

        {/* ---------- As camadas ---------- */}
        <ol className={styles.layers}>
          {LAYERS.map((layer) => {
            const on = layer.level <= volume
            return (
              <li key={layer.level} className={styles.layer} data-level={layer.level} data-on={on ? '' : undefined}>
                <p className={styles.layerNumber} aria-hidden="true">
                  {layer.level}
                </p>
                <h3 className={styles.layerName}>{layer.name}</h3>
                <p className={styles.layerDoes}>{layer.does}</p>
                <p className={styles.layerCost}>
                  <span className={styles.layerCostLabel}>Peso:</span> {layer.cost}
                </p>
                <p className={styles.layerState}>{on ? 'ligada' : 'desligada'}</p>
              </li>
            )
          })}
        </ol>

        <p className={styles.result}>
          O sexto ingrediente não é uma camada. É o que sobra quando as cinco
          estão ligadas: quase nenhum vazio.
        </p>
      </div>
    </section>
  )
}
