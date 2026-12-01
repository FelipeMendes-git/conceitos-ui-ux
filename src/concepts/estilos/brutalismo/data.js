/*
 * Textos e números da tela de Brutalismo e neobrutalismo.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Nielsen Norman Group, "Brutalism and Antidesign", Kate Moran, 05/11/2017
 *   (nngroup.com/articles/brutalism-antidesign): brutalismo como visual cru
 *   que lembra os sites do começo dos anos 90 (Craigslist, Drudge Report);
 *   o Craigslist é assim por limite técnico do fim dos anos 90, não por
 *   estilo; o antidesign (feio e confuso de propósito) só funciona para
 *   público de artistas ou produto de entretenimento; site da conferência
 *   Bloomberg Businessweek Design 2016; Adult Swim como bom uso.
 * - Nielsen Norman Group, "Neobrutalism: Definition and Best Practices",
 *   Hayat Sheikh, 11/04/2025 (nngroup.com/articles/neobrutalism): alto
 *   contraste, blocos, cores fortes, contorno grosso, sombra sólida de uma cor
 *   deslocada (ex.: 4 px); mais colorido e ordenado que o brutalismo; 2 a 3
 *   cores fortes; títulos com o dobro do tamanho do texto; cuidado com amarelo
 *   e ciano juntos; Figma, Gumroad e a loja da Tony's Chocolonely como
 *   exemplos.
 * - Smashing Magazine, "The Split Personality Of Brutalist Web Development",
 *   Frederick O'Brien, 08/01/2020: o nome vem de "béton brut" (concreto cru);
 *   Reyner Banham, "The New Brutalism", 1955; Pascal Deville cunhou o termo
 *   para a web e criou o diretório Brutalist Websites em 2014; fundo claro,
 *   texto preto e link azul; Craigslist "quase igual há 20 anos"; Bloomberg.com
 *   no ar em 2016, refinado em 2018.
 * - Gumroad, "Behind Gumroad's New Design System": redesenho lançado na Black
 *   Friday de 2021. (O texto não nomeia o estilo; quem chama o Gumroad de
 *   neobrutalista é a NN/g.)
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

/* Os dois modos da página. */
export const MODES = [
  {
    id: 'neo',
    name: 'Neobrutalismo',
    short: 'Neo',
    caption: 'Contorno grosso, sombra dura e cor chapada. O cru, arrumado.',
  },
  {
    id: 'bruto',
    name: 'Brutalismo',
    short: 'Bruto',
    caption: 'O navegador sem enfeite: preto no branco, link azul, letra do sistema.',
  },
]

