/*
 * Os textos e os números da tela.
 *
 * A tela diz ao leitor quanto ela pesa e de que é feita, e compara esses
 * números com os de sites reais. Por isso eles precisam ser verdadeiros:
 *
 * - Sites: medidos no navegador em 2026-11-28, na página inicial, em janela
 *   de 1440 x 900 px, sem login e sem rolar. O peso é um piso, porque parte
 *   dos arquivos não informa o tamanho. "Cores de fundo" são as cores das
 *   áreas grandes (3% da janela ou mais), sem contar o branco.
 * - Esta página: medida do mesmo jeito, na versão de produção, no mesmo dia.
 *   Sem rolar, 579 kB; rolada até o fim (entram as duas estampas das faixas
 *   de baixo), 817 kB. Fundos em áreas grandes: 13, fora o branco (sete
 *   tintas vivas, o preto e cinco tons claros).
 * - Camadas: as duas letras do letreiro somam 34 kB (Bungee, 14 kB, e Bungee
 *   Inline, 20 kB); as seis imagens de estampa, 521 kB.
 *
 * Se a tela mudar (uma imagem a mais, outra letra), estes números precisam
 * ser medidos de novo.
 */

/** O volume máximo: todas as camadas ligadas. */
export const MAX_VOLUME = 5

/**
 * As cinco camadas, na ordem em que a página se veste. O volume N liga as
 * camadas de 1 a N; o volume 0 é a página sem nenhuma.
 */
export const LAYERS = [
  {
    level: 1,
    name: 'Cor',
    short: 'cor',
    does: 'Cada parte ganha um campo de cor viva. É a cor que separa as seções, sem linha e sem sombra.',
    cost: 'nenhum',
    changed: 'Cada seção recebeu o seu campo de cor.',
  },
  {
    level: 2,
    name: 'Letreiro',
    short: 'letreiro',
    does: 'Os títulos crescem até encher a largura, em duas cores e com sombra em bloco. O título vira imagem.',
    cost: 'cerca de 35 kB',
    changed: 'Os títulos cresceram e ganharam sombra em bloco e um fio de outra cor.',
  },
  {
    level: 3,
    name: 'Estampa',
    short: 'estampa',
    does: 'Os fundos e o miolo do título ganham estampa. Ela enche o vazio e dá detalhe para o olho passear.',
    cost: 'cerca de 520 kB',
    changed: 'Os fundos e o miolo do título ganharam estampa.',
  },
  {
    level: 4,
    name: 'Etiquetas e sobreposição',
    short: 'etiquetas',
    does: 'Etiquetas penduradas, placas inclinadas, uma peça por cima da outra. Dá cara de montado à mão.',
    cost: 'nenhum',
    changed: 'As etiquetas apareceram e as placas se inclinaram.',
  },
  {
    level: 5,
    name: 'Movimento',
    short: 'movimento',
    does: 'As etiquetas balançam e o que você toca responde. A página parece viva.',
    cost: 'nenhum',
    changed: 'As etiquetas balançam e os botões respondem ao toque.',
  },
]

/** O nome curto de cada volume, do 0 ao 5, para os rótulos e os anúncios. */
export const VOLUME_NAMES = ['nua', ...LAYERS.map((layer) => layer.short)]

/**
 * Os números do sistema em cada volume: tintas, famílias de letra e estampas
 * em uso. É o que as etiquetas e o painel do volume mostram.
 */
export function systemAt(volume) {
  return {
    inks: volume >= 1 ? 8 : 1,
    families: volume >= 2 ? 2 : 1,
    prints: volume >= 3 ? 5 : 0,
  }
}

/**
 * As seis regras que seguram o excesso num site. "why" diz de onde a regra
 * vem; "here" aponta para a peça desta página que a cumpre.
 */
