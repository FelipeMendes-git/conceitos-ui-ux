/*
 * Textos e escolhas da tela de Física na interface.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Apple, sessão "Animate with springs" da WWDC23 (developer.apple.com/
 *   videos/play/wwdc2023/10158) e a documentação de Animation.default do
 *   SwiftUI: desde o iOS 17 a animação padrão é uma mola; antes era uma
 *   curva de entrada e saída com duração.
 * - MacRumors, 2012 e 2013: a patente americana 7.469.381, da rolagem que
 *   "estica e volta" no fim da lista do iPhone, usada pela Apple contra a
 *   Samsung.
 * - Material Components para Android, documento de movimento (github.com/
 *   material-components/material-components-android, docs/theming/
 *   Motion.md): o sistema de física (molas) chegou na versão 1.13, junto do
 *   Material 3 Expressive (2025), ao lado das curvas com duração, que
 *   continuam existindo.
 * - Google Gravity (experiments.withgoogle.com/gravity), de 2009, atribuído a
 *   Ricardo Cabello (Mr.doob): a página do buscador desaba com Box2D.
 * - Matter.js, de Liam Brummitt (github.com/liabru/matter-js): versão 0.20.0
 *   medida em 2026-12-01 pelo arquivo matter.min.js do jsDelivr: 83 kB, 26 kB
 *   comprimido.
 * - Motion, antes Framer Motion (motion.dev/docs/spring): molas descritas por
 *   firmeza, amortecimento e massa, em vez de duração.
 */

/* As seções da página. A abertura (o laboratório) vem antes delas. */
export const SECTIONS = [
  { id: 'as-pecas', title: 'As seis peças' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'onde-aplicar', title: 'Onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
  { id: 'no-mundo-real', title: 'No mundo real' },
  { id: 'o-que-nao-e', title: 'O que não é' },
]

/* O título da abertura, uma bola por letra. */
export const TITLE_WORDS = ['Física', 'na', 'interface']

/* Os mundos do laboratório. "g" é a gravidade em relação à da Terra. Cada
   mundo também veste a página (theme.css). */
export const WORLDS = [
  { id: 'terra', name: 'Terra', caption: 'cai firme e quica pouco', g: 1 },
  { id: 'lua', name: 'Lua', caption: 'um sexto do peso: tudo flutua ao cair', g: 0.17 },
  { id: 'orbita', name: 'Órbita', caption: 'sem peso: nada cai', g: 0 },
  { id: 'jupiter', name: 'Júpiter', caption: 'duas vezes e meia mais pesado', g: 2.5 },
]

/* O quique: quanto da velocidade volta depois de uma batida. */
export const BOUNCE = { min: 0, max: 10, start: 5 }
export const BOUNCE_WORDS = ['saco de areia', 'borracha dura', 'bola de tênis', 'bola de basquete', 'pingue-pongue']

/* As seis peças. Cada uma liga e desliga no título e nos blocos da página. */
export const PIECES = [
  {
    id: 'mola',
    name: 'Mola',
    does: 'Puxa cada letra de volta para o lugar dela, passa um pouco do ponto e assenta. É o que monta o título lá em cima.',
    off: 'Sem mola, nada segura as letras: o título desmonta e cai. Ligue de novo e veja todas voltarem.',
  },
  {
    id: 'gravidade',
    name: 'Gravidade',
    does: 'Puxa tudo para baixo. Com a mola desligada, as letras vão ao chão. Os blocos desta página também caem no lugar.',
    off: 'Sem gravidade, o que está solto flutua e segue para onde foi jogado, como na Órbita.',
  },
  {
    id: 'quique',
    name: 'Quique',
    does: 'Quanto da velocidade volta depois da batida. O laboratório regula, de saco de areia a pingue-pongue.',
    off: 'Sem quique, tudo bate e para seco. Os blocos desta página pousam sem pular.',
  },
  {
    id: 'atrito',
    name: 'Atrito',
    does: 'Freia o que rola no chão e o que voa pelo ar. É ele que faz as letras girarem ao rolar.',
    off: 'Sem atrito, as letras deslizam sem girar e demoram muito a parar, como no gelo.',
  },
  {
    id: 'inercia',
    name: 'Inércia',
    does: 'O que está andando continua andando. É o que deixa você jogar uma letra: ela segue o arremesso depois que você solta.',
    off: 'Sem inércia, a letra para no instante em que você solta, e tudo se arrasta como dentro de mel.',
  },
  {
    id: 'colisao',
    name: 'Colisão',
    does: 'Cada letra ocupa o seu espaço e empurra as vizinhas. Jogue uma no meio das outras.',
    off: 'Sem colisão, as letras se atravessam e se amontoam umas dentro das outras.',
  },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'botoes',
    name: 'Botões e chaves',
    dose: 'cheia',
    how: 'Um botão que afunda e volta com uma mola curta parece um objeto. O toque fica confirmado sem nenhuma palavra.',
    here: 'Aperte qualquer botão desta página.',
  },
  {
    id: 'arrastar',
    name: 'Arrastar e jogar',
    dose: 'cheia',
    how: 'Cartões que se reordenam, fotos que se descartam com um peteleco. O que você solta continua o gesto.',
    here: 'As letras do título. Arraste e solte no meio do movimento.',
  },
  {
    id: 'rolagem',
    name: 'Rolagem e gavetas',
    dose: 'cheia',
    how: 'A lista que estica no fim e volta, a gaveta que segue o dedo e assenta. O celular já faz isso sozinho.',
    here: 'No celular, puxe a página além do fim.',
  },
  {
    id: 'entrada',
    name: 'Conteúdo chegando',
    dose: 'meia',
    how: 'Um bloco que cai no lugar dá ritmo à primeira visita. Na décima, cansa: por isso cai uma vez só.',
    here: 'Cada bloco desta página, com a gravidade do mundo escolhido.',
  },
  {
    id: 'brinquedo',
    name: 'Brinquedo na primeira tela',
    dose: 'meia',
    how: 'Objetos para empurrar na abertura seguram a visita. Precisam de um caminho claro para seguir adiante.',
    here: 'A abertura inteira. O resto da página continua parado.',
  },
  {
    id: 'texto',
    name: 'Texto, formulário e pagamento',
    dose: 'sem',
    how: 'O que se lê e se digita não pode balançar. A comemoração, se houver, vem depois do “pagar”.',
    here: 'Nenhum texto desta página se mexe depois de pousar.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Tato. A interface vira um objeto: tem peso, cede ao toque e responde à mão.',
  combina: 'Apps de celular, marcas jovens e bem-humoradas, educação, games, tecnologia e produtos feitos para tocar.',
  naoCombina: 'Luxo sóbrio, jurídico, saúde e ferramentas de precisão. Ali, um quique parece falta de seriedade.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'ok',
    why: 'É a língua do toque. Rolagem, gavetas e o deslizar para apagar são molas e inércia.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Um brinquedo na primeira tela segura a visita curta, se a chamada para agir continuar à vista.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'ok',
    why: 'Mostra domínio técnico e humor. Quem contrata lembra do site que deu para empurrar.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'warn',
    why: 'Molas curtas em botões e no arrastar de cartões ajudam. Quique e queda atrapalham quem trabalha horas.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'warn',
    why: 'O produto pulando para o carrinho confirma a compra. Vitrine que balança tira o olho do produto.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'avoid',
    why: 'Texto longo pede página parada. No máximo, botões com mola.',
  },
]

