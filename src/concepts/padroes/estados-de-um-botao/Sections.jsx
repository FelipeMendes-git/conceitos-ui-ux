import { useEffect, useRef, useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, RELATED, SAYS, STATES, WORLD } from './data.js'
import { useAction } from './lab.js'
import Block from './parts/Block.jsx'
import Btn from './parts/Btn.jsx'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "Os nove estados": a anatomia. Cada cartão mostra o mesmo botão parado num
   estado. Quando o laboratório força um estado, todos mudam juntos. */
export function States({ index }) {
  return (
    <Block
      id="os-estados"
      index={index}
      title="Os nove estados"
      lede="O mesmo botão, nove vezes. Quatro são provocados por você; quatro, pelo site; um é o botão em paz."
    >
      <div className={styles.grid3}>
        {STATES.map((s) => (
          <article key={s.id} className={styles.card}>
            <div className={styles.stage}>
              <Btn sample state={s.id === 'normal' ? undefined : s.id}>
                Comprar
              </Btn>
            </div>
            <div className={styles.row}>
              <h3 className={styles.name}>{s.name}</h3>
              <span className={styles.who} data-who={s.who}>
                {s.who === 'ninguém' ? 'em paz' : `por ${s.who}`}
              </span>
            </div>
            <p className={styles.text}>{s.shows}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* Uma linha no pé do cartão: o que aconteceu com os cliques. */
function Note({ lab, action, extra }) {
  let text = extra
  if (lab.silent && action?.silentClicks > 0)
    text = `${action.silentClicks} ${action.silentClicks === 1 ? 'clique' : 'cliques'} sem nenhuma resposta.`
  else if (action?.ignored > 0)
    text = `${action.ignored} ${action.ignored === 1 ? 'clique extra ignorado' : 'cliques extras ignorados'}.`
  return (
    <p className={styles.note} aria-live="polite">
      {text}
    </p>
  )
}

function SiteCard({ name, how, uses, children }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.text}>{how}</p>
      <div className={`${styles.stage} ${styles.push}`}>{children}</div>
      <p className={styles.uses}>
        <span>Estados em jogo</span>
        {uses}
      </p>
    </article>
  )
}

function Pay({ lab }) {
  const a = useAction({ lab, wait: 1600 })
  const label = { idle: 'Pagar R$ 89,90', loading: 'Pagando', done: 'Pago', error: '' }[a.phase]
  return (
    <SiteCard
      name="Pagar"
      how="O caso que mais custa caro. Clique várias vezes: enquanto carrega, os cliques extras não viram outra cobrança."
      uses="pressionado, carregando, concluído"
    >
      <Btn className="bt-own" state={a.state} onClick={a.run}>
        {label}
      </Btn>
      <Note lab={lab} action={a} />
    </SiteCard>
  )
}

function Send({ lab }) {
  const tries = useRef(0)
  const a = useAction({
    lab,
    wait: 1300,
    hold: 3200,
    outcome: () => (tries.current++ % 2 === 0 ? 'error' : 'done'),
  })
  const label = {
    idle: 'Enviar mensagem',
    loading: 'Enviando',
    done: 'Mensagem enviada',
    error: 'Falhou. Tentar de novo',
  }[a.phase]
  return (
    <SiteCard
      name="Enviar"
      how="A primeira tentativa falha de propósito. O erro aparece no próprio botão, com o que fazer em seguida."
      uses="carregando, erro, concluído"
    >
      <Btn className="bt-own" state={a.state} onClick={a.run}>
        {label}
      </Btn>
      <Note lab={lab} action={a} />
    </SiteCard>
  )
}

function Follow({ lab }) {
  const [on, setOn] = useState(false)
  const [silentClicks, setSilentClicks] = useState(0)
  useEffect(() => {
    setOn(false)
    setSilentClicks(0)
  }, [lab.mode])
  return (
    <SiteCard
      name="Seguir"
      how="Um botão que liga e desliga. Marcado, ele troca a cor, o texto e ganha um sinal: nunca só a cor."
      uses="selecionado"
    >
      <Btn
        className="bt-own"
        variant="secondary"
        state={on ? 'selected' : undefined}
        aria-pressed={on}
        onClick={() => (lab.silent ? setSilentClicks((n) => n + 1) : setOn((v) => !v))}
      >
        {on ? 'Seguindo' : 'Seguir'}
      </Btn>
      <Note lab={lab} action={{ silentClicks }} />
    </SiteCard>
  )
}

function Signup({ lab }) {
  const [agreed, setAgreed] = useState(false)
  const a = useAction({ lab, wait: 1200 })
  const label = { idle: 'Criar conta', loading: 'Criando', done: 'Conta criada', error: '' }[a.phase]
  return (
    <SiteCard
      name="Criar conta"
      how="Desabilitado até a caixa ser marcada. A frase logo abaixo diz o que falta, para ninguém ficar adivinhando."
      uses="desabilitado, carregando, concluído"
    >
      <label className={styles.check}>
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        Li e aceito os termos
      </label>
      <Btn className="bt-own" state={a.state} disabled={!agreed} onClick={a.run} aria-describedby="bt-signup-why">
        {label}
      </Btn>
      <Note lab={lab} action={a} extra={!agreed && !lab.silent ? 'Marque a caixa acima para continuar.' : ''} />
      <span id="bt-signup-why" hidden>
        {agreed ? '' : 'Marque a caixa dos termos para continuar.'}
      </span>
    </SiteCard>
  )
}

function Remove({ lab }) {
  const [armed, setArmed] = useState(false)
  const a = useAction({ lab, wait: 1100, hold: 2000 })
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => setArmed(false), [lab.mode])

  const click = () => {
    if (lab.silent || a.phase !== 'idle' || armed) {
      setArmed(false)
      clearTimeout(timer.current)
      a.run()
      return
    }
    setArmed(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setArmed(false), 4000)
  }

  const label = armed && a.phase === 'idle' ? 'Confirmar exclusão' : { idle: 'Excluir arquivo', loading: 'Excluindo', done: 'Excluído', error: '' }[a.phase]
  return (
    <SiteCard
      name="Excluir"
      how="O botão de perigo pede um segundo clique. Se você não confirmar em 4 segundos, ele volta ao normal."
      uses="perigo, carregando, concluído"
    >
      <Btn className="bt-own" variant={armed ? 'danger-solid' : 'danger'} state={a.state} onClick={click}>
        {label}
      </Btn>
      <Note lab={lab} action={a} />
    </SiteCard>
  )
}

function Copy({ lab }) {
  const [done, setDone] = useState(false)
  const [silentClicks, setSilentClicks] = useState(0)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    setDone(false)
    setSilentClicks(0)
  }, [lab.mode])

  const click = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    if (lab.silent) {
      setSilentClicks((n) => n + 1)
      return
    }
    setDone(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDone(false), 1800)
  }

  return (
    <SiteCard
      name="Copiar link"
      how="Uma ação instantânea não precisa de carregando. Vai direto ao concluído, e o link desta página fica copiado."
      uses="pressionado, concluído"
    >
      <Btn className="bt-own" variant="secondary" state={done ? 'done' : undefined} onClick={click}>
        {done ? 'Copiado' : 'Copiar link'}
      </Btn>
      <Note lab={lab} action={{ silentClicks }} />
    </SiteCard>
  )
}

