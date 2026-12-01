/*
 * Textos da tela de Flat design.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Nielsen Norman Group, "Flat Design: Its Origins, Its Problems, and Why
 *   Flat 2.0 Is Better for Users", Kate Moran (Meyer), 2015: o flat tira
 *   sombra, brilho, textura e degradê; vem do estilo suíço; ganha força com o
 *   Zune e o Windows Phone 7 (Metro), o Windows 8 e o iOS 7 (2013); o
 *   problema é a falta de sinal de clique; o "flat 2.0" devolve sombras
 *   sutis onde ajudam.
 * - Nielsen Norman Group, "Flat UI Elements Attract Less Attention and Cause
 *   Uncertainty", Kate Moran, 2017: em teste com rastreamento do olhar, as
 *   pessoas levaram em média 22% mais tempo nas páginas com sinais fracos de
 *   clique.
 * - Contraste calculado pela fórmula da WCAG 2: branco sobre o turquesa
 *   clássico (#1abc9c) dá 2,4:1, abaixo do mínimo de 4,5:1 para texto.
 */

/* As cinco peças. Cada uma liga e desliga na página inteira, menu incluído. */
export const PIECES = [
  {
    id: 'cor',
    name: 'Cor chapada',
    icon: 'drop',
    does: 'Cada peça tem uma cor só, viva e sem variação. Nada de degradê, brilho ou textura.',
    off: 'Em cinza, a página continua plana, mas perde a energia. Ninguém sabe para onde olhar.',
  },
  {
    id: 'blocos',
    name: 'Blocos de cor',
    icon: 'blocks',
    does: 'O que separa uma coisa da outra é a cor do fundo, não a sombra nem a moldura.',
    off: 'Sem os blocos, as caixas precisam de contorno para existir. A página vira um formulário.',
  },
  {
    id: 'letra',
    name: 'Letra forte',
    icon: 'type',
    does: 'Títulos grandes e grossos, sem serifa. Sem sombra, é o tamanho que diz o que importa.',
    off: 'Com letra miúda e delicada, a hierarquia desaparece. Tudo pesa igual.',
  },
  {
    id: 'icones',
    name: 'Ícones de silhueta',
    icon: 'shapes',
    does: 'Desenhos feitos de círculos, quadrados e triângulos, de uma cor só. Bastam poucas formas.',
    off: 'Sem os ícones, cada bloco precisa ser lido para ser entendido.',
  },
  {
    id: 'botoes',
    name: 'Botões de cor',
    icon: 'button',
    does: 'O botão é um retângulo de cor forte. É a cor, e não o relevo, que diz “aperte aqui”.',
    off: 'Viram só texto sublinhado. Funcionam, mas ninguém percebe que são o passo principal.',
  },
]

/* As medidas do laboratório. */
export const CORNERS = { min: 0, max: 20, start: 5 }
export const SPACE = { min: 0, max: 20, start: 10 }

/* As paletas. A de noite é o modo escuro. */
export const PALETTES = [
  { id: 'turquesa', name: 'Turquesa', swatch: ['#1abc9c', '#f1c40f', '#2c3e50'] },
  { id: 'metro', name: 'Metrô', swatch: ['#0050ef', '#a4c400', '#fa6800'] },
  { id: 'poente', name: 'Poente', swatch: ['#6a3d9a', '#ff7a59', '#ffc145'] },
  { id: 'noite', name: 'Noite', swatch: ['#17202a', '#1abc9c', '#f1c40f'] },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'icones',
    name: 'Ícones e ilustrações',
    icon: 'shapes',
    dose: 'cheia',
    how: 'O melhor lugar. Formas simples leem rápido em qualquer tamanho, do ícone de 16 px ao banner.',
    here: 'O sol e as montanhas da abertura, e os ícones de cada bloco.',
  },
  {
    id: 'faixas',
    name: 'Seções em faixas',
    icon: 'blocks',
    dose: 'cheia',
    how: 'Uma cor de fundo por assunto. O olho entende onde começa e termina cada parte sem linha nenhuma.',
    here: 'A faixa escura de “Quanto custa”, mais abaixo.',
  },
  {
    id: 'graficos',
    name: 'Gráficos e números',
    icon: 'chart',
    dose: 'cheia',
    how: 'Barras de cor chapada, sem sombra nem 3D, são as mais fáceis de comparar.',
    here: 'As barrinhas de dose desta seção: três blocos de cor, sem sombra.',
  },
  {
    id: 'menu',
    name: 'Menu',
    icon: 'menu',
    dose: 'cheia',
    how: 'Um bloco de cor colado na borda, com os itens em texto limpo.',
    here: 'O menu ao lado: uma faixa de cor, sem sombra nem contorno.',
  },
  {
    id: 'botoes',
    name: 'Botões',
    icon: 'button',
    dose: 'meia',
    how: 'Cor forte e um só por tela. Se tudo tem a mesma cor, o botão some entre os blocos.',
    here: 'Os botões desta página: só eles usam essa cor.',
  },
  {
    id: 'campos',
    name: 'Campos de formulário',
    icon: 'field',
    dose: 'meia',
    how: 'Um campo sem borda nenhuma vira um retângulo qualquer. Ele precisa de contorno ou de linha embaixo.',
    here: 'Os trilhos dos controles deslizantes têm contorno, para não sumir no fundo.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Clareza e eficiência. “Sem enfeite: aqui é direto ao ponto.”',
  combina:
    'Tecnologia, bancos digitais, serviços públicos, apps, educação e qualquer marca que queira parecer simples de usar.',
  naoCombina:
    'Luxo artesanal e marcas que vendem tradição, tato ou textura, como vinho, couro e papelaria fina. Ali, o liso parece frio.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    icon: 'chart',
    verdict: 'ok',
    why: 'Muitos dados pedem pouco enfeite. Blocos de cor organizam e gráficos chapados comparam bem.',
  },
  {
    id: 'app',
    label: 'App de celular',
    icon: 'phone',
    verdict: 'ok',
    why: 'É a base do iOS e do Android desde 2013. Tela pequena agradece formas simples.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    icon: 'page',
    verdict: 'ok',
    why: 'Faixas de cor, ícones e um botão forte contam a história rápido. O risco é parecer modelo pronto.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    icon: 'book',
    verdict: 'ok',
    why: 'A interface sai da frente e o texto fica sozinho. Use a cor só nos títulos e nos links.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    icon: 'cart',
    verdict: 'warn',
    why: 'Bom para a interface, mas o botão de comprar precisa gritar. Botão chapado demais perde cliques.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    icon: 'folder',
    verdict: 'warn',
    why: 'Deixa o trabalho aparecer, mas sozinho é neutro demais para contar quem você é.',
  },
]

