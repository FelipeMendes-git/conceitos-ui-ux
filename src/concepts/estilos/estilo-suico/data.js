/*
 * Textos e números da tela de Estilo suíço que mais de uma peça usa.
 */

/* As seções da página, na ordem do sumário da abertura. "ready" diz quais já
   existem: uma seção ainda não construída apareceria no sumário sem link. */
export const SECTIONS = [
  { number: 1, id: 'as-seis-regras', title: 'As seis regras', ready: true },
  { number: 2, id: 'pecas-de-um-site', title: 'Peças de um site', ready: true },
  { number: 3, id: 'sete-sites-medidos', title: 'Sete sites medidos', ready: true },
  { number: 4, id: 'cartaz-e-sistema', title: 'Cartaz e sistema', ready: true },
  { number: 5, id: 'o-que-comunica', title: 'O que comunica', ready: true },
  { number: 6, id: 'quanto-custa', title: 'Quanto custa', ready: true },
  { number: 7, id: 'de-onde-vem', title: 'De onde vem', ready: true },
  { number: 8, id: 'o-que-nao-e', title: 'O que não é', ready: true },
  { number: 9, id: 'para-ir-alem', title: 'Para ir além', ready: true },
]

/* Esta página, medida com o mesmo script dos sites (versão de produção, janela
   de 1440 × 900 px, sem rolar), para entrar no quadro ao lado deles e na ficha
   de custos. Medido em 2026-11-29.
   - Texto à esquerda: 98%; o resto são os números das tabelas, à direita de
     propósito.
   - Caixa alta: 0,6%, toda do rótulo do menu comum ("UI/UX · guia visual").
   - Peso: 96 kB de código e estilos, mais as letras (Schibsted Grotesk, 46 kB;
     e as da pele padrão, que a casca ainda baixa, 125 kB). */
export const THIS_PAGE = {
  left: '98%',
  caps: '0,6%',
  weight: '0,26 MB',
}

/* As quatro composições da abertura, todas na mesma grade. */
export const COMPOSITIONS = [
  {
    id: 'bandeira',
    name: 'Bandeira',
    caption: 'O título ocupa a grade inteira. A escala vira a imagem.',
  },
  {
    id: 'escada',
    name: 'Escada',
    caption: 'Um degrau em diagonal: movimento sem sair da grade.',
  },
  {
    id: 'coluna',
    name: 'Coluna',
    caption: 'O título sobe pela margem. O resto fica livre.',
  },
  {
    id: 'campo',
    name: 'Campo',
    caption: 'O vazio é parte da composição, não sobra.',
  },
]

/* Com a grade à mostra, a abertura diz em que colunas está o título de cada
   composição, para o leitor conferir nas linhas. Uma frase por grade (12, 8
   ou 4 colunas), porque cada composição tem uma versão para cada uma. */
export const TITLE_COLUMNS = {
  bandeira: {
    12: 'O título ocupa as colunas 1 a 12.',
    8: 'O título ocupa as colunas 1 a 8.',
    4: 'O título ocupa as colunas 1 a 4.',
  },
  escada: {
    12: '“Estilo” ocupa as colunas 1 a 6; “suíço”, as colunas 7 a 12.',
    8: '“Estilo” ocupa as colunas 1 a 4; “suíço”, as colunas 5 a 8.',
    4: '“Estilo” ocupa as colunas 1 a 3; “suíço”, as colunas 2 a 4.',
  },
  coluna: {
    12: 'O título ocupa as colunas 1 e 2.',
    8: 'O título ocupa as colunas 1 e 2.',
    4: 'O título ocupa a coluna 1.',
  },
  campo: {
    12: 'O título ocupa as colunas 7 a 12.',
    8: 'O título ocupa as colunas 5 a 8.',
    4: 'O título ocupa as colunas 2 a 4.',
  },
}

/* Os tamanhos de letra da página, cada um com o peso em que é usado (o título
   da abertura é medido na hora, porque acompanha a largura da grade). */
export const TYPE_SCALE = [
  { name: 'Nota', px: 14, weight: 400 },
  { name: 'Texto', px: 18, weight: 400 },
  { name: 'Subtítulo', px: 24, weight: 700 },
  { name: 'Seção', px: 36, weight: 700 },
]

/* Os três pesos da única família da página. */
export const WEIGHTS = [
  { name: 'Regular', weight: 400 },
  { name: 'Negrito', weight: 700 },
  { name: 'Preto', weight: 900 },
]

/* Os dois vermelhos da regra "Cor como sinal", com o contraste de cada um
   sobre o branco, calculado pela fórmula do W3C. */
export const REDS = [
  {
    id: 'pagina',
    swatch: 'var(--sw-red)',
    name: 'O vermelho desta página',
    ratio: '4,8',
    verdict: 'Passa.',
  },
  {
    id: 'bandeira',
    swatch: 'var(--sw-flag-red)',
    name: 'O vermelho puro da bandeira suíça',
    ratio: '4,0',
    verdict: 'Reprova.',
  },
]

