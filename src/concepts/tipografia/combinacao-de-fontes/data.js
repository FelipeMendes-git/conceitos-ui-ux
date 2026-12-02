/*
 * Textos da tela "Combinação de fontes".
 *
 * Pesquisa (2026-12-01):
 * - Medição própria, na página inicial de cada site, em janela de 1440 × 900
 *   px, com um Chrome sem janela: a letra do primeiro título, do primeiro
 *   parágrafo, dos botões e do menu, e as famílias que aparecem no texto
 *   visível. Sites: Stripe, Apple, Nubank, The Guardian, Mailchimp, Folha de
 *   S.Paulo (também Airbnb, Notion e Medium, que usam uma letra só).
 * - Google Fonts Knowledge, "Pairing typefaces" e "Pairing typefaces within
 *   a family (superfamily)": a mesma lógica vale para duas, três ou mais
 *   letras; uma superfamília muitas vezes dispensa uma segunda família.
 * - Mailchimp Design Lab e Commercial Type: a Means, serifada, redesenho da
 *   Cooper feito para os títulos da marca depois da identidade de 2018.
 * - Google Fonts (fonts.google.com): as seis famílias desta página são de
 *   licença aberta (SIL Open Font License), de uso comercial sem custo.
 */

/*
 * As seis letras do laboratório. "role": para o que ela foi desenhada
 * (display = título, text = leitura). "kind": com ou sem serifa. "family":
 * letras desenhadas juntas, como parentes.
 */
export const FONTS = [
  {
    id: 'playfair',
    name: 'Playfair Display',
    short: 'Playfair',
    kind: 'serif',
    role: 'display',
    stack: "'Playfair Display', 'Didot', Georgia, serif",
    note: 'serifa de traço fino e grosso, feita para título',
  },
  {
    id: 'oswald',
    name: 'Oswald',
    short: 'Oswald',
    kind: 'sans',
    role: 'display',
    stack: "'Oswald', 'Arial Narrow', Impact, sans-serif",
    note: 'sem serifa estreita, de cartaz',
  },
  {
    id: 'source-serif',
    name: 'Source Serif',
    short: 'Source Serif',
    kind: 'serif',
    role: 'text',
    family: 'source',
    stack: "'Source Serif 4', Georgia, serif",
    note: 'serifa calma, feita para ler',
  },
  {
    id: 'lora',
    name: 'Lora',
    short: 'Lora',
    kind: 'serif',
    role: 'text',
    stack: "'Lora', Georgia, serif",
    note: 'serifa de curvas macias, feita para ler',
  },
  {
    id: 'source-sans',
    name: 'Source Sans',
    short: 'Source Sans',
    kind: 'sans',
    role: 'text',
    family: 'source',
    stack: "'Source Sans 3', 'Segoe UI', Arial, sans-serif",
    note: 'sem serifa neutra, irmã da Source Serif',
  },
  {
    id: 'work',
    name: 'Work Sans',
    short: 'Work Sans',
    kind: 'sans',
    role: 'text',
    stack: "'Work Sans', 'Segoe UI', Arial, sans-serif",
    note: 'sem serifa neutra, um pouco larga',
  },
]

export const fontById = Object.fromEntries(FONTS.map((f) => [f.id, f]))

/*
 * O veredito de cada par: a relação entre as duas letras. É a mesma régua
 * que a seção "Cinco relações" mostra.
 */
export function judge(titleId, bodyId) {
  const t = fontById[titleId]
  const b = fontById[bodyId]

  if (b.role === 'display' && t.role === 'display' && t.id !== b.id) return RELATIONS.briga
  if (b.role === 'display') return RELATIONS.cartaz
  if (t.id === b.id) return RELATIONS.uma
  if (t.role === 'display') return RELATIONS.vitrine
  if (t.family && t.family === b.family) return RELATIONS.familia
  if (t.kind !== b.kind) return RELATIONS.contraste
  return RELATIONS.parecidas
}

export const RELATIONS = {
  uma: {
    id: 'uma',
    tone: 'ok',
    name: 'Uma letra só',
    text: 'Título e texto na mesma família. A ordem vem do tamanho e do peso. É o caminho mais seguro e o mais leve.',
    seen: 'Stripe, Airbnb e Notion',
    pair: ['work', 'work'],
  },
  familia: {
    id: 'familia',
    tone: 'ok',
    name: 'Mesma família',
    text: 'Serifa e sem serifa desenhadas juntas: diferentes à primeira vista, parentes no esqueleto.',
    seen: 'Apple, Nubank e The Guardian',
    pair: ['source-serif', 'source-sans'],
  },
  vitrine: {
    id: 'vitrine',
    tone: 'ok',
    name: 'Vitrine e leitura',
    text: 'Uma letra com voz no título, uma discreta no texto. Cada uma tem um trabalho, e ninguém disputa.',
    seen: 'Mailchimp',
    pair: ['playfair', 'source-sans'],
  },
  contraste: {
    id: 'contraste',
    tone: 'ok',
    name: 'Contraste claro',
    text: 'Duas letras de leitura, uma com serifa e outra sem. A diferença é evidente, então parece escolha.',
    seen: 'Folha de S.Paulo',
    pair: ['lora', 'work'],
  },
  parecidas: {
    id: 'parecidas',
    tone: 'warn',
    name: 'Parecidas demais',
    text: 'Duas letras quase iguais parecem um erro, não uma decisão. Ou a mesma, ou bem diferentes.',
    seen: 'Nenhum dos sites medidos',
    pair: ['work', 'source-sans'],
  },
  briga: {
    id: 'briga',
    tone: 'bad',
    name: 'Duas vozes gritando',
    text: 'As duas querem ser vistas. Ninguém sabe quem manda, e o parágrafo vira cartaz.',
    seen: 'Nenhum dos sites medidos',
    pair: ['playfair', 'oswald'],
  },
  cartaz: {
    id: 'cartaz',
    tone: 'bad',
    name: 'Texto em letra de cartaz',
    text: 'Letra desenhada para título, em parágrafo, cansa em três linhas. O título pode ousar; o texto, não.',
    seen: 'Nenhum dos sites medidos',
    pair: ['source-sans', 'oswald'],
  },
}

