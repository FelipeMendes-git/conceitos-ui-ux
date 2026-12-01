/*
 * Textos e números da tela do Círculo cromático.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Royal Society, "Colour wheel" (royalsociety.org/blog/2021/11/colour-wheel):
 *   o primeiro círculo de cores está no Opticks, de Newton, em 1704, com as
 *   sete cores do espectro em fatias desiguais, como uma escala musical.
 * - Open Culture, "The Vibrant Color Wheels Designed by Goethe, Newton & Other
 *   Theorists of Color (1665–1810)": Newton em 1704; Moses Harris em 1766,
 *   com o esquema simplificado para seis cores; a Teoria das Cores de Goethe
 *   em 1810; a esfera de cores de Runge em 1810.
 * - Wikipedia, "Line of purples": os roxos que fecham o círculo entre o
 *   vermelho e o violeta não são cores do espectro (nenhuma luz de uma só
 *   onda os produz); são misturas de vermelho e violeta.
 * - Wikipedia, "Munsell color system": Albert Munsell publica o sistema em A
 *   Color Notation, em 1905; matiz em graus em volta de um círculo, croma
 *   (saturação) do centro para fora e valor (claro e escuro) na vertical.
 * - Getty Research Institute, "Bauhaus: Form and Color — Color": a estrela
 *   de cores de Johannes Itten, de 1921, com as doze cores puras de um
 *   círculo clássico de doze matizes; os sete contrastes de Itten, entre eles
 *   o de quente e frio e o de complementares; The Art of Color, 1961.
 * - Cooper Hewitt, "A not so modern color tool", 25/05/2018: a estrela de
 *   Itten como ferramenta para os alunos da Bauhaus.
 * - Pete Freitag, "Adobe kuler", 16/11/2006: a Adobe lança o Kuler.
 * - Android Open Source Project, "Material You design" e "Dynamic color"
 *   (source.android.com): desde o Android 12, uma única cor de origem tirada
 *   do papel de parede gera cinco paletas de tons, 65 cores; a primeira e a
 *   segunda paletas mantêm o matiz da origem e a terceira gira o matiz em 60
 *   graus.
 * - 9to5Google, "Material dynamic color code", 17/02/2022: o HCT (matiz,
 *   croma, tom) do Google substitui o HSL, feito para computadores dos anos
 *   1970, para garantir contraste e luminosidade parecida entre matizes.
 * - Contraste: calculado pela fórmula das diretrizes de acessibilidade
 *   (WCAG 2): branco sobre o amarelo puro dá 1,07:1; sobre o azul puro, 8,6:1.
 */

/* As seções da página, na ordem do sumário da abertura. A abertura é a
   fatia 0; cada seção anda uma fatia. */
