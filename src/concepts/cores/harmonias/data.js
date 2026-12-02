/*
 * Textos e números da tela de Harmonias de cores.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Adobe, "Color wheel" (adobe.com/creativecloud/design/discover/color-wheel)
 *   e a ferramenta Adobe Color: as regras de harmonia que ela oferece são
 *   análoga, monocromática, tríade, complementar, complementar dividida,
 *   dupla complementar dividida, quadrado, composta e tons.
 * - Wikipedia, "Harmony (color)": as harmonias como relações de posição no
 *   círculo; a ideia vem do ensino de cor de Johannes Itten, na Bauhaus.
 * - Figma, "What are complementary colors" (figma.com/resource-library):
 *   opostas chamam o olho; deixar uma dominar.
 * - Material Color Utilities (github.com/material-foundation): o Android
 *   gera o tema a partir de uma cor de origem e tira a cor "terciária"
 *   girando o matiz dela.
 * - Contraste: calculado pela fórmula das diretrizes de acessibilidade
 *   (WCAG 2) para duas cores no OKLCH com o mesmo claro (0,6) e a mesma força
 *   (0,15), uma azul (260°) e a oposta âmbar (80°): 1,00 para 1.
 *
 * Medição dos sites (2026-12-01, script medir-harmonias.js, Chrome sem
 * janela, 1440 × 900, topo da página até 2.700 px): soma da área de fundo de
 * cada cor com matiz (cinza, branco e preto ficam de fora), agrupada em
 * fatias de 15 graus. IKEA e Itaú bloquearam o navegador sem janela; Mercado
 * Livre mostrou só uma tela de espera. Ficaram de fora.
 */

/* ---------- As seis receitas ---------- */
export const RECIPES = {
  mono: {
    how: 'Uma cor só, do claro ao escuro.',
    says: 'Calma, sobriedade, marca forte. Difícil errar; fácil ficar sem graça.',
  },
  analoga: {
    how: 'A cor e as vizinhas, a até uns 40 graus.',
    says: 'Natural e tranquila, como um pôr do sol. Ninguém briga, ninguém chama.',
  },
  complementar: {
    how: 'A cor e a do outro lado, a 180 graus.',
    says: 'Energia e contraste. O botão salta do fundo sem esforço.',
  },
  dividida: {
    how: 'No lugar da oposta, as duas vizinhas dela.',
    says: 'O contraste da complementar, com menos choque. A mais usada em interface.',
  },
  triade: {
    how: 'Três cores a 120 graus uma da outra.',
    says: 'Alegre e cheia, de marca infantil e de jogo. Pede uma que mande.',
  },
  tetrade: {
    how: 'Dois pares de opostas, a 90 graus.',
    says: 'Rica e difícil. Quatro cores fortes viram festa; uma tem de mandar.',
  },
}

/* ---------- Quem manda ---------- */
export const RULES = [
  {
    term: 'Uma cor ocupa o espaço.',
    text: 'Fundo, menu e faixas grandes saem da cor de partida. As outras quase não aparecem como fundo.',
  },
  {
    term: 'Uma cor é a ação.',
    text: 'Botões e links usam sempre a mesma, em toda a página. Se o destaque muda de cor, o visitante não sabe onde clicar.',
  },
  {
    term: 'As outras são tempero.',
    text: 'Números, marcas, um ícone. Pouca área, mesmo nas receitas de quatro cores.',
  },
  {
    term: 'Avisos ficam de fora.',
    text: 'Erro vermelho, sucesso verde: o sentido é fixo e não segue a receita.',
  },
]

/* ---------- Nos sites ----------
   "bars": as cores medidas e a parte da área com cor de cada uma (%). */
