/*
 * O conteúdo da tela de Retrô e Y2K: os quatro passados que a página pode
 * vestir e as peças que mudam com eles. Os componentes só desenham; o texto
 * mora aqui.
 */

export const SABORES = [
  { id: '70', nome: 'Anos 70', curto: '70', jeito: 'aconchego', vestir: 'Vestir os anos 70', rever: 'Ver os anos 70 entrarem de novo', anuncio: 'Página vestida dos anos 70.' },
  { id: '80', nome: 'Anos 80', curto: '80', jeito: 'tela de tubo', vestir: 'Vestir os anos 80', rever: 'Ver os anos 80 entrarem de novo', anuncio: 'Página vestida dos anos 80.' },
  { id: '90', nome: 'Anos 90', curto: '90', jeito: 'sistema', vestir: 'Vestir os anos 90', rever: 'Ver os anos 90 entrarem de novo', anuncio: 'Página vestida dos anos 90.' },
  { id: 'y2k', nome: 'Y2K', curto: 'Y2K', jeito: 'cromo e plástico', vestir: 'Vestir o Y2K', rever: 'Ver o Y2K entrar de novo', anuncio: 'Página vestida do Y2K.' },
]

// A página chega vestida do passado que dá nome à tela.
export const CHEGADA = 'y2k'

export function sabor(id) {
  return SABORES.find((s) => s.id === id)
}

// O passado seguinte na lista, voltando ao primeiro depois do último.
export function proximo(id) {
  const i = SABORES.findIndex((s) => s.id === id)
  return SABORES[(i + 1) % SABORES.length].id
}

/*
 * As cores de cada passado, pelo papel que têm na página. O terceiro item é
 * a variável do theme.css que pinta a amostra: a cor mostrada é a que a
 * página está usando, não uma cópia.
 */
export const CORES = {
  70: [
    ['Fundo', 'mostarda', '--r-ground'],
    ['Leitura', 'chocolate', '--r-panel'],
    ['Texto', 'manteiga', '--r-text'],
    ['Destaque', 'tomate', '--r-accent'],
    ['Apoio', 'abacate', '--r-support'],
  ],
  80: [
    ['Fundo', 'azul de tela', '--r-ground'],
    ['Leitura', 'azul-noite', '--r-panel'],
    ['Texto', 'branco', '--r-text'],
    ['Destaque', 'verde-claro', '--r-accent'],
    ['Apoio', 'azul-claro', '--r-support'],
  ],
  90: [
    ['Fundo', 'lavanda', '--r-ground'],
    ['Leitura', 'branco', '--r-panel'],
    ['Texto', 'preto', '--r-text'],
    ['Destaque', 'azul de link', '--r-accent'],
    ['Apoio', 'platina', '--r-support'],
  ],
  y2k: [
    ['Fundo', 'azul-piscina', '--r-ground'],
    ['Leitura', 'branco', '--r-panel'],
    ['Texto', 'azul-marinho', '--r-text'],
    ['Destaque', 'verde-limão', '--r-accent'],
    ['Apoio', 'cromo', '--r-support'],
  ],
}

export const TEXTURA = {
  70: 'Grão de impressão, fraco, só no fundo.',
  80: 'Linhas de varredura, só nos títulos e nas molduras.',
  90: 'Padrão de pontos em duas cores, como os papéis de parede de sistema.',
  y2k: 'Reflexo de cromo e brilho duro de plástico.',
}

/*
 * As seis peças da pele. Cada uma tem uma legenda por passado e a regra que
 * não muda ("fica de hoje"). As legendas dos quatro passados ficam sempre na
 * página, uma sobre a outra, e só a do passado em vista aparece: assim o bloco
 * tem a mesma altura em qualquer passado e nada abaixo dele sai do lugar.
 */
