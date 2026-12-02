/*
 * Textos e escolhas da tela de Shaders e texturas vivas.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Bramus, "How to create the Stripe Website Gradient Effect" (2021): o
 *   gradiente vivo da página inicial da Stripe é um shader, desenhado por um
 *   código próprio e mínimo, com as cores passadas a ele de fora.
 * - Paper Shaders (shaders.paper.design e o repositório paper-design/shaders):
 *   biblioteca aberta de texturas vivas para a web, com plugin para o Framer.
 * - Codrops, "WebGL for Designers" (2026-03-04), e Abduzeedo sobre o Unicorn
 *   Studio: ferramenta visual de efeitos por camadas; o código que roda no
 *   site tem cerca de 29 kB e pausa quando sai da tela.
 * - web.dev, "WebGPU is now supported in major browsers" (2025-11-25).
 * - Wikipedia, Shadertoy: no ar desde fevereiro de 2013, criado por Íñigo
 *   Quílez e Pol Jeremias.
 */

/* As matérias do laboratório. Cada uma é uma regra de cor diferente sobre o
   mesmo cálculo, e veste a página inteira (theme.css, data-sh-matter). O
   número "id" é o que o shader recebe. "swatch" é só o desenho do botão. */
export const MATTERS = [
  {
    id: 'seda',
    gl: 0,
    name: 'Seda',
    caption: 'dobras de tecido com brilho',
    swatch: 'linear-gradient(135deg, #f6eee4 10%, #e8775c 45%, #3b1d3a 80%)',
  },
  {
    id: 'marmore',
    gl: 1,
    name: 'Mármore',
    caption: 'veios escuros em pedra clara',
    swatch:
      'linear-gradient(115deg, #eef0eb 30%, #1f3a33 33%, #eef0eb 36%, #d3ddd7 60%, #1f3a33 62%, #eef0eb 65%)',
  },
  {
    id: 'holografico',
    gl: 2,
    name: 'Holográfico',
    caption: 'película que muda de cor',
    swatch: 'linear-gradient(120deg, #f3c6e6, #c6dcff 35%, #c9f3df 60%, #fff0bf 85%)',
  },
  {
    id: 'magma',
    gl: 3,
    name: 'Magma',
    caption: 'rocha quente, no escuro',
    swatch: 'radial-gradient(circle at 40% 60%, #ffd08a 0, #f2641c 22%, #6e0d0a 50%, #140608 75%)',
  },
]

/* As medidas do laboratório. */
export const SCALE = { min: 1, max: 20, start: 12 }
export const SPEED = { min: 0, max: 20, start: 7 }

export const SCALE_WORDS = ['fina', 'miúda', 'média', 'larga', 'ampla']
export const SPEED_WORDS = ['parada', 'lenta', 'calma', 'viva', 'rápida']

/* As seis peças. Cada uma liga e desliga no fundo da página inteira. */
export const PIECES = [
  {
    id: 'ruido',
    name: 'Ruído',
    does: 'Uma aleatoriedade suave, que nunca se repete. É dela que vem o jeito de coisa natural.',
    off: 'Sem ruído, sobra uma onda reta e previsível. A página vira um degradê comum.',
  },
  {
    id: 'deformacao',
    name: 'Deformação',
    does: 'O ruído torcido por outro ruído. É o que faz as dobras, os redemoinhos e o líquido.',
    off: 'Sem deformação, as manchas ficam redondas e moles. Parece nuvem, não tecido.',
  },
  {
    id: 'luz',
    name: 'Luz',
    does: 'O shader calcula a inclinação de cada ponto e acende o lado virado para a luz. Nasce o relevo.',
    off: 'Sem luz, a mesma textura fica chapada, como papel impresso.',
  },
  {
    id: 'paleta',
    name: 'Paleta',
    does: 'O shader só calcula números, de zero a um. A paleta é a regra que transforma cada número em cor.',
    off: 'Sem paleta, aparece o que o shader calcula de verdade: cinza, do preto ao branco.',
  },
  {
    id: 'grao',
    name: 'Grão',
    does: 'Um chuvisco fino por cima de tudo. Tira o ar de plástico e esconde os degraus entre as cores.',
    off: 'Sem grão, a textura fica lisa demais. Repare nas áreas escuras.',
  },
  {
    id: 'toque',
    name: 'Reação ao toque',
    does: 'Passe o mouse ou o dedo: a textura se afasta e acende onde você passa.',
    off: 'Sem reação, a textura é só para olhar. Bonita, mas não percebe você.',
  },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'primeira',
    name: 'Primeira tela',
    dose: 'cheia',
    how: 'O lugar clássico: uma textura viva atrás da chamada principal. É ela que fica na memória.',
    here: 'O fundo da janela inteira, atrás do menu também.',
  },
  {
    id: 'titulo',
    name: 'Título e marca',
    dose: 'cheia',
    how: 'A textura por dentro das letras. Um nome que respira, sem vídeo e sem imagem pesada.',
    here: 'O "Shaders" lá no alto, pintado por dentro.',
  },
  {
    id: 'transicao',
    name: 'Passagem entre estados',
    dose: 'meia',
    how: 'Uma coisa se dissolve na outra por um padrão, em vez de só sumir. Rende em troca de tema e de tela.',
    here: 'Troque a matéria no laboratório e olhe a passagem.',
  },
  {
    id: 'vaos',
    name: 'Vãos e faixas',
    dose: 'meia',
    how: 'Em vez de cobrir tudo, a textura aparece entre os blocos, como pelas frestas.',
    here: 'Os espaços entre os blocos e os visores das peças.',
  },
  {
    id: 'texto',
    name: 'Atrás de texto longo',
    dose: 'sem',
    how: 'Ler com o fundo se mexendo cansa. O texto pede papel liso entre ele e a textura.',
    here: 'Todo bloco de texto desta página fica em papel opaco.',
  },
  {
    id: 'formulario',
    name: 'Formulários e pagamento',
    dose: 'sem',
    how: 'Na hora de digitar, nada se mexe em volta. E a bateria fica para a tarefa.',
    here: 'Os controles do laboratório ficam em papel, sem nada passando por baixo.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Tecnologia, sofisticação e “isto foi feito sob medida para nós”.',
  combina:
    'Tecnologia, fintech, inteligência artificial, música, moda, estúdios criativos e lançamentos.',
  naoCombina:
    'Governo, saúde, bancos na hora da transferência e ferramentas de trabalho. Ali, movimento parece descuido.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Uma primeira tela que nenhum concorrente tem igual, por poucos kB.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'ok',
    why: 'Para quem vende criação digital, o shader já é a amostra do trabalho.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'warn',
    why: 'Numa faixa de campanha, sim. Atrás da vitrine, rouba o olhar do produto.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'warn',
    why: 'Um detalhe curto, sim. Uma textura rodando o tempo todo esquenta o aparelho.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'avoid',
    why: 'Horas de trabalho com algo se mexendo atrás cansam. Só no login e na página de venda.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'avoid',
    why: 'Texto longo pede fundo parado. No máximo, na capa.',
  },
]

