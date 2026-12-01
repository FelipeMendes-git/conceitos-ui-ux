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

/* As seções da página, na ordem do sumário da abertura. A abertura (o
   laboratório) é a faixa 0. */
export const SECTIONS = [
  { id: 'as-pecas', title: 'As seis peças' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'onde-aplicar', title: 'Onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
  { id: 'de-onde-vem', title: 'De onde vem' },
  { id: 'o-que-nao-e', title: 'O que não é' },
]

/* ---------- As seis peças ----------
   "highlight" é o que o círculo de amostra acende (ver parts/Wheel.jsx). */
export const PIECES = [
  {
    id: 'matiz',
    name: 'Matiz',
    highlight: 'matiz',
    does: 'O nome da cor. No círculo, é o ângulo: uma volta passa por todas.',
  },
  {
    id: 'ordens',
    name: 'Primárias e secundárias',
    highlight: 'ordens',
    does: 'Três primárias (triângulo cheio) misturadas duas a duas dão as secundárias (tracejado). Entre elas, as terciárias.',
  },
  {
    id: 'temperatura',
    name: 'Quentes e frias',
    highlight: 'temperatura',
    does: 'Do vermelho ao amarelo, as quentes (arco cheio): vêm para a frente. Do verde ao violeta, as frias: recuam.',
  },
  {
    id: 'saturacao',
    name: 'Saturação',
    highlight: 'saturacao',
    does: 'A força da cor: pura na borda, cinza no centro.',
  },
  {
    id: 'luz',
    name: 'Claro e escuro',
    highlight: 'luz',
    does: 'Com branco, a cor vira tom claro; com preto, sombra. A mesma fatia, do quase branco ao quase preto.',
  },
  {
    id: 'opostas',
    name: 'Opostas e vizinhas',
    highlight: 'opostas',
    does: 'A oposta, do outro lado, é o maior contraste. As vizinhas, ao lado, combinam sem esforço.',
  },
]

/* ---------- Num site de verdade ---------- */
export const SITE_PIECES = [
  {
    id: 'marca',
    name: 'Cor da marca',
    wheel: 'Um matiz',
    how: 'O ponto de partida. Nesta página, é a cor que você clica no círculo.',
  },
  {
    id: 'destaque',
    name: 'Botões e links',
    wheel: 'A oposta',
    how: 'O que se clica vem do outro lado do círculo, para saltar aos olhos. Aqui, cada faixa usa a oposta da sua cor.',
  },
  {
    id: 'estados',
    name: 'Fundos e estados',
    wheel: 'Mesmo matiz',
    how: 'Mais claro para o fundo, mais escuro para o ativo. Aqui, fundo, placa do título e número saem da mesma fatia.',
  },
  {
    id: 'avisos',
    name: 'Erro, sucesso e atenção',
    wheel: 'Fora do círculo',
    how: 'Vermelho, verde e amarelo têm sentido fixo: não giram com a marca e sempre vêm com texto.',
  },
  {
    id: 'texto',
    name: 'Texto corrido',
    wheel: 'Sem matiz',
    how: 'Quase preto no fundo claro, branco no escuro. A cor fica no título, no link e no fundo.',
  },
]

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'Botão de compra na oposta da cor da marca. A foto do produto já traz cor: o resto pede pouca.',
  },
  landing: {
    verdict: 'ok',
    why: 'Uma cor de marca, a oposta para a única ação, tons claros no fundo.',
  },
  dashboard: {
    verdict: 'warn',
    why: 'Separa as séries dos gráficos, mas as cores de status têm sentido fixo e não seguem o círculo.',
  },
  app: {
    verdict: 'ok',
    why: 'O Android gera o tema inteiro a partir de um matiz. Claro e escuro da mesma fatia dão os estados.',
  },
  blog: {
    verdict: 'warn',
    why: 'Texto longo quer pouca cor. Um matiz só, para links e títulos, resolve.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Uma paleta própria em volta das cores das obras, sem brigar com elas.',
  },
}

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Nenhum círculo é imagem: repintar a página inteira não baixa nada.',
  },
  {
    term: 'Leitura',
    figure: '1,07 para 1',
    text: 'é o contraste de branco sobre o amarelo puro; sobre o azul puro, 8,6 para 1. O círculo não mede leitura.',
  },
  {
    term: 'Produção',
    figure: '1 matiz',
    text: 'basta para começar. O trabalho está em acertar o claro, o escuro e o contraste de cada uso.',
  },
  {
    term: 'Durabilidade',
    figure: '1704',
    text: 'é o ano do primeiro círculo. A ferramenta não envelhece; as paletas da moda, sim.',
  },
]

/* ---------- De onde vem (e onde está hoje) ---------- */
export const HISTORY = [
  {
    term: '1704',
    text: 'Isaac Newton fecha as sete cores do arco-íris num círculo. É o primeiro.',
  },
  {
    term: '1905',
    text: 'Albert Munsell mede a cor em três números: matiz em volta do círculo, saturação do centro para fora, luminosidade de baixo para cima.',
  },
  {
    term: '1921',
    text: 'Na Bauhaus, Johannes Itten desenha uma estrela com as doze cores de um círculo clássico. Vira a base das aulas de cor.',
  },
  {
    term: '2006',
    text: 'A Adobe lança o Kuler, para montar paletas no navegador. O círculo sai do livro.',
  },
  {
    term: 'Android 12',
    text: 'O celular tira uma cor do papel de parede e gera 65 cores do sistema. A terceira cor de destaque é o mesmo matiz girado 60 graus.',
  },
  {
    term: '2022',
    text: 'O Google troca o círculo do HSL por um em que a mesma luminosidade é o mesmo claro aos olhos. O motivo: contraste.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é o arco-íris.',
    text: 'O círculo junta as pontas com roxos e magentas, que não existem como uma luz só.',
  },
  {
    term: 'Não é um círculo só.',
    text: 'O do pintor parte de vermelho, amarelo e azul; o da tela, de vermelho, verde e azul. A oposta do vermelho é o verde num e o ciano no outro.',
  },
  {
    term: 'Não é uma paleta pronta.',
    text: 'É o mapa. As combinações têm tela própria: Harmonias de cores.',
  },
  {
    term: 'Não é medida de brilho.',
    text: 'Amarelo e azul puros ficam na mesma borda e têm brilhos muito diferentes.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'cores/harmonias', why: 'As combinações que saem do círculo.' },
  { to: 'cores/regra-60-30-10', why: 'Quanto de cada cor usar.' },
  { to: 'cores/contraste-e-leitura', why: 'O que o círculo não mede.' },
  { to: 'cores/construindo-uma-paleta', why: 'Do matiz da marca à paleta inteira.' },
  { to: 'cores/psicologia-das-cores', why: 'O que cada fatia costuma comunicar.' },
]
