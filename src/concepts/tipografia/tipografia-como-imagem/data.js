/*
 * Textos da tela "Tipografia como imagem".
 *
 * Fontes da pesquisa (consultadas em 2026-12-02):
 * - Medição própria, Chrome em janela de 1440 × 900 px, primeira tela:
 *   mozilla.org com título de 128 px (Mozilla Headline) e
 *   pangrampangram.com com título de 169 px (Altera).
 * - Spotify Newsroom, 22/05/2024: Spotify Mix, fonte variável própria feita
 *   com a Dinamo, com formas que lembram ondas sonoras.
 * - Creative Boom, "Why brands are going custom with type": campanha de rua
 *   da Heinz (W+K) em que a letra é a protagonista.
 * - web.dev, "Largest Contentful Paint": bloco de texto também conta como o
 *   maior elemento da primeira tela.
 * - CiberLetras 17 (Clüver) e revista da UFMG: I Exposição Nacional de Arte
 *   Concreta, MAM de São Paulo, dezembro de 1956, com o grupo Noigandres.
 */

/* Os jeitos de transformar letra em imagem. */
export const WAYS = [
  {
    id: 'janela',
    name: 'Janela',
    word: 'Vista',
    does: 'A letra é um recorte, e a imagem aparece dentro dela. Cada palavra mostra um pedaço da mesma paisagem.',
    asks: 'letra bem gorda. Na fina, a imagem some.',
  },
  {
    id: 'gigante',
    name: 'Gigante',
    word: 'Perto',
    does: 'A letra cresce até a borda cortar um pedaço. O olho completa o que falta, e a forma pesa mais que a palavra.',
    asks: 'palavra curta, cortada só onde ainda dá para ler.',
  },
  {
    id: 'eco',
    name: 'Eco',
    word: 'Eco',
    does: 'A mesma palavra se repete até virar estampa. A primeira é para ler; as outras são ritmo e cor.',
    asks: 'espaço livre embaixo e poucas cores.',
  },
  {
    id: 'cena',
    name: 'Cena',
    word: 'Pula',
    does: 'As letras saem da linha e encenam: sobem, caem, tombam. O desenho da palavra conta o que ela diz.',
    asks: 'uma ideia por palavra, e poucas palavras assim.',
  },
]

/* O efeito desligado. */
export const PLAIN = {
  id: 'texto',
  name: 'Só texto',
  does: 'O efeito está desligado. As palavras são as mesmas, mas a página perdeu a imagem. Só os quatro exemplos abaixo continuam.',
}

export const SAYS = [
  { term: 'Segurança', text: 'Uma palavra enorme, sozinha, diz que a marca não precisa de enfeite para ser ouvida.' },
  { term: 'Autoria', text: 'Foto de banco qualquer concorrente compra. Letra bem composta parece feita para aquela marca.' },
  { term: 'Pressa', text: 'Imagem e mensagem chegam juntas. Ninguém precisa olhar a foto e depois ler o título.' },
  { term: 'Cuidado com o grito', text: 'Em luto, saúde ou cobrança, letra gigante soa como bronca. Ali, ela volta a ser só texto.' },
]

export const FIT = {
  ecommerce: { verdict: 'warn', why: 'Ótima em campanha e coleção. Na página do produto, quem vende é a foto dele.' },
  landing: { verdict: 'ok', why: 'Uma promessa curta ocupa a primeira tela e dispensa foto genérica.' },
  dashboard: { verdict: 'avoid', why: 'O espaço é dos dados. No máximo, um número grande que resume o dia.' },
  app: { verdict: 'warn', why: 'Em boas-vindas, conquistas e retrospectivas. Nas telas de uso, toma o lugar da tarefa.' },
  blog: { verdict: 'ok', why: 'Resolve a capa de um texto que não tem foto boa.' },
  portfolio: { verdict: 'ok', why: 'O nome vira a capa. Funciona até para quem ainda tem poucos trabalhos.' },
}

export const COSTS = [
  {
    term: 'Velocidade',
    figure: '0 fotos',
    text: 'nesta página. A paisagem é um desenho minúsculo, e a letra gorda é um arquivo só. Mas ela precisa chegar rápido: é a maior coisa da primeira tela.',
  },
  {
    term: 'Produção',
    figure: '1 palavra',
    text: 'muda tudo. “Oi” e “Responsabilidade” pedem desenhos diferentes. Se o título troca toda semana, o arranjo precisa aguentar.',
  },
  {
    term: 'Leitura',
    figure: '3 para 1',
    text: 'é o contraste mínimo de letra grande. Vale para cada cor da imagem dentro dela, não só para a média.',
  },
  {
    term: 'Durabilidade',
    figure: 'Longa',
    text: 'quando a letra é da marca. O efeito da moda envelhece; a palavra bem composta, bem menos.',
  },
]

export const WORLD = [
  {
    name: 'Mozilla',
    figure: '128 px',
    text: 'mede o título da página inicial, numa fonte própria. Ao lado, só o símbolo da marca.',
  },
  {
    name: 'Pangram Pangram',
    figure: '169 px',
    text: 'mede o nome da fonte à venda. Na loja de letras, o produto é a própria capa.',
  },
  {
    name: 'Spotify',
    figure: '2024',
    text: 'é o ano da Spotify Mix, fonte própria que muda de forma, com curvas inspiradas em ondas sonoras.',
  },
  {
    name: 'Heinz',
    figure: 'Só letra',
    text: 'em anúncios de rua: a fonte própria é a protagonista e basta para reconhecer a marca.',
  },
]

export const ORIGIN =
  'No Brasil, a ideia ficou conhecida em 1956, quando poetas concretos expuseram ao lado de artistas em São Paulo. Na web, ela ganha força com as fontes próprias das marcas.'

export const NOT_THIS = [
  {
    term: 'Não é título grande.',
    text: 'Tamanho sozinho é ênfase. Vira imagem quando forma, corte ou preenchimento dizem algo a mais.',
  },
  {
    term: 'Não é texto dentro de uma foto.',
    text: 'Aqui a letra continua letra: o leitor de tela lê, o tradutor traduz e a busca acha.',
  },
  {
    term: 'Não é para o texto corrido.',
    text: 'O efeito mora em poucas palavras. Os parágrafos desta página nunca entram nele.',
  },
]

export const RELATED = [
  { to: 'tipografia/personalidade-das-fontes', why: 'O que a letra diz antes de virar imagem.' },
  { to: 'tipografia/anatomia-da-letra', why: 'As formas que você vai cortar e preencher.' },
  { to: 'estilos/editorial', why: 'O título grande dentro de uma página de revista.' },
  { to: 'composicao/primeira-dobra', why: 'O que precisa caber na primeira tela.' },
]
