/*
 * Textos da tela de Gradientes.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - W3C, "CSS Images Module Level 3" e "Level 4" (w3.org/TR/css-images-3 e
 *   css-images-4): gradientes linear, radial e cônico desenhados pelo
 *   navegador, paradas de cor, ponto do meio e o "caminho" da mistura
 *   (color-interpolation-method).
 * - Chris Coyier e Adam Argyle sobre misturar cores em OKLCH (css-tricks.com e
 *   developer.chrome.com, 2023): entre cores opostas, a mistura em sRGB passa
 *   por um cinza no meio ("zona morta"); em OKLCH o meio continua vivo.
 * - Instagram, "A New Look for Instagram" (about.instagram.com, maio de
 *   2016): o ícone novo em degradê, do roxo ao amarelo.
 * - Apple, apresentação do iOS 7 (WWDC, junho de 2013): ícones e fundos lisos
 *   com degradês de duas cores, no lugar das texturas.
 * - Nielsen Norman Group e WCAG 2.2 (contraste 4,5:1 para texto): texto sobre
 *   fundo variável precisa passar no ponto mais fraco.
 */

/* As combinações do laboratório. Todas têm contraste de pelo menos 4,5:1 com o
   painel escuro (#0f0f16), para o título em degradê ser lido inteiro. */
export const PALETTES = [
  { id: 'por-do-sol', name: 'Pôr do sol', a: '#ff3d6e', b: '#ffb347', na: 'rosa', nb: 'laranja' },
  { id: 'opostos', name: 'Azul e amarelo', a: '#5170ff', b: '#ffd60a', na: 'azul', nb: 'amarelo' },
  { id: 'mar', name: 'Mar', a: '#00b4d8', b: '#7b61ff', na: 'ciano', nb: 'violeta' },
  { id: 'lima', name: 'Violeta e lima', a: '#9b5cff', b: '#b8ff3c', na: 'violeta', nb: 'lima' },
]

export const SHAPES = [
  { id: 'linear', name: 'Em linha', caption: 'De um lado ao outro' },
  { id: 'radial', name: 'Em círculo', caption: 'Do centro para fora' },
  { id: 'conic', name: 'Girando', caption: 'Em volta de um ponto' },
]

export const PATHS = [
  { id: 'oklch', name: 'Pela cor', caption: 'O meio continua vivo' },
  { id: 'srgb', name: 'Pelo cinza', caption: 'O meio pode sujar' },
]

/* As seis peças de um gradiente. O desenho de cada uma usa as cores da página. */
export const PIECES = [
  {
    id: 'paradas',
    name: 'Cores de parada',
    text: 'As cores puras e o ponto onde cada uma fica. Duas bastam. Cada cor a mais é mais um lugar onde a mistura pode desandar.',
  },
  {
    id: 'direcao',
    name: 'Direção',
    text: 'Para onde a cor anda: de cima para baixo, na diagonal, de lado. Gire o ângulo no laboratório e veja a página inteira virar.',
  },
  {
    id: 'forma',
    name: 'Forma',
    text: 'Em linha, em círculo ou girando como um relógio. A em linha é a mais calma; a que gira é a mais chamativa.',
  },
  {
    id: 'caminho',
    name: 'Caminho da mistura',
    text: 'Entre cores opostas, a mistura reta passa por um cinza sujo no meio. Misturar pela cor mantém o meio vivo.',
  },
  {
    id: 'dura',
    name: 'Passagem dura',
    text: 'Sem espaço entre as paradas, não há passagem: o gradiente vira listra. É a mesma ferramenta, no extremo.',
  },
  {
    id: 'texto',
    name: 'Texto por cima',
    text: 'O texto tem que ser lido no ponto mais claro do gradiente, não no mais bonito. Aqui, todo texto pequeno fica sobre o escuro.',
  },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'fundos',
    name: 'Fundo da abertura',
    dose: 'cheia',
    how: 'O lugar clássico: uma área grande, pouco texto por cima. Dá cor e clima sem foto nenhuma.',
    here: 'O fundo atrás de tudo, que pinta a janela inteira.',
  },
  {
    id: 'botoes',
    name: 'Botões principais',
    dose: 'cheia',
    how: 'Um gradiente só no botão que importa faz dele o ponto mais vivo da tela.',
    here: 'O botão do laboratório e o último botão da página.',
  },
  {
    id: 'titulos',
    name: 'Títulos grandes',
    dose: 'meia',
    how: 'Funciona em letra grande e grossa. Em letra fina, a cor se perde entre as hastes.',
    here: 'O nome da página e os números das seções.',
  },
  {
    id: 'bordas',
    name: 'Bordas e contornos',
    dose: 'meia',
    how: 'Um fio em degradê destaca um cartão sem pintar o cartão inteiro.',
    here: 'O contorno de cada painel e do menu.',
  },
  {
    id: 'escalas',
    name: 'Gráficos e escalas',
    dose: 'meia',
    how: 'De pouco a muito, de frio a quente. Aqui o gradiente informa, e precisa de uma legenda.',
    here: 'A régua da abertura, com as duas cores nas pontas.',
  },
  {
    id: 'texto',
    name: 'Texto corrido',
    dose: 'sem',
    how: 'Parágrafo em degradê cansa e falha no contraste em algum trecho. O texto fica liso.',
    here: 'Todo texto pequeno: branco ou cinza-claro sobre o painel escuro.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Energia e movimento. “Isto é novo, digital e tem luz própria.”',
  combina: 'Apps, tecnologia, música, eventos, marcas jovens e campanhas que querem parecer vivas.',
  naoCombina: 'Bancos tradicionais, escritórios de advocacia, saúde séria: ali, cor que muda pode parecer instável.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Uma abertura grande e pouco texto: o lugar onde o gradiente mais rende.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'ok',
    why: 'Botões, ícones e a tela de entrada. Pesa nada e se ajusta a qualquer tela.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'warn',
    why: 'Bom como moldura. Atrás das imagens do trabalho, ele compete com elas.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'warn',
    why: 'Em faixas de promoção e no botão de compra. Atrás da foto do produto, muda a cor que o cliente vê.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'warn',
    why: 'Só em escalas de gráfico, com legenda. Como enfeite em painel de dados, cansa e confunde.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'avoid',
    why: 'Leitura longa pede fundo liso. No máximo, uma faixa fina no topo da página.',
  },
]

