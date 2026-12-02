import { useEffect, useState } from 'react'
import { TRICKS } from './data.js'
import Block from './parts/Block.jsx'
import styles from './tricks.module.css'

/* Dois botões: no truque, um grande e um que parece legenda; no honesto,
   iguais. O pequeno continua com contraste e área de toque dentro da norma. */
function Choice({ lab, yes, no, onYes, onNo }) {
  return (
    <div className={styles.choice} data-tricky={lab.tricky}>
      <button type="button" className={styles.yes} onClick={onYes}>
        {yes}
      </button>
      <button type="button" className={styles.no} onClick={onNo}>
        {no}
      </button>
    </div>
  )
}

function Unequal({ lab }) {
  const [refused, setRefused] = useState(false)
  return (
    <>
      <p className={styles.ask}>Posso pôr listras no fundo da página?</p>
      <Choice
        lab={lab}
        yes={lab.tricky ? 'SIM, QUERO!' : 'Pode'}
        no={lab.tricky ? 'não' : 'Não'}
        onYes={() => {
          setRefused(false)
          lab.setStripes(true)
        }}
        onNo={() => {
          setRefused(true)
          // No truque, dizer "não" depois não desfaz o "sim": só a saída difícil.
          if (!lab.tricky) lab.setStripes(false)
        }}
      />
      <p role="status" className={styles.result}>
        {lab.stripes && (lab.tricky ? 'Listras na página inteira. Para tirar, só no próximo truque.' : 'Listras na página inteira.')}
        {!lab.stripes && refused && 'Sem listras.'}
      </p>
    </>
  )
}

/* A saída: três passos no truque, um no honesto. */
const STEPS = [
  { ask: 'As listras estão no fundo.', stay: null, go: 'Tirar as listras' },
  { ask: 'Já vai? As listras vão sentir sua falta.', stay: 'FICAR COM ELAS', go: 'continuar saindo' },
  { ask: 'Última chance: você perderá todo o seu progresso listrado.', stay: 'MUDEI DE IDEIA', go: 'tirar mesmo assim' },
]

function Exit({ lab }) {
  const [step, setStep] = useState(0)

  if (!lab.stripes) {
    return (
      <>
        <p className={styles.ask}>A página está sem listras.</p>
        <button
          type="button"
          className={styles.plain}
          onClick={() => {
            setStep(0)
            lab.setStripes(true)
          }}
        >
          Pôr as listras
        </button>
      </>
    )
  }

  const current = STEPS[lab.tricky ? step : 0]
  const leave = () => {
    if (lab.tricky && step < STEPS.length - 1) setStep(step + 1)
    else {
      setStep(0)
      lab.setStripes(false)
    }
  }

  return (
    <div aria-live="polite">
      <p className={styles.ask}>{current.ask}</p>
      {current.stay ? (
        <Choice lab={lab} yes={current.stay} no={current.go} onYes={() => setStep(0)} onNo={leave} />
      ) : (
        <button type="button" className={styles.plain} onClick={leave}>
          {current.go}
        </button>
      )}
    </div>
  )
}

function Checked({ lab }) {
  return (
    <label className={styles.check} data-tricky={lab.tricky}>
      <input type="checkbox" checked={lab.caps} onChange={(e) => lab.setCaps(e.target.checked)} />
      <span>
        {lab.tricky
          ? 'Ao ler esta página, concordo em ver todos os títulos em maiúsculas por tempo indeterminado.'
          : 'Títulos em maiúsculas'}
      </span>
    </label>
  )
}

function Guilt({ lab }) {
  const [answer, setAnswer] = useState(null)
  return (
    <>
      <p className={styles.ask}>Quer uma dica para reconhecer truques?</p>
      <Choice
        lab={lab}
        yes={lab.tricky ? 'QUERO SER ESPERTO' : 'Ver a dica'}
        no={lab.tricky ? 'não, prefiro ser enganado' : 'Agora não'}
        onYes={() => setAnswer('yes')}
        onNo={() => setAnswer('no')}
      />
      <p role="status" className={styles.result}>
        {answer === 'yes' && 'Pergunte: a resposta que a empresa não quer está tão fácil quanto a outra?'}
        {answer === 'no' && 'Tudo bem. A dica continua aqui.'}
      </p>
    </>
  )
}

const ROUND = 30

/* O relógio de mentira: chega a zero e recomeça. */
function Hurry({ lab }) {
  const [left, setLeft] = useState(ROUND)
  const [rounds, setRounds] = useState(0)

  useEffect(() => {
    if (!lab.tricky) return undefined
    const timer = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => {
      clearInterval(timer)
      setLeft(ROUND)
      setRounds(0)
    }
  }, [lab.tricky])

  useEffect(() => {
    if (left >= 0) return
    setLeft(ROUND)
    setRounds((r) => r + 1)
  }, [left])

  if (!lab.tricky) return <p className={styles.ask}>Esta página não tem prazo. Leia quando quiser.</p>

  return (
    <>
      <p className={styles.ask}>Corra! Esta leitura acaba em</p>
      <p className={styles.clock} aria-hidden="true">
        00:{String(Math.max(left, 0)).padStart(2, '0')}
      </p>
      <p className={styles.result}>
        {rounds > 0 && `Já “acabou” ${rounds} ${rounds === 1 ? 'vez' : 'vezes'}.`}
      </p>
    </>
  )
}

function Growing({ lab }) {
  const [open, setOpen] = useState(false)

  if (!lab.tricky) {
    return (
      <>
        <p className={styles.ask}>Tempo de leitura, com tudo</p>
        <p className={styles.clock}>4 min</p>
      </>
    )
  }

  return (
    <>
      <p className={styles.ask}>Tempo de leitura, só</p>
      <p className={styles.clock}>{open ? '4 min' : '1 min*'}</p>
      {open ? (
        <p>1 minuto, mais 1 de rolagem e 2 de letras miúdas.</p>
      ) : (
        <button type="button" className={styles.small} onClick={() => setOpen(true)}>
          * ver condições
        </button>
      )}
    </>
  )
}

const PIECES = { desigual: Unequal, saida: Exit, marcada: Checked, culpa: Guilt, pressa: Hurry, preco: Growing }

export default function Tricks({ lab }) {
  return (
    <Block
      id="seis-truques"
      title="Seis truques"
      lede={
        lab.tricky
          ? 'Todos funcionam nesta página. Caia em cada um de propósito e depois leia o que aconteceu.'
          : 'As mesmas seis peças, sem truque. A página continua oferecendo as mesmas coisas.'
      }
    >
      <ol className={styles.list}>
        {TRICKS.map((t) => {
          const Piece = PIECES[t.id]
          return (
            <li key={t.id} className={styles.item}>
              <div className={styles.piece}>
                <Piece lab={lab} />
              </div>
              <h3 className={styles.name}>{t.name}</h3>
              <p>{lab.tricky ? t.trick : t.honest}</p>
            </li>
          )
        })}
      </ol>
    </Block>
  )
}
