/*
 * Textos da tela "Personalidade das fontes".
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Google Fonts (fonts.google.com): as famílias desta página e a licença
 *   aberta SIL Open Font License, que permite uso comercial sem pagar.
 *   O Google Fonts foi lançado em maio de 2010.
 * - Airbnb Design, "Introducing Airbnb Cereal" (2018): fonte própria,
 *   arredondada, para a marca soar acolhedora.
 * - Netflix, apresentação da Netflix Sans (2018): fonte própria no lugar da
 *   Gotham, que tinha licença paga.
 * - Mailchimp e Collins, nova identidade (2018): títulos na Cooper Light,
 *   serifada e macia.
 * - IBM Design, "IBM Plex" (2017): família própria e aberta no lugar da
 *   Helvetica.
 * - Nielsen Norman Group e WCAG 2.2: texto corrido a partir de 16 px; fonte
 *   decorativa só em títulos.
 */

/* As pilhas de fonte. A primeira vem do Google Fonts (theme.css); as outras
   são a reserva caso ela não carregue. */
export const F = {
  system: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  garamond: "'EB Garamond', Garamond, Georgia, serif",
  bodoni: "'Bodoni Moda', Didot, 'Bodoni 72', Georgia, serif",
  jost: "'Jost', 'Futura', 'Century Gothic', sans-serif",
  inter: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  nunito: "'Nunito', 'Arial Rounded MT Bold', 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', Consolas, 'Courier New', monospace",
  anton: "'Anton', Impact, 'Arial Narrow', sans-serif",
  archivo: "'Archivo', 'Arial Narrow', Arial, sans-serif",
}

/*
 * As vozes do laboratório. "display" é a letra dos títulos; "body", a do
 * texto. "traits" diz como cada traço aparece na voz (seção "De onde vem a
 * voz"). A ordem é a dos botões.
 */
export const VOICES = [
  {
    id: 'classica',
    name: 'Clássica',
    caption: 'Tradição',
    fonts: 'EB Garamond',
    display: F.garamond,
    passa: 'Tradição, cuidado e confiança. “Estamos aqui há muito tempo.”',
    like: 'um escritório de advocacia, uma editora ou uma universidade',
    combina: 'Advocacia, editoras, vinhos, universidades, jornais.',
    evite: 'Apps de entrega, jogos, marcas que querem parecer jovens.',
    traits: {
      serifa: 'com serifa',
      contraste: 'médio',
      pontas: 'finas e pontudas',
      largura: 'normal',
      espaco: 'cada letra na sua largura',
      peso: 'regular',
    },
  },
  {
    id: 'elegante',
    name: 'Elegante',
    caption: 'Luxo',
    fonts: 'Bodoni Moda e Jost',
    display: F.bodoni,
    passa: 'Exclusividade e sofisticação. “Não é para todo mundo.”',
    like: 'uma revista de moda ou uma joalheria',
    combina: 'Moda, beleza, joias, hotéis, perfumes.',
    evite: 'Promoções, ferramentas, serviço público: soa distante.',
    traits: {
      serifa: 'com serifa, no título',
      contraste: 'altíssimo',
      pontas: 'finas como agulha',
      largura: 'normal',
      espaco: 'cada letra na sua largura',
      peso: 'título pesado, texto leve',
    },
  },
  {
    id: 'moderna',
    name: 'Moderna',
    caption: 'Clareza',
    fonts: 'Inter',
    display: F.inter,
    passa: 'Eficiência e clareza. “Funciona e não toma seu tempo.”',
    like: 'um banco digital ou um app de trabalho',
    combina: 'Bancos digitais, sistemas, startups, serviços públicos.',
    evite: 'Marcas que querem calor ou tradição: pode soar genérica.',
    traits: {
      serifa: 'sem serifa',
      contraste: 'quase nenhum',
      pontas: 'retas',
      largura: 'normal',
      espaco: 'cada letra na sua largura',
      peso: 'do leve ao pesado',
    },
  },
  {
    id: 'amigavel',
    name: 'Amigável',
    caption: 'Simpatia',
    fonts: 'Nunito',
    display: F.nunito,
    passa: 'Simpatia e acolhimento. “Pode chegar, é fácil.”',
    like: 'uma escola, um app de pets ou um serviço de entrega',
    combina: 'Educação, crianças, pets, saúde preventiva, comida.',
    evite: 'Jurídico e finanças de alto valor: pode soar pouco sério.',
    traits: {
      serifa: 'sem serifa',
      contraste: 'nenhum',
      pontas: 'redondas',
      largura: 'um pouco larga',
      espaco: 'cada letra na sua largura',
      peso: 'encorpado',
    },
  },
  {
    id: 'tecnica',
    name: 'Técnica',
    caption: 'Precisão',
    fonts: 'JetBrains Mono',
    display: F.mono,
    passa: 'Precisão e bastidor. “Feito por quem entende do assunto.”',
    like: 'uma ferramenta para programadores ou um laboratório',
    combina: 'Ferramentas de programação, tecnologia, ciência, estúdios.',
    evite: 'Texto longo para público leigo: cansa e soa fria.',
    traits: {
      serifa: 'quase sem serifa',
      contraste: 'nenhum',
      pontas: 'retas',
      largura: 'larga',
      espaco: 'todas com a mesma largura',
      peso: 'regular',
    },
  },
  {
    id: 'impacto',
    name: 'Impacto',
    caption: 'Urgência',
    fonts: 'Anton e Archivo',
    display: F.anton,
    passa: 'Força e urgência. “Agora, e sem rodeio.”',
    like: 'uma academia, um evento de esporte ou uma liquidação',
    combina: 'Esporte, academias, eventos, música, varejo em promoção.',
    evite: 'Saúde, finanças, luto: grita onde devia acalmar.',
    traits: {
      serifa: 'sem serifa',
      contraste: 'baixo',
      pontas: 'retas e duras',
      largura: 'bem estreita',
      espaco: 'cada letra na sua largura',
      peso: 'muito pesado',
    },
  },
  {
    id: 'padrao',
    name: 'Do aparelho',
    caption: 'Ninguém escolheu',
    fonts: 'a letra do sistema',
    display: F.system,
    passa: 'Nada em especial. É a letra do celular ou do computador de quem visita, e muda de um para outro.',
    like: 'qualquer site, e por isso nenhum',
    traits: {
      serifa: 'depende do aparelho',
      contraste: 'depende do aparelho',
      pontas: 'depende do aparelho',
      largura: 'depende do aparelho',
      espaco: 'depende do aparelho',
      peso: 'depende do aparelho',
    },
  },
]