/* ---------- Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Os gradientes dela pesam quase nada: o navegador desenha, sem imagem.',
  },
  {
    term: 'Leitura',
    figure: '4,5 : 1',
    text: 'é o contraste mínimo do texto, medido no ponto mais fraco do gradiente. Testar só o meio engana.',
  },
  {
    term: 'Produção',
    figure: '2 cores',
    text: 'resolvem quase tudo. O trabalho está em escolher um par que não passe pelo cinza no caminho.',
  },
  {
    term: 'Durabilidade',
    figure: 'Em ondas',
    text: 'Brilhou nos anos 2000, sumiu com o design chapado e voltou em 2016. Um par discreto envelhece devagar.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Instagram',
    year: '2016',
    text: 'Trocou a câmera marrom por um ícone em degradê, do roxo ao amarelo, que puxou a volta do gradiente.',
  },
  {
    name: 'Apple',
    year: '2013',
    text: 'O iOS 7 tirou texturas e brilhos dos ícones e deixou degradês lisos de duas cores.',
  },
  {
    name: 'Spotify',
    year: '2015',
    text: 'Campanhas e capas de playlist em duas cores fortes, com a passagem entre elas bem marcada.',
  },
  {
    name: 'Stripe',
    year: '2016',
    text: 'O site ficou conhecido pela faixa inclinada em degradê no topo, atrás de pouco texto.',
  },
]

/* A origem, em uma linha. */
export const ORIGIN =
  'Até 2011, mais ou menos, o degradê de um site era uma imagem. Quando os navegadores passaram a desenhá-lo sozinhos, ele deixou de pesar e passou a caber em qualquer tela.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é aurora.',
    text: 'Manchas de cor borradas que se mexem atrás da página são um estilo com tela própria. Aqui, a passagem é limpa e tem direção.',
  },
  {
    term: 'Não é sombra.',
    text: 'Escurecer a borda para dar volume é profundidade. O gradiente desta tela é cor.',
  },
  {
    term: 'Não é foto de fundo.',
    text: 'Não há imagem nenhuma: o navegador desenha a passagem na hora, em qualquer tamanho.',
  },
  {
    term: 'Não é só enfeite.',
    text: 'Num mapa de calor ou numa escala de pouco a muito, o gradiente informa.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'estilos/aurora-e-gradientes', why: 'O estilo de manchas de cor borradas, que usa gradientes.' },
  { to: 'cores/circulo-cromatico', why: 'Por que cores opostas sujam no meio.' },
  { to: 'cores/harmonias', why: 'Como escolher o par de cores.' },
  { to: 'cores/contraste-e-leitura', why: 'Como medir o texto sobre o ponto mais fraco.' },
  { to: 'estilos/flat-design', why: 'O estilo que tirou o gradiente de cena.' },
]