/* "Num site de verdade": seis botões que funcionam. */
export function Site({ index, lab }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Seis botões que funcionam. Experimente cada um, depois ligue “Sem estados” no laboratório e tente de novo."
    >
      <div className={styles.grid3}>
        <Pay lab={lab} />
        <Send lab={lab} />
        <Follow lab={lab} />
        <Signup lab={lab} />
        <Remove lab={lab} />
        <Copy lab={lab} />
      </div>
    </Block>
  )
}

/* "Onde aplicar", com o que o padrão comunica. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Em todo lugar que tem botão. O que muda de um site para outro é quais estados pesam mais."
    >
      <div className={styles.says}>
        <p className={styles.saysBig}>{SAYS.passa}</p>
        <dl className={styles.saysList}>
          <div>
            <dt>Precisa de estados</dt>
            <dd>{SAYS.sempre}</dd>
          </div>
          <div>
            <dt>O que a marca decide</dt>
            <dd>{SAYS.dose}</dd>
          </div>
        </dl>
      </div>

      <div className={`${styles.grid3} ${styles.after}`}>
        {FIT.map((f) => (
          <article key={f.id} className={styles.card}>
            <h3 className={styles.name}>{f.label}</h3>
            <p className={styles.verdict} data-verdict={f.verdict}>
              <span className={styles.mark} aria-hidden="true">
                {MARKS[f.verdict]}
              </span>
              {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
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
      lede="Quase nada para carregar. O trabalho está em desenhar cada estado e não esquecer nenhum."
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
            <h3 className={styles.name}>{w.name}</h3>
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
            Ponha os botões em “Desabilitado” e volte ao topo. Uma página dizendo “ainda não dá”, sem
            dizer por quê.
          </p>
          <Btn
            variant="secondary"
            className={styles.push}
            onClick={() => {
              lab.setForce('disabled')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            Desabilitar tudo
          </Btn>
        </div>
      </div>
    </Block>
  )
}
