/*
 * O conteúdo da tela "Contraste e leitura".
 * Fontes e datas da pesquisa ficam na spec da tela.
 */

// Atalhos do laboratório. O primeiro é o contraste com que a página abre.
export const PRESETS = [
  { name: 'Recomendado', ratio: 15 },
  { name: 'Reforçado', ratio: 7 },
  { name: 'Mínimo', ratio: 4.5 },
  { name: 'Cinza da moda', ratio: 2.6 },
  { name: 'Quase sumindo', ratio: 1.4 },
]

// Os papéis que o painel mede. "factor" diz quanto cada um desce junto com o
// texto (ver ink.js); "min" é o mínimo do WCAG 2 para aquele papel.
export const ROLES = [
  { id: 'text', name: 'Texto corrido', factor: 1, min: 4.5 },
  { id: 'muted', name: 'Texto discreto e menu', factor: 0.5, min: 4.5 },
  { id: 'link', name: 'Links', factor: 0.62, min: 4.5 },
  { id: 'button', name: 'Letra do botão cheio', factor: 0.55, min: 4.5 },
  { id: 'line', name: 'Bordas dos botões', factor: 0.22, min: 3 },
  { id: 'focus', name: 'Anel de foco', factor: 0.4, min: 3 },
]

// A régua: os três números que decidem.
export const THRESHOLDS = [
  { ratio: 3, text: 'Letra grande, ícones, bordas de botões e o anel de quem navega pelo teclado.' },
  { ratio: 4.5, text: 'Todo texto, legendas e rótulos incluídos. É o mínimo que a lei cobra.' },
  { ratio: 7, text: 'Nível reforçado, para quem enxerga pouco. Texto longo agradece.' },
]

// Carta de contraste: 16 trios de letras do mesmo tamanho, cada um mais
// apagado, como as cartas que os oftalmologistas usam para medir contraste.
export const CHART = [
  'VRS', 'KDR', 'NHC', 'ZSH', 'OZK', 'CND', 'VHR', 'CKD',
  'ONZ', 'VSH', 'DRN', 'OVK', 'ZSC', 'HRV', 'OKN', 'SDZ',
]

/*
 * Como a página fica para quem não distingue certas cores. Matrizes de
 * Machado, Oliveira e Fernandes (2009), na forma mais forte de cada tipo.
 * A última é a página sem cor nenhuma: só a luz de cada cor.
 */
export const VISIONS = [
  { id: 'comum', name: 'Visão comum', filter: null },
  {
    id: 'protan',
    name: 'Sem vermelho',
    detail: 'protanopia',
    filter: 'cl-protan',
    matrix: '0.152286 1.052583 -0.204868 0 0  0.114503 0.786281 0.099216 0 0  -0.003882 -0.048116 1.051998 0 0  0 0 0 1 0',
  },
  {
    id: 'deutan',
    name: 'Sem verde',
    detail: 'deuteranopia',
    filter: 'cl-deutan',
    matrix: '0.367322 0.860646 -0.227968 0 0  0.280085 0.672501 0.047413 0 0  -0.011820 0.042940 0.968881 0 0  0 0 0 1 0',
  },
  {
    id: 'tritan',
    name: 'Sem azul',
    detail: 'tritanopia',
    filter: 'cl-tritan',
    matrix: '1.255528 -0.076749 -0.178779 0 0  -0.078411 0.930809 0.147602 0 0  0.004733 0.691367 0.303900 0 0  0 0 0 1 0',
  },
  {
    id: 'achro',
    name: 'Sem cor',
    detail: 'acromatopsia',
    filter: 'cl-achro',
    matrix: '0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0',
  },
]

export const VERDICTS = {
  ecommerce: {
    verdict: 'warn',
    why: 'Preço riscado em cinza, selo em cima da foto, botão na cor da marca. Desde junho de 2025, quem vende para a Europa tem de passar.',
  },
  landing: {
    verdict: 'warn',
    why: 'O título em cima de foto ou vídeo é o ponto fraco: o contraste muda a cada pedaço da imagem.',
  },
  dashboard: {
    verdict: 'warn',
    why: 'Muitos cinzas de tabela, linhas de gráfico e ícones. Linhas e ícones também pedem 3 para 1.',
  },
  app: {
    verdict: 'ok',
    why: 'O celular já oferece letra mais grossa e mais contraste. O app que usa as cores do sistema herda isso, e na rua, ao sol, ganha.',
  },
  blog: {
    verdict: 'ok',
    why: 'Texto escuro sobre fundo claro é o padrão. O risco é o cinza “elegante” no texto longo, que cansa antes do fim.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'Legendas pequenas em cinza claro e texto em cima do próprio trabalho: dois erros comuns de quem quer deixar a imagem falar.',
  },
}

export const COSTS = [
  { label: 'Peso no site', value: 'Zero', note: 'Contraste é escolha de cor. Não deixa a página mais lenta.' },
  {
    label: 'Para conferir',
    value: 'Minutos',
    note: 'por par de cores. O difícil é achar todos os pares: estados de botão, avisos, texto sobre imagem.',
  },
  {
    label: 'Lei',
    value: 'Obrigatório',
    note: 'No Brasil, a Lei Brasileira de Inclusão exige site acessível de empresa com sede no país. Na Europa, desde junho de 2025, de quem vende a consumidores.',
  },
  {
    label: 'Quem erra',
    value: '83,9%',
    note: 'das páginas iniciais do milhão de sites mais visitados têm texto com pouco contraste (WebAIM, 2026). É o erro mais comum há sete anos.',
  },
]

export const MAKERS = [
  {
    name: 'GOV.UK',
    fact: 'O site do governo britânico usa texto quase preto sobre branco. O foco do teclado é amarelo com uma borda preta grossa: o amarelo aparece no fundo escuro, o preto no claro, e o par passa em qualquer fundo do site.',
  },
  {
    name: 'Stripe',
    fact: 'Em 2019, refez as cores da interface medindo a claridade como o olho vê, não como a tela calcula. Assim, o azul e o amarelo do mesmo degrau têm o mesmo contraste, e texto e ícones passam no teste.',
  },
  {
    name: 'A régua que vem aí',
    fact: 'A conta usada hoje é de 2008 e erra em alguns casos, como letra clara sobre fundo escuro. A próxima versão das diretrizes estuda outra, mas em 2026 ainda é rascunho. Até lá, valem 4,5 e 3.',
  },
]

export const RELATED = [
  { to: 'cores/construindo-uma-paleta', why: 'A escada de tons que já nasce com os pares que passam.' },
  { to: 'cores/claro-e-escuro', why: 'O contraste no fundo escuro, que tem regras próprias.' },
  { to: 'tipografia/legibilidade', why: 'Tamanho, peso e espaço: o resto do que faz um texto ser lido.' },
  { to: 'ux/acessibilidade', why: 'Contraste é a primeira parte de um site que todo mundo consegue usar.' },
]