/* ---------- Quanto custa ----------
   "weight" é o peso desta página (PAGE_WEIGHT, em index.jsx); "pixels"
   mostra o que a placa de vídeo está fazendo agora. */
export const COSTS = [
  {
    id: 'peso',
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o que esta página baixa, quase tudo letra. O programa que pinta o fundo inteiro cabe em poucos kB.',
  },
  {
    id: 'placa',
    term: 'Placa de vídeo e bateria',
    figureKey: 'pixels',
    text: 'pixels pintados por segundo agora, neste aparelho. Se ele não acompanha, a página baixa a nitidez sozinha.',
  },
  {
    id: 'producao',
    term: 'Produção',
    figure: 'Alto',
    text: 'para o sob medida: escrever um shader do zero é trabalho de especialista. Ferramentas visuais baratearam o simples.',
  },
  {
    id: 'menos',
    term: 'Quem prefere menos movimento',
    figure: 'Parada',
    text: 'é como a textura começa para quem pediu isso no aparelho. Continua bonita, só não anda.',
    stillButton: true,
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Shadertoy',
    text: 'No ar desde 2013, criado por Íñigo Quílez e Pol Jeremias. É a vitrine onde quase toda textura viva da web nasce ou se inspira.',
  },
  {
    name: 'Stripe',
    text: 'O degradê líquido da página inicial virou referência de site de tecnologia e foi copiado por anos.',
  },
  {
    name: 'Paper',
    text: 'Biblioteca aberta de texturas vivas, de 2025, que também roda dentro do Framer sem uma linha escrita.',
  },
  {
    name: 'Unicorn Studio',
    text: 'Monta efeitos em camadas, como num editor de imagem, e entrega cerca de 29 kB que param fora da tela.',
  },
]

/* Em uma linha. */
export const ORIGIN =
  'Os shaders vieram dos jogos e do cinema. Chegaram aos sites em 2011, quando o navegador ganhou acesso à placa de vídeo.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é vídeo.',
    text: 'Nada foi gravado. Cada quadro é calculado na hora, nunca se repete e reage a quem olha.',
  },
  {
    term: 'Não é partícula.',
    text: 'Não há pontos contados andando. Cada pixel da tela faz a própria conta, todos ao mesmo tempo.',
  },
  {
    term: 'Não é o degradê comum.',
    text: 'Aquele vai em linha reta entre duas ou três cores. Desligue o Ruído lá em cima e veja a diferença.',
  },
  {
    term: 'Não é 3D.',
    text: 'Todo 3D usa shaders, mas um shader não precisa de 3D. Esta página é plana; o relevo é só luz.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'efeitos/particulas', why: 'A outra forma de encher uma tela de vida.' },
  { to: 'efeitos/3d-na-web', why: 'Quando os shaders pintam objetos com volume.' },
  { to: 'efeitos/imagens-que-distorcem', why: 'Shaders aplicados a fotos.' },
  { to: 'estilos/aurora-e-gradientes', why: 'Manchas de cor sem cálculo ao vivo.' },
]
