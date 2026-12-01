/*
 * Textos da tela de Editorial.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Baymard Institute: a coluna de texto lê melhor entre 50 e 75 caracteres
 *   por linha; manuais de tipografia citam de 45 a 75.
 * - Snow Fall (New York Times, 20/12/2012): 3,5 milhões de visualizações e
 *   2,9 milhões de visitantes nos seis primeiros dias (Source/OpenNews,
 *   Digiday, Wikipedia).
 * - Jeffrey Zeldman, "Art direction on the web?" (jun/2008), sobre o redesenho
 *   do site de Jason Santa Maria.
 * - Medium: beta em agosto de 2012, com letra e coluna já acertadas (Fonts in
 *   Use, Nieman Lab).
 * - Stripe Press: a editora da Stripe, empresa de pagamentos, aberta em 2018
 *   (Axios).
 * - Mr Porter: revista semanal on-line, The Journal, ao lado dos produtos
 *   (página "About us" da loja).
 * - Medição nossa de quatro veículos (MEASURED, abaixo).
 */

/* ---------- A mesa de diagramação ---------- */

// Escala do título: quantas vezes o título da abertura é maior que o texto.
// Os números de verdade são medidos na página; estes só desenham a escala.
export const SCALES = [
  { id: 1, name: 'Igual ao texto', text: 'Tudo do mesmo tamanho: o olho não sabe por onde entrar.' },
  { id: 2, name: 'Blog', text: 'O salto de um modelo pronto: o título se destaca, mas não chama.' },
  { id: 3, name: 'Revista', text: 'O salto editorial: o título é a imagem da página.' },
  { id: 4, name: 'Capa', text: 'Título de capa. Impressiona no computador; no celular, cada título de seção vira uma pilha de linhas.' },
]
export const START_SCALE = 3

export const MEASURE = { min: 30, max: 110, start: 66 }

// O veredito da largura da coluna, a partir dos caracteres contados.
export function measureVerdict(cpl) {
  if (cpl == null) return ''
  if (cpl < 45) return 'Curta: o olho troca de linha o tempo todo.'
  if (cpl <= 75) return 'A medida de leitura: entre 45 e 75.'
  return 'Longa: o olho se perde na volta para a próxima linha.'
}

/* ---------- O que é (o começo da matéria, na abertura) ---------- */
export const INTRO = [
  'Uma página editorial é diagramada como uma página de revista. A letra conduz: um título grande, que funciona como imagem, e um texto feito para ser lido sem esforço, numa coluna da largura certa. Em volta, as peças que a imprensa inventou para guiar a leitura.',
  'É o estilo de quem vende conteúdo, mas não só. Em 2026, marcas de moda, editoras, consultorias e empresas de tecnologia usam a mesma linguagem para dizer uma coisa simples: aqui vale a pena ler.',
]

/* ---------- As peças da página ---------- */
export const PIECES_NOTES = {
  head: 'O chapéu situa, o título chama, a linha fina explica. Três tamanhos, três vozes.',
  dropcap: 'A letra grande marca onde a leitura começa.',
  subhead: 'Corta um texto longo em partes, sem virar uma seção nova.',
  quote: 'Repete uma frase do texto, grande, para quem só passa os olhos.',
  folio: 'O fio separa sem caixa. O fólio, no pé, diz onde você está.',
}

export const PIECES_TEXT = {
  dropcap:
    'Capitular é a primeira letra do texto em tamanho de título, descendo por duas ou três linhas. Vem dos manuscritos e continua nos sites dos jornais: o Guardian e o Snow Fall usam. Uma por matéria, no começo, e nunca no meio de um formulário.',
  subheadTitle: 'Intertítulo, para respirar',
  subhead:
    'Num texto de mil palavras, o intertítulo deixa o leitor voltar, pular e achar o ponto em que parou. Na web ele ainda ajuda a busca: é uma frase curta que resume o trecho seguinte.',
  quote: 'Quem só passa os olhos lê o título, a linha fina e a citação. Nessa ordem.',
  after:
    'Por isso as três precisam funcionar sozinhas. Se o título só faz sentido depois do segundo parágrafo, a página perdeu quem estava com pressa.',
}

/* ---------- Num site de verdade: o sumário ---------- */
export const SITE_PARTS = [
  {
    name: 'Artigo e blog',
    verdict: 'Entra inteiro',
    text: 'É a casa do estilo: título, linha fina, coluna de leitura, intertítulos.',
  },
  {
    name: 'Página inicial de um veículo',
    verdict: 'Entra inteiro',
    text: 'Manchete grande, chamadas menores, várias colunas: a hierarquia de uma primeira página.',
  },
  {
    name: 'História da marca',
    verdict: 'Entra inteiro',
    text: 'A página "sobre" vira matéria, em capítulos, com fotos e legendas.',
  },
  {
    name: 'Revista da loja e coleção',
    verdict: 'Entra',
    text: 'A Mr Porter publica uma revista semanal, The Journal, ao lado dos produtos.',
  },
  {
    name: 'Produto, carrinho e checkout',
    verdict: 'Só a letra',
    text: 'Aqui ninguém quer ler: a marca continua na letra, as peças de revista saem.',
  },
  {
    name: 'Formulário e painel',
    verdict: 'Fica de fora',
    text: 'Campos e tabelas pedem letra compacta e densidade, não capitular.',
  },
]

