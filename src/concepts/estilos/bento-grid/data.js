/*
 * Textos e números da tela de Bento grid.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Web Designer Depot, "What is the Bento UI Trend, and How Can You Get
 *   Started?", Louise North, 19/07/2023: o nome vem da marmita japonesa,
 *   dividida nas partes da refeição; a origem do estilo na web é disputada,
 *   uns creditam a Apple, outros lembram que o Metro da Microsoft "já era
 *   bento"; a Apple usa em páginas de produto (exemplo: iPhone 14 Pro), a
 *   Linear para mostrar recursos, o GitHub testando; caixa maior = mais
 *   importante; cantos arredondados; agrupar o que é parecido; funciona
 *   melhor com hierarquias simples; especialistas dizem que já está no auge.
 * - freeCodeCamp, "Bento Grids in Web Design", David Jaja, 04/04/2024:
 *   variar o tamanho das caixas, agrupar conteúdo relacionado, criar
 *   hierarquia por cor, letra e posição, limitar a nove caixas ou menos;
 *   riscos: excesso de informação, hierarquia fraca, excesso de escolhas
 *   (lei de Hick), monotonia, leitura por buscadores e por leitores de tela.
 * - LogRocket, "Bento grids in UX", Chidera Nwankwagu, 24/01/2025: grade de
 *   12 colunas, no celular as caixas viram uma coluna, no tablet duas ou três.
 * - Microsoft, "Microsoft Unveils Windows Phone 7 Series", 15/02/2010: a
 *   tela inicial feita de "Live Tiles".
 * - Tech.eu, "Sequoia-backed Bento boxed up by Linktree", Dan Taylor,
 *   06/06/2023: Bento (Berlim) nasce em maio de 2022, lança em fevereiro de
 *   2023 e é comprada pelo Linktree em junho de 2023.
 * - AlternativeTo, Mauricio B. Holguin, 21/12/2025: o Bento.me sai do ar em
 *   13/02/2026 e os links passam a apontar para o Linktree.
 */