export const PECAS = [
  {
    id: 'letra',
    titulo: 'Letra de título',
    legenda: {
      70: 'Gorda, inclinada e de pontas macias, no espírito da Cooper Black. Nos títulos grandes, ganha contornos em volta, como os letreiros pintados da época.',
      80: 'A letra de um terminal de vídeo dos anos 80, ampliada até os pixels aparecerem, com as linhas da tela por cima e um brilho que vaza. Nada disso é imagem.',
      90: 'Letra de pixel, como a dos menus de sistema. Desenhada num quadriculado, fica nítida em tamanho grande e borra em tamanho pequeno.',
      y2k: 'Gorda e arredondada. Nos títulos grandes, preenchida de cromo: céu em cima, chão embaixo e uma linha de horizonte no meio, como um metal polido.',
    },
    fica: 'o texto corrido, nesta letra que você está lendo, a mesma nos quatro passados.',
  },
  {
    id: 'cor',
    titulo: 'Cor e textura',
    legenda: {
      70: 'Mostarda, tomate, chocolate e abacate, com um grão de impressão por cima. O texto mora no chocolate, em manteiga.',
      80: 'A paleta do Commodore 64, mais apagada que o neon que se imagina. Na tela original o texto azul-claro mal se lia; aqui os títulos são claros.',
      90: 'Cinza-platina, preto e branco, com o azul do link e um papel de parede de pontos. A cor quase toda vem do sistema.',
      y2k: 'Plástico azul-piscina translúcido, cromo e um verde-limão de destaque. O brilho fica nos aros e nos títulos.',
    },
    fica: 'o contraste do texto corrido, de pelo menos 7:1 nos quatro passados (as regras de acessibilidade pedem 4,5:1).',
  },
  {
    id: 'botoes',
    titulo: 'Botões e campos',
    legenda: {
      70: 'Pílula com contorno grosso e um segundo contorno por dentro, como as etiquetas de embalagem.',
      80: 'Botão de fliperama, com a borda em degraus de pixel e a sombra embaixo.',
      90: 'Botão de sistema em relevo; o principal ganha um anel grosso em volta, para o Enter.',
      y2k: 'Plástico translúcido com um reflexo duro na metade de cima e um aro de cromo.',
    },
    fica: 'rótulo em texto, foco visível e pelo menos 44 pixels de altura.',
  },
  {
    id: 'molduras',
    titulo: 'Molduras',
    legenda: {
      70: 'Cantos de pão e contorno duplo, como uma embalagem de bolacha.',
      80: 'Uma tela de tubo: cantos curvos, brilho por dentro e a faixa de cima do aparelho.',
      90: 'Uma janela de sistema: barra de título riscada e caixa de fechar.',
      y2k: 'Carcaça de plástico colorido com aro de cromo e dois rebites.',
    },
    fica: 'a moldura enfeita a borda; dentro dela, a leitura é calma.',
  },
  {
    id: 'icones',
    titulo: 'Ícones',
    legenda: {
      70: 'Carimbos de duas cores, com a segunda impressa um pouco fora do lugar.',
      80: 'Figuras de 8 bits, desenhadas quadradinho por quadradinho.',
      90: 'Ícones de sistema de uma cor só, num quadriculado de 16 por 16.',
      y2k: 'Ícones cromados, com o mesmo céu e o mesmo chão dos títulos.',
    },
    fica: 'cada ícone vem com uma palavra; o sentido não depende da cor.',
  },
  {
    id: 'movimento',
    titulo: 'Movimento',
    legenda: {
      70: 'Ao trocar, a página entra fora de registro e se acerta, como numa impressão.',
      80: 'Ao trocar, a tela liga: uma linha se abre até virar a página.',
      90: 'Ao trocar, a página se redesenha em blocos, sem suavizar.',
      y2k: 'Ao trocar, um brilho de cromo atravessa a página.',
    },
    fica: 'menos de meio segundo, nada pisca, e quem pediu menos movimento vê a troca sem animação.',
  },
]

/*
 * "Quanto de passado": as três doses, cada uma com dois sites medidos em
 * 2026-11-28 (página inicial, janela de 1440 por 900, sem rolar: famílias
 * de letra no texto visível da primeira janela e o peso dos arquivos
 * carregados). O nível vai de 1 a 3, para o medidor.
 */
