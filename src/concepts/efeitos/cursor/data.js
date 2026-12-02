/*
 * Textos e escolhas da tela de Cursor e efeitos de mouse.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Apple, Human Interface Guidelines, "Pointing devices", e WWDC 2020, sessão
 *   10640: o ponteiro do iPadOS (13.4, 2020) vira a forma do botão e é atraído
 *   pelo alvo provável.
 * - Figma, "What's new in Figma: November 2021" e a central de ajuda ("Use
 *   cursor chat"): cursores ao vivo com nome e mensagem que anda com o cursor.
 * - Awwwards, inspirações "Custom Cursor with Labels" (NVRMND Studio) e
 *   "Thumbnail Animation and Custom Cursor" (Micha Brandt).
 * - Eric Bailey, "Don't use custom CSS mouse cursors": quem usa seta grande do
 *   sistema pode perdê-la quando o site troca o cursor.
 * - StatCounter, via MobiLoud: em 2025, 58,5% das visitas do mundo vieram de
 *   celular, 39,9% de computador e 1,6% de tablet.
 * - Ceros, "Cursor design": os cursores enfeitados das páginas pessoais e do
 *   Myspace nos anos 2000.
 */

/* Os cursores do laboratório. Cada um veste a página inteira, menu incluído. */
export const MODES = [
  {
    id: 'sistema',
    name: 'Do sistema',
    caption: 'a seta do aparelho',
    note: 'A seta de sempre. É a que todo mundo sabe usar, e a que quem precisa de um cursor maior já configurou no aparelho.',
  },
  {
    id: 'ponto',
    name: 'Ponto e anel',
    caption: 'o anel chega depois',
    note: 'O mais comum nos portfólios: um ponto exato e um anel que vem atrás. Passe sobre um botão e veja o anel abraçá-lo.',
  },
  {
    id: 'lente',
    name: 'Lente que inverte',
    caption: 'troca as cores embaixo',
    note: 'Um disco que inverte as cores do que passa por baixo, menu incluído. Marcante na chegada; sobre texto longo, cansa.',
  },
  {
    id: 'lanterna',
    name: 'Lanterna',
    caption: 'só se vê em volta',
    note: 'A página apaga e só aparece o que está perto do cursor. Tente ler um parágrafo inteiro assim: é por isso que esse efeito fica na chegada.',
  },
]

export const START_MODE = 'ponto'

/* A peça que começa desligada: o rastro cansa rápido. O leitor liga para ver. */
export const OFF_AT_START = ['rastro']

/* As seis peças. Cada uma liga e desliga na página inteira. */
export const PIECES = [
  {
    id: 'suavidade',
    name: 'Suavidade',
    does: 'O anel não gruda na mão: chega um instante depois, como se tivesse peso. É o que dá ao cursor a sensação de objeto.',
    off: 'Sem atraso, o anel anda colado ao ponto. Fica preciso e sem graça. É assim para quem pede menos movimento.',
  },
  {
    id: 'forma',
    name: 'Forma no alvo',
    does: 'Sobre um botão, o anel toma a forma dele e o abraça, como o ponteiro do iPad. Dá para saber o que vai ser clicado antes do clique.',
    off: 'Sem a troca, o anel é sempre um círculo. Sobre um botão pequeno, fica difícil saber se está em cima ou ao lado.',
  },
  {
    id: 'ima',
    name: 'Ímã',
    does: 'Os botões desta página se inclinam na direção do cursor quando ele chega perto, e voltam quando ele vai embora.',
    off: 'Sem ímã, os botões ficam parados. Menos charme, e nenhum alvo foge de quem tem a mão trêmula.',
  },
  {
    id: 'rotulo',
    name: 'Rótulo',
    does: 'Uma palavra anda junto do cursor e diz o que o clique faz. Nos portfólios, é o "Ver" sobre cada trabalho.',
    off: 'Sem rótulo, quem diz o que acontece é o próprio botão. Na maioria dos sites, basta.',
  },
  {
    id: 'brilho',
    name: 'Brilho',
    does: 'A borda e o fundo de cada painel acendem onde o cursor passa, como uma luz que a mão carrega.',
    off: 'Sem brilho, os painéis ficam lisos. É o padrão de quem trabalha o dia inteiro numa tela.',
  },
  {
    id: 'rastro',
    name: 'Rastro',
    does: 'Uma fila de pontos segue o cursor e some aos poucos. É o efeito mais antigo da lista, das páginas pessoais dos anos 2000.',
    off: 'Começa desligado porque cansa rápido. Ligue para ver de onde tudo isso veio.',
  },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'chegada',
    name: 'Chegada e título',
    dose: 'cheia',
    how: 'Na primeira tela, o cursor pode ser a peça de marca: um título que reage, uma lanterna que revela. A visita está começando.',
    here: 'O título lá no alto afina conforme o cursor chega perto.',
  },
  {
    id: 'galeria',
    name: 'Galeria de trabalhos',
    dose: 'cheia',
    how: 'Em portfólio, o cursor ganha um rótulo, "Ver" ou "Arrastar", e às vezes uma prévia da imagem. A lista vira vitrine.',
    here: 'Passe sobre os links de "Para ir além": o rótulo diz "Abrir".',
  },
  {
    id: 'botoes',
    name: 'Botões de ação',
    dose: 'meia',
    how: 'Ímã e forma no alvo deixam o botão principal mais fácil de acertar. Em botões pequenos e próximos, o ímã atrapalha.',
    here: 'Todos os botões desta página têm ímã.',
  },
  {
    id: 'cartoes',
    name: 'Cartões e listas',
    dose: 'meia',
    how: 'O brilho que segue o mouse diz "isto aqui responde" sem precisar de sombra nem de cor forte.',
    here: 'Cada painel desta página acende onde o cursor passa.',
  },
  {
    id: 'texto',
    name: 'Texto longo',
    dose: 'sem',
    how: 'Para ler, o cursor precisa sair do caminho. Lente e lanterna sobre um artigo atrapalham a leitura.',
    here: 'Sobre o texto, o anel encolhe e vira quase um ponto.',
  },
  {
    id: 'formulario',
    name: 'Formulários e pagamento',
    dose: 'sem',
    how: 'Onde se digita, volta a barrinha de texto do sistema. Ninguém quer adivinhar onde o cursor está ao preencher um cartão.',
    here: 'Não há formulário aqui. Se houvesse, ele usaria o cursor do sistema.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Cuidado artesanal. “Alguém pensou em cada detalhe deste site, até na seta.”',
  combina: 'Estúdios, agências, portfólios, lançamentos, moda, música, games e marcas que vendem criatividade.',
  naoCombina:
    'Bancos, governo, saúde, lojas com muitos produtos e sistemas de uso diário. Ali, mexer no cursor parece tirar o controle da pessoa.',
}