/* As seções da página, na ordem do sumário da abertura. */
export const SECTIONS = [
  { id: 'o-que-e', title: 'O que é' },
  { id: 'as-pecas', title: 'As seis peças' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'o-que-comunica', title: 'O que comunica' },
  { id: 'onde-aplicar', title: 'Onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
  { id: 'no-mundo-real', title: 'No mundo real' },
  { id: 'de-onde-vem', title: 'De onde vem' },
  { id: 'o-que-nao-e', title: 'O que não é' },
  { id: 'para-ir-alem', title: 'Para ir além' },
]

/* As seis peças. Cada uma liga e desliga na página inteira, menu incluído. */
export const PIECES = [
  {
    id: 'ancora',
    name: 'Uma caixa-âncora',
    does: 'Em cada bloco, uma caixa maior e mais escura que as outras. É por ela que o olho entra, como o prato principal da marmita.',
    off: 'Sem a âncora, todas as caixas falam no mesmo volume e o olho não sabe por onde começar.',
  },
  {
    id: 'grade',
    name: 'Grade por baixo',
    does: 'Seis colunas invisíveis. Toda caixa começa e termina numa delas, por isso as bordas se alinham de ponta a ponta.',
    off: 'Sem a grade, cada caixa tem a largura que quer. As bordas se desencontram e o bloco vira uma pilha.',
  },
  {
    id: 'tamanhos',
    name: 'Tamanhos diferentes',
    does: 'Caixas de uma, duas ou três medidas, encaixadas sem sobrar buraco. O tamanho diz o que importa mais.',
    off: 'Com tudo do mesmo tamanho, sobra uma grade de cartões iguais: arrumada, mas sem assunto principal.',
  },
  {
    id: 'vao',
    name: 'Vão constante',
    does: 'O mesmo espaço entre todas as caixas, e entre o menu e a borda da janela. É ele que separa as ideias.',
    off: 'Sem o vão, as caixas grudam umas nas outras e a página vira uma tabela.',
  },
  {
    id: 'cantos',
    name: 'Cantos iguais',
    does: 'Todas as caixas com o mesmo arredondamento. É o que faz cada uma parecer um compartimento da mesma marmita.',
    off: 'Com cantos retos, as caixas perdem a cara de objeto e parecem células de planilha.',
  },
  {
    id: 'superficie',
    name: 'Cada caixa, uma superfície',
    does: 'Cada caixa tem um fundo próprio, mais claro ou mais escuro que a página. O compartimento se vê antes do conteúdo.',
    off: 'Sem fundo, as caixas somem e o texto fica solto no papel, só com espaços separando os assuntos.',
  },
]

/* As medidas do laboratório. */
export const GAP = { min: 0, max: 40, start: 12 }
export const RADIUS = { min: 0, max: 40, start: 24 }

/* As larguras de página do laboratório: o mesmo bloco em três aparelhos. */
export const WIDTHS = [
  { id: 'computador', name: 'Computador', caption: 'Seis colunas', col: null },
  { id: 'tablet', name: 'Tablet', caption: 'Duas colunas', col: '44rem' },
  { id: 'celular', name: 'Celular', caption: 'Uma coluna', col: '24rem' },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'abertura',
    name: 'Abertura',
    dose: 'meia',
    how: 'Uma caixa grande com o título e duas ou três menores ao lado. Mais que isso, a primeira tela vira um mural.',
    here: 'A abertura desta página: título na âncora, sumário e controles ao lado.',
  },
  {
    id: 'recursos',
    name: 'Lista de recursos',
    dose: 'cheia',
    anchor: true,
    how: 'O lugar do estilo. Cada recurso ganha uma caixa, e o mais importante ganha a maior. Em vez de rolar por seis seções, o visitante vê tudo numa tela só.',
    here: 'As seis peças, logo acima: uma caixa por peça.',
  },
  {
    id: 'painel',
    name: 'Painel e dashboard',
    dose: 'cheia',
    how: 'Números, gráficos e atalhos, cada um na sua caixa. O formato já nasce de quem precisa ver muita coisa ao mesmo tempo.',
    here: 'As três caixas de número da abertura, que mudam com o laboratório.',
  },
  {
    id: 'links',
    name: 'Página de links e portfólio',
    dose: 'cheia',
    how: 'Projetos, redes e contatos em caixas de tamanhos diferentes. A página de uma pessoa vira um painel dela mesma.',
    here: 'O bloco No mundo real, com um caso por caixa.',
  },
  {
    id: 'precos',
    name: 'Planos e preços',
    dose: 'meia',
    how: 'Os planos pedem caixas iguais, lado a lado, para comparar. O bento entra só em volta, nas perguntas e garantias.',
    here: 'Não há: esta página não vende nada.',
  },
  {
    id: 'formulario',
    name: 'Formulário e carrinho',
    dose: 'sem',
    how: 'Quem preenche segue uma linha, de cima para baixo. Caixas espalhadas fazem o olho pular e esquecer um campo.',
    here: 'Não há: esta página não tem formulário.',
  },
  {
    id: 'texto',
    name: 'Texto longo',
    dose: 'sem',
    how: 'Um artigo dentro de uma caixa fica apertado e com fim brusco. O texto corrido pede uma coluna só, sem compartimentos.',
    here: 'Os textos daqui são curtos de propósito: nenhum passa de um parágrafo.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: {
    term: 'Passa',
    text: 'Ordem, produto pensado nos detalhes e tecnologia limpa. “Está tudo aqui, organizado, e você pode ver de uma vez.”',
  },
  diz: {
    term: 'Diz ao visitante',
    text: 'Olhe primeiro a caixa grande, depois passeie. A página parece um painel, não um texto para ler do começo ao fim.',
  },
  combina: {
    term: 'Combina com',
    text: 'Tecnologia, aparelhos, ferramentas de trabalho, aplicativos, portfólios e qualquer marca com muitos recursos para mostrar.',
  },
  naoCombina: {
    term: 'Não combina com',
    text: 'Marcas que vendem emoção numa história contínua, como moda autoral, turismo ou causas. A caixa organiza, mas também esfria.',
  },
}

/* ---------- Onde aplicar ---------- */
export const FIT = {
  landing: { verdict: 'ok', why: 'Mostrar vários benefícios numa tela só é o trabalho que o bento faz melhor. Use no bloco de recursos, com uma âncora clara.' },
  dashboard: { verdict: 'ok', why: 'É de onde o formato vem: muitos números, cada um no seu compartimento, todos visíveis ao mesmo tempo.' },
  portfolio: { verdict: 'ok', why: 'Projetos de tamanhos diferentes, uma caixa cada. O maior trabalho vira a âncora.' },
  ecommerce: { verdict: 'warn', why: 'Bom na vitrine da página inicial e nas categorias. A página do produto e o carrinho pedem uma linha só.' },
  app: { verdict: 'warn', why: 'No celular, o bento vira uma coluna. Funciona em telas de resumo, com duas caixas por linha no máximo.' },
  blog: { verdict: 'avoid', why: 'Só na capa, para os destaques. O artigo em si precisa de uma coluna de leitura, sem caixas.' },
}

