import { useId } from 'react'

/*
 * Os ícones de veredito (funciona bem, com ressalvas, evite), desenhados no traço de
 * cada passado. Todos vêm acompanhados de uma palavra, então aqui são só
 * desenho, escondidos dos leitores de tela.
 *
 *   70   carimbo de duas cores, a segunda fora de registro
 *   80   figura de 8 bits (8 por 8 quadradinhos)
 *   90   ícone de sistema de uma cor (16 por 16)
 *   Y2K  placa cromada
 */

// Desenha um mapa de quadradinhos: cada "#" é um pixel aceso. As sequências
// na mesma linha viram um retângulo só.
function Pixels({ mapa, cor }) {
  const rects = []
  mapa.forEach((linha, y) => {
    let x = 0
    while (x < linha.length) {
      if (linha[x] !== '#') {
        x += 1
        continue
      }
      let fim = x
      while (linha[fim] === '#') fim += 1
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={fim - x} height={1} />)
      x = fim
    }
  })
  return (
    <svg viewBox={`0 0 ${mapa[0].length} ${mapa.length}`} fill={cor} shapeRendering="crispEdges" aria-hidden="true">
      {rects}
    </svg>
  )
}

const OITO_BITS = {
  ok: {
    cor: '#9ad284',
    mapa: [
      '........',
      '.......#',
      '......##',
      '#....##.',
      '##..##..',
      '.####...',
      '..##....',
      '........',
    ],
  },
  warn: {
    cor: '#b8c76f',
    mapa: [
      '...##...',
      '...##...',
      '...##...',
      '...##...',
      '...##...',
      '........',
      '...##...',
      '...##...',
    ],
  },
  avoid: {
    cor: '#c98a7d',
    mapa: [
      '##....##',
      '###..###',
      '.######.',
      '..####..',
      '..####..',
      '.######.',
      '###..###',
      '##....##',
    ],
  },
}

const SISTEMA = {
  ok: [
    '################',
    '#..............#',
    '#.............##',
    '#............###',
    '#...........###.',
    '#..........###.#',
    '#.##......###..#',
    '#.###....###...#',
    '#..###..###....#',
    '#...######.....#',
    '#....####......#',
    '#.....##.......#',
    '#..............#',
    '#..............#',
    '#..............#',
    '################',
  ],
  warn: [
    '.......##.......',
    '......####......',
    '......#..#......',
    '.....#....#.....',
    '.....#.##.#.....',
    '....#..##..#....',
    '....#..##..#....',
    '...#...##...#...',
    '...#...##...#...',
    '..#....##....#..',
    '..#..........#..',
    '.#.....##.....#.',
    '.#.....##.....#.',
    '#..............#',
    '################',
    '................',
  ],
  avoid: [
    '.....######.....',
    '...##......##...',
    '..#..........#..',
    '.#..........###.',
    '.#.........###.#',
    '#.........###..#',
    '#........###...#',
    '#.......###....#',
    '#......###.....#',
    '#.....###......#',
    '#....###.......#',
    '.#..###.......#.',
    '.#.###........#.',
    '..###........#..',
    '...##......##...',
    '.....######.....',
  ],
}

// Os traços do símbolo, num quadro de 48 por 48, para o carimbo e o cromo.
const TRACOS = {
  ok: <path d="M14 24.5 21.5 32 34 16.5" />,
  warn: (
    <>
      <path d="M24 12.5v13" />
      <path d="M24 33.5h.01" />
    </>
  ),
  avoid: <path d="M16 16 32 32M32 16 16 32" />,
}

// As tintas de cada carimbo: o "funciona bem" é abacate, para um certo não
// parecer alerta; o "evite" é tomate. A segunda tinta sai fora de registro.
const CARIMBOS = {
  ok: ['#5c6a22', '#d2452b'],
  warn: ['#a8641a', '#6b7a2a'],
  avoid: ['#c23b22', '#6b7a2a'],
}

function Carimbo({ tipo }) {
  const [frente, fundo] = CARIMBOS[tipo]
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {/* A segunda cor, impressa um pouco fora do lugar. */}
      <circle cx="26.5" cy="26" r="19" fill={fundo} />
      <circle cx="23.5" cy="23" r="19" fill={frente} />
      <g fill="none" stroke="#fff6e8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="translate(-0.5 -1)">
        {TRACOS[tipo]}
      </g>
    </svg>
  )
}

function Cromo({ tipo }) {
  const id = useId()
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        {/* O mesmo cromo dos títulos, com o horizonte mais suave e mais
            baixo: no ícone, uma linha escura no meio cruzaria o símbolo
            (o "!" viraria "+"). */}
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#e3edf5" />
          <stop offset="0.6" stopColor="#b7cad9" />
          <stop offset="0.62" stopColor="#8aa4ba" />
          <stop offset="0.8" stopColor="#c6d7e4" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${id})`} stroke="#0b2340" strokeWidth="2" />
      <g fill="none" stroke="#0b2340" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {TRACOS[tipo]}
      </g>
    </svg>
  )
}

export default function VerdictIcon({ sabor, tipo, className = '' }) {
  return (
    <span className={className} aria-hidden="true">
      {sabor === '70' && <Carimbo tipo={tipo} />}
      {sabor === '80' && <Pixels mapa={OITO_BITS[tipo].mapa} cor={OITO_BITS[tipo].cor} />}
      {sabor === '90' && <Pixels mapa={SISTEMA[tipo]} cor="#000000" />}
      {sabor === 'y2k' && <Cromo tipo={tipo} />}
    </span>
  )
}
