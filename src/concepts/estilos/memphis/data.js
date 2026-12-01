/*
 * Textos e números da tela de Memphis.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Design Museum, "Memphis" (designmuseum.org/memphis): fundação em dezembro
 *   de 1980 no apartamento de Sottsass, estreia na galeria Arc '74 em 18 de
 *   setembro de 1981, saída de Sottsass em 1985, Lagerfeld, Dior 2011,
 *   Wrong for Hay 2013, Kartell 2015.
 * - Domus, "Memphis" (domusweb.it/en/movements/memphis.html): constituição em
 *   11 de dezembro de 1980, 55 objetos na primeira coleção, fim em 1988,
 *   laminado plástico, reação às regras do "bom design".
 * - Domus, 31/03/2014: coleção da American Apparel com Nathalie Du Pasquier.
 * - Wikipedia, "Corporate Memphis": o estilo de bonecos chapados, a Alegria
 *   do Facebook (2017) e as críticas.
 * - Envato, "The rise and fall (and return) of Memphis patterns": Alegria
 *   feita pelo estúdio Buck; BMW e Garage Italia em 2017.
 * - Packaging World, 03/11/2021: embalagens de Who Gives a Crap, Halo Top e
 *   Doritos no estilo.
 */

/* As seções da página, na ordem do sumário da abertura. */
export const SECTIONS = [
  { id: 'o-que-e', title: 'O que é' },
  { id: 'as-pecas', title: 'As seis peças' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'o-que-comunica', title: 'O que comunica' },
  { id: 'onde-aplicar', title: 'Onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
  { id: 'no-mundo-real', title: 'No mundo real' },
  { id: 'de-onde-vem', title: 'De onde vem' },
  { id: 'o-que-nao-e', title: 'O que não é' },
  { id: 'para-ir-alem', title: 'Para ir além' },
]

/* As três paletas do laboratório. "chips" são as cinco cores, na ordem das
   variáveis --mp-c1 a --mp-c5 (as amostras do seletor leem as cores daqui,
   e o theme.css define as mesmas para a página inteira). */
export const PALETTES = [
  {
    id: '1981',
    name: 'Milão, 1981',
    caption: 'Primárias e pastéis juntos, como no laminado dos móveis.',
    chips: ['#e8402c', '#ffd23f', '#2b50d6', '#ff9ec4', '#2ec4a6'],
  },
  {
    id: 'pastel',
    name: 'Pastel dos anos 2010',
    caption: 'A volta do estilo nas marcas: as mesmas brigas, em voz baixa.',
    chips: ['#ff8f7a', '#ffe58a', '#9ab8ff', '#ffb6d5', '#8fe3cf'],
  },
  {
    id: 'contida',
    name: 'Contida',
    caption: 'Duas cores e o preto. Ainda é Memphis, na dose de uma marca séria.',
    chips: ['#2b50d6', '#ffd23f', '#2b50d6', '#ffd23f', '#2b50d6'],
  },
]

/* As seis peças do estilo. Cada uma liga e desliga na página inteira. */
export const PIECES = [
  {
    id: 'formas',
    name: 'Formas soltas',
    does: 'Círculos, triângulos, meias-luas e rabiscos espalhados como confete. Não ilustram nada: são o enfeite.',
    off: 'Sem as formas, sobra uma página de blocos coloridos.',
  },
  {
    id: 'padrao',
    name: 'Padrão em preto e branco',
    does: 'Rabisco, pontos, grade e “bactéria”: estampas miúdas que imitam o laminado plástico dos móveis.',
    off: 'Sem os padrões, as superfícies ficam lisas e a página perde a textura.',
  },
  {
    id: 'cor',
    name: 'Cores que brigam',
    does: 'Vermelho ao lado de rosa, azul ao lado de amarelo. Nada de paleta harmoniosa: o choque é de propósito.',
    off: 'Sem as cores, tudo vira um cinza só e o estilo some primeiro.',
  },
  {
    id: 'contorno',
    name: 'Contorno preto',
    does: 'Uma linha grossa e uniforme em volta de cada peça, como num desenho de história em quadrinhos.',
    off: 'Sem contorno, as peças se encostam e as cores claras se perdem no fundo.',
  },
  {
    id: 'prumo',
    name: 'Fora do prumo',
    does: 'Blocos levemente girados e empilhados, como se alguém tivesse acabado de colar. É o desequilíbrio calculado.',
    off: 'No prumo, a página fica arrumada demais para o estilo.',
  },
  {
    id: 'letra',
    name: 'Letra geométrica gorda',
    does: 'Títulos largos e pesados, desenhados com régua e compasso, que viram mais uma forma na composição.',
    off: 'Com a letra comum nos títulos, eles voltam a ser só texto.',
  },
]

/* Onde cada peça de um site leva Memphis, e onde ela está nesta página. */
export const SITE_PIECES = [
  {
    id: 'abertura',
    name: 'Abertura',
    dose: 'Dose cheia',
    how: 'O lugar do estilo. Formas grandes em volta do título, sem tocar no texto.',
    here: 'O título da página, no alto.',
  },
  {
    id: 'titulos',
    name: 'Títulos de seção',
    dose: 'Dose cheia',
    how: 'Cada título numa placa de cor, com um padrão por trás. Ajuda a achar a seção rolando rápido.',
    here: 'Todos os títulos de seção.',
  },
  {
    id: 'botoes',
    name: 'Botões e etiquetas',
    dose: 'Meia dose',
    how: 'Cor cheia e contorno. O rótulo continua em texto comum, grande e legível.',
    here: '“Embaralhar” e as paletas da abertura.',
  },
  {
    id: 'cartoes',
    name: 'Cartões e listas',
    dose: 'Meia dose',
    how: 'Fundo liso para o texto; a cor e o padrão ficam na borda, no topo ou no marcador.',
    here: 'Os cartões das seis peças.',
  },
  {
    id: 'vazio',
    name: 'Erro, vazio e sucesso',
    dose: 'Meia dose',
    how: 'Uma composição de formas no lugar de uma ilustração. Alivia o momento sem custo de desenho.',
    here: '—',
  },
  {
    id: 'tarefa',
    name: 'Formulário, carrinho e texto longo',
    dose: 'Sem dose',
    how: 'Liso. Quem preenche, paga ou lê precisa de fundo calmo e nada se mexendo em volta.',
    here: 'Os parágrafos: sempre sobre o fundo claro.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = [
  {
    term: 'Passa',
    text: 'Humor, irreverência, juventude e “aqui ninguém se leva a sério”. É um estilo que sorri.',
  },
  {
    term: 'Combina com',
    text: 'Marcas de consumo jovem, comida e bebida, eventos, festivais, escolas de criatividade e produtos para crianças.',
  },
  {
    term: 'Não combina com',
    text: 'Quem vende segurança ou silêncio: banco, saúde, advocacia, luxo discreto. Ali, a brincadeira soa como descaso.',
  },
  {
    term: 'Cuidado',
    text: 'Para o público mais velho, ainda lembra os anos 80 e 90. Para o mais novo, parece novidade.',
  },
]

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'warn',
    why: 'Bom na vitrine e nas campanhas. Fora da página do produto e do carrinho: ali o produto e o preço mandam.',
  },
  landing: {
    verdict: 'ok',
    why: 'Pouco texto, uma ação, muito impacto. É onde o estilo rende mais.',
  },
  dashboard: {
    verdict: 'avoid',
    why: 'Quem trabalha horas numa tela precisa de calma. Cabe, no máximo, na tela de boas-vindas.',
  },
  app: {
    verdict: 'warn',
    why: 'Nas telas de entrada, vazias e de conquista. No uso do dia a dia, cansa e ocupa espaço.',
  },
  blog: {
    verdict: 'warn',
    why: 'Nas capas e nos títulos. O texto longo vai em fundo liso, sem nada em volta.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Para quem trabalha com ilustração, moda, música ou eventos, é uma assinatura.',
  },
}