/* ---------- Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = {
  velocidade: {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa, letras incluídas. O bento em si não pesa nada: é só um jeito de arrumar. O peso vem do que se põe nas caixas, como vídeo e animação.',
  },
  leitura: {
    term: 'Leitura no celular',
    figure: '1 coluna',
    text: 'é o que sobra do bento numa tela estreita: as caixas viram uma fila, na ordem em que foram escritas. Se a caixa mais importante estava à direita no computador, no celular ela cai lá para baixo. Teste em Celular, nas seis peças.',
  },
  producao: {
    term: 'Produção',
    figure: '9 caixas',
    text: 'ou menos por bloco é o limite que os guias recomendam. Mais que isso, o visitante não sabe para onde olhar. O difícil é o conteúdo: cada caixa pede uma ideia que caiba nela, nem maior, nem menor.',
  },
  durabilidade: {
    term: 'Durabilidade',
    figure: '16 anos',
    text: 'desde as caixas da tela inicial do Windows Phone, em 2010. A arrumação em caixas dura; o visual de agora, com cantos bem redondos e fundo cinza-claro, já é chamado de moda desde 2023 e deve datar.',
  },
}

/* ---------- No mundo real ---------- */
export const WORLD = {
  windows: {
    year: '2010',
    name: 'Windows Phone 7',
    text: 'A Microsoft apresenta um celular cuja tela inicial é um mosaico de caixas que se atualizam sozinhas, as Live Tiles. Muita gente vê aí o avô do bento.',
  },
  apple: {
    year: '2022',
    name: 'Apple',
    text: 'As páginas de produto, como a do iPhone 14 Pro, resumem câmera, tela, bateria e chip em caixas de tamanhos diferentes, numa tela só. Os vídeos de lançamento seguem o mesmo desenho. É o exemplo que todo artigo sobre o estilo cita primeiro.',
  },
  linear: {
    year: '2023',
    name: 'Linear',
    text: 'A ferramenta de gestão de projetos apresenta os recursos do produto em caixas de tamanhos diferentes, e vira referência de bento para ferramentas digitais.',
  },
  github: {
    year: '2023',
    name: 'GitHub',
    text: 'A plataforma de código aparece entre os exemplos da Web Designer Depot testando o bento para apresentar o que faz.',
  },
  bento: {
    year: '2022 a 2026',
    name: 'Bento.me',
    text: 'Uma empresa de Berlim leva o nome do estilo: páginas pessoais de links montadas em caixas. Lança em 2023, é comprada pelo Linktree no mesmo ano e sai do ar em 13 de fevereiro de 2026. O estilo ficou; a empresa, não.',
  },
}

/* ---------- De onde vem ---------- */
export const HISTORY = [
  {
    term: 'Bentō',
    text: 'No Japão, a marmita dividida em compartimentos: arroz, peixe, conserva, cada um no seu lugar. O estilo pega o nome emprestado.',
  },
  {
    term: '2010',
    text: 'O Windows Phone 7 chega com a tela inicial em caixas de dois tamanhos. A linguagem visual da Microsoft se chama Metro.',
  },
  {
    term: '2022',
    text: 'A Apple usa caixas de tamanhos diferentes para resumir os recursos dos aparelhos, nas páginas e nos vídeos de lançamento.',
  },
  {
    term: '2023',
    text: 'O nome pega. Revistas de design falam da “tendência bento”, o Bento.me é comprado pelo Linktree e a Linear vira referência.',
  },
  {
    term: '2024',
    text: 'Aparecem guias passo a passo e coleções inteiras só de exemplos. O formato vira peça pronta de quem monta site.',
  },
  {
    term: '2026',
    text: 'O Bento.me sai do ar em fevereiro. O formato continua em páginas de produto, painéis e portfólios.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é grade de cartões iguais.',
    text: 'Uma vitrine de produtos, com todos os cartões do mesmo tamanho, é uma grade comum. O bento existe quando os tamanhos mudam para dizer o que importa.',
  },
  {
    term: 'Não é masonry.',
    text: 'No masonry, o do Pinterest, as colunas têm a mesma largura e cada peça tem a altura da sua foto. As linhas não se alinham. No bento, linhas e colunas batem.',
  },
  {
    term: 'Não é dashboard.',
    text: 'Dashboard é um tipo de sistema; bento é um jeito de arrumar. Muitos painéis usam bento, mas uma landing page também pode usar.',
  },
  {
    term: 'Não é Metro.',
    text: 'As caixas do Windows Phone eram quadradas, de poucos tamanhos, e se mexiam sozinhas. O bento mistura tamanhos livremente e fica parado.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'composicao/grade-e-ritmo', why: 'A grade que fica por baixo de toda caixa.' },
  { to: 'estilos/estilo-suico', why: 'A grade à mostra, quarenta anos antes das caixas.' },
  { to: 'padroes/cartoes-e-listas', why: 'Quando usar cartões iguais e quando usar caixas diferentes.' },
  { to: 'tipos-de-site/dashboard', why: 'O tipo de sistema onde o bento nasceu.' },
  { to: 'ux/design-responsivo', why: 'O que acontece com as caixas quando a tela estreita.' },
  { to: 'composicao/hierarquia-visual', why: 'Por que a caixa maior é lida primeiro.' },
]
