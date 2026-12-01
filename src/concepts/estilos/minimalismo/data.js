/*
 * Textos da tela de Minimalismo.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Nielsen Norman Group, "The Characteristics of Minimalism in Web Design",
 *   Kate Moran, 2015: 112 sites minimalistas analisados; traços presentes em
 *   pelo menos 75% deles: superfícies planas (96%), paleta limitada (95%;
 *   49% só com tons de uma cor, 46% com uma ou duas cores de destaque),
 *   poucos recursos e elementos (87%), espaço vazio (84%) e letra marcante
 *   (75%). Menu escondido aparece em 13%. Alerta para contraste baixo, botão
 *   só de contorno e conteúdo cortado.
 * - Nielsen Norman Group, "The Roots of Minimalism in Web Design", Kate Moran,
 *   2015: "menos é mais" de Mies van der Rohe; a Bauhaus; o Google como
 *   pioneiro na web; a heurística de "design estético e minimalista" de Jakob
 *   Nielsen (1995); o iOS 7 (2013); construtores de site com modelos quase
 *   todos minimalistas (2014-2015).
 * - Nielsen Norman Group, estudo de navegação escondida: 179 participantes,
 *   seis sites; o menu escondido foi achado menos e usado mais tarde que o
 *   menu à vista, e o efeito é maior no computador que no celular.
 * - Medição nossa da primeira tela de seis sites (MEASURED, abaixo).
 */

/* ---------- O mostrador da abertura ----------
   Cinco pontos, do mais cheio ao vazio demais. O do meio é o minimalismo.
   colors e fonts dizem quantas cores e famílias de letra a página usa em cada
   ponto (as cores contam letra, fundo, destaque e selos). */
export const LEVELS = [
  {
    id: 1,
    name: 'Tudo',
    text: 'Como muito site começa: faixas de cor, caixas com sombra, selos, botões a mais e duas letras.',
    colors: 8,
    fonts: 2,
  },
  {
    id: 2,
    name: 'Arrumado',
    text: 'Menos cor e nenhum selo, mas cada coisa ainda presa na sua caixa.',
    colors: 4,
    fonts: 1,
  },
  {
    id: 3,
    name: 'Essencial',
    text: 'O minimalismo: uma família de letra, uma cor de destaque e espaço no lugar das caixas.',
    colors: 3,
    fonts: 1,
  },
  {
    id: 4,
    name: 'Rarefeito',
    text: 'Cinza clarinho, títulos do tamanho do texto e o botão só de contorno. Elegante, e mais difícil de usar.',
    colors: 3,
    fonts: 1,
  },
  {
    id: 5,
    name: 'Vazio demais',
    text: 'O menu quase some, os textos de apoio somem e a letra cai para 2,3 : 1 de contraste. Ninguém acha nada.',
    colors: 2,
    fonts: 1,
  },
]

export const START_LEVEL = 3

/* ---------- O que fica ---------- */
export const TRAITS = [
  {
    pct: '96%',
    name: 'Superfícies planas',
    text: 'Sem sombra, textura nem relevo. É o traço mais comum e o mais mal usado: botão sem relevo pode parecer texto.',
    here: 'Nenhuma sombra. O único botão, que aparece quando você mexe no mostrador, tem cor cheia.',
  },
  {
    pct: '95%',
    name: 'Poucas cores',
    text: 'Metade usa só tons de uma cor, quase sempre cinza. A outra metade junta uma ou duas cores de destaque.',
    here: 'Tinta, papel e um verde, que só marca o que você pode mexer.',
  },
  {
    pct: '87%',
    name: 'Poucas peças',
    text: 'Cada recurso precisa justificar o espaço que ocupa. O resto sai, ou vai para um lugar secundário.',
    here: 'Nenhum ícone, selo ou caixa. Ponha o mostrador em “Tudo” e conte as peças.',
  },
  {
    pct: '84%',
    name: 'Espaço vazio',
    text: 'O vazio separa, agrupa e dá importância. Faz o trabalho que seria das linhas e das caixas.',
    here: 'Os blocos desta página se separam só pela distância.',
  },
  {
    pct: '75%',
    name: 'Letra marcante',
    text: 'Com tão pouca coisa, a letra vira a imagem: um título enorme, um salto forte de tamanho.',
    here: 'O título da abertura: uma família só, em dois pesos.',
  },
]

/* ---------- Num site de verdade ---------- */
export const SITE_PIECES = [
  {
    name: 'Vitrine e página de produto',
    verdict: 'Entra inteiro',
    text: 'Uma foto grande, um nome, um preço e um botão. É onde o vazio mais vende.',
  },
  {
    name: 'Botão principal',
    verdict: 'Com cuidado',
    text: 'Um por tela, com cor cheia. O botão só de contorno é elegante e é o primeiro a ser ignorado.',
  },
  {
    name: 'Menu',
    verdict: 'Não esconda',
    text: 'No computador, deixe à vista. Num teste com 179 pessoas, o menu escondido foi achado menos e usado mais tarde.',
  },
  {
    name: 'Formulário',
    verdict: 'Com cuidado',
    text: 'Menos campos ajuda. Tirar o rótulo e deixar só a dica cinza dentro do campo, não: ela some quando a pessoa digita.',
  },
  {
    name: 'Painel de dados',
    verdict: 'Com cuidado',
    text: 'Menos enfeite, não menos número. Tire grades, sombras e cores; deixe os dados.',
  },
  {
    name: 'Rodapé',
    verdict: 'Entra inteiro',
    text: 'É para onde vão os links que saíram do topo. O secundário não some: muda de lugar.',
  },
]