/* ---------- Quanto custa ----------
   "figure" é o número que resume cada custo. O peso é desta página, medido na
   versão de produção (PAGE_WEIGHT, em index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa, letras incluídas. Nenhuma forma ou padrão é imagem: o navegador desenha todos. Feito com fotos e ilustrações pesadas, o mesmo visual custaria muito mais.',
  },
  {
    term: 'Leitura',
    figure: '1,9 para 1',
    text: 'é o contraste de letra branca sobre o rosa da paleta de 1981: reprova. Os pastéis só aceitam letra escura, e padrão atrás de texto atrapalha qualquer leitura.',
  },
  {
    term: 'Produção',
    figure: '0 imagens',
    text: 'nesta página. Parece aleatório, mas não é: cada forma tem lugar permitido, longe do texto. Sem essas regras, vira bagunça.',
  },
  {
    term: 'Durabilidade',
    figure: '7 anos',
    text: 'durou o grupo de Milão. O estilo vai e volta em ondas; fica datado rápido quando a onda passa, como aconteceu com os bonecos do “Corporate Memphis”.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    year: '2011',
    name: 'Christian Dior',
    text: 'Coleção de alta-costura de outono com desenhos inspirados no Memphis.',
  },
  {
    year: '2013',
    name: 'Hay',
    text: 'A marca dinamarquesa de móveis leva as estampas de Nathalie Du Pasquier, do grupo original, para os seus produtos.',
  },
  {
    year: '2014',
    name: 'American Apparel',
    text: 'Uma coleção de roupas com as estampas de Du Pasquier.',
  },
  {
    year: '2015',
    name: 'Kartell',
    text: 'A fabricante italiana de móveis de plástico homenageia o Memphis na sua loja principal, em Milão.',
  },
  {
    year: '2017',
    name: 'BMW e Garage Italia',
    text: 'Um carro inteiro vestido de Memphis, na semana de design de Milão.',
  },
  {
    year: '2021',
    name: 'Who Gives a Crap, Halo Top, Doritos',
    text: 'Embalagens com formas soltas e cores que brigam, reunidas pela revista Packaging World.',
  },
]

/* ---------- De onde vem ---------- */
export const HISTORY = [
  {
    term: '1980',
    text: 'Em dezembro, o designer Ettore Sottsass e um grupo de jovens fundam o Memphis no apartamento dele, em Milão. O nome vem de uma música de Bob Dylan que tocava no disco riscado.',
  },
  {
    term: '1981',
    text: 'A estreia, numa galeria de Milão: 55 móveis e objetos de laminado plástico colorido, contra as regras do “bom gosto” moderno.',
  },
  {
    term: '1988',
    text: 'Sottsass já tinha saído em 1985, e o grupo acaba. O estilo fica marcado como a cara dos anos 80.',
  },
  {
    term: '2010s',
    text: 'Exposições, moda e marcas trazem as formas e os padrões de volta, agora em telas e embalagens.',
  },
  {
    term: '2017',
    text: 'O estúdio Buck cria para o Facebook a “Alegria”, de bonecos chapados. O estilo ganha o apelido de “Corporate Memphis”, toma a internet e cansa.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é “Corporate Memphis”.',
    text: 'Os bonecos de braços longos e cabeça pequena, em cor chapada, só herdaram o nome. Memphis é forma, padrão e cor, sem personagem.',
  },
  {
    term: 'Não é neobrutalismo.',
    text: 'O neobrutalismo também usa contorno grosso, mas com sombra preta dura e tudo em grade. O Memphis espalha e inclina.',
  },
  {
    term: 'Não é Bauhaus.',
    text: 'As mesmas formas e cores primárias, com o propósito oposto: a Bauhaus organiza, o Memphis provoca.',
  },
  {
    term: 'Não é qualquer maximalismo.',
    text: 'Maximalismo é volume de qualquer coisa. Memphis é um vocabulário fechado: seis peças, sempre as mesmas.',
  },
  {
    term: 'Não é o néon dos anos 80.',
    text: 'O synthwave é noite, néon e grade em perspectiva. O Memphis é dia, plástico e pastel.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  {
    to: 'estilos/maximalismo',
    why: 'Muito de tudo, com regras para segurar o excesso.',
  },
  { to: 'estilos/brutalismo', why: 'O contorno grosso com outra atitude.' },
  {
    to: 'estilos/retro-e-y2k',
    why: 'Outros passados vestidos por sites de hoje.',
  },
  {
    to: 'estilos/flat-design',
    why: 'A cor chapada de onde veio o “Corporate Memphis”.',
  },
  {
    to: 'cores/harmonias',
    why: 'Por que algumas cores combinam e outras brigam.',
  },
]