/* ---------- Peças de um site ----------
   Como cada peça fica no estilo, o que os sites medidos afrouxam e onde ela
   está nesta página. "span" é quantas colunas da grade de 12 a coluna ocupa. */
export const PIECE_COLUMNS = [
  { key: 'piece', label: 'Peça', span: 2 },
  { key: 'swiss', label: 'No estilo suíço', short: 'No suíço', span: 3 },
  { key: 'loose', label: 'Os sites afrouxam', short: 'Nos sites', span: 2 },
  { key: 'here', label: 'Nesta página', short: 'Aqui', span: 2 },
]

export const PIECES = [
  {
    id: 'menu',
    head: 'Menu',
    cells: {
      swiss: 'Palavras alinhadas à esquerda; o item atual marcado por cor ou peso.',
      loose: 'Um ícone ao lado de cada palavra (SBB).',
      here: 'O menu do guia.',
    },
  },
  {
    id: 'botao',
    head: 'Botão',
    cells: {
      swiss: 'Retângulo cheio, rótulo em texto, sem sombra.',
      loose: 'Cantos de pílula (SBB, museu, Vercel).',
      here: '“Mostrar a grade”.',
    },
  },
  {
    id: 'link',
    head: 'Link',
    cells: {
      swiss: 'A palavra sublinhada.',
      loose: 'Uma seta depois do texto (Vitsœ, Grilli Type).',
      here: 'O sumário.',
    },
  },
  {
    id: 'bloco',
    head: 'Bloco',
    cells: {
      swiss: 'Um trecho da grade separado por fio fino, no lugar do cartão.',
      loose: 'Fundo cinza com cantos de 8 px (SBB).',
      here: 'As seis regras.',
    },
  },
  {
    id: 'tabela',
    head: 'Tabela',
    cells: {
      swiss: 'Fios finos e números alinhados à direita.',
      loose: '—',
      here: 'O quadro dos sites medidos.',
    },
  },
  {
    id: 'formulario',
    head: 'Formulário',
    cells: {
      swiss: 'Rótulo em cima, campo retangular, erro escrito.',
      loose: 'Campos sobre um fundo arredondado (SBB).',
      here: '—',
    },
  },
]

/* ---------- Sete sites medidos ----------
   Medição nossa em 2026-11-29: a página inicial de cada site, em janela de
   1440 × 900 px, sem login, recusando os cookies não essenciais. "accent" é a
   cor de destaque medida, mostrada numa amostra antes do nome. */
/* A caixa alta (de 0% a 4,3%) fica na conclusão, não numa coluna: com ela, as
   outras colunas ficariam estreitas demais para ler. */
export const SITE_COLUMNS = [
  { key: 'site', label: 'Site', span: 2 },
  { key: 'font', label: 'Letra', span: 2 },
  { key: 'left', label: 'Texto à esquerda', short: 'À esquerda', span: 1, numeric: true },
  { key: 'corners', label: 'Cantos', span: 2 },
  { key: 'accent', label: 'Destaque', span: 1 },
  { key: 'cols', label: 'Colunas', span: 1, numeric: true },
]

export const SITES = [
  {
    id: 'sbb',
    name: 'SBB',
    what: 'ferrovias suíças',
    url: 'https://www.sbb.ch/en',
    font: 'SBB Web',
    left: '100%',
    caps: '0%',
    corners: 'pílula e 8 px',
    accent: { name: 'vermelho', color: '#eb0000' },
    cols: '16',
  },
  {
    id: 'governo',
    name: 'Governo suíço',
    what: 'portal federal',
    url: 'https://www.admin.ch/en',
    font: 'Noto Sans',
    left: '99,7%',
    caps: '0%',
    corners: '2 px',
    accent: { name: 'vermelho', color: '#d8232a' },
    cols: '12',
  },
  {
    id: 'swiss',
    name: 'SWISS',
    what: 'companhia aérea',
    url: 'https://www.swiss.com/ch/en/homepage',
    font: 'CH Sans',
    left: '93%',
    caps: '4,3%',
    corners: '0 a 2 px',
    accent: { name: 'vermelho', color: '#cc0000' },
    cols: '5',
  },
  {
    id: 'museu',
    name: 'Museu de Design de Zurique',
    what: 'museu',
    url: 'https://museum-gestaltung.ch/en/',
    font: 'Riforma',
    left: '97%',
    caps: '0%',
    corners: 'pílula',
    accent: null,
    cols: '12',
  },
  {
    id: 'grilli',
    name: 'Grilli Type',
    what: 'fundição de letras',
    url: 'https://www.grillitype.com/',
    font: 'GT Standard',
    left: '97%',
    caps: '0,2%',
    corners: '2 px',
    accent: null,
    cols: '24',
  },
  {
    id: 'vitsoe',
    name: 'Vitsœ',
    what: 'loja de móveis',
    url: 'https://www.vitsoe.com/',
    font: 'Univers Next Pro',
    left: '98%',
    caps: '0%',
    corners: '2 a 3 px',
    accent: { name: 'azul', color: '#0073b1' },
    cols: '4',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    what: 'plataforma de software',
    url: 'https://vercel.com/',
    font: 'Geist',
    left: '97%',
    caps: '1,4%',
    corners: 'pílula e 6 px',
    accent: { name: 'azul', color: '#0070f3' },
    cols: '12',
  },
]

