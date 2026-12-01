/*
 * Textos e escolhas da tela de Partículas.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Repositório do particles.js, de Vincent Garreau (github.com/VincentGarreau/
 *   particles.js): a biblioteca que espalhou o fundo de pontos ligados por
 *   linhas, com reação ao mouse.
 * - Repositório do tsParticles, de Matteo Bruni, e o guia de pacotes
 *   (particles.js.org/guide/bundles): a continuação do particles.js, vendida
 *   em pacotes de tamanhos diferentes, com predefinições de confete, neve e
 *   fogos.
 * - Repositório do canvas-confetti (github.com/catdad/canvas-confetti): o
 *   confete de comemoração mais usado; respeita prefers-reduced-motion por
 *   opção.
 * - Apple, efeitos de mensagem do iMessage (tinta invisível, confete, fogos)
 *   e Telegram, a mensagem apagada que se desfaz em poeira (2024).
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

/* Os movimentos do céu da página. */
export const MODES = [
  { id: 'poeira', name: 'Poeira', caption: 'flutua sem rumo' },
  { id: 'neve', name: 'Neve', caption: 'cai devagar' },
  { id: 'fagulhas', name: 'Fagulhas', caption: 'sobem e se apagam' },
  { id: 'redemoinho', name: 'Redemoinho', caption: 'gira em volta do centro' },
]

/* As paletas. "colors" são as partículas; "trail" é o fundo meio
   transparente que cria o rastro; "confetti", a comemoração. */
export const PALETTES = [
  {
    id: 'noite',
    ground: '#090d20',
    name: 'Noite',
    dark: true,
    colors: ['#ffffff', '#9ad7ff', '#ffd27a'],
    line: '#b8ccff',
    trail: 'rgba(9, 13, 32, 0.22)',
    confetti: ['#ffd27a', '#9ad7ff', '#ff8fb1', '#ffffff', '#8ef0c4'],
  },
  {
    id: 'brasa',
    ground: '#160b07',
    name: 'Brasa',
    dark: true,
    colors: ['#ffb347', '#ff6a3d', '#ffe29a'],
    line: '#ffb38a',
    trail: 'rgba(22, 11, 7, 0.22)',
    confetti: ['#ffb347', '#ff6a3d', '#ffe29a', '#ffffff', '#ff9bd2'],
  },
  {
    id: 'lagoa',
    ground: '#031b1e',
    name: 'Lagoa',
    dark: true,
    colors: ['#7cf5d0', '#4fd1ff', '#e6fff7'],
    line: '#8fe9da',
    trail: 'rgba(3, 27, 30, 0.22)',
    confetti: ['#7cf5d0', '#4fd1ff', '#ffe27a', '#ffffff', '#ff9e9e'],
  },
  {
    id: 'papel',
    ground: '#f3efe6',
    name: 'Papel',
    dark: false,
    colors: ['#1d2a5c', '#c2361a', '#5b6170'],
    line: '#1d2a5c',
    linkAlpha: 0.55,
    trail: 'rgba(243, 239, 230, 0.25)',
    confetti: ['#c2361a', '#1d2a5c', '#e3a31b', '#2f8f6a', '#7a3fb8'],
  },
]

/* As medidas do laboratório. */
export const AMOUNT = { min: 1, max: 20, start: 6 }
export const SPEED = { min: 0, max: 20, start: 8 }

export const AMOUNT_WORDS = ['poucas', 'algumas', 'muitas', 'um enxame', 'uma tempestade']
export const SPEED_WORDS = ['parada', 'lenta', 'calma', 'agitada', 'frenética']

