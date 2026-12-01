import { useState } from 'react'
import { isWarm, lightWord, MODELS, ORDER_NAMES, order, satWord, sliceColor, STEPS, wrap } from './color.js'
import Block from './parts/Block.jsx'
import Wheel from './parts/Wheel.jsx'
import styles from './lab.module.css'

const LENSES = [
  { id: 'nenhum', name: 'Só a minha cor' },
  { id: 'opostas', name: 'Oposta e vizinhas' },
  { id: 'ordens', name: 'Primárias e secundárias' },
  { id: 'temperatura', name: 'Quentes e frias' },
]

/*
 * O laboratório: o círculo grande, em que se clica para escolher a cor, e os
 * controles de saturação e luminosidade. Tudo o que muda aqui muda na página
 * inteira, menu incluído: a página dá a volta no círculo a partir da cor
 * escolhida.
 */
export default function Lab({ lab, index }) {
  const [lens, setLens] = useState('opostas')
  const { model, base, names } = lab
  const opposite = wrap(base + 6)

  // As cores da leitura ao lado do círculo, nas medidas atuais da página.
  const chip = (step) => ({ '--sh': lab.hueOf(wrap(step - base)) })

  const readout = [
    { label: 'Sua cor', step: base, note: `${ORDER_NAMES[order(base)]}, ${isWarm(model, base) ? 'quente' : 'fria'}` },
    { label: 'A oposta', step: opposite, note: 'do outro lado: o maior contraste' },
    { label: 'Vizinha', step: wrap(base - 1), note: 'uma fatia antes' },
    { label: 'Vizinha', step: wrap(base + 1), note: 'uma fatia depois' },
  ]

  return (
    <Block
      id="laboratorio"
      index={index}
      lab={lab}
      title="Laboratório"
      lede="Escolha uma cor no círculo e mexa na força e no claro dela. A página inteira dá a volta a partir da sua escolha."
    >
      <div className={styles.lab}>
        <div className={styles.stage}>
          <Wheel
            model={model}
            base={base}
            highlight={lens}
            sat={lab.sat}
            onPick={lab.chooseBase}
            className={styles.wheel}
          />
          <fieldset className={styles.lenses}>
            <legend className={styles.legend}>Mostrar no círculo</legend>
            {LENSES.map((l) => (
              <label key={l.id} className={styles.pill}>
                <input
                  type="radio"
                  name="cc-lente"
                  checked={lens === l.id}
                  onChange={() => setLens(l.id)}
                  className={styles.radio}
                />
                <span>{l.name}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className={styles.controls}>
          <fieldset className={styles.group}>
            <legend className={styles.legend}>Círculo</legend>
            <div className={styles.pills}>
              {Object.values(MODELS).map((m) => (
                <label key={m.id} className={styles.pill}>
                  <input
                    type="radio"
                    name="cc-modelo"
                    checked={model === m.id}
                    onChange={() => lab.chooseModel(m.id)}
                    className={styles.radio}
                  />
                  <span>{m.name}</span>
                </label>
              ))}
            </div>
            <p className={styles.hint}>{MODELS[model].caption}</p>
          </fieldset>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              Matiz: <strong>{names[base]}</strong>
            </legend>
            <div className={styles.swatches}>
              {Array.from({ length: STEPS }, (_, step) => (
                <label key={step} className={styles.swatch} title={names[step]}>
                  <input
                    type="radio"
                    name="cc-matiz"
                    checked={base === step}
                    onChange={() => lab.chooseBase(step)}
                    className={styles.radio}
                  />
                  <span style={{ background: sliceColor(model, step) }} aria-hidden="true" />
                  <span className="sr-only">{names[step]}</span>
                </label>
              ))}
            </div>
            <p className={styles.hint}>Ou clique numa fatia do círculo.</p>
          </fieldset>

          <div className={styles.group}>
            <label className={styles.slider}>
              <span className={styles.legend}>
                Saturação: <strong>{satWord(lab.sat)}</strong>
              </span>
              <input
                type="range"
                min="0"
                max="125"
                step="5"
                value={lab.sat}
                onChange={(e) => lab.chooseSat(Number(e.target.value))}
                aria-valuetext={`${lab.sat}: ${satWord(lab.sat)}`}
                className={`${styles.range} ${styles.satRange}`}
                style={{ '--sh': lab.hueOf(0) }}
              />
              <span className={styles.ends} aria-hidden="true">
                <span>cinza, no centro</span>
                <span>pura, na borda</span>
              </span>
            </label>
          </div>

          <div className={styles.group}>
            <label className={styles.slider}>
              <span className={styles.legend}>
                Luminosidade: <strong>{lightWord(lab.light)}</strong>
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={lab.light}
                onChange={(e) => lab.chooseLight(Number(e.target.value))}
                aria-valuetext={`${lab.light}: ${lightWord(lab.light)}`}
                className={`${styles.range} ${styles.lightRange}`}
                style={{ '--sh': lab.hueOf(0) }}
              />
              <span className={styles.ends} aria-hidden="true">
                <span>com preto</span>
                <span>com branco</span>
              </span>
            </label>
            <p className={styles.hint}>Muda as placas dos títulos. Quando a placa escurece, a letra vira branca.</p>
          </div>

          <ul className={styles.readout} aria-label="A sua cor e as que se relacionam com ela">
            {readout.map((r, i) => (
              <li key={i} style={chip(r.step)}>
                <span className={styles.chip} aria-hidden="true" />
                <span>
                  <span className={styles.readLabel}>{r.label}</span>
                  <strong>{names[r.step]}</strong>
                  <span className={styles.readNote}>{r.note}</span>
                </span>
              </li>
            ))}
          </ul>

          <button type="button" className={styles.reset} onClick={lab.reset}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </Block>
  )
}