/* ---------- Medido por nós ---------- */
export const MEASURED = [
  { site: 'The Guardian', piece: 'The Long Read, 1/12/2026', fonts: 3, head: '50 px', body: '17 px, serifada', cpl: '70', drop: 'sim' },
  { site: 'New York Times', piece: 'Snow Fall, 2012', fonts: 4, head: '62 px', body: '15 px, serifada', cpl: '81', drop: 'sim' },
  { site: 'The Pudding', piece: 'Kevin Bacon, out/2026', fonts: 3, head: '48 px', body: '24 px, sem serifa', cpl: '93', drop: 'não' },
  { site: 'The New Yorker', piece: '30/11/2026', fonts: 5, head: '42 px', body: 'fechado para assinantes', cpl: '—', drop: '—' },
]

/* ---------- O que comunica e onde serve ---------- */
export const SAYS = {
  passa: 'Autoridade, cuidado e tempo. A página diz: alguém pensou nisto, e vale ler até o fim.',
  combina:
    'Veículos e marcas que vendem conhecimento ou gosto: moda, design, gastronomia, editoras, universidades, consultorias.',
  naoCombina: 'Promoção relâmpago, atacado, ferramenta de trabalho e tudo o que tem pressa.',
}

export const FIT = [
  { id: 'blog', verdict: 'ok', why: 'É a casa do estilo.' },
  { id: 'landing', verdict: 'ok', why: 'Quando a página conta uma história. Com um botão e três frases, sobra estilo.' },
  { id: 'portfolio', verdict: 'ok', why: 'Cada trabalho vira matéria, com texto e legenda.' },
  { id: 'ecommerce', verdict: 'warn', why: 'Na revista da loja e na página da marca. Na busca e no checkout, não.' },
  { id: 'app', verdict: 'warn', why: 'A leitura funciona; título de capa e várias colunas não cabem.' },
  { id: 'dashboard', verdict: 'avoid', why: 'Tabela e densidade pedem outra letra. Só a central de ajuda e o blog.' },
]

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'Leve no desenho, pesado nas letras: cada família e cada peso é um arquivo. Aqui, mais da metade do peso são as três letras.',
  },
  {
    term: 'Leitura',
    figure: '45–75',
    text: 'Caracteres por linha: com a coluna nessa faixa, é o melhor estilo para ler. O risco é o título de capa no celular.',
  },
  {
    term: 'Produção',
    figure: 'A mais cara',
    text: 'Sem texto bom, não existe. Pede editor, foto de verdade e, no melhor caso, diagramação por matéria.',
  },
  {
    term: 'Durabilidade',
    figure: 'Séculos',
    text: 'As regras vêm da imprensa. O que envelhece são os efeitos em volta, não a página.',
  },
]

/* ---------- De onde veio e o que não é ---------- */
export const ORIGIN =
  'Vem das revistas e dos jornais impressos. Na web, a história é a de levar a direção de arte da página de papel para a tela.'

export const MILESTONES = [
  { year: '2008', text: 'Jason Santa Maria redesenha o próprio blog e pede direção de arte para cada post, como numa revista.' },
  { year: '2012', text: 'O Medium estreia com a letra e a coluna já acertadas: qualquer autor publica numa página editorial.' },
  { year: '2012', text: 'Snow Fall, do New York Times: 3,5 milhões de visualizações em seis dias, com foto e vídeo dentro do texto.' },
  { year: '2018', text: 'A Stripe, empresa de pagamentos, abre uma editora. Marca de tecnologia falando como revista.' },
]

export const NOT_THIS = [
  { term: 'Não é estilo suíço', text: 'O suíço é grade e letra neutra. O editorial tem voz: mistura letras e exagera o contraste.' },
  { term: 'Não é minimalismo', text: 'Uma página editorial pode ser densa, com três letras e muitas peças.' },
  { term: 'Não é ter um blog', text: 'Um blog num modelo pronto, com tudo do mesmo tamanho, é o contrário disto.' },
  { term: 'Não é contar rolando', text: 'Animar a história com a rolagem é uma técnica que o editorial às vezes usa.' },
]

export const RELATED = [
  { to: 'tipografia/hierarquia-tipografica', why: 'O salto de tamanho, a fundo.' },
  { to: 'tipografia/combinacao-de-fontes', why: 'Como juntar três famílias sem brigar.' },
  { to: 'tipografia/legibilidade', why: 'A coluna de leitura e o que mais pesa.' },
  { to: 'estilos/estilo-suico', why: 'O vizinho de grade e letra neutra.' },
]
