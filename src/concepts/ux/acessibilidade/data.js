/*
 * Textos e números da tela de Acessibilidade.
 *
 * Fontes (consultadas em 2026-12-02):
 * - IBGE, Censo 2022 (divulgado em 23/05/2025): 14,4 milhões de pessoas com
 *   deficiência, 7,3% da população de 2 anos ou mais; 7,9 milhões com
 *   dificuldade para enxergar. Lido na Agência Brasil, 23/05/2025.
 * - WebAIM Million 2026 (webaim.org/projects/million), dados de fevereiro de
 *   2026: 95,9% das páginas iniciais com falha detectável; texto sem contraste
 *   83,9%, imagem sem descrição 53,1%, campo sem rótulo 51%, link vazio 46,3%,
 *   botão vazio 30,6%.
 * - WebAIM, pesquisa 10 com usuários de leitor de tela (dez/2023 e jan/2024):
 *   71,6% começam pelos títulos.
 * - W3C, 21/10/2025: WCAG 2.2 virou norma ISO/IEC 40500:2025. O WCAG 3 ainda é
 *   rascunho.
 * - ABNT NBR 17225, primeira edição em 11/03/2025 (Câmara dos Deputados;
 *   Teletime, 11/03/2025).
 * - MPF, 07/07/2026: o art. 63 da Lei Brasileira de Inclusão ainda sem
 *   regulamentação; liminar exige plano para os sites federais.
 * - Deque, "Shift left" (empresa que vende testes de acessibilidade): custo por
 *   falha de US$ 21,25 no desenho, 53,13 no desenvolvimento, 318,75 nos testes
 *   e 637,50 no ar.
 * - Makati, Tigwell e Shinohara, ASSETS 2024 (create.uw.edu): de 34 pessoas
 *   cegas ou com baixa visão, 24 acham o widget pouco ou nada eficaz.
 * - FTC, 22/04/2025: ordem final contra a accessiBe, US$ 1 milhão.
 * - Microsoft Inclusive Design: limitações permanentes, temporárias e da
 *   situação.
 * - Seiichi Miyake e o piso tátil: Wikipedia e Mental Floss.
 * - GOV.UK Design System, "Focus states". Apple Support 123073 e Apple
 *   Newsroom, maio de 2025. Domino's: CNBC, 07/10/2019; JD Supra, 2022.
 * - Medição própria em 2026-12-02, janela de 1440 × 900: as 20 primeiras
 *   paradas da tecla Tab em gov.uk, gov.br e pt.wikipedia.org.
 */

/* As pessoas do laboratório. Cada uma tem um texto para a página bem feita e
   outro para a mal feita: é na diferença entre os dois que está a aula. */
export const MODES = [
  {
    id: 'normal',
    name: 'Do meu jeito',
    bem: 'A página como ela é.',
    mal: 'Parece só mais feia. Agora troque de pessoa.',
  },
  {
    id: 'embacada',
    name: 'Visão embaçada',
    bem: 'Como na catarata. A letra foi aumentada, e a página acompanhou.',
    mal: 'Como na catarata. A letra é miúda e não aumenta.',
  },
  {
    id: 'campo',
    name: 'Campo estreito',
    bem: 'Só se vê um pedaço por vez. Tudo começa na mesma linha, fácil de achar.',
    mal: 'Só se vê um pedaço por vez, e cada bloco começa num lugar.',
  },
  {
    id: 'dobro',
    name: 'Letra em dobro',
    bem: 'A letra dobrou e os blocos abriram espaço. Nada sumiu.',
    mal: 'Só os títulos cresceram, e saíram cortados. O texto ficou igual.',
  },
  {
    id: 'teclado',
    name: 'Só teclado',
    bem: 'Sem mouse. Aperte Tab: a moldura mostra onde você está, e os números, a ordem.',
    mal: 'Sem mouse. Aperte Tab e tente descobrir onde você está.',
  },
  {
    id: 'leitor',
    name: 'Leitor de tela',
    bem: 'A página virou uma fila de frases. Pule pelos títulos.',
    mal: 'A página virou uma fila de frases. Procure os títulos das seções.',
  },
]

export const SITUATIONS = [
  { id: 'ver', name: 'Enxergar', always: 'Cegueira, baixa visão', while: 'Catarata antes da cirurgia', now: 'Sol batendo na tela' },
  { id: 'maos', name: 'Usar as mãos', always: 'Um braço só', while: 'Braço quebrado', now: 'Bebê no colo' },
  { id: 'ouvir', name: 'Ouvir', always: 'Surdez', while: 'Infecção no ouvido', now: 'Ônibus barulhento' },
]

