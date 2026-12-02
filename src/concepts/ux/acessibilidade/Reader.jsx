import { useEffect, useMemo, useRef, useState } from 'react'
import { readPage } from './readPage.js'
import styles from './reader.module.css'

const FILTERS = [
  { id: 'tudo', name: 'Tudo', keep: () => true },
  { id: 'titulo', name: 'Só títulos', keep: (line) => line.kind === 'titulo' },
  { id: 'acao', name: 'Só links e botões', keep: (line) => line.kind === 'acao' },
]

/*
 * A página como fila de frases, lida dos elementos reais (readPage.js) toda vez
 * que ela muda de bem para mal feita. Enquanto o leitor está aberto, a página
 * por baixo fica fora do alcance do teclado.
 */
export default function Reader({ bad }) {
  const [lines, setLines] = useState([])
  const [filter, setFilter] = useState('tudo')
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const listRef = useRef(null)

  useEffect(() => {
    const root = document.getElementById('root')
    const origin = document.activeElement
    root.inert = true
    listRef.current?.focus({ preventScroll: true })
    return () => {
      root.inert = false
      if (origin && root.contains(origin)) origin.focus({ preventScroll: true })
    }
  }, [])

  // Com o atalho "Pular para o conteúdo", quem ouve começa no conteúdo. Sem
  // ele, começa no primeiro item do menu.
  useEffect(() => {
    const next = readPage()
    setLines(next)
    setFilter('tudo')
    setPlaying(false)
    setAt(bad ? 0 : Math.max(0, next.findIndex((line) => line.main)))
  }, [bad])

  const shown = useMemo(() => lines.filter(FILTERS.find((f) => f.id === filter).keep), [lines, filter])
  const current = shown[at]
  const before = lines.findIndex((line) => line.main)

  // A frase atual fica sempre à vista na fila.
  useEffect(() => {
    const list = listRef.current
    const item = list?.children[at]
    if (item) list.scrollTop = item.offsetTop - list.clientHeight / 3
  }, [at, shown])

  // Em voz alta, uma frase depois da outra. Sem voz no aparelho, a fila anda
  // sozinha, no tempo que a frase levaria.
  useEffect(() => {
    if (!playing || !current) return
    const next = () => (at < shown.length - 1 ? setAt(at + 1) : setPlaying(false))
    const phrase = [current.text, current.role !== 'texto' && current.role].filter(Boolean).join(', ')
    const synth = window.speechSynthesis
    if (!synth?.getVoices().length) {
      const timer = setTimeout(next, 600 + phrase.length * 55)
      return () => clearTimeout(timer)
    }
    const speech = new SpeechSynthesisUtterance(phrase)
    speech.lang = 'pt-BR'
    speech.rate = 1.25
    speech.onend = next
    speech.onerror = () => setPlaying(false)
    synth.speak(speech)
    return () => {
      speech.onend = null
      speech.onerror = null
      synth.cancel()
    }
  }, [playing, at, shown, current])

  const move = (to) => {
    setPlaying(false)
    setAt(Math.max(0, Math.min(shown.length - 1, to)))
  }

  // Cada filtro abre no conteúdo, depois do menu. Nos links da página mal
  // feita, abre no primeiro "Clique aqui", que é o que há para ver.
  const choose = (next) => {
    const list = lines.filter(next.keep)
    const vague = bad && next.id === 'acao' ? list.findIndex((line) => line.text === 'Clique aqui') : -1
    setPlaying(false)
    setFilter(next.id)
    setAt(vague >= 0 ? vague : Math.max(0, list.findIndex((line) => lines.indexOf(line) >= before)))
  }

  const onKeyDown = (event) => {
    const keys = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: shown.length - 1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    move(keys[event.key])
  }

  return (
    <section className={styles.reader} aria-label="A página como o leitor de tela a anuncia">
      <div className={styles.now}>
        <p className={styles.role}>{current?.role}</p>
        <p className={styles.said}>{current?.text}</p>
        <div className={styles.buttons}>
          <button type="button" onClick={() => move(at - 1)}>
            Anterior
          </button>
          <button type="button" onClick={() => move(at + 1)}>
            Próximo
          </button>
          <button type="button" onClick={() => setPlaying(!playing)}>
            {playing ? 'Parar a voz' : 'Ouvir em voz alta'}
          </button>
        </div>
        <fieldset className={styles.filters}>
          <legend className="sr-only">O que mostrar na fila</legend>
          {FILTERS.map((f) => (
            <label key={f.id}>
              <input
                type="radio"
                name="ac-filter"
                checked={filter === f.id}
                onChange={() => choose(f)}
              />
              <span>{f.name}</span>
            </label>
          ))}
        </fieldset>
        <p className={styles.hint}>
          Frase {at + 1} de {shown.length}.{' '}
          {filter === 'titulo' &&
            (bad
              ? 'As seções sumiram da lista: os títulos delas viraram só texto grande.'
              : 'Cada seção está na lista: é por aqui que se acha o assunto.')}
          {filter === 'acao' && bad && 'Clique aqui para quê? Fora da frase, não dá para saber.'}
          {filter === 'tudo' &&
            before > 0 &&
            (bad
              ? `Sem atalho, são ${before} frases antes do conteúdo.`
              : `O atalho “Pular para o conteúdo” poupou ${before} frases.`)}
        </p>
      </div>

      <ol
        ref={listRef}
        className={styles.list}
        tabIndex={0}
        role="listbox"
        aria-label="Fila de frases"
        aria-activedescendant={`ac-line-${at}`}
        onKeyDown={onKeyDown}
      >
        {shown.map((line, i) => (
          <li
            key={i}
            id={`ac-line-${i}`}
            role="option"
            aria-selected={i === at}
            data-kind={line.kind}
            onClick={() => move(i)}
          >
            <span>{line.role}</span>
            {line.text}
          </li>
        ))}
      </ol>
    </section>
  )
}