export const RULES = [
  {
    title: 'Navegação no lugar de sempre',
    why: 'Quebrar um padrão que todo mundo conhece piora o uso: o Google mediu isso em 2025.',
    here: 'o menu é o das outras telas, no mesmo lugar.',
  },
  {
    title: 'Um botão principal, o mais simples da página',
    why: 'Na loja mais colorida que medimos, o botão de compra é branco, com contorno preto.',
    here: 'todo botão é branco.',
  },
  {
    title: 'Texto em fundo liso, duas letras no máximo',
    why: 'Nenhum site medido usa mais de duas famílias de letra.',
    here: 'uma grita nos títulos, a outra se lê.',
  },
  {
    title: 'Pouca interação',
    why: 'Maximalista no visual, minimalista no uso: controles comuns, com rótulo em texto. Tirar os rótulos piorou o uso nos testes do Google.',
    here: 'botões e links comuns.',
  },
  {
    title: 'Tarefa em silêncio',
    why: 'Carrinho, pagamento e formulário ficam limpos: quem está pagando se distrai com o que não é do pagamento.',
    here: 'o painel do volume é a parte mais calma.',
  },
  {
    title: 'Um jeito de baixar o volume',
    why: 'Excesso cansa, e atrapalha de verdade quem tem dificuldade de atenção.',
    here: 'o botão Menos, sempre à mão.',
  },
]

/** Os cinco sites medidos. "weight" vazio: o site não informou os tamanhos. */
export const SITES = [
  {
    name: 'Starface',
    url: 'https://starface.world/',
    sells: 'adesivos para espinha',
    families: '2',
    colors: '8',
    weight: '4,4 MB',
    lesson: 'Oito cores e um botão branco: a ação é a peça mais simples.',
  },
  {
    name: 'BEHAVE',
    url: 'https://www.eatbehave.com/',
    sells: 'balas',
    families: '1',
    colors: '4',
    weight: '3,3 MB',
    lesson: 'Uma letra só e um carrinho básico, no meio de quatro cores.',
  },
  {
    name: 'Poki',
    url: 'https://poki.com/',
    sells: 'portal de jogos',
    families: '2',
    colors: '4',
    weight: '',
    lesson: 'Só se joga: muito visual, quase nenhuma função.',
  },
  {
    name: 'Liquid Death',
    url: 'https://liquiddeath.com/',
    sells: 'água em lata',
    families: '1',
    colors: 'neutras',
    weight: '9,1 MB',
    lesson: 'Marca barulhenta, loja neutra. É a mais pesada: o peso vem da foto, não do estilo.',
  },
  {
    name: 'FARM Rio',
    url: 'https://www.farmrio.com.br/',
    sells: 'moda',
    families: '1',
    colors: 'neutras',
    weight: '',
    lesson: 'Setecentas estampas por ano na roupa; na loja, fundo branco.',
  },
]

/**
 * Os números desta página, medidos do mesmo jeito que os dos sites.
 * "firstLoad" é o peso sem rolar (o que se compara com as lojas); "whole", o
 * da página rolada até o fim.
 */
export const THIS_PAGE = {
  families: '2',
  colors: '13',
  firstLoad: '0,6 MB',
  whole: '0,8 MB',
}

/** A tabela "Onde serve": um veredito para cada tipo de site. */
export const VERDICTS = {
  ecommerce: {
    verdict: 'warn',
    why: 'Na vitrine e na campanha, sim. A página de produto já usa menos cores; carrinho e pagamento ficam limpos.',
  },
  landing: {
    verdict: 'ok',
    why: 'Lançamento, evento, campanha: uma chamada só, impacto alto, vida curta. É onde mais rende.',
  },
  dashboard: {
    verdict: 'avoid',
    why: 'Ferramenta de uso diário. O excesso fica no site que vende o produto; dentro dele, não.',
  },
  app: {
    verdict: 'warn',
    why: 'Na rotina não cabe. Em momentos, sim: uma retrospectiva de fim de ano, uma conquista.',
  },
  blog: {
    verdict: 'warn',
    why: 'Capas e aberturas de matéria, sim. O texto corrido fica em fundo liso, numa letra só.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Mostra personalidade e repertório, e a tarefa do visitante é só olhar.',
  },
}