export const DOSES = [
  {
    id: 'toque',
    nome: 'Toque',
    nivel: 1,
    veste: 'A época num detalhe: o logotipo, uma letra, o produto. O resto da loja é de hoje.',
    cabe: 'lojas e produtos de uso diário.',
    sites: [
      {
        nome: 'Nothing',
        url: 'https://nothing.tech/',
        viu: 'Letra de matriz de pontos nos números; loja cinza e branca.',
        numeros: '3 famílias de letra, 0,9 MB ao abrir',
      },
      {
        nome: 'Polaroid',
        url: 'https://www.polaroid.com/',
        viu: 'O passado está nas câmeras; menu e carrinho de hoje.',
        numeros: '2 famílias de letra, 1,1 MB ao abrir',
      },
    ],
  },
  {
    id: 'tema',
    nome: 'Tema',
    nivel: 2,
    veste: 'Letra, cor, textura e molduras de época; navegação, texto e compra de hoje.',
    cabe: 'marcas de comida, moda e entretenimento.',
    sites: [
      {
        nome: 'Burger King',
        url: 'https://www.bk.com/',
        viu: 'Letra própria, creme, marrom e laranja; o pedido é de hoje.',
        numeros: '1 família de letra, 0,6 MB ao abrir',
      },
      {
        nome: 'Olipop',
        url: 'https://drinkolipop.com/',
        viu: 'Títulos na Windsor, latas como capas de disco; carrinho de hoje.',
        numeros: '2 famílias de letra, 8,7 MB ao abrir',
      },
    ],
  },
  {
    id: 'imersao',
    nome: 'Imersão',
    nivel: 3,
    veste: 'A interface inteira de época, até a navegação.',
    cabe: 'quando a experiência é o produto, ou por pouco tempo.',
    sites: [
      {
        nome: 'Poolsuite',
        url: 'https://poolsuite.net/',
        viu: 'A página é um computador antigo, com janelas e ícones.',
        numeros: '2 famílias de letra, 3,7 MB ao abrir',
      },
      {
        nome: 'PostHog',
        url: 'https://posthog.com/',
        viu: 'O marketing é uma área de trabalho; o painel do produto é neutro.',
        numeros: '2 famílias de letra, 3,9 MB ao abrir',
      },
    ],
  },
]

// A dose desta página, e os números dela na mesma régua dos sites: famílias
// de letra no texto visível da primeira janela (as amostras do seletor
// contam) e peso ao abrir (versão de produção, somando os arquivos da tela,
// da casca e as letras).
export const DOSE_DA_PAGINA = 'tema'
export const ESTA_PAGINA = '2 famílias de letra por passado (5 com as amostras do seletor), 0,4 MB ao abrir'

/* "Que passado combina com a sua marca". Quem usa hoje: casos conferidos na
   pesquisa da tela, em fontes publicadas entre 2019 e 2026. */
export const MARCAS = {
  70: { diz: 'Calor, comida, coisa feita à mão', combina: 'Comida e bebida, bem-estar', quem: 'Burger King, Olipop', risco: 'Ficar fofo demais' },
  80: { diz: 'Energia, jogo, tecnologia de casa', combina: 'Jogos, música, eventos', quem: 'Nothing, Balatro', risco: 'O clichê do neon' },
  90: { diz: 'Ferramenta, faça você mesmo, ironia', combina: 'Software, portfólios, campanhas', quem: 'Poolsuite, PostHog', risco: 'O clichê da área de trabalho' },
  y2k: { diz: 'Otimismo tecnológico, juventude', combina: 'Moda, beleza, eletrônicos', quem: 'HMD, com o novo Nokia 3210', risco: 'Datar rápido' },
}

/* "Onde serve": um veredito por tipo de site (os seis tipos e as palavras
   dos vereditos são os mesmos em todas as telas do guia). */
