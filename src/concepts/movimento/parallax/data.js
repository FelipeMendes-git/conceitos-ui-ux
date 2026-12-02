/*
 * Textos da tela de Parallax.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Nielsen Norman Group, "Parallax Scrolling: Attention-Getting But Not
 *   Without Problems" (nngroup.com/articles/parallax-usability): mesmo
 *   contido, o efeito ainda dá trabalho para controlar, deixa a página mais
 *   lenta e muitas vezes passa despercebido.
 * - One Page Love, "Nike Better World" (onepagelove.com/nike-better-world):
 *   janeiro de 2011, o primeiro uso de massa do efeito numa landing page.
 *   Smashing Magazine, julho de 2011, "Behind the scenes of Nike Better
 *   World". Webby Awards 2011: homenageado, agência Wieden+Kennedy.
 * - Creative Bloq, "Parallax scrolling websites": o site do jogo Firewatch
 *   (estúdio Campo Santo) com seis camadas de paisagem na abertura; as
 *   reconstruções no CodePen e no Medium mostram as camadas em arquivos
 *   separados, cada uma com sua velocidade.
 * - Rach Smith, "10 years ago we were at peak parallax" (rachsmith.com):
 *   o auge do efeito por volta de 2012.
 * - Speckyboy, tendências de 2025: o efeito segue vivo, só não exagerado.
 * - WebKit, notas do Safari 26 e guia de animações guiadas pela rolagem;
 *   web.dev, novidades de outubro de 2026: Chrome 115, Safari 26 e
 *   Firefox 159 fazem animação amarrada à rolagem sem programa extra.
 * - Apple Developer Forums e WebKit Bugzilla 234779 e 275247: no iPhone e no
 *   iPad, o fundo "fixo" (o truque antigo de parallax) rola junto com a
 *   página, por decisão do WebKit, para a rolagem não redesenhar a tela.
 * - WebKit, "Responsive design for motion" (2017): velocidades e direções
 *   diferentes na mesma tela estão entre os gatilhos de tontura para quem
 *   tem sensibilidade vestibular.
 */

/* As três doses do laboratório. "k" multiplica a diferença de velocidade
   entre as camadas: 0 deixa tudo andar junto, como numa página comum. */
export const LEVELS = [
  {
    id: 'plano',
    name: 'Plano',
    k: 0,
    says: 'Tudo anda junto com a rolagem, como numa página comum.',
  },
  {
    id: 'sutil',
    name: 'Sutil',
    k: 0.6,
    says: 'O fundo atrasa um pouco. É a dose dos sites de hoje.',
  },
  {
    id: 'exagerado',
    name: 'Exagerado',
    k: 1.4,
    says: 'O fundo quase para e a frente dispara. A dose de 2012.',
  },
]

export function findLevel(id) {
  return LEVELS.find((l) => l.id === id) ?? LEVELS[1]
}

/* As camadas desta página, de trás para a frente. "depth" é a fração da
   rolagem que a camada anda na dose desenhada (Sutil multiplica a diferença
   por 0,6; Exagerado, por 1,4). */
export const LAYERS = [
  {
    id: 'fundo',
    name: 'Fundo',
    depth: 0.2,
    color: 'l2',
    text: 'Anda bem menos que a rolagem e é a cor mais clara. Aqui: as faixas mais distantes da abertura e os números grandes atrás dos títulos.',
  },
  {
    id: 'meio',
    name: 'Meio',
    depth: 0.6,
    color: 'l3',
    text: 'Fica entre os dois. Aqui: as faixas do meio da abertura e as cópias do título que ficam para trás.',
  },
  {
    id: 'frente',
    name: 'Frente',
    depth: 1,
    color: 'l4',
    text: 'Anda junto com a rolagem, sempre. É onde ficam o texto e os botões: ler não pode depender do efeito.',
  },
  {
    id: 'primeiro-plano',
    name: 'Primeiro plano',
    depth: 1.25,
    color: 'l5',
    text: 'Corre mais que a rolagem e passa por cima do resto. Uma peça só, e pouca. Aqui: a faixa que cobre a abertura.',
  },
]

/* Onde o efeito entra num site. "dose" é o número de camadas que cabem:
   3, 2 ou 0. */
