/*
 * Textos e escolhas da tela "Imagens que se distorcem".
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Repositório do hover-effect, de Robin Delaporte (github.com/robin-dela/
 *   hover-effect), criado em março de 2018 e lançado na Codrops ("WebGL
 *   Distortion Hover Effects", 10/04/2018): a troca entre duas fotos que
 *   derretem uma na outra ao passar o mouse.
 * - Repositório do curtains.js, de Martin Laxenaire (github.com/
 *   martinlaxenaire/curtainsjs, abril de 2018): transforma as imagens comuns
 *   de uma página em superfícies desenhadas pela placa de vídeo, a mesma
 *   ideia desta tela.
 * - Codrops, "How to Create Motion Hover Effects with Image Distortions
 *   using Three.js" (2019): separação de cores, rastro e estiramento.
 * - Codrops, "Magnetic Commerce: Building the Dash Creative Website"
 *   (21/07/2026): distorção que segue o cursor numa loja.
 * - Loja do Framer: componentes prontos "Bulge Distortion", "Chromatic
 *   Hover", "Liquid Image Effect", "Image Warp" e "Grid Distortion".
 * - Galeria de inspiração do Awwwards: categorias "distortion effect on
 *   scroll", "skew distortion effect on scroll" e "image warp when
 *   scrolling".
 *
 * As fotos são do programa Landsat (USGS e NASA), em domínio público; a
 * origem de cada uma está na spec da tela.
 */
import akpatok from './images/ilha-akpatok.jpg'
import broadSound from './images/baia-broad-sound.jpg'
import lena from './images/delta-do-lena.jpg'
import malaspina from './images/geleira-malaspina.jpg'
import sahara from './images/olho-do-saara.jpg'
import yukon from './images/delta-do-yukon.jpg'

/* As seis fotos da página. "where" é o lugar e as coordenadas, a legenda que
   as agências de foto usam. */
export const PHOTOS = {
  malaspina: {
    src: malaspina,
    alt: 'A geleira Malaspina vista de satélite: um leque de gelo azul-claro com faixas vermelhas de vegetação em volta.',
    place: 'Geleira Malaspina, Alasca',
    where: '59,9° N · 140,5° O',
  },
  lena: {
    src: lena,
    alt: 'O delta do rio Lena visto de satélite: centenas de canais azuis abrindo em leque sobre terra verde e amarela.',
    place: 'Delta do rio Lena, Rússia',
    where: '72,8° N · 126,0° L',
  },
  yukon: {
    src: yukon,
    alt: 'O delta do rio Yukon visto de satélite: terra rosa e amarela recortada por rios, cercada de mar azul-escuro.',
    place: 'Delta do rio Yukon, Alasca',
    where: '62,8° N · 164,5° O',
  },
  sahara: {
    src: sahara,
    alt: 'A estrutura de Richat vista de satélite: anéis concêntricos azuis e marrons no meio da areia amarela do deserto.',
    place: 'Olho do Saara, Mauritânia',
    where: '21,1° N · 11,4° O',
  },
  akpatok: {
    src: akpatok,
    alt: 'A ilha Akpatok vista de satélite: um bloco branco de rocha cercado de gelo marinho azul partido em placas.',
    place: 'Ilha Akpatok, Canadá',
    where: '60,4° N · 68,1° O',
  },
  broadSound: {
    src: broadSound,
    alt: 'A baía de Broad Sound vista de satélite: água verde-turquesa com redemoinhos de sedimento entre a costa e as ilhas.',
    place: 'Baía de Broad Sound, Austrália',
    where: '22,2° S · 149,8° L',
  },
}

/* A ordem em que a foto da abertura troca. */
export const HERO_SEQUENCE = ['malaspina', 'sahara', 'lena', 'broadSound', 'yukon', 'akpatok']

/* Os cinco efeitos. Cada um tem uma foto na seção "Os cinco efeitos" e veste
   a página inteira quando escolhido. */
