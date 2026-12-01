/*
 * O conteúdo em lista da tela de Animações de rolagem.
 *
 * Todo fato daqui vem de pesquisa e de medição próprias, feitas em 1º de
 * dezembro de 2026. Os números dos sites são de uma visita à página indicada,
 * em janela de 1440 × 900 px, sem login.
 */

/** As seis entradas mais usadas. Cada cartão entra com a entrada que nomeia. */
export const ENTRANCES = [
  { kind: 'surge', name: 'Surge', note: 'do nada ao visível' },
  { kind: 'sobe', name: 'Sobe', note: 'vem de baixo' },
  { kind: 'abre', name: 'Abre', note: 'a máscara corre' },
  { kind: 'foca', name: 'Foca', note: 'do borrão ao nítido' },
  { kind: 'cresce', name: 'Cresce', note: 'ganha tamanho' },
  { kind: 'rola', name: 'Rola', note: 'gira e pousa' },
]

/** O parágrafo que acende palavra por palavra enquanto cruza a janela. */
export const LIGHT_TEXT =
  'Este parágrafo acende palavra por palavra enquanto cruza a janela. Não tem duração: tem distância. Pare, e ele para pela metade. Volte, e ele apaga. É assim que um produto gira e um título cresce nas páginas de lançamento.'

/** De onde vem: seis marcos da animação de rolagem na web. */
export const MILESTONES = [
  {
    year: '2011',
    title: 'Nike Better World',
    text: 'O site de campanha que espalhou as camadas em velocidades diferentes. Não foi o primeiro; foi o mais copiado.',
  },
  {
    year: '2012',
    title: 'Snow Fall',
    text: 'O New York Times conta uma reportagem inteira pela rolagem. O formato ganha apelido: scrollytelling.',
  },
  {
    year: '2013',
    title: 'Mac Pro',
    text: 'Na página do produto, um vídeo avança e volta com a rolagem. Vira a marca dos lançamentos da Apple.',
  },
  {
    year: '2019',
    title: 'O navegador avisa',
    text: 'Todo navegador passa a avisar o site quando um bloco entra na janela. Revelar ao rolar vira modelo pronto.',
  },
  {
    year: '2020',
    title: 'A cena presa se espalha',
    text: 'O GSAP, a ferramenta dos sites premiados, lança a peça que amarra e prende.',
  },
  {
    year: '2026',
    title: 'O navegador faz sozinho',
    text: 'Desde outubro, Chrome, Safari e Firefox animam pela rolagem sem ferramenta. Esta página é feita assim.',
  },
]

/** Os cinco freios, cada um com a origem da regra. */
export const BRAKES = [
  {
    rule: 'A rolagem é de quem rola.',
    why: 'Mudar a velocidade ou o sentido desorienta: num estudo do Nielsen Norman Group, a maioria das pessoas ficou ao menos um pouco perdida.',
  },
  {
    rule: 'Entrada curta, uma vez só.',
    why: 'Acima de meio segundo, parece lentidão do site. E quem rola rápido passa pelo vazio antes de o texto aparecer.',
  },
  {
    rule: 'O conteúdo não espera a animação.',
    why: 'Uma loja tirou o esmaecer da foto principal e a página passou a aparecer 1,4 segundo mais cedo no celular (Shopify).',
  },
  {
    rule: 'Cena presa: curta, com pouco texto.',
    why: 'Nunca na primeira dobra. No celular, melhor não prender.',
  },
  {
    rule: 'Menos movimento, mesmo conteúdo.',
    why: 'Zoom, giro e camadas dão tontura em quem tem problema de equilíbrio. A regra de acessibilidade pede um jeito de desligar.',
  },
]

/**
 * No mundo real: cinco sites medidos. "windows" é a altura da página em janelas;
 * "pinned", quantas dessas janelas passam com uma cena presa. O sexto cartão,
 * o desta página, é montado na tela.
 */
