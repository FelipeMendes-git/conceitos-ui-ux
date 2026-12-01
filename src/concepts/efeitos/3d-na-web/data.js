/*
 * Textos e escolhas da tela 3D na web.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Three.js (threejs.org e github.com/mrdoob/three.js): a biblioteca de 3D
 *   mais usada na web, criada por Ricardo Cabello em 2010.
 * - Bruno Simon, estudo de caso do portfólio (medium.com/@bruno_simon) e
 *   Awwwards, Site do Mês de novembro de 2019: o portfólio em que se dirige
 *   um carrinho por uma cena 3D.
 * - Shopify, ajuda e blog sobre modelos 3D na galeria do produto
 *   (help.shopify.com, shopify.com/blog/3D-ecommerce).
 * - web.dev, "WebGPU is now supported in major browsers" (2025).
 * - Spline (spline.design): ferramenta para montar cenas 3D para sites sem
 *   programar.
 *
 * A letra do título em 3D é a Unbounded (licença SIL Open Font), convertida
 * em contornos só para as letras de "3D na web" (parts/unbounded-3d.json).
 */

/* Os materiais do título e das formas. */
export const MATERIALS = [
  { id: 'fosco', name: 'Fosco', caption: 'como gesso ou papel' },
  { id: 'brilhante', name: 'Brilhante', caption: 'plástico envernizado' },
  { id: 'metal', name: 'Metal', caption: 'reflete o que está em volta' },
  { id: 'vidro', name: 'Vidro', caption: 'deixa ver através' },
]

/* As luzes. Cada uma veste a cena e a página inteira, menu incluído
   (theme.css). "key" é a luz principal; "rim", a luz de contorno, por trás;
   "sky" e "floor", a luz que vem do céu e a que sobe do chão. "title" é a
   cor do título; "shapes", a das formas que flutuam. */
export const LIGHTS = [
  {
    id: 'estudio',
    name: 'Estúdio',
    caption: 'branca, de cima',
    key: { color: '#ffffff', intensity: 2.2, from: [-0.4, 0.6, 1.3] },
    rim: { color: '#9fc4ff', intensity: 1.2 },
    sky: '#ffffff',
    floor: '#c9c2b8',
    ambient: 0.55,
    shadow: 'rgb(90 50 30)',
    shadowOpacity: 0.22,
    title: '#f2471c',
    shapes: ['#2f5bff', '#ffc21a', '#ff5b35', '#1fb58f', '#ece6dc'],
  },
  {
    id: 'por-do-sol',
    name: 'Pôr do sol',
    caption: 'baixa e quente',
    key: { color: '#ffb36b', intensity: 2.8, from: [-1, 0.3, 1.2] },
    rim: { color: '#ff4f8b', intensity: 2.2 },
    sky: '#ffd2a8',
    floor: '#7a2f5a',
    ambient: 0.75,
    shadow: 'rgb(90 20 50)',
    shadowOpacity: 0.3,
    title: '#fff1df',
    shapes: ['#ff8a3d', '#ffd166', '#ff4f8b', '#8f5bff', '#fff1df'],
  },
  {
    id: 'noite',
    name: 'Noite',
    caption: 'neon azul e rosa',
    key: { color: '#7fd8ff', intensity: 2.2, from: [0.5, 0.5, 1.3] },
    rim: { color: '#ff3fb4', intensity: 4 },
    sky: '#3a4cff',
    floor: '#140a2e',
    ambient: 0.55,
    shadow: 'rgb(0 0 10)',
    shadowOpacity: 0.45,
    title: '#e9f4ff',
    shapes: ['#3fd0ff', '#ff3fb4', '#8f7bff', '#4dffc3', '#e9f4ff'],
  },
]

/* A profundidade do título: de quase chapado a um bloco fundo. */
export const DEPTH = { min: 0, max: 20, start: 8 }
export const DEPTH_WORDS = ['quase chapado', 'fino', 'encorpado', 'grosso', 'um bloco']