/* ---------- Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    icon: 'bolt',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Sem texturas nem sombras, é dos estilos mais leves e mais baratos de produzir.',
  },
  {
    term: 'Leitura',
    icon: 'eye',
    figure: '2,4 : 1',
    text: 'é o contraste do branco sobre o turquesa clássico. O mínimo é 4,5. Cor viva pede letra escura.',
  },
  {
    term: 'Clique',
    icon: 'pointer',
    figure: '22%',
    text: 'mais tempo nas páginas com botões e links chapados demais, num teste do Nielsen Norman Group.',
  },
  {
    term: 'Durabilidade',
    icon: 'clock',
    figure: '2013',
    text: 'é quando o iOS 7 faz do flat o padrão. Mais de dez anos depois, ainda é a base de quase toda interface.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Windows Phone e Windows 8',
    text: 'Os ladrilhos de cor chapada e a letra grande da Microsoft, entre 2010 e 2012.',
  },
  {
    name: 'iOS 7',
    text: 'Em 2013, a Apple troca couro, feltro e brilho por ícones planos e muito branco.',
  },
  {
    name: 'Logo do Google',
    text: 'Desde 2015: quatro cores chapadas e uma letra geométrica, sem sombra nem relevo.',
  },
  {
    name: 'Duolingo',
    text: 'Ilustrações de formas simples e cor viva. Os botões ganharam uma borda embaixo, para parecer apertáveis.',
  },
]

/* O nome, em uma linha. */
export const ORIGIN =
  'A grade e a letra vêm do estilo suíço. Na tela, o flat vira tendência entre 2010 e 2013, quando a Microsoft e depois a Apple largam as texturas.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é minimalismo.',
    text: 'Minimalismo é ter pouca coisa. Flat é não ter relevo. Uma página flat pode ser cheia de cor e de informação.',
  },
  {
    term: 'Não é só tirar a sombra.',
    text: 'Sem cor forte, letra e ícones, o que sobra é uma página cinza. Desligue as peças lá em cima e veja.',
  },
  {
    term: 'Não é Material Design.',
    text: 'O Material, do Google, parte do flat e devolve um pouco de sombra para dizer o que está por cima.',
  },
  {
    term: 'Não é sem hierarquia.',
    text: 'Sem sombra, quem diz o que importa é a cor, o tamanho da letra e o espaço em volta.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'estilos/esqueumorfismo', why: 'O estilo de couro e brilho que o flat substituiu.' },
  { to: 'estilos/material-design', why: 'O flat com um pouco de sombra de volta.' },
  { to: 'estilos/estilo-suico', why: 'De onde vêm a grade e a letra sem serifa.' },
  { to: 'estilos/minimalismo', why: 'O vizinho com que o flat mais se confunde.' },
  { to: 'cores/contraste-e-leitura', why: 'Como ler bem sobre cor viva.' },
  { to: 'padroes/estados-de-um-botao', why: 'Como mostrar que um botão é clicável sem relevo.' },
]