export const SECTIONS = [
  { id: 'o-que-e', title: 'O que é' },
  { id: 'as-pecas', title: 'As seis peças' },
  { id: 'laboratorio', title: 'Laboratório' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'o-que-comunica', title: 'O que comunica' },
  { id: 'onde-aplicar', title: 'Onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
  { id: 'no-mundo-real', title: 'No mundo real' },
  { id: 'de-onde-vem', title: 'De onde vem' },
  { id: 'o-que-nao-e', title: 'O que não é' },
  { id: 'para-ir-alem', title: 'Para ir além' },
]

/* ---------- O que é ---------- */
export const FACTS = [
  { term: 'O que mede', text: 'Matiz (o ângulo), saturação (a distância do centro) e luminosidade (o claro e o escuro).' },
  { term: 'Fatias', text: 'Doze, no círculo de escola: três primárias, três secundárias e seis terciárias.' },
  { term: 'Dois círculos', text: 'O do pintor, de tinta, e o da tela, de luz. A tela usa o segundo.' },
  { term: 'Na web', text: 'Escolher a cor da marca, o destaque, os tons claros e escuros de cada estado.' },
]

/* ---------- As seis peças ----------
   "highlight" é o que o círculo de amostra acende (ver parts/Wheel.jsx). */
export const PIECES = [
  {
    id: 'matiz',
    name: 'Matiz',
    highlight: 'matiz',
    does: 'É o nome da cor: vermelho, laranja, azul. No círculo, é o ângulo. Dar uma volta é passar por todas, e voltar ao começo.',
    see: 'Esta página dá essa volta: cada seção está uma fatia adiante da anterior.',
  },
  {
    id: 'ordens',
    name: 'Primárias, secundárias e terciárias',
    highlight: 'ordens',
    does: 'Três primárias (o triângulo cheio) misturadas duas a duas dão as três secundárias (o tracejado). Entre cada par vizinho fica uma terciária.',
    see: 'As primárias mudam com o círculo: troque entre pintor e tela no laboratório.',
  },
  {
    id: 'temperatura',
    name: 'Quentes e frias',
    highlight: 'temperatura',
    does: 'Do vermelho ao amarelo, as quentes (arco cheio); do verde ao violeta, as frias (arco pontilhado). As quentes parecem vir para a frente; as frias, recuar.',
    see: 'No círculo do pintor, é meio a meio. No da tela, as frias ocupam mais fatias.',
  },
  {
    id: 'saturacao',
    name: 'Saturação',
    highlight: 'saturacao',
    does: 'É a força da cor. Na borda, a cor pura; indo para o centro, ela perde força até virar cinza. Mesmo matiz, outra voz.',
    see: 'No laboratório, a saturação vai a zero e a página inteira fica cinza.',
  },
  {
    id: 'luz',
    name: 'Claro e escuro',
    highlight: 'luz',
    does: 'A cor com branco vira um tom claro; com preto, uma sombra. É a mesma fatia, do quase branco ao quase preto.',
    see: 'O fundo de cada seção é o tom mais claro da sua fatia; o número, a sombra.',
  },
  {
    id: 'opostas',
    name: 'Opostas e vizinhas',
    highlight: 'opostas',
    does: 'A oposta fica do outro lado do círculo: é o maior contraste de matiz. As vizinhas ficam ao lado: combinam sem esforço.',
    see: 'Os links e botões de cada seção usam a oposta da cor dela.',
  },
]

/* ---------- Num site de verdade ---------- */
export const SITE_PIECES = [
  {
    id: 'marca',
    name: 'Cor da marca',
    wheel: 'Um matiz',
    how: 'O ponto de partida: uma fatia do círculo. Tudo o mais é medido a partir dela.',
    here: 'A cor que você escolhe no laboratório. O menu veste o tom claro dela.',
  },
  {
    id: 'destaque',
    name: 'Botão principal e links',
    wheel: 'A oposta',
    how: 'O que precisa ser clicado vem do outro lado do círculo, para saltar aos olhos sobre a cor da marca.',
    here: 'Os links e botões de cada seção, na oposta da cor dela.',
  },
  {
    id: 'estados',
    name: 'Fundos, passar o mouse, selecionado',
    wheel: 'Mesmo matiz',
    how: 'Mais claro para fundo, mais escuro para o estado ativo. A família inteira sai de uma fatia só.',
    here: 'Cada faixa: fundo claro, placa média e número escuro da mesma fatia.',
  },
  {
    id: 'avisos',
    name: 'Erro, sucesso e atenção',
    wheel: 'Fora do círculo',
    how: 'Vermelho, verde e amarelo têm sentido fixo. Não giram com a marca, e sempre vêm com texto ou ícone.',
    here: 'Não há: esta página não tem formulário.',
  },
  {
    id: 'graficos',
    name: 'Gráficos e categorias',
    wheel: 'Fatias distantes',
    how: 'Matizes bem separados no círculo para as séries não se confundirem, e um rótulo em cada uma, para quem não distingue cores.',
    here: 'O círculo da abertura: doze fatias, cada uma com o seu número.',
  },
  {
    id: 'texto',
    name: 'Texto corrido',
    wheel: 'Sem matiz',
    how: 'Quase preto sobre quase branco. A cor entra no título, no link e no fundo, nunca no parágrafo.',
    here: 'Todo parágrafo, em todas as fatias.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = [
  {
    term: 'Lado quente',
    side: 'quente',
    text: 'Energia, apetite, pressa, proximidade. É o lado das promoções, da comida e do “compre agora”.',
  },
  {
    term: 'Lado frio',
    side: 'fria',
    text: 'Calma, confiança, distância, técnica. É o lado de bancos, saúde e tecnologia.',
  },
  {
    term: 'Perto da borda',
    side: 'viva',
    text: 'Cores saturadas falam alto: juventude, esporte, diversão. Cansam em áreas grandes.',
  },
  {
    term: 'Perto do centro',
    side: 'apagada',
    text: 'Cores apagadas falam baixo: sofisticação, natureza, maturidade. Dão fundo bom para muito texto.',
  },
  {
    term: 'Opostas juntas',
    side: 'opostas',
    text: 'Tensão e destaque. Uma chama a outra; servem para o que precisa ser visto.',
  },
  {
    term: 'Vizinhas juntas',
    side: 'vizinhas',
    text: 'Harmonia e sossego. Nada briga; servem para fundos e ilustrações.',
  },
]

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'Botão de compra na oposta da cor da marca é o uso mais rentável do círculo. A foto do produto já traz cor: o resto da página pede pouca.',
  },
  landing: {
    verdict: 'ok',
    why: 'Uma cor de marca, a oposta para a única ação e os tons claros para o fundo. Cabe numa tarde.',
  },
  dashboard: {
    verdict: 'warn',
    why: 'Ajuda a separar as séries dos gráficos. Mas as cores de status têm sentido fixo e não seguem o círculo, e muitos matizes juntos viram confusão.',
  },
  app: {
    verdict: 'ok',
    why: 'Sistemas como o do Android geram o tema inteiro a partir de um matiz. Tons claros e escuros da mesma fatia dão os estados de cada botão.',
  },
  blog: {
    verdict: 'warn',
    why: 'Texto longo quer pouca cor. Um matiz só, para links e títulos, já resolve; a paleta completa sobra.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Uma paleta própria, montada no círculo em volta das cores das obras, sem brigar com elas.',
  },
}

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa, letra incluída. Nenhum círculo é imagem: o navegador desenha todos, e girar a página inteira não baixa nada.',
  },
  {
    term: 'Leitura',
    figure: '1,07 para 1',
    text: 'é o contraste de letra branca sobre o amarelo puro, que no círculo “tem a mesma luminosidade” do azul puro (8,6 para 1). O círculo não mede leitura: o contraste se confere à parte.',
  },
  {
    term: 'Produção',
    figure: '1 matiz',
    text: 'basta para começar. Escolher é rápido; o trabalho está em acertar o claro, o escuro e o contraste de cada uso, botão por botão.',
  },
  {
    term: 'Durabilidade',
    figure: '1704',
    text: 'é o ano do primeiro círculo, de Newton. A ferramenta não envelhece. O que envelhece são as paletas da moda tiradas dela.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    year: '2006',
    name: 'Adobe Kuler',
    text: 'A Adobe lança o Kuler, uma ferramenta na web para montar paletas de cores. O círculo sai do livro e vai para o navegador.',
  },
  {
    year: 'Android 12',
    name: 'Google, Material You',
    text: 'O celular tira uma cor do papel de parede e gera o tema do sistema inteiro: 65 cores. A terceira cor de destaque é o mesmo matiz girado 60 graus no círculo.',
  },
  {
    year: '2022',
    name: 'Google, HCT',
    text: 'O Google troca o círculo do HSL, criado para os computadores dos anos 1970, por um em que a mesma luminosidade é o mesmo claro aos olhos. O motivo: contraste.',
  },
]