/* As seis peças de uma cena 3D. Cada uma liga e desliga na página inteira. */
export const PIECES = [
  {
    id: 'superficie',
    name: 'Superfície',
    does: 'Por baixo de toda peça 3D há uma malha de triângulos. A superfície é a pele que cobre essa malha.',
    off: 'Sem pele, sobra a malha: os triângulos que o aparelho desenha a cada quadro. Conte quantos são no laboratório.',
  },
  {
    id: 'luz',
    name: 'Luz',
    does: 'Uma luz principal de um lado e outra de contorno por trás. É a diferença de claro e escuro que o olho lê como volume.',
    off: 'Sem luz, cada face tem a mesma cor. O título vira um recorte chapado, como um adesivo.',
  },
  {
    id: 'sombra',
    name: 'Sombra',
    does: 'A sombra cai na parede atrás do título e diz a que distância ele está. Sem ela, nada parece apoiado em lugar nenhum.',
    off: 'Sem sombra, o título flutua sem referência. A página fica mais leve de desenhar.',
  },
  {
    id: 'reflexo',
    name: 'Reflexo',
    does: 'Um ambiente invisível em volta da cena, que as superfícies refletem. É o que faz metal parecer metal.',
    off: 'Sem ambiente para refletir, o metal fica escuro e o brilho some. Troque para Metal e compare.',
  },
  {
    id: 'perspectiva',
    name: 'Perspectiva',
    does: 'O que está longe fica menor, como no olho. As formas do fundo encolhem e as linhas fogem para um ponto.',
    off: 'Sem perspectiva, longe e perto têm o mesmo tamanho. É a vista das plantas de arquitetura e dos jogos isométricos.',
  },
  {
    id: 'toque',
    name: 'Reação ao toque',
    does: 'O título se inclina para o mouse, e arrastando você gira e vê o lado. É o que separa 3D de uma foto.',
    off: 'Sem reação, a cena só se mostra. Parece uma imagem, e cobra o preço de 3D.',
  },
]

/* ---------- Num site de verdade ----------
   "dose" é quanto 3D ao vivo cabe ali: 'cheia', 'meia' ou 'sem'. "here"
   diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'vitrine',
    name: 'Produto que gira',
    dose: 'cheia',
    how: 'A pessoa gira o tênis, a cadeira ou o relógio e vê o que a foto esconde. Sempre com fotos ao lado, para quem não carrega.',
    here: 'O título lá no alto. Arraste para o lado e veja a lateral das letras.',
  },
  {
    id: 'configurador',
    name: 'Configurador',
    dose: 'cheia',
    how: 'Trocar a cor do carro ou o tecido do sofá e ver na hora, de todos os ângulos. É onde o 3D mais ajuda a vender.',
    here: 'O laboratório: troque o material e a luz.',
  },
  {
    id: 'destaque',
    name: 'Peça de destaque na chegada',
    dose: 'meia',
    how: 'Um objeto que reage ao mouse na primeira tela. Marca presença se for um só, leve e sem atrasar o resto.',
    here: 'As formas que flutuam atrás de toda esta página.',
  },
  {
    id: 'ilustracao',
    name: 'Ícones e ilustrações',
    dose: 'sem',
    how: 'Se ninguém vai girar, o 3D não precisa rodar ao vivo. Uma imagem feita num programa 3D tem o mesmo volume e pesa muito menos.',
    here: 'Pare a cena: o que fica parece uma foto, e uma foto bastaria.',
  },
  {
    id: 'texto',
    name: 'Atrás de texto longo',
    dose: 'sem',
    how: 'Objetos se mexendo atrás do texto puxam o olho. Quem lê precisa de um fundo liso entre o texto e a cena.',
    here: 'Cada bloco desta página tem um painel por cima da cena.',
  },
  {
    id: 'formulario',
    name: 'Formulários e pagamento',
    dose: 'sem',
    how: 'Na hora de digitar, a placa de vídeo tem que descansar e nada pode se mexer. O 3D fica na página do produto.',
    here: 'Os controles do laboratório ficam num painel liso, sem nada passando por baixo.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Presença e tecnologia. “Pode pegar, girar e olhar de perto: isto é de verdade.”',
  combina:
    'Produtos físicos que se escolhem pelo formato, carros, móveis, tênis, games, tecnologia, arquitetura e estúdios de criação.',
  naoCombina:
    'Serviços sem nada para segurar na mão, conteúdo para ler com calma e marcas que vendem simplicidade e rapidez.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'ok',
    why: 'Na página do produto, como uma foto a mais que gira. A pessoa confere o objeto antes de comprar.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Uma peça marcante na chegada. Funciona se for uma só e carregar depois do texto e do botão.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'ok',
    why: 'Para quem trabalha com 3D ou criação digital, a cena é a própria amostra do trabalho.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'warn',
    why: 'Ver um objeto de todos os lados, sim. Uma cena ligada o tempo todo esquenta o aparelho e gasta bateria.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'avoid',
    why: 'Números ficam mais claros no plano. Gráfico em 3D distorce o tamanho das barras e engana quem lê.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'warn',
    why: 'Uma reportagem especial pode ter uma cena para explorar. Texto do dia a dia, não.',
  },
]

/* ---------- Quanto custa ----------
   "weight" é o peso desta página (PAGE_WEIGHT, em index.jsx); "work" mostra
   o que o aparelho está fazendo agora. */
