import { useSyncExternalStore } from 'react'
import { COLS, ROWS } from './maps.js'

/*
 * O medidor: divide a janela em 72 × 45 partes e marca as que têm letra ou
 * desenho dentro, do mesmo jeito que os mapas dos sites. O que sobra é vazio.
 *
 * Fica fora do React porque a régua e o mapa "Esta janela" leem a mesma
 * medida, e só eles precisam se redesenhar quando ela muda.
 */

let reading = { empty: 0, windows: 0, cells: '0'.repeat((COLS * ROWS) / 4) }
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useMeter() {
  return useSyncExternalStore(subscribe, () => reading)
}

/** Os retângulos ocupados na janela: cada linha de texto e cada desenho. */
function occupied(root) {
  const rects = []
  const height = window.innerHeight
  // No celular a régua deita no pé da janela: o texto que passa por trás dela
  // não se vê, e não conta.
  const dock = root.querySelector('[data-eb-dock]')
  const dockTop = dock?.getBoundingClientRect().top ?? 0
  const floor = dockTop > height / 2 ? dockTop : height

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (!node.textContent.trim()) continue
    const box = node.parentElement.getBoundingClientRect()
    if (box.bottom < 0 || box.top > height || box.width < 2) continue
    const inDock = dock?.contains(node)
    range.selectNodeContents(node)
    for (const r of range.getClientRects()) {
      if (r.width < 2 || (!inDock && r.top > floor)) continue
      // A caixa de uma linha é mais alta que a letra: fica só a letra.
      rects.push([r.left, r.top + r.height * 0.22, r.right, r.bottom - r.height * 0.2])
    }
  }
  root.querySelectorAll('[data-eb-solid]').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.bottom > 0 && r.top < floor) rects.push([r.left, r.top, r.right, Math.min(r.bottom, floor)])
  })
  return rects
}

function measure(root) {
  const width = window.innerWidth
  const height = window.innerHeight
  const grid = new Uint8Array(COLS * ROWS)
  for (const [left, top, right, bottom] of occupied(root)) {
    const x0 = Math.max(0, Math.floor((left / width) * COLS))
    const x1 = Math.min(COLS - 1, Math.floor(((right - 1) / width) * COLS))
    const y0 = Math.max(0, Math.floor((top / height) * ROWS))
    const y1 = Math.min(ROWS - 1, Math.floor(((bottom - 1) / height) * ROWS))
    for (let y = y0; y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) grid[y * COLS + x] = 1
  }
  let full = 0
  let cells = ''
  for (let i = 0; i < grid.length; i += 4) {
    const four = grid[i] * 8 + grid[i + 1] * 4 + grid[i + 2] * 2 + grid[i + 3]
    full += grid[i] + grid[i + 1] + grid[i + 2] + grid[i + 3]
    cells += four.toString(16)
  }
  return {
    empty: Math.round(100 - (full / grid.length) * 100),
    windows: Math.round((document.documentElement.scrollHeight / height) * 10) / 10,
    cells,
  }
}

/** Liga o medidor à janela (no máximo uma medida a cada 150 ms) e devolve como desligar. */
export function startMeter(root) {
  let timer = 0
  const run = () => {
    timer = 0
    const next = measure(root)
    if (next.windows === reading.windows && next.cells === reading.cells) return
    reading = next
    listeners.forEach((listener) => listener())
  }
  const request = () => {
    if (!timer) timer = window.setTimeout(run, 150)
  }
  request()
  // A altura do conteúdo muda a cada passo do Respiro e quando as letras chegam.
  const observer = new ResizeObserver(request)
  observer.observe(root.querySelector('main') ?? root)
  window.addEventListener('scroll', request, { passive: true })
  window.addEventListener('resize', request)
  return () => {
    window.clearTimeout(timer)
    observer.disconnect()
    window.removeEventListener('scroll', request)
    window.removeEventListener('resize', request)
  }
}
