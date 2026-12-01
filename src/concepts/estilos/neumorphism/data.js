/*
 * Textos e números da tela de Neumorphism.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Wikipedia, "Neumorphism" (editada em 06/11/2026): o conceito de app de
 *   banco de Alexander Plyuto no Dribbble; a TV Honor Vision da Huawei, com o
 *   HarmonyOS, em agosto de 2019; os ícones do macOS Big Sur (12/11/2020),
 *   uso parcial; a queda em 2021 e a chegada do glassmorphism.
 * - Built In, Stephen Gossett, 03/03/2020: Michał Malewicz estima que 80% dos
 *   designs no Dribbble não passam nas regras de acessibilidade e recomenda o
 *   estilo em cartões, não em botões.
 * - Setproduct, Roman Kamushken, 26/06/2026: peça e fundo da mesma cor, duas
 *   sombras, uma direção de luz; texto abaixo de 4,5:1; botões que parecem
 *   superfície; hoje vive em casa inteligente, players, calculadoras e
 *   widgets de função única.
 * - LogRocket e Tuts+: contorno de 3:1 como correção (WCAG 1.4.11).
 */

/* ---------- Laboratório ---------- */

/* A luz: o ângulo é medido em graus, no sentido do relógio, a partir de cima.
   315° é a luz de cima e à esquerda, a convenção do estilo. */
export const LIGHT = { start: 315, step: 15, bigStep: 45 }

export const DIRECTIONS = [
  'de cima',
  'de cima, à direita',
  'da direita',
  'de baixo, à direita',
  'de baixo',
  'de baixo, à esquerda',
  'da esquerda',
  'de cima, à esquerda',
]

/** O nome da direção mais próxima do ângulo. */
export const directionName = (angle) => DIRECTIONS[Math.round((((angle % 360) + 360) % 360) / 45) % 8]

/* O relevo: 0 é plano, 10 é o começo, 20 é fundo. */
export const DEPTH = { min: 0, max: 20, start: 10 }
const DEPTH_WORDS = ['plano', 'raso', 'médio', 'alto', 'fundo']
export const depthWord = (v) => (v === 0 ? 'plano' : DEPTH_WORDS[Math.min(4, Math.ceil(v / 5))])

export const CONTRASTS = [
  { id: 'puro', name: 'Como nos conceitos', caption: 'Texto cinza, sem contorno' },
  { id: 'equilibrado', name: 'Equilibrado', caption: 'Texto escuro, sem contorno' },
  { id: 'acessivel', name: 'Acessível', caption: 'Contorno e cor' },
]

export const SURFACES = [
  { id: 'clara', name: 'Clara' },
  { id: 'escura', name: 'Escura' },
]

/* ---------- O contraste desta página ----------
   Medido com a fórmula de contraste da WCAG 2 sobre as cores do theme.css
   (2026-12-01). "contorno" é a borda que separa um botão do fundo: sem
   contorno desenhado, é a sombra escura que faz esse papel. */
export const MEASURES = {
  clara: {
    puro: { texto: 2.3, apoio: 2.3, contorno: 1.6 },
    equilibrado: { texto: 10.3, apoio: 5.9, contorno: 1.6 },
    acessivel: { texto: 10.3, apoio: 5.9, contorno: 3.3 },
  },
  escura: {
    puro: { texto: 2.4, apoio: 2.4, contorno: 1.2 },
    equilibrado: { texto: 11.9, apoio: 7.3, contorno: 1.2 },
    acessivel: { texto: 11.9, apoio: 7.3, contorno: 4.4 },
  },
}

export const METERS = [
  { id: 'texto', name: 'Texto', min: 4.5 },
  { id: 'apoio', name: 'Texto de apoio', min: 4.5 },
  { id: 'contorno', name: 'Contorno dos botões', min: 3 },
]

/* ---------- 1. Uma superfície, duas sombras ---------- */
export const PARTS = [
  {
    id: 'cor',
    name: 'A cor do fundo',
    text: 'A peça não tem cor própria. Botão, cartão e menu são feitos do mesmo material que a página.',
  },
  {
    id: 'luz',
    name: 'A sombra clara',
    text: 'Do lado de onde vem a luz, um brilho suave. É ele que levanta a borda de cima.',
  },
  {
    id: 'sombra',
    name: 'A sombra escura',
    text: 'Do lado oposto, a sombra. Sem ela, a peça não tem chão onde pousar.',
  },
  {
    id: 'lados',
    name: 'Para fora ou para dentro',
    text: 'Sombras por fora: a peça salta e pede o dedo. Por dentro: ela afunda, como um campo ou um botão apertado.',
  },
]

/* ---------- 2. O preço é o contraste ---------- */
export const TUTORIAL = [
  { what: 'Peça contra o fundo', value: '1:1' },
  { what: 'Sombra escura contra o fundo', value: '1,7:1' },
  { what: 'Sombra clara contra o fundo', value: '1,3:1' },
]

/* ---------- 3. Num site de verdade ---------- */
export const FIT_MARKS = { entra: '●', cuidado: '▲', fora: '✕' }
export const FIT_WORDS = { entra: 'Entra', cuidado: 'Com cuidado', fora: 'Fica de fora' }

