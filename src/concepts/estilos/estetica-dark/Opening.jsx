import { ACCENTS, GROUNDS, INKS, LAYERS, ratio } from './data.js'
import Options from './parts/Options.jsx'
import styles from './opening.module.css'

/* O que a página está dizendo agora, conforme o laboratório. */
function stateText(lab) {
  const { inkRatio, accentRatio } = lab.palette
  if (lab.ink === 'cinza')
    return `Cinza da moda: elegante na apresentação, ${ratio(inkRatio)} na leitura. Reprova: o mínimo é 4,5:1.`
  if (lab.layers === 'sombra')
    return 'Camadas por sombra: os blocos desta página continuam lá, mas a sombra some no escuro e eles se perdem no fundo.'
  if (lab.accent === 'crua')
    return `Cor crua: o azul que brilha num fundo branco escurece aqui. Como texto, fica em ${ratio(accentRatio)}.`
  if (lab.ink === 'branco' && lab.ground === 'preto')
    return 'Preto total e branco puro: 21:1, o máximo possível. Contraste demais: a letra começa a brilhar em volta.'
  if (lab.ground === 'preto')
    return 'Preto total: o fundo mais escuro que existe. Nenhuma superfície pode ser mais escura que ele.'
  if (lab.ground === 'noite')
    return 'Azul-noite: o escuro com um pouco da cor da marca. Ainda é escuro, mas já não é neutro.'
  return `Texto a ${ratio(inkRatio)} do fundo. Confortável, sem o brilho do branco puro.`
}

/*
 * A abertura é o laboratório. No alto, a luz de palco cai sobre o nome. Embaixo,
 * a mesa com os quatro ajustes do escuro: fundo, texto, destaque e camadas.
 * Cada um muda a página inteira, menu incluído.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div className={styles.stage}>
        <p className={styles.eyebrow}>Estilos visuais</p>
        <p className={styles.title} aria-hidden="true">
          Modo escuro
          <span className={styles.titleSub}>e a estética dark</span>
        </p>
        <p className={styles.lede}>
          Fundo escuro como identidade de um site, não só como opção do sistema. Parece simples, preto e letra branca,
          mas o escuro que funciona é feito de quatro ajustes. Mexa neles e veja a página inteira mudar.
        </p>
      </div>

      <div className={styles.desk} role="group" aria-labelledby="dk-lab-titulo">
        <h2 id="dk-lab-titulo" className="sr-only">
          Laboratório: troque o fundo, o texto, a cor de destaque e as camadas desta página
        </h2>

        <Options
          name="dk-fundo"
          legend="Fundo"
          options={GROUNDS}
          value={lab.ground}
          onChange={lab.setGround}
          render={(o) => (
            <>
              <span className={styles.swatch} style={{ background: o.color }} aria-hidden="true" />
              <span className={styles.optName}>{o.name}</span>
              <span className={styles.optCaption}>{o.caption}</span>
            </>
          )}
          className={styles.grounds}
        />

        <Options
          name="dk-texto"
          legend="Texto"
          options={INKS}
          value={lab.ink}
          onChange={lab.setInk}
          render={(o) => (
            <>
              <span className={styles.letters} style={{ color: o.color }} aria-hidden="true">
                Aa
              </span>
              <span className={styles.optName}>{o.name}</span>
            </>
          )}
          className={styles.inks}
        />

        <Options
          name="dk-destaque"
          legend="Destaque"
          options={ACCENTS}
          value={lab.accent}
          onChange={lab.setAccent}
          render={(o) => (
            <>
              <span className={styles.dot} style={{ background: o.color }} aria-hidden="true" />
              <span className={styles.optName}>{o.name}</span>
            </>
          )}
          className={`${styles.pair} ${styles.accent}`}
        />

        <Options
          name="dk-camadas"
          legend="Camadas"
          options={LAYERS}
          value={lab.layers}
          onChange={lab.setLayers}
          render={(o) => (
            <>
              <span className={styles.stack} data-layers={o.id} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className={styles.optName}>{o.name}</span>
            </>
          )}
          className={`${styles.pair} ${styles.layers}`}
        />

        <div className={styles.readout}>
          <p className={styles.state} aria-live="off">
            {stateText(lab)}
          </p>
          <button type="button" className={styles.reset} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
