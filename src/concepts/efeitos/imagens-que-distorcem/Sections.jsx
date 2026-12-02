import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, EFFECTS, FIT, FIT_WORDS, NOT_THIS, ORIGIN, PHOTOS, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import Photo from './parts/Photo.jsx'
import ui from './parts/ui.module.css'
import { useLiveStats } from './useDistort.js'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "Os cinco efeitos": cada um com uma foto e o botão que veste a página
   inteira com ele. A foto mostra o efeito que estiver vestido. */
export function Effects({ index, lab }) {
  return (
    <Block
      id="os-efeitos"
      index={index}
      title="Os cinco efeitos"
      lede="Todos fazem a mesma coisa: cada pixel busca a cor num lugar vizinho. Muda só a regra de onde buscar."
    >
      <div className={styles.effects}>
        {EFFECTS.map((e, i) => {
          const photo = PHOTOS[e.photo]
          const isOn = lab.effect === e.id
          return (
            <article key={e.id} className={styles.effect} data-shape={e.id} data-on={isOn}>
              <Photo src={photo.src} alt={photo.alt} className={styles.effectPhoto} />
              <div className={styles.effectBody}>
                <p className={ui.tag}>
                  {String(i + 1).padStart(2, '0')} · {photo.place}
                </p>
                <h3 className={styles.effectName}>{e.name}</h3>
                <p className={styles.text}>{e.does}</p>
                <p className={styles.where}>{e.where}</p>
                {isOn ? (
                  <p className={styles.on}>
                    <span aria-hidden="true">●</span> Vestindo todas as fotos agora
                  </p>
                ) : (
                  <button type="button" className={ui.button} onClick={() => lab.setEffect(e.id)}>
                    Vestir a página com {e.name}
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </Block>
  )
}

/* "Num site de verdade": cada lugar de um site, se o efeito entra e onde
   ele está nesta página. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Entra onde a foto é convite. Sai de onde a foto é prova ou informação."
    >
      <ol className={styles.list}>
        {SITE_PIECES.map((p) => (
          <li key={p.id} className={styles.row}>
            <p className={styles.fit} data-fit={p.fit}>
              {FIT_WORDS[p.fit]}
            </p>
            <h3 className={styles.rowName}>{p.name}</h3>
            <p className={styles.text}>{p.how}</p>
            <p className={styles.here}>
              <span className={ui.tag}>Nesta página</span>
              {p.here}
            </p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* "Onde aplicar", com o que o efeito comunica. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Onde a imagem vende o clima. Onde ela precisa mostrar o produto ou um dado, atrapalha."
    >
      <div className={styles.says}>
        <p className={styles.saysBig}>{SAYS.passa}</p>
        <dl className={styles.saysList}>
          <div>
            <dt className={ui.tag}>Combina com</dt>
            <dd>{SAYS.combina}</dd>
          </div>
          <div>
            <dt className={ui.tag}>Não combina com</dt>
            <dd>{SAYS.naoCombina}</dd>
          </div>
        </dl>
      </div>

      <div className={styles.grid3}>
        {FIT.map((f) => (
          <article key={f.id} className={styles.cell}>
            <h3 className={styles.cellName}>{f.label}</h3>
            <p className={styles.verdict} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span>
              {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O número de "Placa de vídeo e bateria", ao vivo. */
function Live({ lab }) {
  const { drawing, fps } = useLiveStats()
  if (lab.paused) return 'Parada'
  if (drawing === 0) return 'Zero agora'
  if (fps === 0) return 'Em repouso'
  return `${drawing} ${drawing === 1 ? 'foto' : 'fotos'} × ${fps}/s`
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, weight, lab }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="O efeito é leve de baixar. Pesam as fotos e o trabalho do aparelho enquanto elas se mexem."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.id} className={styles.cell}>
            <h3 className={ui.tag}>{c.term}</h3>
            <p className={styles.figure}>
              {c.figureKey === 'weight' ? weight : c.figureKey === 'live' ? <Live lab={lab} /> : c.figure}
            </p>
            <p className={styles.text}>{c.text}</p>
            {c.stillButton && (
              <button type="button" className={`${ui.button} ${styles.push}`} onClick={lab.togglePause} aria-pressed={lab.paused}>
                {lab.paused ? 'Soltar as fotos' : 'Ver a página parada'}
              </button>
            )}
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real", com a origem em uma linha. */
export function World({ index }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={styles.cell}>
            <h3 className={styles.cellName}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além". */
export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <div className={styles.grid4}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={styles.cell}>
            <h3 className={styles.cellName}>{n.term}</h3>
            <p className={styles.text}>{n.text}</p>
          </article>
        ))}
      </div>

      <div className={styles.closing}>
        <div>
          <h3 className={styles.subhead}>Para ir além</h3>
          <RelatedLinks items={RELATED} className={styles.related} />
        </div>
        <div className={styles.last}>
          <p className={styles.cellName}>Uma última vez</p>
          <p className={styles.text}>
            {lab.paused
              ? 'As fotos estão paradas. É o que vê quem pediu menos movimento: as mesmas fotos, inteiras.'
              : 'Pare as fotos e role a página de volta: tudo continua no lugar, só não se mexe. É a versão para quem pede menos movimento.'}
          </p>
          <button type="button" className={`${ui.button} ${ui.solid}`} onClick={lab.togglePause} aria-pressed={lab.paused}>
            {lab.paused ? 'Soltar as fotos' : 'Parar as fotos'}
          </button>
        </div>
      </div>
    </Block>
  )
}
