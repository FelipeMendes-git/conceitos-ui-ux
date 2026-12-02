/*
 * Textos e números da tela "Legibilidade".
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - W3C, Understanding WCAG 2.2, critério 1.4.12 (Text Spacing): o site deve
 *   aguentar entrelinha de 1,5, parágrafo de 2 vezes a letra, 0,12 de espaço
 *   entre letras e 0,16 entre palavras sem perder conteúdo.
 * - WCAG 1.4.8: linhas de até 80 caracteres.
 * - Baymard Institute e Robert Bringhurst (via Wikipedia, "Line length"):
 *   de 45 a 75 caracteres por linha, com 66 como ideal.
 * - Medição própria, Chrome sem janela em 1440 × 900 px, primeiro parágrafo
 *   longo de cada página: GOV.UK, Wikipédia em português, guia Atlas da
 *   Stripe e guia de interface da Apple (tabela WORLD).
 * - Lei Brasileira de Inclusão (13.146/2015), art. 63.
 */

/* ---------- As medidas do laboratório ----------
   "min" e "max" são os limites do controle; "good" é a faixa confortável
   para texto corrido, que o veredito usa. */
export const MEASURES = {
  size: { min: 12, max: 26, step: 1, good: [16, 22] },
  lh: { min: 1, max: 2.2, step: 0.05, good: [1.4, 1.8] },
  measure: { min: 25, max: 130, step: 1, good: [45, 75] },
  track: { min: -0.05, max: 0.15, step: 0.01, good: [-0.01, 0.05] },
}

/* As receitas prontas. "bem" é como a página abre. */
export const PRESETS = [
  {
    id: 'bem',
    name: 'Bem medida',
    caption: 'Como a página nasceu',
    values: { size: 19, lh: 1.6, measure: 66, track: 0, word: 0, para: 1 },
    align: 'left',
  },
  {
    id: 'miuda',
    name: 'Letra miúda',
    caption: 'A letra do contrato',
    values: { size: 13, lh: 1.15, measure: 66, track: -0.02, word: 0, para: 0.4 },
    align: 'left',
  },
  {
    id: 'semfim',
    name: 'Linha sem fim',
    caption: 'A coluna ocupa a tela toda',
    values: { size: 17, lh: 1.4, measure: 130, track: 0, word: 0, para: 1 },
    align: 'justify',
  },
  {
    id: 'folga',
    name: 'Espaço de quem precisa',
    caption: 'O teste de acessibilidade',
    values: { size: 19, lh: 1.6, measure: 66, track: 0.12, word: 0.16, para: 2 },
    align: 'left',
  },
]

/* ---------- 01 · As quatro medidas ---------- */
export const CARDS = [
  {
    id: 'size',
    name: 'Tamanho da letra',
    text: 'Abaixo de 16 px, o texto corrido vira letra de rodapé: a pessoa aproxima o rosto ou desiste. Acima de 22, cabem poucas palavras por linha.',
    unit: 'px',
    range: 'de 16 a 22 px',
    low: 'Pequena demais',
    high: 'Grande: poucas palavras por linha',
  },
  {
    id: 'lh',
    name: 'Entrelinha',
    text: 'O espaço entre uma linha e a próxima. Apertada, o olho pula de linha sem querer; solta demais, o parágrafo se desfaz em linhas soltas.',
    unit: '',
    range: 'de 1,4 a 1,8 vezes a letra',
    low: 'Apertada',
    high: 'Solta: o parágrafo se desfaz',
  },
  {
    id: 'measure',
    name: 'Largura da coluna',
    text: 'Quantos caracteres cabem numa linha. Linha curta faz o olho voltar toda hora; linha longa faz ele se perder no caminho de volta.',
    unit: 'caracteres',
    range: 'de 45 a 75 caracteres',
    low: 'Curta: o olho volta toda hora',
    high: 'Longa: o olho se perde na volta',
  },
  {
    id: 'track',
    name: 'Espaço entre letras',
    text: 'A fonte já vem com o espaço certo para texto. Apertar cola as letras; abrir um pouco ajuda quem tem dislexia ou baixa visão, mas espalha a palavra.',
    unit: '',
    range: 'perto de zero',
    low: 'Apertado: as letras se colam',
    high: 'Aberto: ajuda alguns, espalha a palavra',
  },
]

export const ALIGN = {
  left: {
    name: 'À esquerda',
    text: 'Toda linha começa no mesmo lugar e termina onde a palavra acaba. O olho acha a próxima linha sem procurar.',
  },
  justify: {
    name: 'Justificado',
    text: 'As linhas terminam todas iguais, mas o navegador estica os espaços para isso. Em coluna estreita, abrem-se buracos no meio do texto.',
  },
}

/* ---------- 02 · O que comunica ----------
   Cada cartão é escrito na condição que descreve (sections.module.css). */