/* ---------- Cartaz e sistema ---------- */
export const FIT_VERDICTS = {
  ecommerce: {
    verdict: 'ok',
    why: 'Cartaz na vitrine, sistema no pagamento, com as mesmas regras. A emoção fica com a foto do produto.',
  },
  landing: {
    verdict: 'warn',
    why: 'Cartaz: abre forte. Mas a versão genérica parece modelo pronto, e campanha de festa pede calor.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Sistema: grade, hierarquia e tabelas. É onde o método mais rende.',
  },
  app: {
    verdict: 'ok',
    why: 'Sistema: quatro colunas e o tamanho fazem a ordem. Cuidado com letra pequena e fina.',
  },
  blog: {
    verdict: 'ok',
    why: 'Sistema: nasceu no impresso. Texto à esquerda, linhas curtas.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Cartaz: mostra rigor. O risco é ficar igual aos outros.',
  },
}

/* ---------- O que comunica ---------- */
export const SAYS = [
  {
    term: 'Combina com',
    text: 'Quem precisa ser entendido com pressa: transporte, governo, saúde, software, museus.',
  },
  {
    term: 'Não combina com',
    text: 'Marcas que vendem calor, festa ou fartura. Ali, o estilo soa frio.',
  },
  {
    term: 'Ressalva',
    text: 'Nos estudos, a letra sem serifa, sozinha, não passa nem tira confiança. A confiança vem da ordem.',
  },
  {
    term: 'Risco',
    text: 'Em 2026, o centro de arte Kunsthalle Basel trocou uma identidade “neutra demais” por uma mais calorosa.',
  },
]

/* ---------- Quanto custa ----------
   "figure" é o número que resume o custo; o da velocidade é o peso desta
   página, medido (THIS_PAGE). */
export const COSTS = [
  {
    term: 'Velocidade',
    figure: THIS_PAGE.weight,
    text: 'é o peso desta página. Letra, fio e cor quase não pesam; o que pesa é foto e código. A SWISS carrega pelo menos 7,5 MB.',
  },
  {
    term: 'Leitura',
    figure: '4,0 para 1',
    text: 'é o contraste do vermelho puro sobre o branco: reprova em texto pequeno. Letra fina, miúda ou em caixa alta também atrapalha. No resto, o estilo ajuda a ler.',
  },
  {
    term: 'Produção',
    figure: '1 família',
    text: 'basta, mas sem enfeite cada desalinhamento aparece. Em troca, é barato de manter: as mesmas regras servem a todas as páginas.',
  },
  {
    term: 'Durabilidade',
    figure: '70 anos',
    text: 'de uso. O risco é ficar igual a todo mundo: grifes que trocaram os logotipos por letras parecidas voltaram atrás.',
  },
]

/* ---------- De onde vem ---------- */
export const HISTORY = [
  {
    term: '2007',
    text: 'A grade chega ao web design numa palestra de Khoi Vinh, do site do New York Times, e Mark Boulton.',
  },
  {
    term: '2010',
    text: 'O Metro, da Microsoft, leva o estilo ao celular. A equipe cita o designer suíço Josef Müller-Brockmann.',
  },
  {
    term: '2012',
    text: 'O Bootstrap, kit de montar sites, adota a grade de 12 colunas, divisível por 2, 3, 4 e 6.',
  },
  {
    term: '2014',
    text: 'O Material Design, do Google, adota os fundamentos do impresso.',
  },
  {
    term: '2017',
    text: 'Os navegadores passam a entender grades de colunas e linhas.',
  },
  {
    term: '2023',
    text: 'A Vercel lança a Geist, inspirada no design suíço, e a Confederação Suíça abre o seu sistema de design.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é minimalismo.',
    text: 'O suíço organiza e pode ser denso, como o quadro dos sites medidos.',
  },
  {
    term: 'Não é usar Helvetica.',
    text: 'O modelo pronto usa letras parecidas e perde a grade e a assimetria.',
  },
  {
    term: 'Não é flat design.',
    text: 'O flat herdou o estilo, mas trata de superfícies e ícones.',
  },
  {
    term: 'Não é rígido.',
    text: 'A grade dá as linhas; a abertura mostra quatro composições sobre ela.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'estilos/bento-grid', why: 'A grade suíça virada em caixas de tamanhos diferentes.' },
  { to: 'estilos/minimalismo', why: 'Tirar até sobrar o essencial.' },
  { to: 'estilos/flat-design', why: 'O visual chapado que herdou o suíço.' },
  { to: 'estilos/editorial', why: 'A cara de revista.' },
  { to: 'tipografia/hierarquia-tipografica', why: 'Tamanho e peso guiando a leitura.' },
]
