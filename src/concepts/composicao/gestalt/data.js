/*
 * Textos e números da tela "Princípios da Gestalt".
 *
 * Fontes, conferidas em 2026-12-02:
 *   Nielsen Norman Group: "Proximity Principle in Visual Design" (2020),
 *     "The Principle of Common Region" (2020), "Similarity Principle in Visual
 *     Design" (2020) e "Principle of Closure in Visual Design" (2021)
 *     https://www.nngroup.com/articles/gestalt-proximity/
 *     https://www.nngroup.com/articles/common-region/
 *     https://www.nngroup.com/articles/gestalt-similarity/
 *     https://www.nngroup.com/articles/principle-closure/
 *   Max Wertheimer, "Laws of Organization in Perceptual Forms" (1923)
 *     https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm
 *   Stephen Palmer, "Common region: a new principle of perceptual grouping" (1992)
 *     https://pubmed.ncbi.nlm.nih.gov/1516361/
 *
 * Os rodapés em FOOTERS foram medidos por nós no mesmo dia, numa janela de
 * 1440 × 900: contam-se os links que ficam debaixo de um título.
 */

/*
 * Os seis princípios. "off" é a frase do laboratório quando só ele está
 * desligado; "on" é a frase quando só ele voltou.
 */
export const PRINCIPLES = [
  {
    id: 'proximidade',
    name: 'Proximidade',
    use: 'Deixe o rótulo junto do campo e o preço junto do botão. Entre um grupo e outro, abra espaço.',
    off: 'Todas as letras ficaram à mesma distância. Cadê as palavras?',
    on: 'Só a distância voltou, e já existem blocos.',
  },
  {
    id: 'semelhanca',
    name: 'Semelhança',
    use: 'Uma cor só para tudo que se clica. Se um enfeite usar essa cor, alguém vai clicar nele.',
    off: 'Cada texto se veste de um jeito. Qual é título, qual é link?',
    on: 'Só a aparência voltou: os títulos já se reconhecem.',
  },
  {
    id: 'continuidade',
    name: 'Continuidade',
    use: 'Alinhe o começo dos textos. A margem vira uma linha que ninguém desenhou.',
    off: 'A margem quebrou, e a faixa também. O olho tropeça a cada linha.',
    on: 'Só o alinhamento voltou: tudo começa na mesma linha.',
  },
  {
    id: 'fechamento',
    name: 'Fechamento',
    use: 'Um cartão cortado na beira da tela avisa que há mais para o lado.',
    off: 'O corte passou do ponto. Faltam pedaços demais para completar.',
    on: 'Só os cortes voltaram, e você ainda lê os títulos.',
  },
  {
    id: 'figura',
    name: 'Figura e fundo',
    use: 'Quando abrir uma janela por cima, escureça o resto. Fica claro o que está na frente.',
    off: 'O fundo veio para a frente e o texto afundou.',
    on: 'Só o contraste voltou: a letra se soltou do fundo.',
  },
  {
    id: 'regiao',
    name: 'Região comum',
    use: 'Um fundo ou uma borda reúne foto, nome e preço de um produto, mesmo com vãos diferentes.',
    off: 'Os painéis sumiram, até o do menu. Onde acaba um assunto?',
    on: 'Só os painéis voltaram, e a massa virou pedaços.',
  },
]

export const STEPS = [
  { name: 'Liste', text: 'Escreva, sem desenhar, o que anda junto: este preço é deste produto, este aviso é deste campo.' },
  { name: 'Aproxime', text: 'Deixe o vão entre grupos pelo menos duas vezes maior que o vão dentro deles.' },
  { name: 'Vista igual', text: 'Dê a mesma aparência ao que tem a mesma função, em todas as páginas.' },
  { name: 'Cerque', text: 'Só use fundo ou borda onde a distância não bastou. Cada caixa a mais enfraquece as outras.' },
]

/* groups: quantos links há debaixo de cada título do rodapé, na ordem da página. */
export const FOOTERS = [
  { name: 'Stripe', groups: [31, 24, 7, 3, 12, 7, 3], text: '4 px entre dois links, 64 entre dois grupos.' },
  { name: 'Figma', groups: [17, 4, 24, 29, 7], text: '17 px entre dois links, 52 entre dois grupos.' },
  { name: 'Apple', groups: [9, 2, 3, 8, 10, 2, 3, 1, 1, 5, 7], text: '1 px entre dois links, 20 entre dois grupos.' },
  { name: 'GitHub', groups: [13, 9, 7, 10], text: 'Quatro colunas. Quem separa é o vão entre elas.' },
  { name: 'GOV.UK', groups: [16, 8], text: 'Dois títulos bastam, um para cada assunto.' },
]

export const SAYS = [
  { name: 'Grupos claros', text: 'Alguém arrumou a casa. A pessoa confia e acha o que procura sem ler tudo.' },
  { name: 'Grupos errados', text: 'Pior que bagunça: a página afirma uma ligação falsa, e a pessoa erra o botão com convicção.' },
  { name: 'Grupos demais', text: 'Caixa dentro de caixa dentro de caixa. Parece repartição, e nada se destaca.' },
]

export const VERDICTS = {
  ecommerce: { verdict: 'ok', why: 'Foto, nome, preço e botão precisam ser um bloco só. Preço solto parece ser do vizinho.' },
  landing: { verdict: 'ok', why: 'Um argumento por faixa. Trocar a cor do fundo já avisa que o assunto mudou.' },
  dashboard: { verdict: 'warn', why: 'É onde mais ajuda e onde mais se exagera. Tente o espaço antes de pôr outra borda.' },
  app: { verdict: 'warn', why: 'Falta espaço para separar só pela distância. Use fundo ou linha, e corte o último cartão na beira.' },
  blog: { verdict: 'ok', why: 'O subtítulo fica mais perto do texto dele que do anterior. Quase só isso resolve.' },
  portfolio: { verdict: 'ok', why: 'Brinque com fechamento e figura e fundo na marca. Nos projetos, legenda colada na imagem.' },
}

export const COSTS = [
  { name: 'Dinheiro: quase nada.', text: 'É arrumar o que já existe. Não pede imagem nem deixa a página mais lenta.' },
  { name: 'Tempo: antes do desenho.', text: 'Alguém precisa decidir o que anda junto. Sem essa lista, o espaço sai no chute.' },
  { name: 'Leitura: um cuidado.', text: 'Quem ouve a página não vê distância nem cor. Dê um título de verdade a cada grupo.' },
  { name: 'Validade: longa.', text: 'Agrupar não sai de moda. Só reveja no celular, onde as colunas empilham e os vãos mudam.' },
]

export const RELATED = [
  { to: 'composicao/espaco-em-branco', why: 'A distância como peça de desenho.' },
  { to: 'composicao/hierarquia-visual', why: 'Depois de agrupar, o que ver primeiro.' },
  { to: 'padroes/formularios', why: 'Onde grupo errado custa mais caro.' },
  { to: 'padroes/cartoes-e-listas', why: 'Quando usar caixa e quando bastam linhas.' },
]