export const SAYS = [
  {
    id: 'conforto',
    name: 'Texto confortável',
    quote: '“Pensamos em quem lê.”',
    text: 'Passa cuidado e segurança. É o que se espera de banco, saúde, governo e de qualquer marca que pede atenção por mais de um minuto.',
  },
  {
    id: 'miuda',
    name: 'Letra miúda',
    quote: '“Tem coisa escondida.”',
    text: 'É a letra do contrato. Em frete, taxa, prazo ou condição de cancelamento, ela faz a pessoa desconfiar justamente do que mais precisava ler.',
  },
  {
    id: 'bloco',
    name: 'Bloco apertado',
    quote: '“Isso vai dar trabalho.”',
    text: 'Sem entrelinha e sem espaço entre parágrafos, o texto vira uma parede. O visitante passa os olhos por cima, pula ou fecha a página antes de começar a ler.',
  },
]

/* ---------- 03 · Onde aplicar ---------- */
export const FIT = [
  {
    site: 'Blog / editorial',
    size: '18 a 21 px',
    line: '60 a 75',
    why: 'Texto longo é onde a legibilidade mais pesa. Entrelinha generosa e coluna no meio da faixa.',
  },
  {
    site: 'E-commerce',
    size: '16 a 18 px',
    line: 'até 75',
    why: 'Preço, prazo e frete em letra que se lê de primeira. Condição em letra miúda derruba a confiança.',
  },
  {
    site: 'Landing page',
    size: '18 a 20 px',
    line: '45 a 65',
    why: 'Pouco texto, lido de relance: frases curtas em coluna curta.',
  },
  {
    site: 'Dashboard / SaaS',
    size: '14 a 16 px',
    line: 'tabelas',
    why: 'Cabe mais em menos espaço: entrelinha menor e números de largura igual, alinhados à direita.',
  },
  {
    site: 'App de celular',
    size: '16 a 17 px',
    line: '35 a 50',
    why: 'A tela já encurta a linha. O perigo é a letra pequena; o texto padrão do iPhone tem 17 pontos.',
  },
  {
    site: 'Portfólio',
    size: '16 a 20 px',
    line: '45 a 75',
    why: 'O título pode ousar. O texto que explica o trabalho segue as mesmas medidas de qualquer leitura.',
  },
]

/* ---------- 04 · No mundo real ----------
   Medido por nós em 2026-12-01 (ver o cabeçalho deste arquivo). */
export const WORLD = [
  { site: 'GOV.UK', page: 'página de serviço', font: 'GDS Transport', size: 19, lh: 1.32, cpl: 62 },
  { site: 'Wikipédia', page: 'artigo em português', font: 'letra do sistema', size: 16, lh: 1.63, cpl: 70 },
  { site: 'Stripe', page: 'guia em português', font: 'Söhne', size: 18, lh: 1.56, cpl: 83 },
  { site: 'Apple', page: 'guia de interface', font: 'SF Pro Text', size: 17, lh: 1.47, cpl: 83 },
]

export const WORLD_LEDE =
  'A faixa de 45 a 75 caracteres vem dos livros impressos; a norma de acessibilidade da web pôs o teto em 80. Medimos o texto corrido de quatro sites em 1440 px:'

export const WORLD_NOTE =
  'Ninguém segue a mesma receita. O governo britânico usa letra grande e linhas mais juntas; a Wikipédia, letra menor e mais respiro. Stripe e Apple passam um pouco da faixa e compensam com entrelinha folgada.'

/* ---------- 05 · Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Dinheiro',
    figure: 'R$ 0',
    text: 'É ajuste de medida, não de fonte nova. Custa uma decisão bem tomada no começo do projeto.',
  },
  {
    term: 'Espaço',
    figure: 'Mais rolagem',
    text: 'Letra maior e linhas com respiro deixam a página mais comprida e põem menos coisa na primeira tela.',
  },
  {
    term: 'Monitor largo',
    figure: 'Sobra dos lados',
    text: 'Uma coluna de 66 caracteres deixa espaço vazio numa tela grande. Esse vazio é escolha, não defeito.',
  },
  {
    term: 'Ignorar',
    figure: 'Lei 13.146',
    text: 'No Brasil, sites de empresas devem ser acessíveis. Texto que quebra quando a pessoa aumenta o espaço é barreira.',
  },
]

/* ---------- 06 · O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é contraste de cor.',
    text: 'Texto cinza-claro sobre branco também cansa, mas isso é assunto da tela de contraste.',
  },
  {
    term: 'Não é escolher a fonte.',
    text: 'Quase toda fonte de texto fica legível com as medidas certas, e quase nenhuma sobrevive às erradas.',
  },
  {
    term: 'Não é letra grande em tudo.',
    text: 'Um título enorme não salva o parágrafo apertado logo abaixo dele.',
  },
  {
    term: 'Não é texto fácil de entender.',
    text: 'Frase confusa continua confusa em letra perfeita. Isso é trabalho de redação.',
  },
]

export const RELATED = [
  { to: 'cores/contraste-e-leitura', why: 'A outra metade da leitura: a cor da letra contra o fundo.' },
  { to: 'tipografia/personalidade-das-fontes', why: 'O que a letra diz antes de ser lida.' },
  { to: 'composicao/espaco-em-branco', why: 'O respiro em volta do texto, não só dentro dele.' },
  { to: 'ux/texto-que-orienta', why: 'Escrever de um jeito que se entende de primeira.' },
]