export const EFFECTS = [
  {
    id: 'liquido',
    name: 'Líquido',
    caption: 'ondula onde o mouse passa',
    photo: 'lena',
    does: 'A foto vira água: ondas em círculo saem do mouse e a superfície corre devagar mesmo parada.',
    where: 'Galerias de agência e portfólio. Diz “passe aqui, isto é clicável”.',
  },
  {
    id: 'lente',
    name: 'Lente',
    caption: 'incha como uma lupa',
    photo: 'yukon',
    does: 'O que está sob o mouse cresce, como debaixo de uma gota ou de uma lupa. O resto fica no lugar.',
    where: 'Vitrines de produto e de projeto. Aproxima sem abrir outra página.',
  },
  {
    id: 'rolagem',
    name: 'Rolagem',
    caption: 'entorta com a velocidade',
    photo: 'sahara',
    does: 'Role rápido: a foto se curva no sentido do movimento e volta quando a página para.',
    where: 'Listas longas de projetos. Dá peso e inércia à rolagem.',
  },
  {
    id: 'cores',
    name: 'Cores',
    caption: 'separa vermelho, verde e azul',
    photo: 'akpatok',
    does: 'As três cores de que a tela é feita se descolam no rumo do mouse, como num vídeo com defeito.',
    where: 'Marcas de música, games e tecnologia. Passa energia e um toque digital.',
  },
  {
    id: 'mosaico',
    name: 'Mosaico',
    caption: 'vira quadradinhos',
    photo: 'broadSound',
    does: 'Perto do mouse, a foto se desfaz em quadrados cada vez maiores, como se perdesse a resolução.',
    where: 'Entradas de foto e marcas que brincam com o digital e o retrô.',
  },
]

/* A força do efeito, de 0 a 100. */
export const STRENGTH = { min: 0, max: 100, start: 55 }
export const STRENGTH_WORDS = ['Quase nada', 'Sutil', 'Na medida', 'Forte', 'Exagerada']

/* ---------- Num site de verdade ----------
   "fit": 'entra', 'cuidado' ou 'fora'. "here" diz onde a parte está nesta
   página. */
export const FIT_WORDS = { entra: 'Entra', cuidado: 'Com cuidado', fora: 'Fica de fora' }

export const SITE_PIECES = [
  {
    id: 'galeria',
    name: 'Galeria de projetos',
    fit: 'entra',
    how: 'A foto mexe quando o mouse passa e avisa que leva a algum lugar. É o uso mais comum.',
    here: 'Todas as fotos desta página.',
  },
  {
    id: 'troca',
    name: 'Troca entre fotos',
    fit: 'entra',
    how: 'Uma foto derrete na outra em vez de cortar seco. Serve para passar de um projeto ao seguinte.',
    here: 'O botão “Trocar a foto”, na abertura.',
  },
  {
    id: 'rolagem',
    name: 'Rolagem de galeria',
    fit: 'cuidado',
    how: 'As fotos entortam com a velocidade e voltam ao parar. Na dose forte, enjoa.',
    here: 'Escolha Rolagem e role a página depressa.',
  },
  {
    id: 'produto',
    name: 'Foto do produto',
    fit: 'cuidado',
    how: 'Quem compra quer ver o produto como ele é. Um toque na vitrine, nunca na foto que decide a compra.',
    here: 'Ponha a força em Sutil: é a dose de uma loja.',
  },
  {
    id: 'informacao',
    name: 'Imagem que informa',
    fit: 'fora',
    how: 'Gráfico, mapa, tabela, preço ou texto dentro da foto. Distorcer apaga o que precisava ser lido.',
    here: 'Nenhum texto desta página está dentro de uma foto.',
  },
  {
    id: 'celular',
    name: 'No celular',
    fit: 'cuidado',
    how: 'Sem mouse, o efeito vem do dedo e da rolagem. Se depender só de passar o mouse, ninguém vê.',
    here: 'Toque numa foto e arraste o dedo.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Criação, tecnologia e cuidado com o detalhe. “Aqui a imagem é viva, e quem fez isto domina o ofício.”',
  combina:
    'Agências, estúdios, fotógrafos, moda, música, arquitetura, lançamentos e marcas que vendem criatividade.',
  naoCombina:
    'Bancos, saúde, governo e lojas em que a foto é a prova do produto. Ali, imagem que se mexe parece truque.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'ok',
    why: 'É a casa do efeito. Para quem vende criação, a foto que reage já é amostra do trabalho.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Uma foto de abertura que reage ao mouse prende os primeiros segundos. Uma só, não todas.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'warn',
    why: 'Na capa de uma reportagem especial, sim. No meio do texto, a foto que se mexe atrapalha a leitura.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'warn',
    why: 'Na vitrine de uma marca de moda, funciona. Na página do produto, a foto precisa ficar fiel.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'warn',
    why: 'Sem mouse, sobra o toque e a rolagem. E cada foto viva gasta bateria.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'avoid',
    why: 'Imagens ali são gráficos e dados. Distorcer informação é o contrário do que o sistema promete.',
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
    text: 'é o que esta página baixa. Quase 80% são as seis fotos; o efeito em si, escrito à mão, tem 15 kB.',
  },
  {
    id: 'placa',
    term: 'Placa de vídeo e bateria',
    figureKey: 'live',
    text: 'Só a foto que está na janela trabalha; aqui embaixo, nenhuma. Perto de uma foto, ela é redesenhada pixel por pixel, a cada quadro.',
  },
  {
    id: 'producao',
    term: 'Produção',
    figure: 'Pronto ou à mão',
    text: 'Construtores como o Framer vendem o efeito pronto, sem programar. Sob medida, pede um especialista.',
  },
  {
    id: 'menos',
    term: 'Quem prefere menos movimento',
    figure: 'Parada',
    text: 'é como esta página começa para quem pediu isso no aparelho. A foto fica intacta; nada ondula.',
    stillButton: true,
  },
]