/* ---------- De onde vem a voz ----------
   Cada traço é mostrado com duas letras lado a lado, uma em cada ponta. */
export const TRAITS = [
  {
    id: 'serifa',
    name: 'Serifa',
    text: 'O pezinho nas pontas da letra. Com ele, ela lembra livro e jornal. Sem ele, lembra tela e produto.',
    sample: 'Ag',
    pair: [
      { label: 'Com', family: F.garamond, weight: 500 },
      { label: 'Sem', family: F.inter, weight: 500 },
    ],
  },
  {
    id: 'contraste',
    name: 'Contraste do traço',
    text: 'A diferença entre o traço fino e o grosso. Muito contraste soa caro e de moda; nenhum soa firme e estável.',
    sample: 'Ag',
    pair: [
      { label: 'Alto', family: F.bodoni, weight: 600 },
      { label: 'Nenhum', family: F.nunito, weight: 600 },
    ],
  },
  {
    id: 'pontas',
    name: 'Pontas',
    text: 'Ponta redonda é macia e simpática. Ponta reta e cortada é firme e séria, às vezes dura.',
    sample: 'tr',
    pair: [
      { label: 'Redonda', family: F.nunito, weight: 900 },
      { label: 'Reta', family: F.archivo, weight: 800 },
    ],
  },
  {
    id: 'largura',
    name: 'Largura',
    text: 'Letra estreita cabe grande e grita: urgência, esporte, liquidação. Letra larga respira: calma e espaço.',
    sample: 'Ag',
    pair: [
      { label: 'Estreita', family: F.archivo, weight: 800, stretch: '62%' },
      { label: 'Larga', family: F.archivo, weight: 800, stretch: '125%' },
    ],
  },
  {
    id: 'espaco',
    name: 'Largura fixa',
    text: 'Na letra de máquina, o i ocupa o mesmo espaço que o M. Soa técnico, de código e de recibo.',
    sample: 'iiMM',
    pair: [
      { label: 'Fixa', family: F.mono, weight: 500 },
      { label: 'Variável', family: F.inter, weight: 500 },
    ],
  },
  {
    id: 'peso',
    name: 'Peso',
    text: 'Traço grosso fala alto e passa força. Traço fino fala baixo e passa delicadeza, mas some em tamanho pequeno.',
    sample: 'Ag',
    pair: [
      { label: 'Fino', family: F.inter, weight: 300 },
      { label: 'Grosso', family: F.inter, weight: 800 },
    ],
  },
]

