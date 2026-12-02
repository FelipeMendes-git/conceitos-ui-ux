/*
 * O texto da tela de Cartões e listas. Fatos e casos vêm da pesquisa de
 * 2026-12-01 (NN/g, Baymard, IBM Carbon, Material Design, biblioteca de
 * componentes da Comissão Europeia e GoodUI).
 *
 * Cada coleção traz as colunas (o que cada item tem) e os itens. A mesma
 * coleção vira cartões, lista ou tabela conforme o laboratório; o papel de
 * cada coluna diz onde ela vai em cada forma:
 *   title   o nome do item
 *   tag     a etiqueta curta (no cartão, a faixa do topo)
 *   figure  o dado grande
 *   text    a frase
 *   meta    o dado de rodapé
 */

/* ---------- As três formas ---------- */
export const FORMS = [
  {
    id: 'cartoes',
    name: 'Cartões',
    verb: 'Folhear',
    status:
      'Cada item da página virou um bloco com borda, e o menu também. Bom para passear; ruim para achar uma linha específica.',
  },
  {
    id: 'lista',
    name: 'Lista',
    verb: 'Procurar',
    status: 'Uma linha por item, com cada dado sempre no mesmo lugar. O olho desce pela coluna e acha rápido.',
  },
  {
    id: 'tabela',
    name: 'Tabela',
    verb: 'Comparar',
    status: 'Os mesmos itens, agora em colunas com nome. Comparar um dado entre todos virou ler uma coluna só.',
  },
]

/* ---------- 01. Folhear, procurar ou comparar ---------- */
export const KINDS = {
  label: 'As três formas',
  columns: [
    { key: 'name', label: 'Forma', role: 'title' },
    { key: 'verb', label: 'A pessoa vai', role: 'tag' },
    { key: 'density', label: 'Itens por tela', role: 'figure' },
    { key: 'when', label: 'Quando usar', role: 'text' },
    { key: 'says', label: 'O que comunica', role: 'meta' },
  ],
  items: [
    {
      id: 'cartao',
      name: 'Cartão',
      verb: 'Folhear',
      density: 'Poucos',
      when: 'Itens diferentes entre si, quase sempre com imagem, que a pessoa folheia sem procurar um em especial.',
      says: 'Vitrine: calma, convite',
    },
    {
      id: 'lista',
      name: 'Lista',
      verb: 'Procurar',
      density: 'Muitos',
      when: 'Itens do mesmo tipo, percorridos de cima a baixo atrás de um nome, uma data ou um preço.',
      says: 'Eficiência: ordem, rapidez',
    },
    {
      id: 'tabela',
      name: 'Tabela',
      verb: 'Comparar',
      density: 'Muitos',
      when: 'Itens com os mesmos atributos, que a pessoa ordena, filtra e compara coluna por coluna.',
      says: 'Controle: precisão, seriedade',
    },
  ],
}

/* ---------- 02. As peças de um cartão ---------- */
export const PARTS = [
  { n: 1, name: 'Etiqueta', text: 'diz de que grupo o item é, antes de qualquer leitura.' },
  { n: 2, name: 'Destaque', text: 'o dado ou a imagem que faz a pessoa parar neste cartão.' },
  { n: 3, name: 'Título', text: 'o nome do item, sempre no mesmo lugar em todos.' },
  { n: 4, name: 'Resumo', text: 'uma ou duas frases. Mais que isso pede uma página.' },
  { n: 5, name: 'Rodapé', text: 'o dado secundário, separado por um fio, e o destino do clique.' },
]

export const RULES = {
  label: 'Regras de um bom cartão',
  columns: [
    { key: 'name', label: 'Regra', role: 'title' },
    { key: 'text', label: 'Por quê', role: 'text' },
  ],
  items: [
    {
      id: 'destino',
      name: 'Um destino por cartão',
      text: 'O cartão inteiro leva a um lugar. Dois botões disputando o mesmo bloco confundem o clique.',
    },
    {
      id: 'fileira',
      name: 'Três ou quatro por fileira',
      text: 'A biblioteca da Comissão Europeia recomenda grupos pequenos e no máximo quatro lado a lado.',
    },
    {
      id: 'ordem',
      name: 'Mesma ordem em todos',
      text: 'O olho aprende o primeiro cartão e lê os outros de graça. Peça fora do lugar obriga a reler.',
    },
    {
      id: 'dentro',
      name: 'Nada de cartão dentro de cartão',
      text: 'Borda dentro de borda vira ruído. Dentro do cartão, separe com espaço e um fio.',
    },
  ],
}

/* ---------- 03. Onde aplicar ---------- */
export const FIT = {
  label: 'Onde aplicar',
  columns: [
    { key: 'site', label: 'Tipo de site', role: 'title' },
    { key: 'form', label: 'Forma', role: 'tag' },
    { key: 'why', label: 'Por quê', role: 'text' },
  ],
  items: [
    {
      id: 'ecommerce',
      site: 'E-commerce',
      form: 'Depende do produto',
      why: 'Roupa e decoração vendem pela foto: cartões. Peça técnica vende pela ficha: a Baymard recomenda lista.',
    },
    {
      id: 'landing',
      site: 'Landing page',
      form: 'Poucos cartões',
      why: 'Três ou quatro resumem benefícios ou planos. Mais que isso vira catálogo e a chamada se perde.',
    },
    {
      id: 'dashboard',
      site: 'Dashboard e SaaS',
      form: 'Tabela',
      why: 'Quem administra ordena, filtra e compara. Cartão só para os poucos números de destaque no topo.',
    },
    {
      id: 'app',
      site: 'App mobile',
      form: 'Lista',
      why: 'Na coluna estreita, a linha cabe mais e o polegar desce rápido. Cartão quando a foto é o conteúdo.',
    },
    {
      id: 'blog',
      site: 'Blog e editorial',
      form: 'Cartões na capa, lista no arquivo',
      why: 'A capa convida a folhear. O arquivo, procurado por data ou assunto, lê melhor em linhas.',
    },
    {
      id: 'portfolio',
      site: 'Portfólio',
      form: 'Cartões',
      why: 'A imagem é o trabalho. Cartões grandes, poucas palavras e um clique para o projeto.',
    },
  ],
}

