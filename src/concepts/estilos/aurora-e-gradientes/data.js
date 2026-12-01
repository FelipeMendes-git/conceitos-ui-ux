/*
 * Textos e números da tela de Aurora e gradientes.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - UX Collective / Hype4 Academy, "Aurora UI — new visual trend for 2021"
 *   (março de 2021): o nome do estilo, os fundos como lugar de diferença, a
 *   Stripe como exemplo.
 * - 9to5Mac (03/11/2024) e SlashGear: a Siri da Apple Intelligence troca a
 *   bola flutuante por um brilho colorido nas bordas da tela.
 * - Google (blog.google, 29/09/2025; estreia em 12/05/2025): o "G" em
 *   degradê como marca da era da IA. Fast Company: Apple Intelligence,
 *   Gemini e Meta AI com degradê no logo.
 * - Bram.us (2021): o fundo da Stripe é desenhado pela placa de vídeo.
 * - Guias de acessibilidade: texto sobre fundo que muda passa 4,5:1 no ponto
 *   mais claro, não na média.
 *
 * Medido por nós em 2026-12-01, num Chrome sem janela de 1440 × 900 px, na
 * primeira tela de cada site: Stripe, Gemini, Linear, Vercel, Cursor,
 * Raycast, Apple e Framer.
 */

/* ---------- Laboratório ---------- */

/* Cada aurora tem três cores de luz. As bases ficam no theme.css. */
export const PALETTES = [
  { id: 'boreal', name: 'Boreal', caption: 'A do céu do norte', colors: ['#2cf0a0', '#1fb8d8', '#8f6bff'] },
  { id: 'eletrica', name: 'Elétrica', caption: 'A das marcas de IA', colors: ['#4d6bff', '#a54dff', '#ff5ac4'] },
  { id: 'brasa', name: 'Brasa', caption: 'Quente, de fim de tarde', colors: ['#ff6a3d', '#ff3d7a', '#ffc04a'] },
  { id: 'gelo', name: 'Gelo', caption: 'Fria e discreta', colors: ['#8fd8ff', '#b7a8ff', '#e2f3ff'] },
]

/* A intensidade: de um brilho só, como atrás de um campo de busca, à aurora
   que ocupa a janela. "amount" é a força das manchas (0 a 1). */
export const INTENSITY = [
  { word: 'um brilho', amount: 0.34 },
  { word: 'suave', amount: 0.5 },
  { word: 'média', amount: 0.66 },
  { word: 'forte', amount: 0.82 },
  { word: 'cheia', amount: 1 },
]
export const INTENSITY_START = 2

export const MOTIONS = [
  { id: 'parado', name: 'Parado' },
  { id: 'lento', name: 'Lento' },
  { id: 'vivo', name: 'Vivo' },
]

/* ---------- 1. Cinco camadas ---------- */
export const LAYERS = [
  {
    id: 'base',
    name: 'Base escura',
    text: 'A noite por trás. Sobre o escuro, a cor brilha; sobre o branco, vira um véu pálido.',
    off: 'Sem ela, a página fica clara e a luz quase some.',
  },
  {
    id: 'manchas',
    name: 'Manchas de cor',
    text: 'Três a cinco, compridas e inclinadas, em duas ou três cores vizinhas.',
    off: 'Sem elas, sobra só um fundo liso.',
  },
  {
    id: 'desfoque',
    name: 'Desfoque',
    text: 'É ele que transforma forma em luz. Nenhuma borda pode aparecer.',
    off: 'Sem ele, aparecem as elipses duras que fazem a aurora.',
  },
  {
    id: 'grao',
    name: 'Grão',
    text: 'Um chuvisco quase invisível. Esconde as faixas que surgem quando uma cor escura se espalha por uma área grande.',
    off: 'Sem ele, olhe bem as bordas da luz: elas podem formar degraus.',
  },
  {
    id: 'veu',
    name: 'Véu',
    text: 'Uma sombra larga atrás da coluna de texto. A luz fica nas margens, a leitura no escuro.',
    off: 'Sem ele, a luz passa por trás das letras.',
  },
]

/* ---------- 3. Num site de verdade ---------- */
export const FIT_WORDS = { entra: 'Entra', cuidado: 'Com cuidado', fora: 'Fica de fora' }

export const SITE_PIECES = [
  {
    name: 'A primeira tela',
    fit: 'entra',
    how: 'O lugar clássico: um título curto, um botão e muito espaço para a luz. Dá clima sem precisar de foto.',
    here: 'A abertura, com o nome da página.',
  },
  {
    name: 'O campo principal',
    fit: 'entra',
    how: 'Um brilho só, atrás da busca ou da pergunta, diz onde começar. É o uso do Gemini.',
    here: 'Na intensidade “um brilho”, a aurora vira esse ponto de luz.',
  },
  {
    name: 'O sinal de que algo está pensando',
    fit: 'entra',
    how: 'Luz que acende nas bordas enquanto o sistema ouve ou trabalha. Virou o sinal visual da inteligência artificial.',
    here: 'Mude a aurora lá em cima: as bordas da janela acendem.',
  },
  {
    name: 'Plano em destaque e chamadas',
    fit: 'cuidado',
    how: 'Um halo atrás do plano recomendado chama o olho. Se tudo brilha, nada se destaca.',
    here: 'O botão “Voltar ao começo” ganha um halo quando há o que desfazer.',
  },
  {
    name: 'Telas de entrada e cadastro',
    fit: 'cuidado',
    how: 'Bonito ao lado do formulário. Atrás dos campos, atrapalha a leitura do que se digita.',
    here: 'Os controles ficam sobre o escuro, nunca sobre a luz.',
  },
  {
    name: 'Texto longo, tabelas e painéis de dados',
    fit: 'fora',
    how: 'Cor que se mexe atrás de números cansa e derruba o contraste. Ali, fundo liso.',
    here: 'O véu escurece a coluna de leitura.',
  },
]

