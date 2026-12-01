import { useEffect, useState } from 'react'
import { HERO_LABELS, STATES } from './data.js'
import { useAction } from './lab.js'
import Btn from './parts/Btn.jsx'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. À esquerda, o nome e um botão grande que diz,
 * no próprio rótulo, em que estado está. À direita, os controles que mudam
 * todos os botões da página ao mesmo tempo, menu incluído.
 */
export default function Opening({ lab, labRef }) {
  const action = useAction({ lab, wait: 1500, hold: 2400 })
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [pressed, setPressed] = useState(false)

  // O estado que o botão grande mostra agora.
  const live = lab.silent
    ? 'normal'
    : lab.forced
      ? lab.force
      : action.phase !== 'idle'
        ? action.phase
        : pressed
          ? 'pressed'
          : hover
            ? 'hover'
            : focus
              ? 'focus'
              : 'normal'

  const { announce } = lab
  useEffect(() => {
    if (action.phase === 'loading') announce('Enviando.')
    if (action.phase === 'done') announce('Recebido.')
  }, [action.phase, announce])

  const status = lab.silent
    ? action.silentClicks === 0
      ? 'Clique no botão grande. Ele não vai mudar.'
      : `Você clicou ${action.silentClicks} ${action.silentClicks === 1 ? 'vez' : 'vezes'} e nada mudou. Num site, ${action.silentClicks === 1 ? 'seria 1 pedido' : `seriam ${action.silentClicks} pedidos`}, ou nenhum: não dá para saber.`
    : lab.forced
      ? 'Este botão, o menu e os da página estão no mesmo estado. Os exemplos mais abaixo mantêm os seus.'
      : action.ignored > 0
        ? `${action.ignored} ${action.ignored === 1 ? 'clique extra ignorado' : 'cliques extras ignorados'} enquanto carregava: nenhum pedido duplicado.`
        : 'Passe o mouse, clique ou chegue pelo Tab no botão grande.'

  const end = () => setPressed(false)

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Padrões de interface</p>
        <p className={styles.title} aria-hidden="true">
          Estados de um botão
        </p>
        <p className={styles.lede}>
          Um botão muda de cara conforme o que acontece com ele: o mouse chega, o dedo aperta, o site trabalha. Cada
          mudança é uma resposta. Sem elas, a pessoa clica no escuro.
        </p>

        <div className={styles.stage}>
          <Btn
            size="hero"
            state={lab.silent || lab.forced ? undefined : action.state}
            onClick={action.run}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
            onPointerLeave={() => {
              setHover(false)
              end()
            }}
            onPointerDown={() => setPressed(true)}
            onPointerUp={end}
            onPointerCancel={end}
            onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setPressed(true)}
            onKeyUp={end}
            onFocus={(e) => setFocus(e.currentTarget.matches(':focus-visible'))}
            onBlur={() => {
              setFocus(false)
              end()
            }}
          >
            {HERO_LABELS[live]}
          </Btn>
          <p className={styles.now} aria-hidden="true">
            <span>Estado agora</span>
            <strong>{STATES.find((s) => s.id === live).name}</strong>
          </p>
        </div>
      </div>

      <div ref={labRef} className={styles.lab} role="group" aria-labelledby="bt-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="bt-lab-titulo" className={styles.labTitle}>
          Mude os botões da página
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Os botões da página em</legend>
          <div className={styles.options}>
            {[{ id: 'vivos', name: 'Vivos', who: 'reagem a você' }, ...STATES].map((s) => (
              <label key={s.id} className={`${styles.option} ${s.id === 'vivos' ? styles.wide : ''}`}>
                <input
                  type="radio"
                  name="bt-forca"
                  checked={lab.force === s.id && !lab.silent}
                  onChange={() => lab.setForce(s.id)}
                  className="sr-only"
                />
                <span className={styles.optionFace}>
                  <span className={styles.swatch} data-swatch={s.id} aria-hidden="true" />
                  <span className={styles.optionName}>{s.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Resposta dos botões</legend>
          <div className={styles.options2}>
            {[
              { id: 'com', name: 'Com estados', caption: 'Cada ação tem resposta' },
              { id: 'sem', name: 'Sem estados', caption: 'Nada muda, nem no clique' },
            ].map((v) => (
              <label key={v.id} className={styles.option}>
                <input
                  type="radio"
                  name="bt-modo"
                  checked={lab.mode === v.id}
                  onChange={() => lab.setMode(v.id)}
                  className="sr-only"
                />
                <span className={`${styles.optionFace} ${styles.tall}`}>
                  <span className={styles.optionName}>{v.name}</span>
                  <span className={styles.optionCaption}>{v.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className={styles.status} aria-hidden="true">
          {status}
        </p>

        <div className={styles.actions}>
          <Btn variant="secondary" onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </Btn>
        </div>
      </div>
    </div>
  )
}
