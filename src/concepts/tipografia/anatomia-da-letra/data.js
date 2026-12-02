/*
 * Textos da tela "Anatomia da letra e famílias".
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Medição própria das letras que cinco sites baixam na página inicial
 *   (Chrome sem janela, 1440 × 900 px, 2026-12-01): GitHub, Stripe,
 *   The Guardian, Nubank e Apple Brasil.
 * - Google Open Source Blog, "Introducing OpenType Font Variations" (2016):
 *   a fonte variável, anunciada por Apple, Google, Microsoft e Adobe.
 * - Google Fonts: a Roboto Serif, letra desta página, e os eixos dela
 *   (peso de 100 a 900, largura de 50 a 150, tamanho óptico de 8 a 144,
 *   itálico).
 * - HTTP Archive, Web Almanac 2025, capítulo de fontes.
 */

/* As pilhas de fonte. A primeira vem do Google Fonts (theme.css). */
export const F = {
  page: "'Roboto Serif', Georgia, 'Times New Roman', serif",
  sans: "'Source Sans 3', 'Segoe UI', Arial, sans-serif",
  slab: "'Roboto Slab', Rockwell, 'Courier New', serif",
  mono: "'Space Mono', Consolas, 'Courier New', monospace",
  script: "'Caveat', 'Segoe Script', cursive",
  display: "'Abril Fatface', 'Bodoni 72', Didot, serif",
}

/* Os nove pesos da família, com o nome que os catálogos de fonte usam. */
export const WEIGHTS = [
  { value: 100, name: 'Fino' },
  { value: 200, name: 'Extraleve' },
  { value: 300, name: 'Leve' },
  { value: 400, name: 'Regular' },
  { value: 500, name: 'Médio' },
  { value: 600, name: 'Seminegrito' },
  { value: 700, name: 'Negrito' },
  { value: 800, name: 'Extranegrito' },
  { value: 900, name: 'Preto' },
]

/* As cinco larguras da família, de 50% a 150% da largura normal. */
export const WIDTHS = [
  { value: 50, name: 'Comprimida' },
  { value: 75, name: 'Condensada' },
  { value: 100, name: 'Normal' },
  { value: 125, name: 'Expandida' },
  { value: 150, name: 'Larga' },
]

/* ---------- As linhas ----------
   "key" liga o texto à régua da mesma cor (theme.css). */
export const LINES = [
  {
    key: 'asc',
    name: 'Ascendente',
    text: 'A parte do d, do f e do l que sobe além da altura-x. Ascendente alta deixa a letra mais elegante e o texto mais arejado.',
  },
  {
    key: 'cap',
    name: 'Altura das maiúsculas',
    text: 'Onde termina o H. É por ela que se alinham um ícone e uma etiqueta em caixa-alta dentro de um botão.',
  },
  {
    key: 'x',
    name: 'Altura-x',
    text: 'A altura do x minúsculo. Duas fontes em 16 px parecem de tamanhos diferentes por causa dela: altura-x alta lê melhor em letra pequena.',
  },
  {
    key: 'base',
    name: 'Linha de base',
    text: 'Onde as letras se apoiam. Texto e número lado a lado, em tamanhos diferentes, se alinham por ela, não pelo meio.',
  },
  {
    key: 'desc',
    name: 'Descendente',
    text: 'A parte do g, do p e do q que desce da linha de base. Com a entrelinha apertada, ela bate na ascendente da linha de baixo.',
  },
]

/* ---------- As partes ----------
   "glyph" é a letra em que a parte aparece; "part" escolhe o recorte que a
   pinta (sections.module.css). */
export const PARTS = [
  {
    id: 'serifa',
    glyph: 'I',
    name: 'Serifa',
    text: 'O pé no fim do traço. Ter ou não ter serifa é a primeira divisão entre as famílias.',
  },
  {
    id: 'haste',
    glyph: 'l',
    name: 'Haste',
    text: 'O traço vertical principal. A grossura dela é o peso: o controle lá em cima engrossa todas as hastes da página.',
  },
  {
    id: 'bojo',
    glyph: 'b',
    name: 'Bojo',
    text: 'A curva que fecha uma parte da letra, no b, no d, no p. Bojo largo deixa a fonte mais redonda e mais larga.',
  },
  {
    id: 'olho',
    glyph: 'o',
    name: 'Olho',
    text: 'O vazio dentro da letra. Olho pequeno embola em letra miúda; olho aberto lê melhor no celular.',
  },
  {
    id: 'barra',
    glyph: 'A',
    name: 'Barra',
    text: 'O traço que atravessa o A, o H, o e e o t. Barra alta ou baixa muda a cara da fonte inteira.',
  },
  {
    id: 'terminal',
    glyph: 'r',
    name: 'Terminal',
    text: 'O fim de um traço sem serifa: reto, em gota ou em bola, como a ponta do r desta página.',
  },
]

