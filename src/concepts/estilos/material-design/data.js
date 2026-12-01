/*
 * Textos e números da tela de Material Design.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Google Design, "Expressive Design: Google's UX Research": 46 estudos,
 *   centenas de desenhos e mais de 18 mil participantes.
 * - m3.material.io, "Applying M3 Expressive": quem testou achou os elementos
 *   principais até quatro vezes mais rápido nos desenhos expressivos.
 * - Google Codelabs e Android Authority: 35 formas novas, peças que mudam de
 *   forma, grupos de botões, botão dividido, indicador de carregamento.
 * - blog.google e Android Authority: o Material 3 Expressivo chega aos Pixel
 *   com o Android 16 (setembro de 2025) e aos apps do Google (Gmail, Docs,
 *   Chrome, Keep, Files) até dezembro de 2025.
 * - design.google, "When Material Made Its Global Debut", e Wikipedia,
 *   "Material Design": lançamento em 25/06/2014 no Google I/O, apresentado
 *   por Matías Duarte; Material 2 em 2018; Material You com o Android 12
 *   (2021), cor tirada do papel de parede.
 * - material.io, "Introducing tone-based surfaces in Material 3" (2023): as
 *   superfícies passam a ter tons próprios, separados da sombra.
 * - GitHub, material-components/material-web, discussão 5642 (junho de
 *   2024), e 9to5Google: as peças prontas para web entram em manutenção.
 * - Android Authority, Android Police, Computerworld e OSNews: a crítica de
 *   que os apps em Material ficam todos parecidos e com cara de Google.
 *
 * Medido por nós (2026-12-01):
 * - api.npmjs.org, semana de 24 a 30/11/2026: o kit de peças Material mais
 *   usado em sites foi baixado 13.739.395 vezes.
 * - m3.material.io e fonts.google.com, primeira tela, janela do painel do
 *   navegador: estilo calculado de cada elemento visível. No primeiro, um só
 *   elemento com sombra; no segundo, 4 de 284. Cantos mais comuns: 24 px e
 *   pílula.
 */

/* ---------- Laboratório ---------- */

/* Os matizes de origem estão no círculo do espaço CIELAB (graus). */
export const SEEDS = [
  { hue: 305, name: 'Violeta' },
  { hue: 265, name: 'Azul' },
  { hue: 195, name: 'Verde-água' },
  { hue: 140, name: 'Verde' },
  { hue: 60, name: 'Laranja' },
  { hue: 5, name: 'Rosa' },
]

const HUE_NAMES = [
  [20, 'rosa'],
  [45, 'vermelho'],
  [75, 'laranja'],
  [110, 'amarelo'],
  [165, 'verde'],
  [215, 'verde-água'],
  [250, 'ciano'],
  [290, 'azul'],
  [335, 'violeta'],
  [360, 'rosa'],
]

/** O nome de uma cor de origem: o da amostra, se for uma delas, ou o da faixa. */
export function seedName(hue) {
  const seed = SEEDS.find((s) => s.hue === hue)
  if (seed) return seed.name.toLowerCase()
  return HUE_NAMES.find(([limit]) => hue < limit)[1]
}

export const THEMES = [
  { id: 'claro', name: 'Claro' },
  { id: 'escuro', name: 'Escuro' },
]

export const ERAS = [
  { id: '2014', name: '2014', caption: 'papel e sombra' },
  { id: '2021', name: '2021', caption: 'cor de quem usa' },
  { id: '2025', name: '2025', caption: 'expressivo' },
]

/* O que a página está dizendo agora, conforme a versão. */
export const ERA_STATE = {
  2014: 'Em 2014: folhas brancas com sombra, cantos quase retos, botões em maiúsculas e uma cor forte de destaque.',
  2021: 'Em 2021: a cor de origem tinge tudo, até o cinza. A altura das peças é dita pelo tom, não pela sombra.',
  2025: 'Em 2025: mais forma e mais mola. Os cantos crescem, as peças mudam de forma ao toque e se movem com balanço.',
}

/* ---------- 1. Uma cor vira a página inteira ---------- */
export const FAMILIES = [
  { id: 'primary', name: 'Primária', use: 'botões e o que é mais importante' },
  { id: 'secondary', name: 'Secundária', use: 'o que está escolhido: menu, opções' },
  { id: 'tertiary', name: 'Terciária', use: 'contraponto: formas e selos' },
  { id: 'neutral', name: 'Neutra', use: 'fundo, painéis e texto' },
]

/* ---------- 2. Altura em tons ---------- */
export const LAYERS = [
  { role: 'surface', name: 'Fundo', here: 'A página', shadow: 0 },
  { role: 'surface-low', name: 'Baixa', here: 'O menu', shadow: 1 },
  { role: 'surface-container', name: 'Média', here: 'Os painéis das seções', shadow: 2 },
  { role: 'surface-high', name: 'Alta', here: 'O painel do laboratório', shadow: 3 },
  { role: 'surface-highest', name: 'Mais alta', here: 'Trilhos e opções não escolhidas', shadow: 4 },
]

export const MEASURED = [
  { site: 'Site oficial do Material 3', value: '1', what: 'peça com sombra na primeira tela' },
  { site: 'Google Fonts', value: '4', what: 'peças com sombra, de 284 visíveis' },
]

/* ---------- 3. As peças de um site ----------
   "corner" é o degrau da escala de cantos do Material 3, em pontos. */