/* As seis peças. Cada uma liga e desliga no céu da página e no nome. */
export const PIECES = [
  {
    id: 'vida',
    name: 'Vida',
    does: 'Cada partícula nasce, acende, apaga e renasce em outro lugar. A cena se renova sem ninguém perceber.',
    off: 'Sem vida, as mesmas partículas ficam acesas para sempre. A cena fica parada mesmo em movimento.',
  },
  {
    id: 'profundidade',
    name: 'Profundidade',
    does: 'Umas pequenas, lentas e fracas; outras grandes, rápidas e fortes. O olho lê umas perto e outras longe.',
    off: 'Todas do mesmo tamanho e no mesmo ritmo: a cena vira um papel de parede chapado.',
  },
  {
    id: 'brilho',
    name: 'Brilho',
    does: 'Um halo em volta de cada ponto, e os halos somam luz onde se cruzam. É o que faz parecer estrela ou brasa.',
    off: 'Sem halo, cada partícula é só um ponto. Fica mais limpo e mais leve de desenhar.',
  },
  {
    id: 'ligacoes',
    name: 'Ligações',
    does: 'Linhas finas entre as vizinhas, mais fortes quanto mais perto. É o famoso fundo de constelação.',
    off: 'Sem linhas, cada partícula vive sozinha. Lê-se poeira, não rede.',
  },
  {
    id: 'rastro',
    name: 'Rastro',
    does: 'Cada quadro apaga só um pouco do anterior, e o movimento deixa uma cauda curta.',
    off: 'Sem rastro, os pontos andam secos, sem cauda. Fica mais nítido e menos sonhador.',
  },
  {
    id: 'reacao',
    name: 'Reação ao toque',
    does: 'Passe o mouse ou o dedo: as partículas fogem e depois voltam. Inclusive as do nome lá no alto.',
    off: 'Sem reação, a cena é só para olhar. Ninguém sente que ela está viva.',
  },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'primeira',
    name: 'Fundo da primeira tela',
    dose: 'meia',
    how: 'O lugar clássico: um céu de pontos atrás do título. Funciona se ficar discreto e parar quando a pessoa rola.',
    here: 'O céu atrás de toda esta página. Aqui ele não para porque é o assunto.',
  },
  {
    id: 'comemorar',
    name: 'Comemoração',
    dose: 'cheia',
    how: 'Confete quando a compra fecha, a meta bate ou a lição termina. Dura dois segundos e diz "deu certo".',
    here: 'O botão logo abaixo. Aperte.',
    action: true,
  },
  {
    id: 'marca',
    name: 'Nome ou logotipo que se forma',
    dose: 'cheia',
    how: 'Os pontos se juntam e formam a marca, uma vez, na chegada. Depois ficam quietos.',
    here: 'O nome na abertura, feito só de partículas.',
  },
  {
    id: 'espera',
    name: 'Espera e carregamento',
    dose: 'meia',
    how: 'Pontos girando enquanto algo carrega distraem da espera. Se a espera é longa, não substituem uma barra.',
    here: 'Escolha o Redemoinho no laboratório para ver.',
  },
  {
    id: 'texto',
    name: 'Atrás de texto longo',
    dose: 'sem',
    how: 'Ler com coisas se mexendo atrás cansa e distrai. O texto precisa de um fundo liso entre ele e o céu.',
    here: 'Cada bloco desta página tem um fundo opaco por cima das partículas.',
  },
  {
    id: 'formulario',
    name: 'Formulários e pagamento',
    dose: 'sem',
    how: 'Na hora de digitar o cartão, nada pode se mexer em volta. O confete só vem depois do "comprar".',
    here: 'Os controles do laboratório ficam num painel liso, sem nada passando por baixo.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Magia, tecnologia e celebração. “Este site está vivo, e algo especial acontece aqui.”',
  combina:
    'Lançamentos, tecnologia, ciência, eventos, música, games, marcas noturnas e qualquer momento de festa dentro de um produto.',
  naoCombina:
    'Bancos na hora da transferência, saúde, governo e tudo que exige calma e foco. Ali, movimento parece descuido.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Uma primeira tela marcante e um confete no cadastro. É onde o efeito mais rende por pouco tempo de visita.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'ok',
    why: 'Para quem vende criação digital, as partículas são a própria amostra do trabalho.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'warn',
    why: 'O confete do pedido feito é ótimo. Um céu atrás da vitrine rouba o olhar do produto e pesa no celular.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'warn',
    why: 'Pequenas explosões ao concluir algo, sim. Uma cena o tempo todo gasta a bateria que a pessoa precisa.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'avoid',
    why: 'Quem trabalha horas na tela não quer nada se mexendo. No máximo, confete quando uma meta é batida.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'avoid',
    why: 'Texto longo pede fundo parado. Uma neve na capa de dezembro, e só.',
  },
]