/* ---------- Quanto custa ----------
   "weight" é o peso desta página (PAGE_WEIGHT, em index.jsx); "live" mostra
   o que o aparelho está calculando agora. */
export const COSTS = [
  {
    id: 'peso',
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o que esta página baixa, quase tudo letras e a moldura do guia. A física dela, escrita à mão, é só 3 kB disso. A Matter.js, biblioteca pronta das mais usadas, tem 26 kB.',
  },
  {
    id: 'processador',
    term: 'Processador e bateria',
    figureKey: 'live',
    text: 'são as posições que este aparelho calcula por segundo agora. Quando tudo para, a cena dorme e o número cai a zero.',
  },
  {
    id: 'ajuste',
    term: 'Produção',
    figure: 'Ajuste fino',
    text: 'é onde vai o tempo. Mola firme demais parece dura; mole demais, bêbada. Cada peça se acerta à mão, testando.',
  },
  {
    id: 'menos',
    term: 'Quem prefere menos movimento',
    figure: 'Parada',
    text: 'é como a página começa para quem pediu isso no aparelho: título montado, blocos no lugar. Queda e quique dão enjoo em algumas pessoas.',
    stillButton: true,
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'iPhone, 2007',
    text: 'A lista que estica no fim e volta ensinou o mundo a rolar com o dedo. A Apple levou a patente dessa rolagem à Justiça contra a Samsung.',
  },
  {
    name: 'Google Gravity, 2009',
    text: 'O experimento de Ricardo Cabello, o Mr.doob, derrubava a página do buscador no chão. Ainda circula como brincadeira.',
  },
  {
    name: 'Apple, 2023',
    text: 'Desde o iOS 17, a animação padrão dos apps da Apple é uma mola, e não mais uma curva com tempo marcado.',
  },
  {
    name: 'Google, 2025',
    text: 'O Material 3 Expressive pôs molas no Material Design: botões, chaves e indicadores de carregamento passaram a se mexer por física.',
  },
]

/* Em uma linha. */
export const ORIGIN =
  'A física veio dos jogos e chegou à interface com as telas de toque: no dedo, tudo precisa ter peso.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é animação com tempo marcado.',
    text: 'Uma animação comum dura meio segundo, venha o que vier. Aqui o movimento termina quando a física diz e continua o que a mão começou.',
  },
  {
    term: 'Não é simulação de engenharia.',
    text: 'A física da interface é simplificada e exagerada de propósito. Importa parecer certa, não ser exata.',
  },
  {
    term: 'Não é partícula.',
    text: 'Partículas são centenas de pontos de enfeite. Aqui são poucos corpos, e cada um se pega com a mão.',
  },
  {
    term: 'Não é 3D.',
    text: 'Tudo aqui é plano. O volume das bolas é só luz e sombra desenhadas.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/microinteracoes', why: 'O detalhe que responde ao toque.' },
  { to: 'movimento/principios-de-animacao', why: 'Peso, exagero e continuidade, desde o desenho animado.' },
  { to: 'movimento/ritmo-do-movimento', why: 'Curvas com tempo marcado, o outro jeito de mexer.' },
  { to: 'efeitos/particulas', why: 'Muitos pontos de enfeite em vez de poucos corpos.' },
  { to: 'efeitos/cursor', why: 'Efeitos que seguem o mouse.' },
  { to: 'efeitos/3d-na-web', why: 'Quando os objetos ganham profundidade de verdade.' },
]
