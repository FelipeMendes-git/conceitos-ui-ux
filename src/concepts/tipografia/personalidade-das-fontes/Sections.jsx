import { useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { COSTS, DEFAULT_PHRASE, DOSES, FIT, NOT_THIS, ORIGIN, RELATED, TRAITS, VOICES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

const byId = Object.fromEntries(VOICES.map((v) => [v.id, v]))
// As seis vozes escolhidas de propósito; a do aparelho fica só no laboratório.
const CHOSEN = VOICES.filter((v) => v.id !== 'padrao')

/* "De onde vem a voz": a anatomia. Cada traço com duas letras lado a lado e
   como ele aparece na voz que a página está usando agora. */
export function Traits({ index, voice }) {
  return (
    <Block
      id="de-onde-vem"
      index={index}
      title="De onde vem a voz"
      lede="Personalidade de fonte é o que a letra faz sentir antes de ser lida. Seis traços do desenho decidem essa voz."
    >
      <div className={styles.grid3}>
        {TRAITS.map((t) => (
          <article key={t.id} className={styles.card}>
            <div className={styles.pair} aria-hidden="true">
              {t.pair.map((p) => (
                <figure key={p.label} className={styles.glyph}>
                  <span
                    className={styles.glyphSample}
                    style={{ fontFamily: p.family, fontWeight: p.weight, fontStretch: p.stretch }}
                  >
                    {t.sample}
                  </span>
                  <figcaption className={styles.glyphLabel}>{p.label}</figcaption>
                </figure>
              ))}
            </div>
            <h3 className={styles.name}>{t.name}</h3>
            <p className={styles.text}>{t.text}</p>
            <p className={`${styles.here} ${styles.push}`}>
              <span>Na voz de agora</span>
              {voice.traits[t.id]}
            </p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Seis vozes": o que cada uma comunica, com uma frase que o leitor pode
   trocar, escrita em todas ao mesmo tempo. */
export function Voices({ index, voiceId }) {
  const [phrase, setPhrase] = useState(DEFAULT_PHRASE)
  const shown = phrase.trim() || DEFAULT_PHRASE

  return (
    <Block
      id="o-que-comunica"
      index={index}
      title="Seis vozes"
      lede="A mesma frase muda de sentido conforme a letra. Escreva o nome da sua marca ou uma frase do seu site e ouça cada voz."
    >
      <div className={styles.field}>
        <label htmlFor="pf-frase" className={styles.fieldLabel}>
          Sua frase
        </label>
        <input
          id="pf-frase"
          type="text"
          value={phrase}
          maxLength={60}
          onChange={(e) => setPhrase(e.target.value)}
          className={styles.input}
          autoComplete="off"
          spellCheck="false"
        />
      </div>

      <div className={`${styles.grid3} ${styles.after}`}>
        {CHOSEN.map((v) => (
          <article key={v.id} className={`${styles.card} ${styles.voice}`} data-current={v.id === voiceId}>
            <p className={styles.phrase} data-voice={v.id} style={{ fontFamily: v.display }}>
              {shown}
            </p>
            <div className={styles.voiceHead}>
              <h3 className={styles.name}>{v.name}</h3>
              {v.id === voiceId && <span className={styles.badge}>Esta página agora</span>}
            </div>
            <p className={styles.text}>{v.passa}</p>
            <dl className={`${styles.list} ${styles.push}`}>
              <div>
                <dt>Combina com</dt>
                <dd>{v.combina}</dd>
              </div>
              <div>
                <dt>Evite em</dt>
                <dd>{v.evite}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Onde aplicar": quanta voz cada tipo de site aguenta e quais combinam,
   cada nome escrito na própria letra. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Toda página tem voz. O que muda é o volume: alto onde há pouco texto, baixo onde a pessoa lê, compara ou preenche."
    >
      <div className={styles.grid3}>
        {FIT.map((f) => (
          <article key={f.id} className={styles.card}>
            <h3 className={styles.name}>{f.label}</h3>
            <p className={styles.dose}>
              <span className={styles.doseBar} aria-hidden="true">
                {[1, 2, 3].map((i) => (
                  <span key={i} data-filled={i <= f.dose} />
                ))}
              </span>
              {DOSES[f.dose]}
            </p>
            <p className={styles.text}>{f.why}</p>
            <ul className={`${styles.chips} ${styles.push}`} aria-label="Vozes que combinam">
              {f.voices.map((id) => (
                <li key={id} className={styles.chip} data-voice={id} style={{ fontFamily: byId[id].display }}>
                  {byId[id].name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="A voz é quase de graça. O preço aparece quando a fonte é paga, quando são muitas ou quando a escolhida atrapalha a leitura."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.card}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real". */
export function World({ index }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={styles.card}>
            <p className={styles.figure}>{w.year}</p>
            <h3 className={styles.name}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além", com a última troca. */
export function Closing({ index, lab }) {
  const plain = lab.voiceId === 'padrao'

  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`${styles.card} ${styles.not}`}>
            <span className={styles.notMark} aria-hidden="true">
              ✕
            </span>
            <div>
              <h3 className={styles.name}>{n.term}</h3>
              <p className={styles.text}>{n.text}</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={`${styles.grid2} ${styles.closing}`}>
        <div className={`${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${styles.card} ${styles.again}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            {plain
              ? 'A página está na letra do aparelho. Devolva a voz clássica e veja o texto voltar a ter sotaque.'
              : 'Deixe a página na letra do aparelho e repare: as palavras são as mesmas, mas a voz some.'}
          </p>
          <button
            type="button"
            className={`${styles.primary} ${styles.push}`}
            onClick={() => (plain ? lab.reset() : lab.setVoice('padrao'))}
          >
            {plain ? 'Devolver a voz' : 'Usar a letra do aparelho'}
          </button>
        </div>
      </div>
    </Block>
  )
}