/* As seis peças de cada modo. Cada uma liga e desliga na página inteira. */
export const PIECES = {
  neo: [
    {
      id: 'contorno',
      name: 'Contorno preto grosso',
      does: 'Uma linha preta de dois a quatro pixels em volta de cada caixa, botão e etiqueta. É ela que desenha a página.',
      off: 'Sem contorno, as caixas brancas somem no papel e sobra só a sombra solta.',
    },
    {
      id: 'sombra',
      name: 'Sombra dura',
      does: 'Uma cópia preta da caixa, deslocada para baixo e para a direita, sem desfoque nenhum. Parece recortada.',
      off: 'Sem a sombra, a página fica chapada e perde o volume de papel colado.',
    },
    {
      id: 'cor',
      name: 'Cor chapada',
      does: 'Duas ou três cores fortes e lisas, sem degradê, sempre com letra preta por cima.',
      off: 'Sem cor, sobra o esqueleto preto e branco: quase o brutalismo de volta.',
    },
    {
      id: 'letra',
      name: 'Letra grossa e seca',
      does: 'Uma letra sem serifa, pesada nos títulos, com as letras apertadas. Fala alto e não enfeita.',
      off: 'Com a letra comum do sistema, os títulos perdem a voz e a página parece um formulário.',
    },
    {
      id: 'cantos',
      name: 'Cantos firmes',
      does: 'Cantos retos ou quase retos. A forma é de bloco, não de bolha.',
      off: 'Com cantos muito redondos, tudo amolece e a página vira outra coisa.',
    },
    {
      id: 'afunda',
      name: 'Clique que afunda',
      does: 'Ao apertar, o botão entra na própria sombra, como uma tecla física. Aperte um botão desta página e sinta.',
      off: 'Sem o afundar, o botão não responde ao toque e parece desenho.',
    },
  ],
  bruto: [
    {
      id: 'navegador',
      name: 'O padrão do navegador',
      does: 'Link azul sublinhado e letra Times: o que o navegador mostra quando ninguém escolhe nada.',
      off: 'Sem o padrão, o link perde o azul e a página perde a sinceridade: parece só um site sem graça.',
    },
    {
      id: 'maquina',
      name: 'Letra de máquina',
      does: 'Números, etiquetas e rótulos em letra de máquina de escrever, cada caractere com a mesma largura.',
      off: 'Sem a letra de máquina, os rótulos se misturam ao texto e a página perde o ar de documento.',
    },
    {
      id: 'grade',
      name: 'Grade à mostra',
      does: 'Linhas finas separando tudo, como numa tabela. A estrutura não se esconde.',
      off: 'Sem as linhas, os blocos flutuam soltos e fica difícil saber onde um acaba.',
    },
    {
      id: 'cru',
      name: 'Nenhum acabamento',
      does: 'Nada de canto redondo, sombra ou papel tingido. O que se vê é o material.',
      off: 'Com acabamento, a página fica bonitinha e deixa de ser brutalista.',
    },
    {
      id: 'escala',
      name: 'Escala brusca',
      does: 'Títulos enormes ao lado de texto miúdo, sem degraus no meio. A hierarquia vem no grito.',
      off: 'Com títulos comportados, a página fica plana e o olho não sabe onde começar.',
    },
    {
      id: 'contraste',
      name: 'Preto no branco',
      does: 'Preto puro sobre branco puro. O contraste máximo, sem meio-tom.',
      off: 'Com cinza sobre bege, a página fica educada demais e perde a firmeza.',
    },
  ],
}

/* Onde cada parte de um site leva cada estilo. Dose: 'cheia', 'meia' ou
   'sem'. */
