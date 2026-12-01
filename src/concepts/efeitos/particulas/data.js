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
  { id: 'estrelas', name: 'Céu estrelado', caption: 'quase parado, cintilando' },
  { id: 'galaxia', name: 'Galáxia', caption: 'gira em volta do centro' },
  { id: 'meteoros', name: 'Meteoros', caption: 'riscos cruzando o céu' },
  { id: 'hiperespaco', name: 'Dobra espacial', caption: 'estrelas correndo para você' },
]

/* As paletas: um céu escuro com nuvens de luz (as nebulosas) e estrelas
   claras. Nenhuma usa amarelo. "neb" são as duas nuvens do fundo; "colors",
   as estrelas (a primeira é a do nome); "trail" é o fundo meio transparente
   que cria o rastro; "confetti", a comemoração. */
export const PALETTES = [
  {
    id: 'via-lactea',
    name: 'Via Láctea',
    ground: '#070a1c',
    neb: ['#4a3a9e', '#1f4f9a'],
    dark: true,
    colors: ['#ffffff', '#c9d6ff', '#c7b6ff'],
    line: '#b9c4ff',
    trail: 'rgba(7, 10, 28, 0.22)',
    confetti: ['#ffffff', '#c7b6ff', '#8fdcff', '#ff9fd8', '#9ff5d8'],
  },
  {
    id: 'nebulosa',
    name: 'Nebulosa',
    ground: '#10061c',
    neb: ['#7a2a8c', '#2a3f9a'],
    dark: true,
    colors: ['#ffffff', '#ffc6f0', '#b9e6ff'],
    line: '#f0b8ff',
    trail: 'rgba(16, 6, 28, 0.22)',
    confetti: ['#ffffff', '#ff9fd8', '#c7b6ff', '#8fdcff', '#ff8fa3'],
  },
  {
    id: 'orion',
    name: 'Órion',
    ground: '#020d1a',
    neb: ['#0e5a86', '#2b2f86'],
    dark: true,
    colors: ['#ffffff', '#9fe3ff', '#c4ccff'],
    line: '#9fdcff',
    trail: 'rgba(2, 13, 26, 0.22)',
    confetti: ['#ffffff', '#8fdcff', '#9ff5d8', '#c7b6ff', '#5aa9ff'],
  },
  {
    id: 'lua',
    name: 'Luar',
    ground: '#e6e5f4',
    neb: ['#c9bff2', '#b9d6f4'],
    dark: false,
    colors: ['#14183d', '#4b3fb8', '#245a9e'],
    line: '#14183d',
    linkAlpha: 0.55,
    trail: 'rgba(230, 229, 244, 0.25)',
    confetti: ['#4b3fb8', '#14183d', '#c2367a', '#245a9e', '#2f8f7a'],
  },
]

/* As medidas do laboratório. */
export const AMOUNT = { min: 1, max: 20, start: 13 }
export const SPEED = { min: 0, max: 20, start: 8 }

export const AMOUNT_WORDS = ['poucas estrelas', 'algumas', 'um céu cheio', 'uma galáxia', 'um aglomerado']
export const SPEED_WORDS = ['parado', 'lento', 'calmo', 'rápido', 'velocidade da luz']

/* As peças que começam desligadas: com um céu denso, linhas e caudas
   embaralham. O leitor liga para ver. */
export const OFF_AT_START = ['ligacoes', 'rastro']

/* As seis peças. Cada uma liga e desliga no céu da página e no nome. */
export const PIECES = [
  {
    id: 'vida',
    name: 'Cintilação',
    does: 'Cada estrela pulsa no seu ritmo, apaga e renasce em outro lugar. O céu se renova sem ninguém perceber.',
    off: 'Sem cintilar, as mesmas estrelas ficam acesas iguais para sempre. O céu vira um papel pintado.',
  },
  {
    id: 'profundidade',
    name: 'Profundidade',
    does: 'Muitas estrelas miúdas e fracas, poucas grandes e fortes. O olho lê umas perto e outras a anos-luz.',
    off: 'Todas do mesmo tamanho e no mesmo ritmo: a cena vira um papel de parede chapado.',
  },
  {
    id: 'brilho',
    name: 'Brilho',
    does: 'Um halo em volta de cada ponto, e os halos somam luz onde se cruzam. É o que faz um ponto virar estrela.',
    off: 'Sem halo, cada partícula é só um ponto. Fica mais limpo e mais leve de desenhar.',
  },
  {
    id: 'ligacoes',
    name: 'Ligações',
    does: 'Linhas finas entre as vizinhas, mais fortes quanto mais perto. Viram constelações, o fundo mais copiado da web.',
    off: 'Sem linhas, cada estrela vive sozinha. Lê-se céu, não rede. Começa desligada porque, com tantas estrelas, a rede embaralha.',
  },
  {
    id: 'rastro',
    name: 'Rastro',
    does: 'Cada quadro apaga só um pouco do anterior, e o movimento deixa uma cauda. Ligue com a Dobra espacial.',
    off: 'Sem rastro, os pontos andam secos, sem cauda. Fica mais nítido. Começa desligado para o céu parecer limpo.',
  },
  {
    id: 'reacao',
    name: 'Reação ao toque',
    does: 'Passe o mouse ou o dedo: as estrelas fogem e depois voltam. Inclusive as do nome lá no alto.',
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
    how: 'O lugar clássico: um céu de estrelas atrás do título. Funciona se ficar discreto e parar quando a pessoa rola.',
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
    here: 'Escolha a Galáxia no laboratório para ver.',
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
    text: 'é o que esta página baixa, a maior parte em letras. O motor de partículas, feito à mão, é só 13 kB disso. Bibliotecas prontas somam de dezenas a centenas de kB.',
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
