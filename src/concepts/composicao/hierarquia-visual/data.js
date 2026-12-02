/*
 * Textos e dados da tela "Hierarquia visual".
 *
 * Fontes, conferidas em 2026-12-02:
 *   Nielsen Norman Group, "Visual Hierarchy in UX: Definition" (2021)
 *     https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
 *   Nielsen Norman Group, "5 Principles of Visual Design in UX" (2020, revisto em 2026)
 *     https://www.nngroup.com/articles/principles-visual-design/
 *   Nielsen Norman Group, "Scrolling and Attention" (2018)
 *     https://www.nngroup.com/articles/scrolling-and-attention/
 *   Nielsen Norman Group, "Text Scanning Patterns: Eyetracking Evidence" (2019)
 *     https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/
 *   Nielsen Norman Group, "F-Shaped Pattern For Reading Web Content" (2006)
 *     https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/
 *   Google Design, "Expressive Design: Google's UX Research" (2025)
 *     https://design.google/library/expressive-material-design-google-research
 *   GOV.UK Design System, "Button"
 *     https://design-system.service.gov.uk/components/button/
 *
 * Os tamanhos em SITES foram medidos por nós no mesmo dia, numa janela de
 * 1440 × 900: o título da abertura e o tamanho mais usado nos textos longos.
 */

export const TOOLS = [
  { id: 'tamanho', name: 'Tamanho', off: 'Tudo ficou do mesmo tamanho.' },
  { id: 'peso', name: 'Peso', off: 'Nenhuma letra é mais gorda que a outra.' },
  { id: 'cor', name: 'Cor', off: 'Sumiram a tangerina, o marrom cheio e os tons de apoio.' },
  { id: 'posicao', name: 'Posição', off: 'Acabou o espaço: tudo empilhado, colado à esquerda.' },
]

/*
 * Os quatro quadros. Em cada um, só a ferramenta do nome muda de um texto
 * para o outro; as outras três ficam empatadas de propósito.
 */
export const DEMOS = [
  {
    tool: 'tamanho',
    lines: [
      'Tamanho: a maior chega antes.',
      'A do meio explica.',
      'A pequena guarda o detalhe para quem já parou. Dê saltos grandes: diferença tímida parece descuido.',
    ],
  },
  {
    tool: 'peso',
    lines: [
      'Peso: a letra gorda puxa o olho.',
      'A média acompanha.',
      'A fina recua sem sumir. Resolve listas e tabelas, onde não há espaço para crescer.',
    ],
  },
  {
    tool: 'cor',
    lines: [
      'Cor: o que destoa do fundo salta.',
      'O texto escuro vem depois.',
      'O tom apagado espera. Nunca deixe a cor sozinha no serviço: muita gente não distingue certos tons.',
    ],
  },
  {
    tool: 'posicao',
    lines: [
      'Posição: quem fica no alto e sozinho vem antes.',
      'O resto vem em grupo.',
      'O vazio em volta de um item é o que diz que ele importa.',
    ],
  },
]

export const LEVELS = [
  { name: 'Um número 1 por tela', text: 'A promessa, o preço ou o botão. Se dois disputam, nenhum ganha.' },
  { name: 'Dois ou três números 2', text: 'Os títulos e os argumentos que fazem a pessoa continuar.' },
  { name: 'O resto, todo igual', text: 'Texto corrido, legenda e rodapé. A calma deles é o que faz o número 1 aparecer.' },
]

export const STEPS = [
  { when: 'Antes de desenhar,', text: 'escreva numa linha o que a pessoa precisa ver em cinco segundos.' },
  { when: 'Depois,', text: 'some ferramentas só nesse item: tamanho, cor e espaço em volta.' },
  { when: 'Por fim,', text: 'se ele ainda não aparecer, enfraqueça os vizinhos antes de aumentá-lo mais.' },
]

export const RESEARCH = [
  {
    figure: '57%',
    text: 'do tempo de olhar fica na primeira janela, antes de rolar. Com a segunda, chega a 74%.',
    source: 'Nielsen Norman Group, 120 pessoas, 2018',
  },
  {
    figure: 'Até 4× mais rápido',
    text: 'para achar o botão de enviar de um app de e-mail, depois que ele ficou maior, ganhou cor e foi para perto do teclado.',
    source: 'Google, testando o próprio design, 2025',
  },
  {
    figure: 'De título em título',
    text: 'é o jeito mais eficiente de varrer uma página. Sem bons títulos, o olho pega só o alto e o começo das linhas.',
    source: 'Nielsen Norman Group, 2019',
  },
]

export const SITES = [
  { name: 'Notion', title: 96, body: 18, text: 'Título enorme, um botão azul cheio e outro clarinho ao lado.' },
  { name: 'Linear', title: 64, body: 15, text: 'Título claro sobre quase preto. O texto de apoio fica cinza e espera.' },
  { name: 'GOV.UK', title: 64, body: 19, text: 'Título, depois busca. O guia deles pede um só botão principal por página.' },
  { name: 'Stripe', title: 44, body: 16, text: 'A abertura tem duas frases do mesmo tamanho. A cor diz qual ler antes.' },
  { name: 'Wikipédia', title: 28.8, body: 16, text: 'Página de leitura: o título confirma o assunto e o texto já começa.' },
]

export const SAYS = [
  { name: 'Ordem clara', text: 'A marca sabe o que quer dizer. Passa segurança e respeita o tempo de quem chega.' },
  { name: 'Tudo igual', text: 'Parece documento interno. A pessoa tem de procurar, e pode ir embora antes de achar.' },
  { name: 'Tudo grita', text: 'Parece panfleto de liquidação. Chama atenção por um instante e cansa em seguida.' },
]

export const VERDICTS = {
  ecommerce: { verdict: 'ok', why: 'Foto, preço e botão de compra, nessa ordem. Selos e cupons ficam no terceiro nível.' },
  landing: { verdict: 'ok', why: 'Uma promessa e um botão por janela. É onde a ordem rende mais.' },
  dashboard: { verdict: 'warn', why: 'Muita coisa é importante ao mesmo tempo. Escolha um número 1 por painel e deixe o alerta furar a fila.' },
  app: { verdict: 'ok', why: 'Cabe pouco na tela: a ação principal fica grande, com cor e perto do polegar.' },
  blog: { verdict: 'ok', why: 'Título forte, subtítulos que se entendem sozinhos e texto quieto.' },
  portfolio: { verdict: 'warn', why: 'O trabalho é o número 1. Letra gigante demais passa na frente dele.' },
}

export const COSTS = [
  { name: 'Na reunião, custa caro.', text: 'Para uma área ser a primeira, outra aceita ser a segunda. Decida isso antes do desenho.' },
  { name: 'No carregamento, nada.', text: 'Tamanho, cor e espaço não pesam. Dois ou três pesos da mesma letra resolvem.' },
  { name: 'Na leitura, cuidado.', text: 'O terceiro nível também precisa de contraste. E quem ouve a página deve encontrar a mesma ordem.' },
  { name: 'Com o tempo, vigilância.', text: 'Cada aviso novo quer ser o número 1. A ordem não sai de moda, mas se gasta.' },
]

export const RELATED = [
  { to: 'composicao/espaco-em-branco', why: 'O vazio que dá importância ao que está dentro dele.' },
  { to: 'padroes/chamada-para-acao', why: 'O botão que costuma ser o número 1.' },
  { to: 'cores/regra-60-30-10', why: 'Como guardar uma cor para poucos lugares.' },
  { to: 'tipografia/legibilidade', why: 'As medidas do texto que fica no terceiro nível.' },
]