/* O que pedir. "feel" é a pessoa do laboratório que mostra a falta do item. */
export const REQUESTS = [
  {
    id: 'titulos',
    name: 'Títulos que são títulos',
    why: 'Letra grande só engana o olho. De quem usa leitor de tela, 71,6% procuram primeiro pelos títulos.',
    feel: 'leitor',
  },
  {
    id: 'nomes',
    name: 'Nome em tudo que se clica',
    why: '“Ver o frete”, e nunca “clique aqui”. Quase metade das páginas iniciais (46,3%) tem link sem nome nenhum.',
    feel: 'leitor',
  },
  {
    id: 'foco',
    name: 'Foco que aparece',
    why: 'Quem anda com Tab precisa ver onde está, como quem usa mouse vê a seta.',
    feel: 'teclado',
  },
  {
    id: 'teclado',
    name: 'Tudo funciona sem mouse',
    why: 'Menu, janela, carrinho e pagamento. Se uma parte trava no teclado, a compra acaba ali.',
    feel: 'teclado',
  },
  {
    id: 'letra',
    name: 'Letra que dobra de tamanho',
    why: 'Sem cortar frase, sem esconder botão e sem rolar para os lados.',
    feel: 'dobro',
  },
  {
    id: 'ordem',
    name: 'Cada coisa no lugar esperado',
    why: 'Blocos na mesma linha e aviso perto do que o causou: quem vê um pedaço por vez acha.',
    feel: 'campo',
  },
]

export const FIT = {
  ecommerce: { verdict: 'ok', why: 'É onde falha vira venda perdida. Comece por busca, carrinho e pagamento.' },
  landing: { verdict: 'ok', why: 'Página curta, conserto barato. Cuide do formulário e do vídeo, com legenda.' },
  dashboard: { verdict: 'warn', why: 'Dá mais trabalho: tabela, gráfico e arrastar pedem outro caminho pelo teclado.' },
  app: { verdict: 'ok', why: 'O celular já traz leitor de tela e letra maior. O app só precisa obedecer.' },
  blog: { verdict: 'ok', why: 'O caso mais fácil: bons títulos, letra que cresce e foto descrita.' },
  portfolio: { verdict: 'warn', why: 'Animação e imagem pedem cuidado: um jeito de parar o movimento e texto para cada trabalho.' },
}

/* Quanto custa corrigir a mesma falha em cada fase, com o desenho valendo 1. */
export const PHASES = [
  { id: 'desenho', name: 'No desenho', times: 1, label: '1 vez' },
  { id: 'construcao', name: 'Na construção', times: 2.5, label: '2,5 vezes' },
  { id: 'testes', name: 'Nos testes', times: 15, label: '15 vezes' },
  { id: 'no-ar', name: 'Com o site no ar', times: 30, label: '30 vezes' },
]

export const CASES = [
  {
    id: 'govuk',
    name: 'GOV.UK',
    text: 'O foco é amarelo com linha preta, para aparecer em qualquer fundo. Vimos o sinal nas 20 primeiras paradas do Tab.',
    href: 'https://design-system.service.gov.uk/get-started/focus-states/',
    link: 'Como é o foco do GOV.UK',
  },
  {
    id: 'govbr',
    name: 'gov.br',
    text: 'Depois do aviso de cookies, o Tab encontra cinco atalhos: conteúdo, página inicial, menu, busca e mapa do site.',
    href: 'https://www.gov.br/pt-br',
    link: 'Abrir o gov.br',
  },
  {
    id: 'wikipedia',
    name: 'Wikipédia',
    text: 'O primeiro Tab já oferece “Ir para o conteúdo”, antes de qualquer menu.',
    href: 'https://pt.wikipedia.org/wiki/Acessibilidade',
    link: 'Testar na Wikipédia',
  },
  {
    id: 'appstore',
    name: 'App Store',
    text: 'Em 2025, a Apple anunciou na página de cada app um espaço para dizer se ele aceita leitor de tela, letra maior e legendas.',
    href: 'https://support.apple.com/123073',
    link: 'Ver os selos da App Store',
  },
  {
    id: 'dominos',
    name: 'Domino’s',
    text: 'Um cliente cego não conseguiu pedir pizza pelo site e processou. A Suprema Corte dos EUA deixou o caso seguir em 2019; o acordo saiu em 2022.',
    href: 'https://www.cnbc.com/2019/10/07/dominos-supreme-court.html',
    link: 'Ler sobre o caso Domino’s',
  },
]

export const RELATED = [
  { to: 'cores/contraste-e-leitura', title: 'Contraste e leitura', why: 'O erro mais comum da web, e a página vista por quem é daltônico.' },
  { to: 'tipografia/legibilidade', title: 'Legibilidade', why: 'Tamanho, entrelinha e largura para ler sem esforço.' },
  { to: 'padroes/formularios', title: 'Formulários', why: 'Rótulo que não some e erro que explica.' },
  { to: 'ux/texto-que-orienta', title: 'Texto que orienta', why: 'O nome certo para cada link e botão.' },
]
