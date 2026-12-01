/*
 * Textos, cores e números da tela de Modo escuro e estética dark.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Material Design 2, "Dark theme": grafite (#121212) como superfície base;
 *   quanto mais alta a superfície, mais clara; cores de destaque claras e
 *   pouco saturadas, que passam 4,5:1 em todas as alturas.
 * - WebKit, "Dark Mode Support in WebKit", e notas do Safari 12.1 (março de
 *   2019): o site passa a saber se o visitante prefere o escuro; iOS 13.
 * - Purdue University, 28/07/2021 (MobiSys 2021): economia de energia do
 *   modo escuro em celulares OLED, de 3% a 9% no brilho de 30% a 50% e de
 *   39% a 47% no brilho máximo.
 * - BOIA e All About Vision: halação (letra clara que parece borrada) para
 *   parte de quem tem astigmatismo; leitura longa costuma render mais no claro.
 *
 * Sites medidos por nós em 2026-12-01 (Chrome sem janela, 1440 × 900,
 * primeira tela; contraste pela fórmula da WCAG 2).
 */

/* ---------- Laboratório: os quatro ajustes ---------- */

export const GROUNDS = [
  { id: 'preto', name: 'Preto total', color: '#000000', caption: 'Netflix, Globoplay' },
  { id: 'quase', name: 'Quase preto', color: '#0a0b0d', caption: 'Linear, Raycast' },
  { id: 'grafite', name: 'Grafite', color: '#141414', caption: 'Spotify, PlayStation' },
  { id: 'noite', name: 'Azul-noite', color: '#0c1322', caption: 'O preto com a cor da marca' },
]

export const INKS = [
  { id: 'branco', name: 'Branco puro', color: '#ffffff' },
  { id: 'gelo', name: 'Gelo', color: '#dde2ea' },
  { id: 'cinza', name: 'Cinza da moda', color: '#62666d' },
]

/* O mesmo azul em duas versões: cru, como numa página clara, e ajustado para
   o escuro (mais claro e menos saturado). */
export const ACCENTS = [
  { id: 'ajustada', name: 'Ajustada', color: '#9cb4ff', ink: '#0a0f1f' },
  { id: 'crua', name: 'Cor crua', color: '#2448ff', ink: '#ffffff' },
]

export const LAYERS = [
  { id: 'claridade', name: 'Por claridade' },
  { id: 'sombra', name: 'Por sombra' },
]

export const START = { ground: 'quase', ink: 'gelo', accent: 'ajustada', layers: 'claridade' }

/* ---------- Contraste (fórmula da WCAG 2) ---------- */

const channel = (v) => {
  const c = v / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
}
export const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
/** Mistura duas cores: t = 0 é a primeira, t = 1 é a segunda. */
export const mix = (a, b, t) => {
  const pa = parseInt(a.slice(1), 16)
  const pb = parseInt(b.slice(1), 16)
  const ch = (shift) => Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t)
  return '#' + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')
}
export const ratio = (n) =>
  `${n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}:1`

/* Os quatro níveis de superfície desta página: o fundo e três degraus, cada
   um com um pouco mais de branco por cima, como pede o Material. */
export const STEPS = [
  { id: 0, name: 'Fundo da página', white: 0 },
  { id: 1, name: 'Blocos', white: 0.045 },
  { id: 2, name: 'Peças dentro dos blocos', white: 0.085 },
  { id: 3, name: 'Menu e o que flutua', white: 0.13 },
]

/* ---------- 1. Quatro ajustes ---------- */
export const TUNINGS = [
  {
    id: 'fundo',
    name: 'O fundo quase nunca é preto',
    text: 'Preto total faz o branco vibrar e não deixa nenhuma superfície ficar mais escura que o fundo. A maioria dos sistemas escolhe um preto aliviado, às vezes com um toque da cor da marca.',
  },
  {
    id: 'texto',
    name: 'O texto não é branco',
    text: 'Branco puro sobre preto tem contraste demais e brilha em volta da letra. Um branco acinzentado lê melhor. Cinza escuro demais, que está na moda, já não lê.',
  },
  {
    id: 'destaque',
    name: 'A cor fica mais clara',
    text: 'A cor viva que funciona num fundo branco escurece e vibra no preto. A versão do escuro é mais clara e menos saturada.',
  },
  {
    id: 'camadas',
    name: 'Profundidade é claridade',
    text: 'Sombra não aparece sobre o escuro. O que está mais perto de quem olha fica um tom mais claro e ganha um fio fino de luz.',
  },
]