export const PIECES = [
  {
    name: 'Botões',
    how: 'Cinco pesos, do cheio ao só texto. O cheio fica com a ação principal, e é um por tela.',
    here: 'Anterior e próxima, no fim, são tonais.',
    corner: 'full',
    cornerName: 'Pílula',
  },
  {
    name: 'Botão flutuante',
    how: 'A ação mais importante, solta no canto, por cima de tudo.',
    here: 'Voltar ao começo, no canto, quando algo muda.',
    corner: 16,
    cornerName: 'Grande',
  },
  {
    name: 'Botões segmentados',
    how: 'Opções vizinhas numa peça só. A escolhida ganha cor e marca.',
    here: 'Tema e versão, na abertura.',
    corner: 'full',
    cornerName: 'Pílula',
  },
  {
    name: 'Gaveta de navegação',
    how: 'O menu lateral. O item atual ganha uma pílula de cor.',
    here: 'O menu desta página.',
    corner: 28,
    cornerName: 'Extra grande',
  },
  {
    name: 'Cartões',
    how: 'Agrupam um assunto. Sem sombra: o tom já separa do fundo.',
    here: 'O painel de cada seção.',
    corner: 24,
    cornerName: 'Grande ou maior',
  },
  {
    name: 'Selos',
    how: 'Rótulos curtos, que também servem de filtro.',
    here: 'Os vereditos de onde aplicar.',
    corner: 8,
    cornerName: 'Pequeno',
  },
]

/* ---------- 4. O que comunica e onde aplicar ---------- */
export const SAYS = {
  passa: 'Ordem, clareza e familiaridade. “Você já sabe usar isto.”',
  combina: 'Apps de serviço, bancos digitais, ferramentas de trabalho, painéis internos e produtos para Android.',
  naoCombina: 'Luxo, moda, arte e toda marca que precisa parecer única: sem ajuste, lembra o Google.',
}

export const FIT = [
  {
    id: 'app',
    verdict: 'ok',
    why: 'É a língua do Android. Quem usa já conhece cada peça e cada gesto.',
  },
  {
    id: 'dashboard',
    verdict: 'ok',
    why: 'Tabelas, formulários, menus e estados prontos e testados. É onde o kit mais economiza.',
  },
  {
    id: 'ecommerce',
    verdict: 'warn',
    why: 'Ótimo em filtros, carrinho e pagamento. Na vitrine, a marca precisa falar mais alto que o Google.',
  },
  {
    id: 'landing',
    verdict: 'warn',
    why: 'Rápida de montar e limpa, mas genérica se ninguém mexer na cor, na forma e na fonte.',
  },
  {
    id: 'blog',
    verdict: 'warn',
    why: 'Os tons ajudam a leitura, mas um texto quase não usa botões e cartões.',
  },
  {
    id: 'portfolio',
    verdict: 'avoid',
    why: 'Portfólio pede voz própria. Num visual de sistema, o trabalho parece modelo pronto.',
  },
]

/* ---------- 5. Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa, com a fonte. As cores são contas, não imagens.',
  },
  {
    term: 'Produção',
    figure: '13,7 mi',
    text: 'de downloads, em uma semana de novembro de 2026, do kit de peças Material mais usado em sites. Pronto, testado e gratuito.',
  },
  {
    term: 'Marca',
    figure: 'Cara de Google',
    text: 'é o risco. Sem trocar cor, forma e fonte, o produto vira mais um app do Google.',
  },
  {
    term: 'Durabilidade',
    figure: '4 versões',
    text: 'em 11 anos. Quem acompanha se renova; quem para fica com a cara da versão em que parou.',
  },
]

/* ---------- 6. De onde veio ---------- */
export const ORIGIN =
  'A ideia veio do papel: folhas que se empilham e fazem sombra, mas que crescem e mudam de forma como nenhum papel de verdade.'

export const MILESTONES = [
  {
    year: '2014',
    text: 'O Google apresenta o Material Design. Matías Duarte, à frente do design, quer uma só linguagem para celular, computador e web.',
  },
  {
    year: '2018',
    text: 'Material 2: o sistema passa a aceitar a cor, a forma e a fonte de cada marca.',
  },
  {
    year: '2021',
    text: 'Material You, com o Android 12: a cor das telas sai do papel de parede de quem usa.',
  },
  {
    year: '2024',
    text: 'O Google para de desenvolver as próprias peças Material para sites. Elas seguem no ar, sem novidades.',
  },
  {
    year: '2025',
    text: 'Material 3 Expressivo, com o Android 16: 35 formas, movimento com mola. Gmail, Docs e Chrome mudam até dezembro.',
  },
]

export const NOT_THIS = [
  {
    term: 'Não é flat.',
    text: 'O flat é chapado e sem altura. O Material empilha camadas, e o que está por cima importa mais.',
  },
  {
    term: 'Não é esqueumorfismo.',
    text: 'Parte da ideia de papel, mas não imita textura nenhuma: a folha é lisa.',
  },
  {
    term: 'Não é só do Android.',
    text: 'É um sistema aberto e gratuito, usado em sites, no iPhone e em painéis de empresa.',
  },
]

export const RELATED = [
  { to: 'estilos/flat-design', why: 'O plano de onde o Material partiu.' },
  { to: 'estilos/esqueumorfismo', why: 'O objeto de verdade que ele deixou para trás.' },
  { to: 'ux/sistemas-de-design', why: 'O que é um kit de peças com regras.' },
  { to: 'cores/construindo-uma-paleta', why: 'Uma cor de origem, muitos tons.' },
  { to: 'cores/claro-e-escuro', why: 'Os mesmos papéis, em outros tons.' },
]