/* ---------- Medido por nós ----------
   Primeira tela de cada site, em 1440 × 900 px, num Chrome sem janela, em
   2026-12-01. "Cores" conta as de letra e de fundo com matiz, fora preto, branco e cinza;
   imagens não entram. "Vazio" é a parte da janela sem letra, imagem nem fundo
   próprio; photo marca os sites cuja primeira tela é uma foto inteira. */
export const MEASURED = [
  { site: 'Google', fonts: 2, colors: 1, words: 15, empty: '88%' },
  { site: 'Notion', fonts: 1, colors: 2, words: 43, empty: '46%' },
  { site: 'Linear', fonts: 2, colors: 0, words: 124, empty: '30%' },
  { site: 'Apple', fonts: 1, colors: 3, words: 54, photo: true },
  { site: 'Muji', fonts: 1, colors: 2, words: 74, photo: true },
  { site: 'Toteme', fonts: 1, colors: 0, words: 131, photo: true },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Calma, confiança e preço alto. “Aqui ninguém precisa gritar.”',
  combina: 'Tecnologia, moda, cosméticos, arquitetura, produtos caros e marcas seguras de si.',
  naoCombina: 'Promoção, atacado, festa e público infantil. Onde a energia vende, o vazio parece loja fechada.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'landing',
    verdict: 'ok',
    why: 'Uma mensagem e uma ação: é o formato que o minimalismo resolve melhor.',
  },
  {
    id: 'blog',
    verdict: 'ok',
    why: 'Texto numa coluna, sem distração em volta, é a leitura mais confortável.',
  },
  {
    id: 'portfolio',
    verdict: 'ok',
    why: 'O trabalho aparece sem concorrência. Só não esconda quem você é nem como contratar.',
  },
  {
    id: 'app',
    verdict: 'ok',
    why: 'Tela pequena pede uma coisa por vez. Só não esconda o que a pessoa usa todo dia.',
  },
  {
    id: 'ecommerce',
    verdict: 'warn',
    why: 'Ótimo na vitrine e no produto. Catálogo grande precisa de filtro e de menu à vista.',
  },
  {
    id: 'dashboard',
    verdict: 'warn',
    why: 'Tirar enfeite ajuda; tirar informação atrapalha. Muito dado na tela não é bagunça.',
  },
]

/* ---------- Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Pouca coisa pesa pouco, a não ser que a única coisa seja uma foto enorme.',
  },
  {
    term: 'Leitura',
    figure: '2,3 : 1',
    text: 'é o contraste do cinza do último ponto do mostrador. O mínimo para texto é 4,5.',
  },
  {
    term: 'Produção',
    figure: 'Caro de acertar',
    text: 'Com pouca coisa na tela, um espaço torto ou uma foto fraca aparecem na hora. Não há enfeite para esconder.',
  },
  {
    term: 'Durabilidade',
    figure: 'Desde 1998',
    text: 'a página do Google é quase só um nome e uma caixa de busca. É o estilo que menos envelhece.',
  },
]

/* ---------- De onde veio ---------- */
export const ORIGIN =
  '“Menos é mais” é do arquiteto Mies van der Rohe, e a ideia passa pela Bauhaus. Na web, o caminho tem quatro marcos.'

export const MILESTONES = [
  { year: '1995', text: 'Jakob Nielsen põe o “design estético e minimalista” entre as dez regras de usabilidade.' },
  { year: '1998', text: 'O Google estreia uma página quase vazia, quando os portais eram lotados.' },
  { year: '2013', text: 'O iOS 7 troca as texturas por branco, letra fina e espaço.' },
  { year: '2015', text: 'Os construtores de site oferecem modelos quase todos minimalistas.' },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é flat.',
    text: 'Flat é não ter relevo; minimalismo é ter pouca coisa. Um site pode ser flat e lotado.',
  },
  {
    term: 'Não é esconder.',
    text: 'Tirar o que a pessoa precisa não é minimalismo. O último ponto do mostrador mostra no que dá.',
  },
  {
    term: 'Não é preto e branco.',
    text: 'Metade dos sites minimalistas tem uma ou duas cores de destaque, e a página pode ser escura.',
  },
  {
    term: 'Não é só aparência.',
    text: 'Começa no que a página diz e oferece. Tirar o enfeite e manter o excesso de assunto é maquiagem.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'composicao/espaco-em-branco', why: 'O vazio como peça de design, em qualquer estilo.' },
  { to: 'estilos/maximalismo', why: 'O oposto, com as regras que o seguram num site.' },
  { to: 'estilos/flat-design', why: 'O vizinho com que o minimalismo mais se confunde.' },
  { to: 'estilos/estilo-suico', why: 'A grade e a letra que o minimalismo herdou.' },
  { to: 'ux/carga-mental', why: 'Por que menos opções ajudam a decidir.' },
]