export const ONDE = {
  ecommerce: { verdict: 'warn', why: 'Toque ou tema na vitrine; produto, carrinho e pagamento de hoje, como em todas as lojas medidas.' },
  landing: { verdict: 'ok', why: 'Campanha e lançamento têm vida curta: aguentam o tema e até a imersão.' },
  dashboard: { verdict: 'avoid', why: 'No produto, não. A PostHog pôs a época no marketing e deixou o painel neutro.' },
  app: { verdict: 'warn', why: 'Funciona em jogo, música e câmera. Janela de computador não cabe na tela pequena.' },
  blog: { verdict: 'warn', why: 'Títulos e capas de época; o texto corrido fica numa letra de hoje.' },
  portfolio: { verdict: 'ok', why: 'Mostra repertório. Cuidado com o clichê da área de trabalho dos anos 90.' },
}

/* "Quanto custa". */
export const CUSTOS = [
  {
    id: 'velocidade',
    nome: 'Velocidade',
    texto: 'Cor, forma e textura feitas pelo navegador não pesam. Cada letra de época é um arquivo, e o que pesa mesmo é imagem: a Olipop carrega 6,3 MB delas.',
  },
  {
    id: 'leitura',
    nome: 'Leitura',
    texto: 'O risco está na cópia: letra de época em texto pequeno, cor que vibra, coisa piscando. A saída é a desta página: texto corrido numa letra de hoje.',
  },
  {
    id: 'producao',
    nome: 'Produção',
    texto: 'As letras clássicas são pagas (Cooper Black, Windsor; a família Recoleta custa US$ 129), mas há gratuitas no mesmo espírito. O trabalho está em acertar os detalhes.',
  },
  {
    id: 'durabilidade',
    nome: 'Durabilidade',
    texto: 'Envelhece duas vezes: a época já é antiga e a moda de imitá-la passa. Dura mais quando o passado é da própria marca e a dose é pequena.',
  },
]

/* As letras desta página, pelo arquivo do alfabeto latino que o navegador
   baixa (medido em 2026-11-28 no Google Fonts, em kB). */
export const LETRAS = [
  { id: '70', nome: 'Shrikhand', uso: 'anos 70', kb: 16 },
  { id: '80', nome: 'VT323', uso: 'anos 80', kb: 18 },
  { id: '90', nome: 'Pixelify Sans', uso: 'anos 90', kb: 12 },
  { id: 'y2k', nome: 'Bagel Fat One', uso: 'Y2K', kb: 24 },
  { id: 'texto', nome: 'Geologica', uso: 'texto, nos quatro', kb: 25 },
]

/* "De onde vem": a história do retrô na web. */
export const MARCOS = [
  { ano: '1995–2001', texto: 'Os originais acontecem na tela: sistemas cinza em relevo, páginas pessoais, sites em Flash com cromo.' },
  { ano: '2014', texto: 'O passado vira produto: o Poolsuite estreia como rádio na web com cara de computador antigo.' },
  { ano: '2022–2024', texto: 'O Google Fonts publica letras gratuitas com o efeito de época dentro delas.' },
  { ano: '2025', texto: 'A Apple diz que o Liquid Glass parte de lições do Aqua, a interface de 2000.' },
  { ano: '2026', texto: 'A Vercel lança uma letra de pixel para o próprio sistema de design: o retrô vira peça de sistema.' },
]

/* "O que não é". */
export const NAO_E = [
  { titulo: 'Não é vintage.', texto: 'Vintage é o objeto antigo; retrô é o novo feito para parecer antigo.' },
  { titulo: 'Não é cópia.', texto: 'Os sites de 1999 tinham letra miúda, texto piscando e música tocando sozinha. A releitura fica com a pele e deixa os defeitos.' },
  { titulo: 'Y2K não é tudo dos anos 2000.', texto: 'O brilho de strass e rosa que veio depois se chama McBling; as bolhas sobre céu e grama, Frutiger Aero.' },
]

/* "Para ir além". */
export const RELACIONADAS = [
  { to: 'estilos/maximalismo', why: 'O vizinho que mistura tudo, sem uma época só.' },
  { to: 'estilos/memphis', why: 'Os anos 80 das formas geométricas e cores berrantes.' },
  { to: 'estilos/esqueumorfismo', why: 'Interfaces que imitam objetos, de onde vêm o relevo e o plástico.' },
  { to: 'estilos/glassmorphism', why: 'O vidro de hoje, que a Apple diz vir do Aqua.' },
]