export const SITE_PARTS = [
  {
    id: 'abertura',
    name: 'Abertura',
    dose: 3,
    how: 'O lugar clássico. Fundo, meio e frente dão a primeira impressão e somem depois de uma tela.',
    here: 'As faixas e o título em quatro cópias.',
  },
  {
    id: 'passagem',
    name: 'Passagem entre seções',
    dose: 2,
    how: 'Uma imagem que atrasa um pouco marca a troca de assunto, como um corte no cinema.',
    here: 'O número grande atrás de cada título.',
  },
  {
    id: 'vitrine',
    name: 'Foto de produto em destaque',
    dose: 2,
    how: 'O produto na frente, o cenário atrás, andando mais devagar. O produto fica parado em relação ao texto.',
    here: 'Não há: esta página não vende nada.',
  },
  {
    id: 'texto',
    name: 'Texto corrido',
    dose: 0,
    how: 'Texto que anda em outra velocidade é texto que foge do olho. Fica sempre na frente.',
    here: 'Todo parágrafo anda junto com a rolagem.',
  },
  {
    id: 'compra',
    name: 'Preço, formulário e compra',
    dose: 0,
    how: 'Na hora de decidir, nada se mexe sozinho. Camada aqui só atrasa e distrai.',
    here: 'O seletor do canto não tem camadas.',
  },
]

export const DOSE_NAMES = { 3: 'Três camadas', 2: 'Duas camadas', 0: 'Sem camadas' }

/* No mundo real: três momentos do efeito na web. */
export const CASES = [
  {
    year: '2011',
    name: 'Nike Better World',
    text: 'Uma página só, contada em camadas, feita pela agência Wieden+Kennedy. Foi o primeiro uso de massa numa landing page e ganhou menção no prêmio Webby.',
  },
  {
    year: 'Referência',
    name: 'Firewatch',
    text: 'O site do jogo abre com seis camadas de paisagem, cada uma numa velocidade. Virou a referência mais copiada do efeito.',
  },
  {
    year: '2026',
    name: 'Os três grandes navegadores',
    text: 'Chrome, Safari e Firefox passam a amarrar o movimento à rolagem sozinhos, sem programa extra. O efeito fica mais leve e mais fácil de desligar.',
  },
]

/* O que comunica: três tons e as marcas que combinam com cada um. */
export const TONES = [
  { name: 'Lugar', text: 'A página vira um espaço onde se entra. Turismo, hotel, jogo, imóvel.' },
  { name: 'Cuidado', text: 'Camada desenhada à mão parece feita com tempo. Estúdio, portfólio, marca artesanal.' },
  { name: 'Espetáculo', text: 'Lançamento, campanha, evento. Bom para uma visita, cansa na décima.' },
]

export const FIT = {
  ecommerce: {
    verdict: 'warn',
    why: 'Na vitrine de um lançamento, sim. Na lista de produtos, no carrinho e no pagamento, nunca.',
  },
  landing: {
    verdict: 'ok',
    why: 'A abertura é o lugar dele. Duas ou três camadas, e o texto e o botão parados.',
  },
  dashboard: {
    verdict: 'avoid',
    why: 'Quem trabalha precisa que as coisas fiquem onde estão. Profundidade aqui é ruído.',
  },
  app: {
    verdict: 'warn',
    why: 'Tela pequena e dedo rápido: só nas boas-vindas, e leve. Pede mais bateria.',
  },
  blog: {
    verdict: 'warn',
    why: 'Em reportagem especial, na abertura de cada capítulo. Dentro do texto, não.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Dá o tom de cuidado. Use na moldura, e deixe o trabalho parado para ser visto.',
  },
}

export const COSTS = [
  {
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o que esta página pesa, com as camadas desenhadas e sem fotos. Com fotos, cada camada é uma imagem a mais para baixar.',
  },
  {
    term: 'Leitura',
    figure: '3 problemas',
    text: 'apontados pelo Nielsen Norman Group: difícil de controlar, mais lento para carregar e, muitas vezes, nem percebido.',
  },
  {
    term: 'Enjoo',
    figure: 'Tontura',
    text: 'camadas em velocidades diferentes estão entre os gatilhos de quem tem sensibilidade. Quem pede menos movimento recebe esta página plana.',
  },
  {
    term: 'Celular',
    figure: 'iPhone',
    text: 'ignora o truque mais antigo, o fundo fixo, e mostra a imagem rolando junto. Desde 2026 há um caminho que funciona em todos.',
  },
  {
    term: 'Validade',
    figure: '2012',
    text: 'foi o auge. Página inteira em camadas parece daquela época; uma abertura sutil continua atual.',
  },
]

export const RELATED = [
  {
    to: '/movimento/animacoes-de-rolagem',
    title: 'Animações de rolagem',
    text: 'Tudo o que a rolagem pode disparar, além das camadas.',
  },
  {
    to: '/efeitos/camera-na-rolagem',
    title: 'Câmera guiada pela rolagem',
    text: 'Profundidade de verdade, com uma câmera andando num espaço.',
  },
  {
    to: '/movimento/principios-de-animacao',
    title: 'Princípios de animação',
    text: 'Para que serve cada movimento numa interface.',
  },
]