/* ---------- De onde vem ---------- */
export const HISTORY = [
  {
    term: '1704',
    text: 'Isaac Newton fecha as sete cores do arco-íris num círculo, em fatias desiguais, como as notas de uma escala musical. É o primeiro círculo de cores.',
  },
  {
    term: '1766',
    text: 'O inglês Moses Harris simplifica o círculo de Newton: seis cores em vez de sete.',
  },
  {
    term: '1810',
    text: 'Goethe publica a sua Teoria das Cores, sobre o que as cores fazem sentir. No mesmo ano, o pintor Runge transforma o círculo numa esfera, com o branco num polo e o preto no outro.',
  },
  {
    term: '1905',
    text: 'Albert Munsell mede a cor em três números: o matiz em volta do círculo, a saturação do centro para fora e a luminosidade de baixo para cima, cada um ajustado ao olho.',
  },
  {
    term: '1921',
    text: 'Na Bauhaus, Johannes Itten desenha uma estrela de cores com as doze cores puras de um círculo clássico. Ela vira a base das aulas de cor da escola.',
  },
  {
    term: '1961',
    text: 'Itten publica A Arte da Cor, com sete contrastes, entre eles o de quente e frio e o das opostas.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é o arco-íris.',
    text: 'O arco-íris é uma faixa com duas pontas. O círculo junta as pontas com roxos e magentas, que não existem como uma luz só: são vermelho e violeta misturados.',
  },
  {
    term: 'Não é um círculo só.',
    text: 'O do pintor parte do vermelho, do amarelo e do azul; o da tela, do vermelho, do verde e do azul. A oposta do vermelho é o verde num e o ciano no outro.',
  },
  {
    term: 'Não é uma paleta pronta.',
    text: 'É o mapa. As combinações que saem dele, de duas, três ou quatro cores, têm tela própria: Harmonias de cores.',
  },
  {
    term: 'Não é medida de brilho.',
    text: 'Amarelo e azul puros ficam na mesma borda do círculo e têm brilhos muito diferentes. O contraste se mede à parte.',
  },
  {
    term: 'Não é psicologia das cores.',
    text: 'O círculo diz onde uma cor fica e com quem ela contrasta, não o que ela significa. Isso muda com a cultura e o contexto.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'cores/harmonias', why: 'As combinações que saem do círculo: vizinhas, opostas, tríades.' },
  { to: 'cores/regra-60-30-10', why: 'Quanto de cada cor usar, depois de escolhê-las.' },
  { to: 'cores/contraste-e-leitura', why: 'O que o círculo não mede: a letra ainda se lê?' },
  { to: 'cores/construindo-uma-paleta', why: 'Do matiz da marca à paleta inteira de um site.' },
  { to: 'cores/psicologia-das-cores', why: 'O que cada fatia costuma comunicar.' },
  { to: 'estilos/memphis', why: 'Um estilo que junta opostas de propósito, para brigar.' },
]