/* ---------- Onde aplicar (os seis tipos de site do guia) ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'warn',
    why: 'Brilho e ímã no botão de comprar ajudam. Trocar o cursor da loja inteira atrapalha quem compara produtos com pressa.',
  },
  landing: {
    verdict: 'ok',
    why: 'Visita curta e primeira impressão: um título que reage ao cursor marca a página sem pesar.',
  },
  dashboard: {
    verdict: 'avoid',
    why: 'Quem trabalha horas precisa da seta exata do sistema. No máximo, um brilho discreto nas listas.',
  },
  app: {
    verdict: 'avoid',
    why: 'No celular não há cursor. O que sobra é responder bem ao toque.',
  },
  blog: {
    verdict: 'warn',
    why: 'Um cursor discreto na capa, sim. Sobre o texto, ele precisa sair do caminho.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'É o lugar do cursor de marca: rótulo sobre os trabalhos, ímã no contato. O efeito vira amostra do trabalho.',
  },
}

/* ---------- Quanto custa ----------
   "weight" é o peso desta página (PAGE_WEIGHT, em index.jsx). */
export const COSTS = [
  {
    id: 'peso',
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o que esta página baixa, quase tudo letras e a casca do guia. O cursor e as seis peças são 13 kB, sem biblioteca.',
  },
  {
    id: 'toque',
    term: 'Quem não tem mouse',
    figure: '58%',
    text: 'das visitas do mundo vieram do celular em 2025, onde não há cursor. Todo efeito de mouse precisa de um plano para o toque.',
  },
  {
    id: 'grande',
    term: 'Quem usa cursor grande',
    figure: 'Some',
    text: 'a seta que a pessoa aumentou no aparelho para enxergar, se o site troca o cursor sem oferecer volta.',
    systemButton: true,
  },
  {
    id: 'menos',
    term: 'Quem prefere menos movimento',
    figure: 'Colado',
    text: 'é como o cursor anda para quem pediu menos movimento no aparelho: sem atraso, sem rastro e sem ímã.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Ponteiro do iPad',
    year: '2020',
    text: 'Um círculo que toma a forma do botão e é atraído pelo alvo provável. Levou o cursor que muda de forma para milhões de telas.',
  },
  {
    name: 'Figma',
    year: '2021',
    text: 'Cada pessoa no arquivo é um cursor com nome. Desde 2021, dá para escrever uma mensagem que anda junto do cursor.',
  },
  {
    name: 'Portfólios premiados',
    year: 'hoje',
    text: 'Cursor com rótulo e botão com ímã são padrões catalogados no Awwwards, em sites de estúdios e designers.',
  },
  {
    name: 'Páginas pessoais',
    year: 'anos 2000',
    text: 'Trocar a seta por um desenho e deixar um rastro de estrelas era o jeito de dar cara própria à página no Myspace.',
  },
]

/* Em uma linha. */
export const ORIGIN =
  'Trocar a seta foi brincadeira das páginas pessoais. Virou peça de marca quando o navegador ficou rápido o bastante para seguir a mão.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é hover.',
    text: 'Um botão que muda de cor quando o mouse passa é estado do botão. Aqui, o que muda é o cursor e o que está em volta dele.',
  },
  {
    term: 'Não é efeito de rolagem.',
    text: 'Efeitos de rolagem respondem à barra; estes respondem à mão, em qualquer ponto da página.',
  },
  {
    term: 'Não é obrigatório.',
    text: 'A seta do sistema já funciona. Um cursor próprio é tempero de marca, e precisa de volta para quem não quer.',
  },
  {
    term: 'Não é para o toque.',
    text: 'No celular não existe passar por cima. Lá, o equivalente é responder bem ao dedo.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'efeitos/particulas', why: 'Pontos que fogem do mouse e do dedo.' },
  { to: 'efeitos/fisica', why: 'Peso e mola, o que dá o atraso ao cursor.' },
  { to: 'efeitos/imagens-que-distorcem', why: 'Imagens que se deformam sob o mouse.' },
  { to: 'padroes/estados-de-um-botao', why: 'O hover, o vizinho mais simples.' },
  { to: 'padroes/microinteracoes', why: 'Respostas pequenas a cada gesto.' },
  { to: 'ux/acessibilidade', why: 'Quem precisa da seta do sistema.' },
]