/* A frase que abre o teste de vozes. O leitor pode trocar. */
export const DEFAULT_PHRASE = 'Sua entrega chega amanhã.'

/* ---------- Onde aplicar ----------
   "dose": quanta personalidade a letra pode ter naquele tipo de site.
   "voices": as vozes que combinam, escritas nelas mesmas. */
export const FIT = [
  {
    id: 'landing',
    label: 'Landing page',
    dose: 3,
    voices: ['impacto', 'elegante', 'amigavel'],
    why: 'Um título grande e pouco texto: é onde a voz pode falar mais alto.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    dose: 3,
    voices: ['elegante', 'tecnica', 'impacto'],
    why: 'A letra faz parte do trabalho mostrado. Vale arriscar no título.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    dose: 2,
    voices: ['classica', 'elegante'],
    why: 'Serifa boa de ler em texto longo passa a credibilidade de jornal e revista.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    dose: 2,
    voices: ['moderna', 'amigavel'],
    why: 'Preço e botão são lidos de primeira. A voz fica no logo e nas campanhas.',
  },
  {
    id: 'app',
    label: 'App de celular',
    dose: 1,
    voices: ['moderna', 'amigavel'],
    why: 'Letra pequena em tela pequena: personalidade discreta, leitura primeiro.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    dose: 1,
    voices: ['moderna', 'tecnica'],
    why: 'Números e tabelas pedem letra neutra, com algarismos do mesmo tamanho.',
  },
]

export const DOSES = { 1: 'Voz discreta', 2: 'Voz média', 3: 'Voz alta' }

/* ---------- Quanto custa ----------
   O peso é o desta página (PAGE_WEIGHT, em index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa de letras, com sete vozes. Um site de verdade usa uma ou duas: cada estilo pesa uns 20 a 40 kB.',
  },
  {
    term: 'Licença',
    figure: 'R$ 0',
    text: 'para todas as fontes desta página, de licença aberta. Fontes de catálogo pago costumam cobrar pelo número de visitas do site.',
  },
  {
    term: 'Leitura',
    figure: '16 px',
    text: 'é o mínimo para texto corrido. Letra com muita personalidade fica no título; no parágrafo, ela cansa.',
  },
  {
    term: 'Durabilidade',
    figure: 'Moda passa',
    text: 'A fonte do momento data o site. Uma voz clássica ou neutra dura anos; a da moda pede troca antes.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Airbnb',
    year: '2018',
    text: 'Criou a Cereal, uma letra própria de pontas macias, para o site e o app soarem acolhedores.',
  },
  {
    name: 'Netflix',
    year: '2018',
    text: 'Trocou a Gotham pela Netflix Sans. Ganhou uma voz só sua e parou de pagar licença pela letra.',
  },
  {
    name: 'Mailchimp',
    year: '2018',
    text: 'Pôs os títulos na Cooper, serifada e macia: retrô, bem-humorada, longe do jeitão de software.',
  },
  {
    name: 'IBM',
    year: '2017',
    text: 'Largou a Helvetica pela Plex, família própria e aberta: técnica, mas menos fria.',
  },
]

/* A origem, em uma linha. */
export const ORIGIN =
  'Até 2010, mais ou menos, quase todo site usava a letra que já estava no computador: Arial, Times, Verdana. Com as fontes da web, a página passou a escolher a própria voz.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é gosto pessoal.',
    text: 'A fonte certa é a que fala como a marca, não a que parece mais bonita para quem escolhe.',
  },
  {
    term: 'Não é enfeite.',
    text: 'A voz errada atrapalha: uma cobrança escrita em letra de festa parece piada.',
  },
  {
    term: 'Não é anatomia.',
    text: 'Os nomes das partes da letra têm tela própria. Aqui interessa o que elas fazem sentir.',
  },
  {
    term: 'Não é combinação.',
    text: 'Como juntar duas fontes na mesma página é assunto de outra tela.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'tipografia/familias-tipograficas', why: 'Serifadas, sem serifa, de máquina: as famílias por trás das vozes.' },
  { to: 'tipografia/anatomia-da-letra', why: 'O nome de cada parte da letra.' },
  { to: 'tipografia/combinacao-de-fontes', why: 'Como juntar uma voz de título e uma de texto.' },
  { to: 'tipografia/legibilidade', why: 'Até onde a personalidade pode ir sem atrapalhar a leitura.' },
  { to: 'cores/psicologia-das-cores', why: 'A outra metade da voz de uma marca.' },
]