/* ---------- No mundo real ---------- */
export const ORIGIN =
  'A distorção vem dos efeitos de pós-produção do cinema e dos videoclipes. Na web, ficou possível quando o navegador passou a usar a placa de vídeo para desenhar.'

export const WORLD = [
  {
    name: 'hover-effect, 2018',
    text: 'Robin Delaporte publicou na Codrops a troca em que uma foto derrete na outra ao passar o mouse. Virou o modelo copiado por estúdios do mundo todo.',
  },
  {
    name: 'curtains.js, 2018',
    text: 'Martin Laxenaire criou a peça que transforma as imagens comuns de uma página em superfícies que a placa de vídeo desenha. É o que esta página faz.',
  },
  {
    name: 'Loja do Framer',
    text: 'Lente, separação de cores, efeito líquido e grade que entorta viraram componentes prontos: quem monta o site arrasta e ajusta, sem código.',
  },
  {
    name: 'Awwwards',
    text: 'A vitrine dos sites premiados tem categorias só para foto que entorta na rolagem. Ali o efeito é quase obrigatório em portfólio de agência.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é 3D.',
    text: 'A foto continua plana. O que muda é de onde cada pixel busca a cor. A profundidade de verdade é outro assunto.',
  },
  {
    term: 'Não é filtro de foto.',
    text: 'O arquivo da imagem não muda. Pare o movimento e a foto volta inteira, pixel por pixel.',
  },
  {
    term: 'Não é parallax.',
    text: 'O parallax move a foto inteira em outra velocidade. Aqui a moldura fica parada e o que se mexe é o que está dentro dela.',
  },
  {
    term: 'Não é vídeo.',
    text: 'Um vídeo se repete igual e pesa megabytes. A distorção é calculada na hora e responde a quem está olhando.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'efeitos/shaders', why: 'A técnica que redesenha cada pixel, usada aqui nas fotos.' },
  { to: 'efeitos/cursor', why: 'Outros efeitos que seguem o mouse.' },
  { to: 'efeitos/3d-na-web', why: 'Quando a imagem ganha volume de verdade.' },
  { to: 'movimento/parallax', why: 'Fotos que andam em velocidades diferentes.' },
  { to: 'movimento/transicoes-entre-paginas', why: 'A troca derretida, entre uma página e outra.' },
]