/* ---------- 04. Quanto custa ---------- */
export const COSTS = {
  label: 'Quanto custa',
  columns: [
    { key: 'term', label: 'Custo', role: 'title' },
    { key: 'figure', label: 'Medida', role: 'figure' },
    { key: 'text', label: 'Na prática', role: 'text' },
  ],
  items: [
    {
      id: 'altura',
      term: 'Altura da página',
      figure: 'Maior',
      text: 'Cartão ocupa mais que uma linha: cabem menos itens por tela, e a pessoa rola mais.',
    },
    {
      id: 'imagens',
      term: 'Produção',
      figure: 'Fotos',
      text: 'Cartão costuma pedir imagem. Cada uma precisa ser feita, cortada no mesmo formato e carregada.',
    },
    {
      id: 'celular',
      term: 'Celular',
      figure: 'Decidir antes',
      text: 'Tabela larga não cabe: vira lista ou rola de lado. Isso se decide no projeto, não depois.',
    },
    {
      id: 'datado',
      term: 'Fica datado?',
      figure: 'Não',
      text: 'As três formas são estrutura, não moda. O que envelhece é o enfeite: sombra pesada, canto redondo demais.',
    },
  ],
}

/* ---------- 05. No mundo real ---------- */
export const ORIGIN =
  'Lista e tabela existem desde as primeiras páginas da web. O cartão virou peça fixa dos sistemas de design das grandes empresas, e todos dizem quando não usá-lo.'

export const WORLD = {
  label: 'No mundo real',
  columns: [
    { key: 'name', label: 'Quem', role: 'title' },
    { key: 'text', label: 'O que diz', role: 'text' },
    { key: 'source', label: 'Fonte', role: 'meta' },
  ],
  items: [
    {
      id: 'nng',
      name: 'Nielsen Norman Group',
      text: 'Define o cartão como informação agrupada numa borda que contrasta com o fundo, e o desaconselha quando a pessoa procura um item específico.',
      source: 'nngroup.com',
      href: 'https://www.nngroup.com/articles/cards-component/',
    },
    {
      id: 'baymard',
      name: 'Baymard',
      text: '23% das lojas que ela testou mostram produtos técnicos em grade de cartões, onde a lista mostraria mais dados.',
      source: 'baymard.com',
      href: 'https://baymard.com/blog/use-product-tables-for-desktop-product-listings',
    },
    {
      id: 'ibm',
      name: 'IBM',
      text: 'No Carbon, a lista sai de cena quando há várias colunas, ordenação, filtro ou seleção: aí entra a tabela.',
      source: 'carbondesignsystem.com',
      href: 'https://carbondesignsystem.com/components/list/usage/',
    },
    {
      id: 'google',
      name: 'Google',
      text: 'No Material Design, o cartão é porta de entrada para um detalhe; a lista guarda itens do mesmo tipo.',
      source: 'material.io',
      href: 'https://m1.material.io/components/cards.html',
    },
    {
      id: 'ue',
      name: 'Comissão Europeia',
      text: 'Nos sites da União Europeia, cartões só para grupos pequenos, de três a quatro por fileira.',
      source: 'ec.europa.eu',
      href: 'https://ec.europa.eu/component-library/eu/components/card/usage',
    },
    {
      id: 'lojas',
      name: 'Bol.com e Amazon',
      text: 'Testaram com visitantes reais a mesma vitrine em grade e em lista, porque a escolha mexe nas vendas.',
      source: 'goodui.org',
      href: 'https://www.goodui.org/leaks/bol-a-b-tests-the-ui-classic-list-vs-grid-view-with-a-clear-decision/',
    },
  ],
}

/* ---------- 06. O que não é ---------- */
export const NOT_THIS = {
  label: 'O que não é',
  columns: [
    { key: 'term', label: 'Confusão', role: 'title' },
    { key: 'text', label: 'A diferença', role: 'text' },
  ],
  items: [
    {
      id: 'bento',
      term: 'Não é Bento grid',
      text: 'O mosaico de blocos de tamanhos diferentes é um estilo de vitrine. Cartões de uma coleção têm o mesmo tamanho.',
    },
    {
      id: 'caixa',
      term: 'Não é caixa para tudo',
      text: 'Pôr borda num parágrafo não o torna cartão. Cartão é um item de uma coleção, que leva a algum lugar.',
    },
    {
      id: 'grade',
      term: 'Não é a grade da página',
      text: 'A grade organiza a página inteira. O cartão é uma peça que mora dentro dela.',
    },
  ],
}

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'estilos/bento-grid', why: 'O mosaico de blocos de tamanhos diferentes.' },
  { to: 'padroes/estados-vazios', why: 'O que mostrar quando a lista não tem itens.' },
  { to: 'padroes/skeleton', why: 'Cartões e linhas enquanto o conteúdo carrega.' },
]
