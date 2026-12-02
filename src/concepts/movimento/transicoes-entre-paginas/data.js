/*
 * Textos da tela de Transições entre páginas.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Nielsen Norman Group, "Executing UX Animations: Duration and Motion
 *   Characteristics" (nngroup.com/articles/animation-duration): a maior parte
 *   das animações de interface fica entre 100 e 500 ms; o erro comum é
 *   demorar demais, não de menos.
 * - Material Design, "The motion system" (material.io/design/motion): quatro
 *   padrões de troca entre telas (container transform, shared axis, fade
 *   through e fade). O blog do Material apresentou o sistema em setembro de
 *   2020 (material.io/blog/android-material-motion).
 * - Chrome for Developers, "View transitions case studies"
 *   (developer.chrome.com/blog/css-ui-ecommerce-vt): redBus (entrar na
 *   conta), Policybazaar (páginas de produto) e Tokopedia (esmaecer ao trocar
 *   a foto do produto).
 * - web.dev, "Same-document view transitions are now Baseline newly
 *   available" (outubro de 2025): a troca animada dentro de um mesmo site
 *   passa a funcionar em todos os navegadores principais.
 * - Chrome for Developers, "Cross-document view transitions": a troca entre
 *   páginas separadas de um site chegou ao Chrome 126 (2024) e ao Safari 18.2
 *   (dezembro de 2024); caniuse.com marca o Firefox como parcial desde a
 *   versão 144, e o Interop 2026 (hacks.mozilla.org) põe o assunto em foco.
 * - Repositório do Barba.js (github.com/barbajs/barba) e vitrines do
 *   Awwwards: a biblioteca que agências usam para simular a troca de página
 *   num site de várias páginas.
 */

/* Os cinco jeitos de virar a página. "says" aparece no laboratório; "tells"
   e "seen" na folha 2. */
export const STYLES = [
  {
    id: 'corte',
    name: 'Corte seco',
    says: 'A página some e a outra aparece no mesmo instante. É o padrão da web.',
    tells: 'Rapidez e neutralidade. Ninguém repara, e é essa a ideia.',
    seen: 'Busca, pagamento, documentação: quase toda a web.',
  },
  {
    id: 'esmaecer',
    name: 'Esmaecer',
    says: 'Uma página apaga e a outra acende no lugar dela.',
    tells: 'Calma. As duas páginas são do mesmo lugar, sem dizer qual vem antes.',
    seen: 'Abas, filtros e troca da foto do produto, como faz a Tokopedia.',
  },
  {
    id: 'deslizar',
    name: 'Deslizar',
    says: 'A nova chega por um lado e a antiga sai pelo outro. Voltar inverte o sentido.',
    tells: 'Sequência. Há um antes e um depois, e a pessoa sabe para onde está indo.',
    seen: 'Passos de cadastro e de compra, e quase todo app de celular.',
  },
  {
    id: 'cortina',
    name: 'Cortina',
    says: 'Uma faixa de cor cobre a tela e, ao sair, descobre a página nova.',
    tells: 'Marca e espetáculo. A troca vira um momento que se lembra.',
    seen: 'Portfólios, agências e sites de lançamento premiados.',
  },
  {
    id: 'compartilhado',
    name: 'Elemento compartilhado',
    says: 'O título em que você clicou viaja e vira o título da página nova.',
    tells: 'Continuidade. A pessoa não perde de vista o que escolheu.',
    seen: 'Da lista de produtos para o produto, galerias, e-mail aberto da lista.',
  },
]

export function findStyle(id) {
  return STYLES.find((s) => s.id === id) ?? STYLES[2]
}

/* As cinco folhas desta tela. "title" é o título da folha e também o texto
   do link que leva até ela (é ele que viaja no elemento compartilhado). */