/* ---------- As famílias de letra ---------- */
export const GROUPS = [
  {
    id: 'serifada',
    name: 'Serifada',
    family: F.page,
    sample: 'Rn',
    note: 'Esta página',
    clue: 'Serifa fina e contraste entre traço grosso e fino.',
    site: 'Texto longo de blog e jornal; títulos de marcas tradicionais.',
  },
  {
    id: 'sem-serifa',
    name: 'Sem serifa',
    family: F.sans,
    sample: 'Rn',
    clue: 'As hastes terminam secas, com traço quase sem contraste.',
    site: 'O padrão das interfaces: menu, botão, formulário, texto de app.',
  },
  {
    id: 'slab',
    name: 'Serifa grossa',
    family: F.slab,
    sample: 'Rn',
    clue: 'A serifa é um bloco da mesma grossura da haste.',
    site: 'Títulos com peso e texto de jornal: o The Guardian usa uma nas matérias.',
  },
  {
    id: 'mono',
    name: 'Monoespaçada',
    family: F.mono,
    sample: 'il',
    clue: 'Cada letra ocupa a mesma caixa, do i ao m.',
    site: 'Código de pedido, cupom, números que precisam alinhar em coluna.',
  },
  {
    id: 'manuscrita',
    name: 'Manuscrita',
    family: F.script,
    sample: 'Rn',
    clue: 'Traço de caneta ou pincel, inclinado e irregular, às vezes ligado.',
    site: 'Uma ou duas palavras: assinatura, destaque de campanha. Nunca parágrafo.',
  },
  {
    id: 'display',
    name: 'Display',
    family: F.display,
    sample: 'Rn',
    clue: 'Desenhada para tamanho grande: detalhes finos que somem em letra pequena.',
    site: 'Título de abertura e logotipo, sempre acima de uns 32 px.',
  },
]

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    text: 'Sem serifa',
    titles: 'Sem serifa ou a serifada da marca',
    look: 'Algarismos claros no preço e altura-x alta no nome do produto.',
  },
  landing: {
    text: 'Sem serifa',
    titles: 'Display ou serifada',
    look: 'Display só no título grande; no máximo três estilos na página.',
  },
  dashboard: {
    text: 'Sem serifa',
    titles: 'Sem serifa',
    look: 'Algarismos de mesma largura nas tabelas; monoespaçada para códigos.',
  },
  app: {
    text: 'Sem serifa ou a do aparelho',
    titles: 'Sem serifa',
    look: 'Olho aberto e altura-x alta: é letra pequena em tela pequena.',
  },
  blog: {
    text: 'Serifada ou serifa grossa',
    titles: 'Serifada ou display',
    look: 'Entrelinha que não deixe a descendente tocar a ascendente de baixo.',
  },
  portfolio: {
    text: 'Qualquer uma, se lê bem',
    titles: 'Display ou serifada',
    look: 'Uma família com muitos pesos rende mais que três fontes soltas.',
  },
}

/* ---------- Quanto custa ----------
   O peso desta página entra pelo index.jsx (PAGE_WEIGHT). */
export const COSTS = [
  {
    term: 'Fonte estática',
    figure: '1 arquivo por estilo',
    text: 'Cada peso e cada itálico é um arquivo de 20 a 40 kB. Regular, negrito e itálico já são três.',
  },
  {
    term: 'Fonte variável',
    figureKey: 'weight',
    text: 'é o que esta página baixa de letra: a família inteira, do fino ao preto e da comprimida à larga, em romano e itálico. Cada ajuste a mais engorda o arquivo; vale conferir se o site usa todos.',
  },
  {
    term: 'Altura-x baixa',
    figure: '+1 ou 2 px',
    text: 'Fonte de altura-x baixa parece menor no mesmo tamanho. No texto corrido, pede um ou dois pixels a mais.',
  },
  {
    term: 'Famílias demais',
    figure: '2 bastam',
    text: 'Uma para texto e uma para título resolvem quase todo site. Cada família a mais é peso e menos unidade.',
  },
]

/* ---------- No mundo real ----------
   Medido em 2026-12-01 na página inicial de cada site: as letras que o
   navegador baixou (ícones fora da conta). */
export const WORLD = [
  {
    name: 'GitHub',
    fonts: 'Mona Sans, própria e variável: peso, largura e tamanho óptico num arquivo só. Mais a versão monoespaçada.',
    files: '2 arquivos',
  },
  {
    name: 'Stripe',
    fonts: 'Söhne variável, um arquivo para todos os pesos, e uma monoespaçada para os trechos técnicos.',
    files: '2 arquivos',
  },
  {
    name: 'The Guardian',
    fonts: 'Três famílias próprias: uma para manchete, uma de serifa grossa para o texto e uma sem serifa.',
    files: '5 arquivos',
  },
  {
    name: 'Nubank',
    fonts: 'Duas famílias próprias, uma de título e uma de texto, em três pesos cada.',
    files: '6 arquivos',
  },
  {
    name: 'Apple',
    fonts: 'SF Pro Display nos títulos e SF Pro Text no texto: o mesmo desenho, afinado para dois tamanhos.',
    files: '5 arquivos',
  },
]

export const ORIGIN =
  'Em 2016, Apple, Google, Microsoft e Adobe anunciaram juntas a fonte variável: uma família inteira num arquivo só. Os sites grandes vêm migrando para ela desde então.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é decorar nomes.',
    text: 'O vocabulário serve para pedir e comparar: “quero altura-x maior” resolve mais que “quero uma letra mais legível”.',
  },
  {
    term: 'Não é personalidade.',
    text: 'O que cada família faz sentir, e para que marca, é assunto de outra tela.',
  },
]

export const RELATED = [
  { to: 'tipografia/personalidade-das-fontes', why: 'O que cada família faz sentir.' },
  { to: 'tipografia/combinacao-de-fontes', why: 'Como juntar uma família de título e uma de texto.' },
  { to: 'tipografia/legibilidade', why: 'Tamanho, entrelinha e largura da linha.' },
]