export const SITES = [
  {
    name: 'Booking.com',
    recipe: 'Complementar',
    bars: [
      ['#003b95', 88, 'azul-marinho'],
      ['#ffb700', 12, 'âmbar'],
    ],
    note: 'O azul é a casa; o âmbar, do outro lado do círculo, marca o que importa.',
  },
  {
    name: 'Trello',
    recipe: 'Monocromática e uma gota',
    bars: [
      ['#0065ff', 85, 'azul'],
      ['#091e42', 14, 'azul-noite'],
      ['#ffab00', 1, 'âmbar'],
    ],
    note: 'Dois azuis fazem a página. A oposta aparece quase só como pingo.',
  },
  {
    name: 'Nubank',
    recipe: 'Monocromática',
    bars: [
      ['#8d0de3', 50, 'roxo'],
      ['#f3efe6', 25, 'creme'],
      ['#d3e9f0', 25, 'azul-gelo'],
    ],
    note: 'Um roxo e fundos quase brancos. A marca é a cor; o resto descansa.',
  },
  {
    name: 'Spotify (Premium)',
    recipe: 'Análoga',
    bars: [
      ['#088569', 93, 'verde-água'],
      ['#1d75de', 5, 'azul'],
      ['#1ed760', 2, 'verde'],
    ],
    note: 'Verde, verde-água e azul, vizinhos no círculo. Nada choca.',
  },
  {
    name: 'Firefox',
    recipe: 'Análoga',
    bars: [
      ['#210340', 98, 'violeta-escuro'],
      ['#7543e3', 2, 'violeta'],
    ],
    note: 'A página do navegador é toda violeta, do quase preto ao médio. Calma e coesa.',
  },
  {
    name: 'Duolingo',
    recipe: 'Muitas cores, uma manda',
    bars: [
      ['#58cc02', 56, 'verde'],
      ['#1cb0f6', 13, 'azul'],
      ['#ffc7b8', 9, 'pêssego'],
      ['#e6a000', 7, 'âmbar'],
      ['#ffaade', 4, 'rosa'],
    ],
    note: 'Cinco matizes, mas o verde tem mais da metade. É assim que a festa não vira bagunça.',
  },
]

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'Complementar ou dividida: a marca no fundo e a oposta só no botão de compra. As fotos trazem o resto da cor.',
  },
  landing: {
    verdict: 'ok',
    why: 'Complementar: uma página, uma ação, uma cor para ela.',
  },
  dashboard: {
    verdict: 'warn',
    why: 'Monocromática na interface. Os gráficos pedem cores bem separadas, e os alertas têm cor fixa.',
  },
  app: {
    verdict: 'ok',
    why: 'Análoga ou dividida. O Android já gira o matiz da cor de origem para tirar a terceira cor do tema.',
  },
  blog: {
    verdict: 'ok',
    why: 'Monocromática ou análoga: texto longo quer calma. A cor fica nos links e nos títulos.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'Qualquer receita, desde que não brigue com as cores dos trabalhos. Na dúvida, monocromática.',
  },
}

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Trocar a receita não baixa nada: cor é texto, não imagem.',
  },
  {
    term: 'Leitura',
    figure: '1 para 1',
    text: 'é o contraste entre azul e âmbar opostos com o mesmo claro. A harmonia não garante leitura: o claro e o escuro é que garantem.',
  },
  {
    term: 'Produção',
    figure: '× 4',
    text: 'Cada cor a mais pede o seu claro, o seu escuro, o foco e o desativado. Quatro cores, quatro jogos para testar.',
  },
  {
    term: 'Durabilidade',
    figure: 'Longa',
    text: 'As receitas são as da escola de arte. O que envelhece é a dose: quatro cores fortes datam rápido.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é garantia de bom gosto.',
    text: 'Duas opostas com a mesma força vibram e cansam. A receita escolhe as cores; a dose decide se dá certo.',
  },
  {
    term: 'Não é a paleta inteira.',
    text: 'Um site precisa de cinzas, de cor de texto e de cores de aviso, que ficam fora da receita.',
  },
  {
    term: 'Não é o círculo cromático.',
    text: 'O círculo é o mapa; a harmonia é o caminho dentro dele. Os dois círculos, do pintor e da tela, dão opostas diferentes.',
  },
]

/* Origem, em uma frase. */
export const ORIGIN =
  'As receitas vêm do ensino de cor da Bauhaus, nos anos 1920. Na web, chegaram em 2006 com o Kuler, da Adobe, hoje Adobe Color, que gera a receita a partir de uma cor.'

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'cores/circulo-cromatico', why: 'O mapa de onde as receitas saem.' },
  { to: 'cores/regra-60-30-10', why: 'Quanto de cada cor da receita usar.' },
  { to: 'cores/contraste-e-leitura', why: 'O que a harmonia não mede.' },
  { to: 'cores/construindo-uma-paleta', why: 'Da receita à paleta completa, com cinzas e avisos.' },
]
