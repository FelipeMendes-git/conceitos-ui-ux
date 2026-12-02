/*
 * Transforma a página na fila de frases que um leitor de tela anunciaria.
 *
 * Nada aqui é texto decorado: a fila sai dos elementos que estão na página
 * agora. Se o título da seção virou texto comum, ele aparece como texto comum.
 * É uma aproximação do que programas como NVDA e VoiceOver dizem, não uma
 * cópia de nenhum deles.
 */

const SKIP = new Set(['SCRIPT', 'STYLE', 'svg', 'NOSCRIPT'])
const clean = (text) => text.replace(/\s+/g, ' ').trim()

function isHidden(el) {
  if (el.hidden || el.getAttribute('aria-hidden') === 'true') return true
  const style = getComputedStyle(el)
  return style.display === 'none' || style.visibility === 'hidden'
}

/** O texto de um elemento, sem o que está escondido do leitor. */
function textOf(node) {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent
  if (node.nodeType !== Node.ELEMENT_NODE || SKIP.has(node.tagName) || isHidden(node)) return ''
  const label = node.getAttribute('aria-label')
  if (label) return label
  const gap = getComputedStyle(node).display.startsWith('inline') ? '' : ' '
  return gap + [...node.childNodes].map(textOf).join('') + gap
}

export function readPage() {
  const lines = []
  let buffer = ''
  const push = (kind, role, text, extra) => lines.push({ kind, role, text: clean(text), ...extra })
  const flush = () => {
    if (clean(buffer)) push('texto', 'texto', buffer)
    buffer = ''
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      buffer += node.textContent
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE || SKIP.has(node.tagName) || isHidden(node)) return
    const tag = node.tagName
    if (tag === 'BR') buffer += ' '

    if (/^H[1-6]$/.test(tag)) {
      flush()
      const open = node.querySelector('button')?.getAttribute('aria-expanded')
      const state = open ? `, botão, ${open === 'true' ? 'aberto' : 'fechado'}` : ''
      push('titulo', `título, nível ${tag[1]}${state}`, textOf(node))
      return
    }
    if (tag === 'A' && node.hasAttribute('href')) {
      flush()
      push('acao', node.getAttribute('aria-current') ? 'link, página atual' : 'link', textOf(node))
      return
    }
    if (tag === 'BUTTON') {
      flush()
      push('acao', 'botão', textOf(node))
      return
    }
    if (tag === 'LABEL' && node.control) {
      flush()
      push('acao', node.control.checked ? 'opção, marcada' : 'opção', textOf(node))
      return
    }
    if (node.getAttribute('role') === 'img') {
      flush()
      push('imagem', 'imagem', node.getAttribute('aria-label') || '')
      return
    }

    const inline = getComputedStyle(node).display.startsWith('inline')
    if (!inline) flush()
    if (tag === 'NAV') push('lugar', 'navegação', node.getAttribute('aria-label') || '')
    if (tag === 'MAIN') push('lugar', 'conteúdo principal', '', { main: true })
    if (tag === 'TABLE') push('lugar', 'tabela', '')
    if (tag === 'UL' || tag === 'OL') push('lugar', `lista com ${node.children.length} itens`, '')
    node.childNodes.forEach(visit)
    if (!inline) flush()
  }

  visit(document.getElementById('root'))
  flush()
  return lines
}