export const SHEETS = [
  { id: 'tres-tempos', title: 'Uma troca, três tempos' },
  { id: 'cinco-jeitos', title: 'Cinco jeitos de virar' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'onde-aplicar', title: 'Onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
]

/* Folha 1: as três partes de uma troca. */
export const TIMES = [
  {
    name: 'Saída',
    time: '100 a 200 ms',
    text: 'A página atual vai embora: some, apaga ou sai pelo lado. É curta, porque ninguém quer ver o que está deixando.',
  },
  {
    name: 'Ponte',
    time: 'opcional',
    text: 'O que liga as duas: uma peça que viaja, uma cor que cobre, um sentido de movimento. No corte seco, não há ponte.',
  },
  {
    name: 'Entrada',
    time: '200 a 300 ms',
    text: 'A página nova chega e assume. Pode durar um pouco mais que a saída, porque é ela que a pessoa vai ler.',
  },
]

/* Folha 3: em que parte de um site entra cada jeito. */
export const MOMENTS = [
  {
    name: 'Da lista para o produto',
    style: 'compartilhado',
    text: 'A foto em que a pessoa tocou cresce e vira a foto grande. Ela não precisa procurar de novo o que escolheu.',
  },
  {
    name: 'Passos de cadastro e de compra',
    style: 'deslizar',
    text: 'Avançar empurra para a esquerda; voltar, para a direita. O movimento conta em que passo ela está.',
  },
  {
    name: 'Abas, filtros e fotos',
    style: 'esmaecer',
    text: 'O lugar é o mesmo e só o conteúdo muda. Um esmaecer curto basta.',
  },
  {
    name: 'Busca, pagamento e erro',
    style: 'corte',
    text: 'Aqui a pessoa quer a resposta. Qualquer animação parece espera.',
  },
  {
    name: 'Abertura de portfólio',
    style: 'cortina',
    text: 'Visita única, marca em primeiro plano. A cortina cabe, uma vez.',
  },
]

/* Folha 3: poucos marcos, só da web. */
export const MILESTONES = [
  {
    year: '2010s',
    text: 'Agências simulam a troca com bibliotecas como o Barba.js: a página nova carrega por baixo e a passagem é animada.',
  },
  {
    year: '2020',
    text: 'O Material Design do Google organiza quatro padrões de troca, entre eles o elemento que vira outro e o eixo compartilhado.',
  },
  {
    year: '2024',
    text: 'Chrome e Safari passam a animar a troca entre páginas separadas de um site, sem biblioteca.',
  },
  {
    year: '2025',
    text: 'A troca animada dentro de um site chega a todos os navegadores. redBus, Policybazaar e Tokopedia já usam.',
  },
]

/* Folha 4: os seis tipos de site de todas as telas. */
export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'Da lista para o produto, o elemento compartilhado ajuda a comparar. No carrinho e no pagamento, corte seco.',
  },
  landing: {
    verdict: 'warn',
    why: 'Quase não há troca de página. Onde houver, como no formulário, deslizar entre os passos.',
  },
  dashboard: {
    verdict: 'warn',
    why: 'Quem trabalha troca de tela cem vezes por dia. Esmaecer curto, no máximo; o resto vira espera.',
  },
  app: {
    verdict: 'ok',
    why: 'Foi onde a troca nasceu. Deslizar para avançar e para voltar é o idioma do celular.',
  },
  blog: {
    verdict: 'warn',
    why: 'Do índice para o artigo, o título pode viajar. Entre um artigo e outro, corte: a pessoa veio ler.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Poucas páginas, visita longa, marca na frente. É o lugar da cortina e do projeto que cresce até virar página.',
  },
}

/* Folha 5: quanto custa. "figureKey: 'weight'" é o peso medido desta tela. */
export const COSTS = [
  {
    term: 'Espera',
    figure: '+0,3 s',
    text: 'por clique, se a animação segura a página nova. Bem feita, ela corre enquanto a página carrega e não soma nada.',
  },
  {
    term: 'Site lento',
    figure: 'Não salva',
    text: 'Uma cortina por cima de uma página que demora só deixa a espera mais visível. Primeiro a velocidade.',
  },
  {
    term: 'Enjoo',
    figure: 'Deslize grande',
    text: 'atravessando a tela está entre os gatilhos de tontura. Quem pede menos movimento chega aqui no corte seco.',
  },
  {
    term: 'Navegadores',
    figure: 'Todos',
    text: 'os atuais animam a troca. Os antigos fazem corte seco, e nada quebra.',
  },
  {
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o peso desta tela. A troca em si é feita pelo navegador e não pesa quase nada.',
  },
  {
    term: 'Validade',
    figure: 'Longa',
    text: 'para corte, esmaecer e deslizar. A cortina é moda de agência e cansa na terceira visita.',
  },
]

export const RELATED = [
  {
    to: '/movimento/ritmo-do-movimento',
    title: 'Ritmo do movimento',
    text: 'Quanto tempo cada troca dura e com que curva.',
  },
  {
    to: '/movimento/principios-de-animacao',
    title: 'Princípios de animação',
    text: 'Por que a saída é mais curta que a entrada.',
  },
  {
    to: '/movimento/movimento-na-medida',
    title: 'Movimento na medida',
    text: 'Quanto movimento cabe num site sem cansar.',
  },
]