/* ---------- 4. O que comunica e onde aplicar ---------- */
export const SAYS = {
  passa: 'Tecnologia, energia e futuro. “Isto é novo, digital e pensa sozinho.”',
  combina: 'Inteligência artificial, software, fintechs, música, eventos e lançamentos.',
  naoCombina: 'Lojas com muitas fotos, saúde séria, notícias, governo e marcas que vendem tradição.',
}

export const FIT = [
  {
    id: 'landing',
    verdict: 'ok',
    why: 'Uma primeira tela grande com pouco texto é onde a aurora rende mais.',
  },
  {
    id: 'app',
    verdict: 'warn',
    why: 'Na entrada, no assistente e em telas vazias. Em listas e formulários, fundo liso.',
  },
  {
    id: 'portfolio',
    verdict: 'warn',
    why: 'Bom na apresentação. Atrás das imagens do trabalho, a luz muda as cores delas.',
  },
  {
    id: 'dashboard',
    verdict: 'warn',
    why: 'Só na tela de boas-vindas ou do assistente. No painel de números, nunca.',
  },
  {
    id: 'ecommerce',
    verdict: 'avoid',
    why: 'A luz colorida tinge a foto do produto e disputa o olho com o preço.',
  },
  {
    id: 'blog',
    verdict: 'avoid',
    why: 'Leitura longa pede fundo parado. No máximo, uma faixa no topo do artigo.',
  },
]

/* ---------- 5. Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa, sem imagem e sem vídeo. A da Stripe, com a fita desenhada pela placa de vídeo, baixa 1,4 MB ao abrir.',
  },
  {
    term: 'Bateria',
    figure: 'Sem parar',
    text: 'é como a luz se mexe. Movimento contínuo gasta bateria e distrai. Aqui, ele para quando você pede menos movimento.',
  },
  {
    term: 'Leitura',
    figureKey: 'worst',
    text: 'é o pior contraste do texto direto sobre esta aurora. O mínimo é 4,5:1. O véu resolve sem apagar a luz.',
  },
  {
    term: 'Durabilidade',
    figure: 'Cara de IA',
    text: 'Violeta e azul brilhando viraram a marca de quase todo produto de IA. Cores próprias da marca envelhecem melhor.',
  },
]

/* ---------- 6. Quem usa e de onde veio ---------- */
export const ORIGIN =
  'A ideia vem da fotografia de luz e da aurora boreal. Na web, ganhou nome em 2021 e mudou de papel em 2024.'

export const CASES = [
  {
    name: 'Stripe',
    figure: '1.393 × 761 px',
    text: 'Uma fita de cor que ondula, desenhada pela placa de vídeo, atrás do título, sobre fundo branco.',
  },
  {
    name: 'Gemini',
    figure: '146 px de desfoque',
    text: 'Um brilho azul-claro atrás do campo de pergunta. A aurora inteira vira um ponto de foco.',
  },
  {
    name: 'Linear, Vercel e Cursor',
    figure: '0 manchas',
    text: 'Ferramentas de trabalho: a primeira tela mostra o produto, não a luz.',
  },
]

export const MILESTONES = [
  {
    year: '2021',
    text: 'Um artigo do estúdio Hype4 batiza o estilo de Aurora UI e cita a Stripe como exemplo.',
  },
  {
    year: '2022',
    text: 'Vira o fundo padrão das páginas de startups de tecnologia.',
  },
  {
    year: '2024',
    text: 'A Siri troca a bola flutuante por um brilho colorido nas bordas da tela.',
  },
  {
    year: '2025',
    text: 'O Google passa a usar um G em degradê como marca da era da IA.',
  },
]

export const NOT_THIS = [
  {
    term: 'Não é um gradiente comum.',
    text: 'O gradiente tem direção: vai de uma cor a outra. A aurora não tem começo nem fim, é luz espalhada.',
  },
  {
    term: 'Não é vidro fosco.',
    text: 'O vidro desfoca o que está atrás de um painel. Aqui, o desfoque está na própria luz, e o texto não precisa de painel.',
  },
  {
    term: 'Não é foto de fundo.',
    text: 'Nenhuma imagem: o navegador pinta as manchas na hora, em qualquer tamanho.',
  },
]

export const RELATED = [
  { to: 'cores/gradientes', why: 'A ferramenta: a passagem de uma cor para outra.' },
  { to: 'estilos/glassmorphism', why: 'O par mais comum da aurora.' },
  { to: 'estilos/estetica-dark', why: 'A base escura como identidade.' },
  { to: 'cores/contraste-e-leitura', why: 'Como medir o texto no ponto mais claro.' },
]
