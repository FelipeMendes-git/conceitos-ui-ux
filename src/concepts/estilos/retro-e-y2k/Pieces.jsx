import { useId, useState } from 'react'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { CORES, PECAS, SABORES, TEXTURA, proximo, sabor as acharSabor } from './data.js'
import Block from './parts/Block.jsx'
import botao from './parts/button.module.css'
import Frame from './parts/Frame.jsx'
import VerdictIcon from './parts/Icons.jsx'
import Title from './parts/Title.jsx'
import styles from './pieces.module.css'

/*
 * "Peça por peça": as seis peças da pele, cada uma mostrada com a própria
 * peça da página, vestida do passado em vista. Uma moldura só em volta do
 * bloco (é a peça "Molduras"); dentro dela, leitura calma.
 */

function pedeCalma() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Um texto que muda com o passado, com as quatro versões empilhadas: só a do
// passado em vista aparece (e só ela chega aos leitores de tela), mas o lugar
// ocupado é sempre o da maior. Assim nada abaixo sai do lugar ao trocar.
export function Pilha({ atual, texto, className = '' }) {
  return (
    <span className={`${styles.stack} ${className}`}>
      {SABORES.map((s) => (
        <span
          key={s.id}
          className={styles.stackItem}
          data-visivel={s.id === atual}
          aria-hidden={s.id === atual ? undefined : 'true'}
        >
          {texto(s.id)}
        </span>
      ))}
    </span>
  )
}

function Provador({ atual }) {
  const id = useId()
  const [nome, setNome] = useState('')
  return (
    <div>
      <div className={styles.stage}>
        <Title texto={nome.trim() || 'Sua marca'} sabor={atual} sobre="painel" className={styles.stageTitle} />
      </div>
      <label htmlFor={id} className={styles.label}>
        Escreva o nome da sua marca
      </label>
      <input
        id={id}
        className={styles.field}
        value={nome}
        maxLength={24}
        placeholder="Sua marca"
        autoComplete="off"
        spellCheck={false}
        onChange={(evento) => setNome(evento.target.value)}
      />
    </div>
  )
}

function Paleta({ atual }) {
  return (
    <div>
      <ul className={styles.chips}>
        {CORES[atual].map(([papel, , variavel], i) => (
          <li key={papel} className={styles.chip}>
            <span
              className={styles.swatch}
              style={{ background: `var(${variavel === '--r-support' ? '--r-support-paint' : variavel})` }}
              aria-hidden="true"
            />
            <span className={styles.chipText}>
              <strong>{papel}</strong>
              <Pilha atual={atual} texto={(id) => CORES[id][i][1]} />
            </span>
          </li>
        ))}
      </ul>
      <div className={styles.texture}>
        <span className={styles.textureSwatch} aria-hidden="true" />
        <p>
          <strong>Textura.</strong> <Pilha atual={atual} texto={(id) => TEXTURA[id]} />
        </p>
      </div>
    </div>
  )
}

function Botoes({ atual, vestir }) {
  const seguinte = acharSabor(proximo(atual))
  function voltarAoSeletor() {
    const seletor = document.getElementById('seletor')
    if (!seletor) return
    seletor.scrollIntoView({ behavior: pedeCalma() ? 'auto' : 'smooth', block: 'center' })
    seletor.querySelector('input:checked')?.focus({ preventScroll: true })
  }
  return (
    <div className={styles.buttons}>
      <button
        type="button"
        className={`${botao.button} ${botao.primary} ${styles.primary}`}
        onClick={() => vestir(seguinte.id)}
      >
        {seguinte.vestir}
      </button>
      <button type="button" className={`${botao.button} ${botao.secondary}`} onClick={voltarAoSeletor}>
        Voltar ao seletor
      </button>
    </div>
  )
}

// A lupa: o canto da moldura deste bloco, ampliado. É a mesma moldura,
// desenhada pelas mesmas regras, só que maior.
function Lupa() {
  return (
    <figure className={styles.zoom}>
      <div className={styles.lens} aria-hidden="true">
        <Frame className={styles.lensFrame} />
      </div>
      <figcaption className={styles.zoomNote}>O canto da moldura em volta deste bloco, duas vezes e meia maior.</figcaption>
    </figure>
  )
}

function Icones({ atual }) {
  return (
    <div>
      <ul className={styles.icons}>
        {Object.entries(VERDICTS).map(([id, palavra]) => (
          <li key={id}>
            <VerdictIcon sabor={atual} tipo={id} className={styles.icon} />
            {palavra}
          </li>
        ))}
      </ul>
      <p className={styles.note}>Os vereditos da tabela "Onde serve", mais abaixo nesta página.</p>
    </div>
  )
}

// Com menos movimento pedido, a troca é imediata e não há o que rever: o
// botão sai e fica só a nota.
function Movimento({ atual, repetir }) {
  if (pedeCalma()) {
    return (
      <div className={styles.motion}>
        <p className={styles.note}>Seu aparelho pediu menos movimento: aqui a troca é imediata.</p>
      </div>
    )
  }
  return (
    <div className={styles.motion}>
      <button type="button" className={`${botao.button} ${botao.secondary}`} onClick={repetir}>
        {acharSabor(atual).rever}
      </button>
      <p className={styles.note}>Repare no menu e no fundo da janela: eles trocam junto com a página.</p>
    </div>
  )
}

function Amostra({ peca, atual, vestir, repetir }) {
  switch (peca) {
    case 'letra':
      return <Provador atual={atual} />
    case 'cor':
      return <Paleta atual={atual} />
    case 'botoes':
      return <Botoes atual={atual} vestir={vestir} />
    case 'molduras':
      return <Lupa />
    case 'icones':
      return <Icones atual={atual} />
    default:
      return <Movimento atual={atual} repetir={repetir} />
  }
}

export default function Pieces({ atual, vestir, repetir }) {
  return (
    <Block
      id="pecas"
      titulo="Peça por peça"
      atual={atual}
      lede="Seis peças levam o passado. Cada uma aparece aqui como a própria página a usa, vestida do passado em vista; embaixo, o que continua de hoje."
    >
      <Frame className={styles.frame}>
        {PECAS.map((peca) => (
          <article key={peca.id} className={styles.row} aria-labelledby={`peca-${peca.id}`}>
            <div className={styles.text}>
              <h3 id={`peca-${peca.id}`} className={styles.pieceTitle}>
                {peca.titulo}
              </h3>
              <p className={styles.caption}>
                <Pilha atual={atual} texto={(id) => peca.legenda[id]} />
              </p>
              <p className={styles.keep}>
                <strong>Fica de hoje:</strong> {peca.fica}
              </p>
            </div>
            <div className={styles.specimen}>
              <Amostra peca={peca.id} atual={atual} vestir={vestir} repetir={repetir} />
            </div>
          </article>
        ))}
      </Frame>
    </Block>
  )
}