/* ---------- 2. Nos sites de verdade ---------- */
export const SITES = [
  { name: 'Linear', ground: '#08090a', ink: '#d0d6e0', kind: 'Quase preto', ratio: 13.6 },
  { name: 'Raycast', ground: '#07080a', ink: '#ffffff', kind: 'Quase preto', ratio: 20 },
  { name: 'Spotify', ground: '#121212', ink: '#ffffff', kind: 'Grafite', ratio: 18.7 },
  { name: 'PlayStation', ground: '#121314', ink: '#ffffff', kind: 'Grafite', ratio: 18.6 },
  { name: 'Netflix', ground: '#000000', ink: '#ffffff', kind: 'Preto total', ratio: 21 },
  { name: 'Globoplay', ground: '#000000', ink: '#ffffff', kind: 'Preto total', ratio: 21 },
  { name: 'Framer', ground: '#000000', ink: '#ffffff', kind: 'Preto total', ratio: 21 },
  { name: 'GitHub Copilot', ground: '#000000', ink: '#a4aea6', kind: 'Preto total', ratio: 9.2 },
]

/* ---------- 3. O preço é a leitura ---------- */
export const READING = [
  {
    term: 'Brilho em volta da letra',
    text: 'Para parte de quem tem astigmatismo, letra clara sobre fundo escuro parece borrada. Quanto mais branco o texto e mais preto o fundo, pior.',
  },
  {
    term: 'Texto longo cansa',
    text: 'Para ler muito, a maioria rende mais no claro. O escuro vai bem em títulos, números, imagens e telas que se olham à noite.',
  },
  {
    term: 'Respeite a escolha',
    text: 'O sistema diz ao site se o visitante prefere claro ou escuro. Esta página ignora isso de propósito, para ser o exemplo; um site de verdade não deve ignorar.',
  },
]

/* ---------- 4. O que comunica e onde aplicar ---------- */
export const SAYS = {
  passa: 'Noite, sala de cinema, tecnologia, exclusividade. O conteúdo vira a única luz da tela.',
  combina: 'Ferramentas de trabalho, streaming, jogos, música, carros, relógios, fotografia.',
  naoCombina: 'Saúde, banco do dia a dia, supermercado, escola, serviço público: marcas que precisam parecer claras e abertas.',
}

export const FIT = [
  { id: 'ecommerce', verdict: 'warn', why: 'Luxo, games e eletrônicos ganham; no varejo comum, a loja parece fechada e a foto de produto sobre branco some.' },
  { id: 'landing', verdict: 'ok', why: 'Para produto de tecnologia ou de luxo, é a vitrine mais direta: o título e a imagem brilham.' },
  { id: 'dashboard', verdict: 'ok', why: 'Quem passa o dia no sistema gosta de escolher; números e gráficos coloridos se destacam bem.' },
  { id: 'app', verdict: 'ok', why: 'Hoje é esperado, de preferência acompanhando o ajuste do celular.' },
  { id: 'blog', verdict: 'warn', why: 'Texto longo cansa no escuro. Como opção do leitor, ótimo; como única versão, arriscado.' },
  { id: 'portfolio', verdict: 'ok', why: 'Fotografia, vídeo e 3D ficam como numa sala escura de exposição.' },
]

/* ---------- 5. Quanto custa ---------- */
export const COSTS = [
  { figure: '2×', term: 'Duas versões de tudo', text: 'Com troca de tema, cada cor, sombra, logotipo e ilustração precisa de uma versão escura, testada.' },
  { figure: '3 a 9%', term: 'De bateria, no dia a dia', text: 'É o que o modo escuro poupa num celular de tela OLED no brilho comum. No brilho máximo, até 47%.' },
  { figure: '4,5:1', term: 'O mínimo do texto', text: 'Vale nos dois temas. No escuro, o erro comum é o cinza fraco demais, não o preto.' },
]

/* ---------- 6. De onde veio ---------- */
export const ORIGIN =
  'As primeiras telas de computador já eram letras verdes ou âmbar sobre fundo preto. Na web, o escuro voltou como escolha do sistema.'

export const MILESTONES = [
  { year: '2018', text: 'O macOS Mojave ganha um modo escuro para o sistema inteiro.' },
  { year: '2019', text: 'O Safari passa a contar ao site se o visitante prefere escuro, e o iPhone ganha o modo escuro.' },
  { year: '2019', text: 'O Material, do Google, publica o guia de tema escuro, com o grafite como base.' },
  { year: 'Hoje', text: 'Ferramentas de programação, streaming e jogos nascem escuros, e muitos sistemas oferecem os dois temas.' },
]

export const NOT_THIS = [
  { term: 'Não é inverter as cores.', text: 'Trocar preto por branco estraga fotos, sombras e a cor da marca.' },
  { term: 'Não é um efeito.', text: 'Vidro ou relevo em versão escura continuam sendo vidro e relevo. Aqui o escuro é a base.' },
]

export const RELATED = [
  { to: 'cores/claro-e-escuro', why: 'Como converter um site claro em escuro, peça por peça.' },
  { to: 'cores/contraste-e-leitura', why: 'O contraste que esta tela mede, explicado por inteiro.' },
  { to: 'estilos/minimalismo', why: 'O escuro de luxo quase sempre é também minimalista.' },
]
