import { useEffect, useRef, useState } from 'react'
import { fmt } from './color.js'
import { PRESETS, ROLES } from './data.js'
import { ratioToSlider, sliderToRatio, SLIDER_MAX } from './ink.js'
import styles from './lab.module.css'

/*
 * O painel de teste: o controle de contraste da página e o verificador.
 *
 * O painel é a única parte da página que não muda com o controle. Ele fica
 * sempre legível de propósito, para o visitante conseguir voltar depois de
 * apagar o resto. Quando ele sai da tela, uma versão resumida aparece no
 * canto, para o visitante descer a página e continuar mexendo.
 */

function Slider({ lab, id }) {
  return (
    <input
      id={id}
      type="range"
      className={styles.slider}
      min={0}
      max={SLIDER_MAX}
      value={ratioToSlider(lab.ratio)}
      aria-valuetext={`${fmt(lab.ratio)} para 1`}
      style={{ '--fill': `${(ratioToSlider(lab.ratio) / SLIDER_MAX) * 100}%` }}
      onChange={(e) => lab.chooseRatio(sliderToRatio(Number(e.target.value)))}
      onKeyUp={lab.announceNow}
      onPointerUp={lab.announceNow}
    />
  )
}

/* A marca de "passa" e "não passa" é forma e palavra, não só cor. */
function Result({ pass }) {
  return (
    <span className={styles.result} data-pass={pass}>
      <span className={styles.mark} aria-hidden="true" />
      {pass ? 'Passa' : 'Não passa'}
    </span>
  )
}

export function Panel({ lab, panelRef }) {
  return (
    <section ref={panelRef} className={styles.panel} aria-labelledby="painel-titulo">
      <div className={styles.control}>
        <h2 id="painel-titulo" className={styles.panelTitle}>
          <label htmlFor="contraste">Contraste do texto desta página</label>
        </h2>
        <p className={styles.readout} aria-hidden="true">
          {fmt(lab.ratio)}
          <span className={styles.readoutUnit}>: 1</span>
        </p>
        <Slider lab={lab} id="contraste" />
        <div className={styles.scale} aria-hidden="true">
          <span>apagado</span>
          <span>preto no papel</span>
        </div>
        <div className={styles.presets} role="group" aria-label="Atalhos">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              className={styles.preset}
              aria-pressed={Math.abs(lab.ratio - p.ratio) < 0.05}
              onClick={() => lab.chooseRatio(p.ratio, { announce: true })}
            >
              {p.name} <span className={styles.presetValue}>{fmt(p.ratio)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.checker}>
        <table className={styles.table}>
          <caption className={styles.caption}>
            Esta página, agora: <strong>{lab.passing} de {ROLES.length}</strong> passam
          </caption>
          <thead>
            <tr>
              <th scope="col">Peça</th>
              <th scope="col">Contraste</th>
              <th scope="col">Mínimo</th>
              <th scope="col">Resultado</th>
            </tr>
          </thead>
          <tbody>
            {lab.checks.map((c) => (
              <tr key={c.id}>
                <th scope="row">
                  <span className={styles.swatch} style={{ background: lab.colors[c.id] }} aria-hidden="true" />
                  {c.name}
                </th>
                <td className={styles.num}>{fmt(c.value)}</td>
                <td className={styles.num}>{fmt(c.min)}</td>
                <td>
                  <Result pass={c.pass} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.note}>
          Este painel não muda: fica sempre legível, para você conseguir voltar. O resto da página, menu incluído,
          obedece ao controle.
        </p>
      </div>
    </section>
  )
}

/* A versão resumida, no canto da janela, quando o painel já passou. */
export function Pill({ lab, panelRef }) {
  const [shown, setShown] = useState(false)
  const pillRef = useRef(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const observer = new IntersectionObserver(([entry]) =>
      setShown(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    )
    observer.observe(panel)
    return () => observer.disconnect()
  }, [panelRef])

  return (
    <aside
      ref={pillRef}
      className={styles.pill}
      data-shown={shown}
      aria-label="Painel de teste resumido"
      aria-hidden={!shown}
      inert={!shown}
    >
      <label htmlFor="contraste-resumo" className={styles.pillLabel}>
        Texto <strong>{fmt(lab.ratio)} : 1</strong>
      </label>
      <Slider lab={lab} id="contraste-resumo" />
      <span className={styles.pillCount}>
        {lab.passing} de {ROLES.length} passam
      </span>
      <button
        type="button"
        className={styles.pillReset}
        onClick={() => lab.chooseRatio(PRESETS[0].ratio, { announce: true })}
      >
        Recomendado
      </button>
    </aside>
  )
}