export const SITES = [
  {
    name: 'iPhone 18 Pro',
    by: 'Apple',
    kind: 'Página de produto',
    href: 'https://www.apple.com/br/iphone-18-pro/',
    windows: 34,
    pinned: 1.2,
    facts: ['Um terço do texto só aparece ao rolar', '14 vídeos, 29 MB', 'Rolagem do visitante'],
  },
  {
    name: 'Stripe',
    by: null,
    kind: 'Site de software',
    href: 'https://stripe.com/br',
    windows: 17,
    pinned: 0,
    facts: ['Nenhuma cena presa', 'Texto todo visível ao chegar', 'Duas animações do próprio navegador'],
  },
  {
    name: 'Scout Motors',
    by: 'Locomotive',
    kind: 'Loja de carros',
    href: 'https://www.scoutmotors.com/',
    windows: 20,
    pinned: 11.8,
    facts: ['12 janelas em cenas presas', 'Dois terços do texto só aparecem ao rolar', 'Rolagem suavizada: a roda leva 0,8 s para parar'],
  },
  {
    name: 'Cerrado',
    by: 'Ambiental Media',
    kind: 'Reportagem',
    href: 'https://cerrado.ambiental.media/pt/',
    windows: 100,
    pinned: 65.5,
    facts: ['65 janelas com mapa preso', 'Texto todo visível ao chegar', 'Prêmio Sigma de 2026'],
  },
  {
    name: 'Nove anos',
    by: 'NRK',
    kind: 'Reportagem',
    href: 'https://www.nrk.no/stor-oslo/xl/mann-la-dod-i-leilighet-i-oslo-i-ni-ar-1.15337692',
    windows: 19,
    pinned: 2.4,
    facts: ['11 animações do próprio navegador', 'Nenhuma por programa da página', 'Texto todo visível ao chegar'],
  },
]

/** Onde serve, por tipo de site. */
export const FIT_VERDICTS = {
  ecommerce: {
    verdict: 'warn',
    why: 'Conta bem o lançamento de um produto caro. Na vitrine e no caixa, atrapalha. E a foto principal nunca espera animação.',
  },
  landing: {
    verdict: 'ok',
    why: 'Uma visita, uma mensagem: é o lugar dela. Duas ou três cenas, e o botão principal parado, fácil de achar.',
  },
  dashboard: {
    verdict: 'avoid',
    why: 'Uso diário: cada segundo de animação se repete centenas de vezes. Ficam só as peças úteis, como o cabeçalho de tabela que gruda.',
  },
  app: {
    verdict: 'ok',
    why: 'Em peças pequenas, os aplicativos vivem disso: o título que encolhe, a barra que some ao descer, puxar para atualizar. Cena presa, não.',
  },
  blog: {
    verdict: 'warn',
    why: 'A reportagem especial ganha com a narrativa. O texto do dia a dia quer só uma barra de progresso.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'O site é a prova do ofício, sobretudo em estúdios. O trabalho precisa aparecer antes da coreografia.',
  },
}

/** Quanto custa: quatro custos, cada um com um número que corre ao entrar. */
export const COSTS = [
  {
    title: 'Velocidade',
    from: 50,
    to: 2,
    unit: '%',
    label: 'do processador ao rolar',
    text: 'Feita pelo navegador, pesa quase nada: a loja Tokopedia relatou essa queda, vindo de 50%, ao trocar o programa dela. Pesado é o que vem junto: vídeo e sequência de fotos.',
  },
  {
    title: 'Leitura e acessibilidade',
    from: 0,
    to: 35,
    unit: '%',
    label: 'dos adultos com 40 anos ou mais',
    text: 'É a parcela com alguma alteração de equilíbrio num estudo dos Estados Unidos, de 2009. Zoom, giro e camadas são os gatilhos de tontura; cor e opacidade, não.',
  },
  {
    title: 'Produção',
    from: 0,
    to: 11,
    unit: '%',
    label: 'dos acessos em navegador que não anima',
    text: 'Fácil de ligar: Webflow, Framer, Wix e Elementor trazem pronta. Trabalhosa de acertar: cada cena é ajustada em cada largura de tela, e há navegador antigo que não anima.',
  },
  {
    title: 'Durabilidade',
    from: 2026,
    to: 2018,
    unit: '',
    label: 'o último ano do pacote mais copiado',
    text: 'O pacote de "aparecer ao rolar" mais copiado parou nesse ano e segue em centenas de milhares de sites. As peças úteis não envelhecem; a entrada em toda seção, sim.',
  },
]

/** Para ir além: as telas vizinhas. */
export const RELATED = [
  { to: 'movimento/parallax', why: 'Camadas em velocidades diferentes: o uso mais famoso da animação amarrada.' },
  { to: 'movimento/gsap', why: 'A ferramenta dos sites premiados, e o que se faz com ela além do navegador.' },
  { to: 'movimento/movimento-na-medida', why: 'Quando o movimento atrapalha, e quem pede menos.' },
  { to: 'movimento/ritmo-do-movimento', why: 'A curva que faz uma entrada parecer natural.' },
  { to: 'composicao/primeira-dobra', why: 'O que aparece antes de qualquer rolagem.' },
]