export const TONES = {
  ok: { mark: '✓', label: 'Combina' },
  warn: { mark: '!', label: 'Evite' },
  bad: { mark: '✕', label: 'Não combina' },
}

/* As cinco relações da seção 1, na ordem. "Texto em letra de cartaz" fica
   só no laboratório. */
export const RELATION_ORDER = ['uma', 'familia', 'vitrine', 'contraste', 'parecidas', 'briga']

/* ---------- Quem faz o quê ----------
   As partes de uma interface e qual das duas letras cuida de cada uma.
   "who": title | body. */
export const ROLES = [
  { part: 'Títulos e chamadas', who: 'title', why: 'Pouco texto e grande: é onde a letra com voz trabalha.' },
  { part: 'Números grandes e preços', who: 'title', why: 'Quando são destaque, vão na letra do título.' },
  { part: 'Texto corrido', who: 'body', why: 'Precisa ser lido sem esforço por vários parágrafos.' },
  { part: 'Botões, menus e formulários', who: 'body', why: 'São lidos rápido e em tamanho pequeno. Letra do título aqui parece enfeite.' },
]

/* ---------- Seis sites medidos ----------
   A primeira família é a dos títulos; a segunda, a do texto. */
export const SITES = [
  { name: 'Stripe', title: 'Söhne', body: 'Söhne', relation: 'uma', note: 'Só muda o tamanho. Até o título é leve.' },
  { name: 'Apple', title: 'SF Pro Display', body: 'SF Pro Text', relation: 'familia', note: 'Uma versão para tamanho grande, outra para pequeno.' },
  { name: 'Nubank', title: 'Nu Sans Display', body: 'Nu Sans Text', relation: 'familia', note: 'O mesmo par: título de 112 px, texto de 22 px.' },
  { name: 'The Guardian', title: 'Guardian Headline', body: 'Guardian Text Sans', relation: 'familia', note: 'Serifa nas manchetes, sem serifa no menu e nos botões.' },
  { name: 'Mailchimp', title: 'Means', body: 'sem serifa própria', relation: 'vitrine', note: 'Serifa macia e simpática só nos títulos.' },
  { name: 'Folha de S.Paulo', title: 'Folha II', body: 'Folha Texto', relation: 'contraste', note: 'Serifa para ler; uma terceira, sem serifa, para menu e gráficos.' },
]

/* ---------- Onde aplicar ---------- */
export const FIT = [
  { label: 'Landing page', relation: 'vitrine', why: 'Título grande e pouco texto: a letra com voz aparece onde importa.' },
  { label: 'Blog / editorial', relation: 'contraste', why: 'Serifa para ler, sem serifa para rótulos. É o par dos jornais.' },
  { label: 'E-commerce', relation: 'familia', why: 'Preço, botão e filtro precisam ser lidos de primeira. Parentes não brigam.' },
  { label: 'Dashboard / SaaS', relation: 'uma', why: 'Tabelas e números pedem uma letra só. A segunda vira ruído.' },
  { label: 'App de celular', relation: 'uma', why: 'Tela pequena, letra pequena: uma família, vários pesos.' },
  { label: 'Portfólio', relation: 'vitrine', why: 'O título pode ousar, porque faz parte do trabalho mostrado.' },
]

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figure: '+ 20 a 40 kB',
    text: 'por estilo de letra. Duas famílias com dois pesos são quatro arquivos; uma família com dois, dois.',
  },
  {
    term: 'Licença',
    figure: 'R$ 0',
    text: 'para as seis letras desta página, todas de licença aberta. Duas fontes pagas são duas licenças.',
  },
  {
    term: 'Manutenção',
    figure: '2 regras',
    text: 'Quem mexe no site precisa saber qual letra vai onde. Com uma família só, não há como errar.',
  },
  {
    term: 'Durabilidade',
    figure: 'Longa',
    text: 'Um bom par dura anos. O que data é a letra da moda no título, não a combinação.',
  },
]

/* A origem, em uma linha. */
export const ORIGIN =
  'Os jornais já misturavam serifa e sem serifa no papel. Na web, a escolha só ficou livre por volta de 2010, quando o site passou a carregar as próprias letras.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  { term: 'Não é escolher duas bonitas.', text: 'Duas letras ótimas podem brigar. Combinar é dar um trabalho diferente a cada uma.' },
  { term: 'Não é obrigatório ter duas.', text: 'Uma família com vários pesos resolve a maioria dos sites.' },
  { term: 'Não é personalidade.', text: 'O que cada letra comunica sozinha tem tela própria. Aqui interessa a dupla.' },
]

export const RELATED = [
  { to: 'tipografia/personalidade-das-fontes', why: 'O que cada letra diz antes de ser lida.' },
  { to: 'tipografia/anatomia-da-letra', why: 'Serifa, contraste e família: os nomes do que se compara aqui.' },
  { to: 'tipografia/legibilidade', why: 'Até onde a letra do texto pode ir sem cansar.' },
]