export const SITE_PIECES = [
  {
    name: 'Abertura',
    bruto: { dose: 'cheia', how: 'Um título enorme em letra de sistema, sem imagem. Funciona se o assunto segura.' },
    neo: { dose: 'cheia', how: 'Uma placa de cor com contorno e sombra em volta do título e do botão principal.' },
  },
  {
    name: 'Menu e navegação',
    bruto: { dose: 'cheia', how: 'Uma lista de links azuis. Feio e imbatível: todo mundo sabe que é clicável.' },
    neo: { dose: 'meia', how: 'Contorno no menu e sombra só no item ativo, para o olho achar onde está.' },
  },
  {
    name: 'Botões',
    bruto: { dose: 'meia', how: 'O botão do próprio navegador, ou um link. Sem cara de botão, ele precisa de um rótulo claro.' },
    neo: { dose: 'cheia', how: 'O lugar do estilo: cor cheia, contorno, sombra dura e o clique que afunda.' },
  },
  {
    name: 'Cartões e listas',
    bruto: { dose: 'cheia', how: 'Uma tabela ou uma lista com linhas finas. Muita informação num espaço só.' },
    neo: { dose: 'meia', how: 'Fundo branco, contorno e uma etiqueta de cor. A sombra só no cartão em foco.' },
  },
  {
    name: 'Formulário e carrinho',
    bruto: { dose: 'meia', how: 'Campos do navegador, rótulo em cima. Simples ajuda quem preenche.' },
    neo: { dose: 'meia', how: 'Campo com contorno grosso e foco bem visível. Cor só no botão de concluir.' },
  },
  {
    name: 'Texto longo',
    bruto: { dose: 'sem', how: 'Linha curta e espaço entre parágrafos. Times sem cuidado de medida cansa.' },
    neo: { dose: 'sem', how: 'Texto no fundo liso, sem caixa nem sombra em volta de cada parágrafo.' },
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = [
  {
    term: 'O brutalismo passa',
    text: 'Franqueza e conteúdo acima da forma. “Não estamos tentando te vender nada além do que está escrito.”',
  },
  {
    term: 'O neobrutalismo passa',
    text: 'Confiança, bom humor e um pé na internet dos anos 90. Moderno sem ser polido.',
  },
  {
    term: 'Combina com',
    text: 'Bruto: arte, arquitetura, notícia, portfólio de designer. Neo: produto digital, ferramenta de criação, marca jovem, comida e bebida.',
  },
  {
    term: 'Não combina com',
    text: 'Quem vende calma, luxo discreto ou segurança delicada: saúde, banco tradicional, hotel de luxo. Ali, o cru soa como descuido.',
  },
]

/* ---------- Onde aplicar ----------
   Dois vereditos por tipo de site: um para cada estilo. */
export const FIT = {
  ecommerce: {
    bruto: { verdict: 'avoid', why: 'A loja precisa de foto bonita e confiança. O cru afasta quem vai pagar.' },
    neo: { verdict: 'warn', why: 'Bom para marcas jovens. A página do produto e o carrinho pedem dose menor.' },
  },
  landing: {
    bruto: { verdict: 'warn', why: 'Chama atenção pela estranheza, mas só se o público entender a piada.' },
    neo: { verdict: 'ok', why: 'Botões que gritam, blocos claros, uma ação: é onde o estilo rende mais.' },
  },
  dashboard: {
    bruto: { verdict: 'warn', why: 'Tabelas densas e sem enfeite funcionam. Falta hierarquia para dados importantes.' },
    neo: { verdict: 'warn', why: 'Contorno grosso em tudo cansa com horas de uso. Use nos destaques.' },
  },
  app: {
    bruto: { verdict: 'avoid', why: 'No celular, o link miúdo e a falta de botão viram toque errado.' },
    neo: { verdict: 'ok', why: 'Botões grandes e com volume são fáceis de achar e de apertar com o dedo.' },
  },
  blog: {
    bruto: { verdict: 'ok', why: 'Texto, link e nada mais. Rápido e honesto, se a coluna for estreita.' },
    neo: { verdict: 'warn', why: 'Nas capas e nos títulos. O texto longo vai no liso.' },
  },
  portfolio: {
    bruto: { verdict: 'ok', why: 'Para artistas e designers, é uma assinatura e uma posição.' },
    neo: { verdict: 'ok', why: 'Para quem faz produto, ilustração ou marca, mostra personalidade sem bagunça.' },
  },
}

/* ---------- Quanto custa ----------
   "figure" é o número que resume cada custo. O peso é desta página, medido na
   versão de produção (PAGE_WEIGHT, em index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa, letras incluídas. Só o modo neo precisa de letra baixada; o bruto usa Times e Courier, que já estão no computador. Nenhum dos dois estilos usa imagem.',
  },
  {
    term: 'Leitura',
    figure: '9,4 para 1',
    text: 'é o contraste do link azul do navegador sobre o branco: passa com folga. No neo, o risco é a letra branca: sobre o rosa desta página, daria 1,9 para 1. Por isso toda cor aqui leva letra preta.',
  },
  {
    term: 'Produção',
    figure: '6 peças',
    text: 'fazem cada estilo. O neo é rápido de montar e fácil de manter em todo o site. O bruto é barato de construir e difícil de acertar: entre cru e malfeito, a linha é fina.',
  },
  {
    term: 'Durabilidade',
    figure: '20 anos',
    text: 'quase sem mudar: a idade do visual do Craigslist em 2020. O bruto não sai de moda porque nunca entrou. O neo é tendência de agora e vai datar quando a onda passar.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    style: 'Bruto',
    year: 'anos 90',
    name: 'Craigslist',
    text: 'Classificados em links azuis numa página branca. Ficou assim por limite técnico e nunca mudou, porque funciona.',
  },
  {
    style: 'Bruto',
    year: 'anos 90',
    name: 'Drudge Report',
    text: 'Um site de notícias com manchetes em letra de máquina e tudo em tabela. É o exemplo de brutalismo da NN/g.',
  },
  {
    style: 'Bruto',
    year: '2016',
    name: 'Bloomberg',
    text: 'O novo site de notícias, no ar em 2016, entra nas listas de brutalismo. No mesmo ano, o site de uma conferência de design da Businessweek vai além, para o caos de propósito.',
  },
  {
    style: 'Bruto',
    year: '2017',
    name: 'Adult Swim',
    text: 'O site do canal de animação adulta é citado pela NN/g como bom uso: quem procura entretenimento aceita o estranho.',
  },
  {
    style: 'Neo',
    year: '2021',
    name: 'Gumroad',
    text: 'A plataforma de venda para criadores relança o site na Black Friday. Hoje a página inicial, de contorno preto e blocos rosa e amarelo, é exemplo de neobrutalismo da NN/g.',
  },
  {
    style: 'Neo',
    year: '2025',
    name: 'Figma e Tony’s Chocolonely',
    text: 'A ferramenta de design e a marca de chocolate aparecem como exemplos de neobrutalismo no guia da NN/g de 2025.',
  },
]

/* ---------- De onde vem ---------- */
export const HISTORY = [
  {
    term: '1955',
    text: 'O crítico Reyner Banham chama de “novo brutalismo” a arquitetura de concreto aparente. O nome vem do francês “béton brut”: concreto cru.',
  },
  {
    term: 'anos 90',
    text: 'A web nasce assim por falta de opção: fundo branco, texto preto, link azul. Ninguém chamava isso de estilo.',
  },
  {
    term: '2014',
    text: 'O designer Pascal Deville usa o termo para sites e cria um diretório que junta os exemplos. O cru vira escolha.',
  },
  {
    term: '2016',
    text: 'Grandes sites de notícia e de marca adotam blocos crus. A imprensa fala da moda dos “sites feios de propósito”.',
  },
  {
    term: '2021',
    text: 'Produtos digitais pegam o esqueleto do brutalismo e somam cor, sombra dura e botões gordos. O neobrutalismo ganha força; o Gumroad relança o site nesse ano.',
  },
  {
    term: '2025',
    text: 'A Nielsen Norman Group publica um guia de boas práticas do neobrutalismo: o estilo já é sério o bastante para ter regras.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é site malfeito.',
    text: 'O brutalismo escolhe ficar cru e mantém a página fácil de usar. Site confuso e feio de propósito tem outro nome: antidesign.',
  },
  {
    term: 'Não é site antigo.',
    text: 'O Craigslist é cru porque nasceu nos anos 90. O brutalismo é quem decide, hoje, parecer assim.',
  },
  {
    term: 'Não é Memphis.',
    text: 'Os dois usam contorno grosso. O neobrutalismo põe tudo em grade e no prumo; o Memphis espalha e inclina.',
  },
  {
    term: 'Não é flat design.',
    text: 'O flat também é chapado, mas sem contorno e sem sombra. Ele quer sumir; o neobrutalismo quer aparecer.',
  },
  {
    term: 'Não é minimalismo.',
    text: 'O minimalismo tira coisas e dá acabamento perfeito ao que sobra. O brutalismo deixa o que sobra sem acabamento.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'estilos/memphis', why: 'O contorno grosso com outra atitude: solto e torto.' },
  { to: 'estilos/minimalismo', why: 'Pouco, mas com acabamento.' },
  { to: 'estilos/flat-design', why: 'A cor chapada sem contorno nem sombra.' },
  { to: 'estilos/retro-e-y2k', why: 'Outra volta à internet dos anos 90 e 2000.' },
  { to: 'cores/contraste-e-leitura', why: 'Por que letra preta vai bem em qualquer cor forte.' },
]