/* ---------- Quanto custa ----------
   "weight" é o peso desta página (PAGE_WEIGHT, em index.jsx); "live" mostra
   o que o aparelho está fazendo agora. */
export const COSTS = [
  {
    id: 'peso',
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o que esta página baixa, a maior parte em letras. O motor de partículas, feito à mão, é só 12 kB disso. Bibliotecas prontas somam de dezenas a centenas de kB.',
  },
  {
    id: 'processador',
    term: 'Processador e bateria',
    figureKey: 'draws',
    text: 'é quantas vezes por segundo este aparelho redesenha um ponto agora. Some ao rolar a página e nada mais.',
  },
  {
    id: 'fraco',
    term: 'Celular fraco',
    figure: 'Metade',
    text: 'das partículas some se o aparelho não acompanha. Esta página mede os quadros e corta sozinha.',
  },
  {
    id: 'menos',
    term: 'Quem prefere menos movimento',
    figure: 'Parada',
    text: 'é como a cena começa para quem pediu isso no aparelho. Movimento demais dá enjoo em algumas pessoas.',
    stillButton: true,
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'particles.js',
    text: 'A biblioteca de Vincent Garreau espalhou o céu de pontos ligados por linhas em milhares de sites a partir de 2015.',
  },
  {
    name: 'iMessage',
    text: 'A tinta invisível e os efeitos de tela, como confete e fogos, são partículas tomando a conversa por um instante.',
  },
  {
    name: 'Telegram',
    text: 'A mensagem apagada se desfaz em poeira. Um efeito pequeno que virou assunto quando chegou, em 2024.',
  },
  {
    name: 'Confete de comemoração',
    text: 'Bibliotecas como canvas-confetti e tsParticles fazem a festa de lojas, cursos e apps quando algo dá certo.',
  },
]

/* Em uma linha. */
export const ORIGIN =
  'Os efeitos de fumaça, fogo e magia dos filmes e jogos chegaram aos sites quando o navegador aprendeu a desenhar em tempo real.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é 3D.',
    text: 'Esta página toda é plana. A profundidade vem do tamanho e do ritmo de cada ponto. Partículas em 3D existem, mas são outro passo.',
  },
  {
    term: 'Não é vídeo de fundo.',
    text: 'Um vídeo se repete igual e pesa megabytes. Partículas são calculadas na hora e reagem a quem está olhando.',
  },
  {
    term: 'Não é shader.',
    text: 'Aqui cada ponto é uma coisa contada, com posição e idade. Um shader pinta a tela inteira pixel a pixel, de outra forma.',
  },
  {
    term: 'Não é enfeite de cursor.',
    text: 'A reação ao toque é uma peça das partículas. Efeitos que seguem o mouse são um assunto à parte.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'efeitos/3d-na-web', why: 'Quando os pontos ganham profundidade de verdade.' },
  { to: 'efeitos/shaders', why: 'A outra forma de pintar uma tela viva.' },
  { to: 'efeitos/cursor', why: 'Efeitos que seguem o mouse.' },
  { to: 'efeitos/fisica', why: 'Peso, mola e colisão na interface.' },
  { to: 'movimento/animacoes-de-rolagem', why: 'Movimento que obedece à rolagem.' },
  { to: 'estilos/estetica-dark', why: 'O fundo escuro em que as partículas brilham.' },
]