export const SITE_PIECES = [
  {
    name: 'Controles de aparelho',
    fit: 'entra',
    how: 'Botão giratório, volume, termostato, tocar e pausar. O relevo imita um objeto que a pessoa já sabe usar.',
    here: 'O botão giratório da luz, na abertura.',
  },
  {
    name: 'Chaves e opções',
    fit: 'entra',
    how: 'Afundado quer dizer ligado. Mas sombra é sinal fraco: ponha também cor ou palavra no que está escolhido.',
    here: 'As opções da abertura: a escolhida afunda.',
  },
  {
    name: 'Campos de digitar',
    fit: 'entra',
    how: 'O uso mais natural. Um campo é um buraco onde se escreve, e afundado ele se explica sozinho.',
    here: 'Os trilhos dos controles deslizantes.',
  },
  {
    name: 'Cartões e painéis',
    fit: 'cuidado',
    how: 'Um ou dois saltados agrupam bem. Uma tela inteira deles vira uma parede de travesseiros.',
    here: 'Os blocos de cada seção.',
  },
  {
    name: 'Botão principal',
    fit: 'cuidado',
    how: 'Comprar ou enviar não pode depender de sombra. Precisa de cor própria e de contorno.',
    here: 'Voltar ao começo: no modo Acessível, ganha cor.',
  },
  {
    name: 'Texto longo, tabelas e gráficos',
    fit: 'fora',
    how: 'Leitura e números pedem tinta forte e fundo liso. O relevo só ocupa espaço.',
    here: 'Os parágrafos ficam direto na superfície.',
  },
]

/* ---------- 4. O que comunica e onde aplicar ---------- */
export const SAYS = {
  passa: 'Calma, toque e objeto bem-feito. “Isto é um aparelho, e ele não tem pressa.”',
  combina: 'Casa inteligente, som e música, bem-estar, relógios, calculadoras, carros e aparelhos premium.',
  naoCombina: 'Notícias, promoções, finanças com muitos números e tudo o que precisa de urgência.',
}

export const FIT = [
  {
    id: 'app',
    verdict: 'warn',
    why: 'Bom em controles, música e casa inteligente. Em listas e formulários longos, volte ao plano.',
  },
  {
    id: 'dashboard',
    verdict: 'warn',
    why: 'Painel de aparelho, com poucos botões grandes, sim. Painel de dados, não: números pedem contraste.',
  },
  {
    id: 'landing',
    verdict: 'warn',
    why: 'Funciona na primeira tela de um produto físico, desde que o botão de comprar tenha cor.',
  },
  {
    id: 'portfolio',
    verdict: 'warn',
    why: 'Mostra domínio de luz para quem desenha interface. Para os demais, a moldura apaga o trabalho.',
  },
  {
    id: 'ecommerce',
    verdict: 'avoid',
    why: 'Foto, preço e botão de comprar precisam saltar aos olhos. O estilo pinta tudo do mesmo cinza.',
  },
  {
    id: 'blog',
    verdict: 'avoid',
    why: 'Texto longo pede contraste alto. O relevo não acrescenta nada à leitura.',
  },
]

/* ---------- 5. Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. O efeito é só sombra: nenhuma imagem.',
  },
  {
    term: 'Leitura',
    figure: '2,3:1',
    text: 'é o texto cinza dos conceitos. O mínimo é 4,5:1. Dá para corrigir, mas a correção tira parte do efeito.',
  },
  {
    term: 'Produção',
    figure: '2 sombras',
    text: 'fazem qualquer peça. O caro é desenhar apertado, ligado, com foco e desativado sem depender só delas.',
  },
  {
    term: 'Durabilidade',
    figure: '2021',
    text: 'é quando os designers largaram o estilo. Numa tela inteira, lê como 2020; num controle de aparelho, ainda parece atual.',
  },
]

/* ---------- 6. De onde veio ---------- */
export const ORIGIN =
  'A raiz é o esqueumorfismo, a interface que imita objetos de verdade. O neumorphism ficou com o relevo e jogou fora o material.'

export const MILESTONES = [
  {
    year: '2019',
    text: 'Alexander Plyuto publica no Dribbble um conceito de app de banco em relevo suave. Ele chamava de esqueumorfismo.',
  },
  {
    year: '2019',
    text: 'A TV Honor Vision, da Huawei, chega com o HarmonyOS: luz e sombra suaves sobre uma cor só.',
  },
  {
    year: '2020',
    text: 'Michał Malewicz, do estúdio Hype4, escreve sobre o estilo. O nome, neo mais esqueumorfismo, surge nos comentários.',
  },
  {
    year: '2020',
    text: 'Os ícones do macOS Big Sur ganham relevo suave, sem a Apple adotar o estilo inteiro.',
  },
  {
    year: '2021',
    text: 'O estilo sai de moda pelo contraste. O vidro fosco ocupa o lugar.',
  },
  {
    year: '2026',
    text: 'Vive em painéis de casa inteligente, players de música e widgets de uma função só.',
  },
]

export const NOT_THIS = [
  {
    term: 'Não é claymorphism.',
    text: 'Lá cada peça tem cor própria e flutua. Aqui a peça é o próprio fundo, empurrado para fora ou para dentro.',
  },
  {
    term: 'Não é esqueumorfismo.',
    text: 'O esqueumorfismo imita couro, metal e papel. Aqui não há material, só luz sobre uma superfície lisa.',
  },
  {
    term: 'Não é flat.',
    text: 'Ponha o relevo no plano e os botões somem. O flat de verdade desenha as peças com cor.',
  },
]

export const RELATED = [
  { to: 'estilos/glassmorphism', why: 'O estilo que ocupou o lugar dele.' },
  { to: 'estilos/claymorphism', why: 'O primo de relevo, com cor própria.' },
  { to: 'estilos/esqueumorfismo', why: 'De onde veio o relevo.' },
  { to: 'cores/contraste-e-leitura', why: 'O mínimo de contraste, explicado.' },
  { to: 'padroes/estados-de-um-botao', why: 'Apertado, ligado e com foco, além da sombra.' },
]