export const COSTS = [
  {
    id: 'peso',
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o que esta página baixa. A biblioteca de 3D é mais de um terço disso, e só quem abre esta tela a baixa. Um modelo de produto soma de centenas de kB a alguns MB.',
  },
  {
    id: 'placa',
    term: 'Placa de vídeo e bateria',
    figureKey: 'work',
    text: 'triângulos por segundo é o que este aparelho desenha agora. Se ele não acompanha, a página baixa a nitidez sozinha.',
  },
  {
    id: 'producao',
    term: 'Produção',
    figure: 'Dias',
    text: 'de um artista 3D para um modelo de produto bem feito, mais o tempo para deixar o arquivo leve. Um título como este é mais rápido.',
  },
  {
    id: 'menos',
    term: 'Quem prefere menos movimento',
    figure: 'Parada',
    text: 'é como a cena começa para quem pediu isso no aparelho: o mesmo volume e a mesma luz, sem nada flutuando.',
    stillButton: true,
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Three.js',
    text: 'A biblioteca de Ricardo Cabello, de 2010, está por trás de boa parte do 3D da web. Esta página também é feita com ela.',
  },
  {
    name: 'Portfólio de Bruno Simon',
    text: 'Em vez de uma lista de trabalhos, um carrinho para dirigir por uma cena 3D. Foi Site do Mês no Awwwards em 2019.',
  },
  {
    name: 'Lojas Shopify',
    text: 'Qualquer loja pode pôr um modelo 3D na galeria do produto, ao lado das fotos, para o cliente girar.',
  },
  {
    name: 'Spline',
    text: 'Uma ferramenta em que designers montam cenas 3D para sites sem programar, como quem desenha num editor.',
  },
]

/* Em uma linha. */
export const ORIGIN =
  'O navegador ganhou acesso à placa de vídeo em 2011, com o WebGL. Em 2025 o WebGPU, mais novo e mais rápido, chegou aos principais navegadores.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é parallax.',
    text: 'Parallax são camadas planas andando em velocidades diferentes. Aqui há volume de verdade: gire o título e aparece o lado.',
  },
  {
    term: 'Não é vídeo nem foto.',
    text: 'Um vídeo de produto girando mostra os ângulos que alguém escolheu. No 3D, quem escolhe é quem está olhando.',
  },
  {
    term: 'Não é realidade aumentada.',
    text: 'A realidade aumentada usa o mesmo modelo, mas o põe na sua sala pela câmera do celular. É o passo seguinte.',
  },
  {
    term: 'Não é shader nem partículas.',
    text: 'Partículas são pontos soltos e shaders pintam pixel a pixel. Cada um tem sua tela. Aqui são objetos com forma e volume.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'efeitos/camera-na-rolagem', why: 'Quando a câmera desta cena anda com a rolagem.' },
  { to: 'efeitos/particulas', why: 'Milhares de pontos em vez de um objeto.' },
  { to: 'efeitos/shaders', why: 'Pintar a superfície pixel a pixel.' },
  { to: 'efeitos/fisica', why: 'Peso, mola e colisão na interface.' },
  { to: 'estilos/claymorphism', why: 'Volume de massinha, feito só com sombras planas.' },
  { to: 'estilos/esqueumorfismo', why: 'Imitar o objeto real, sem 3D de verdade.' },
]