/** A tabela de preços de "Quanto custa": o preço é o custo. */
export const COSTS = [
  {
    name: 'Velocidade',
    price: 'de 2,5 a 9,1 MB',
    text: `É o que pesaram as lojas medidas; a página mediana da web tem 2,9 MB. Cor, letra grande e padrão desenhado não pesam. Imagem pesa. Esta página inteira: ${THIS_PAGE.whole}.`,
  },
  {
    name: 'Uso',
    price: 'o maior risco',
    text: 'Texto sobre estampa não se lê, e estímulo demais cansa. Nos testes do Google, trocar uma lista por capas de disco piorou o uso.',
  },
  {
    name: 'Produção',
    price: 'mais trabalho',
    text: 'Não cabe em modelo pronto: cada página pede direção de arte. Barateia quando vira sistema: paleta fechada, duas letras, peças repetidas.',
  },
  {
    name: 'Durabilidade',
    price: 'ciclos curtos',
    text: 'Volta sempre e satura rápido. Dura mais na campanha, que se troca, do que na estrutura do site.',
  },
]

/**
 * A história do estilo na web, em cinco momentos. "side" diz de que lado do
 * pêndulo cada um está, e é assim que a entrada se veste.
 */
export const HISTORY = [
  {
    year: '1996',
    side: 'mais',
    title: 'Excesso sem regra',
    text: 'Faixas piscando, botões de imagem, aberturas animadas: era o que a ferramenta deixava fazer.',
  },
  {
    year: '2013',
    side: 'menos',
    title: 'Tudo plano',
    text: 'Microsoft, Google e Apple limpam as telas, e os sites vão atrás.',
  },
  {
    year: '2017',
    side: 'menos',
    title: 'Tudo igual',
    text: 'Já se fala em “minimalismo de startup”: marcas novas, todas com a mesma cara.',
  },
  {
    year: '2025',
    side: 'mais',
    title: 'Expressivo, com pesquisa',
    text: 'O Google lança o seu sistema de design mais colorido; a imprensa chama de maximalista.',
  },
  {
    year: '2026',
    side: 'mais',
    title: 'Voltou, e já satura',
    text: 'Os jurados do prêmio D&AD comemoram a volta e, no mesmo texto, avisam que já saturou.',
  },
]

/** As perguntas de "O que não é". */
export const QUESTIONS = [
  {
    question: 'É bagunça?',
    answer:
      'Não. Bagunça é volume sem regra. Aqui há poucas regras, repetidas: a mesma grade, as mesmas peças, a mesma letra. Baixe o volume até o zero e veja o que sobra.',
  },
  {
    question: 'É ter mais funções?',
    answer:
      'Não. O excesso está na roupa. Encher a tela de botões, menus e opções é outro problema, e piora qualquer estilo.',
  },
  {
    question: 'É brutalismo?',
    answer:
      'São vizinhos. O brutalismo é cru de propósito, com pouco acabamento; o maximalismo é rico de propósito.',
  },
  {
    question: 'É retrô?',
    answer:
      'Não. O retrô imita uma época. O maximalismo mistura o que quiser: as estampas desta página têm cem anos, e o jeito de usar é de hoje.',
  },
]

/** As telas de "Para ir além". */
export const RELATED = [
  { to: 'estilos/minimalismo', why: 'O outro lado: o mesmo sistema, sem as camadas.' },
  { to: 'estilos/brutalismo', why: 'O vizinho cru: excesso sem acabamento.' },
  { to: 'estilos/bento-grid', why: 'O mosaico de blocos que muitas lojas maximalistas usam.' },
  { to: 'marketing/chamada-para-acao', why: 'O botão principal, em detalhe.' },
]
