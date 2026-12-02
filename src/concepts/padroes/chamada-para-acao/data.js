/*
 * Textos da tela Chamada para ação.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Medição própria da primeira tela de stripe.com/br, notion.com/pt,
 *   nubank.com.br e linear.app (Chrome sem janela, 1440 × 900 px): texto,
 *   cor e tamanho dos botões com fundo ou borda.
 * - Content Verve (Michael Aagaard), relatado por ClickZ e Copyblogger: o
 *   botão escrito na voz de quem clica ("meu") contra "seu" teve 90% mais
 *   cliques; a réplica da Copyblogger, 24%.
 * - Nielsen Norman Group, "UI Copy" e "3 IA Mistakes": um verbo específico
 *   no botão; a chamada não convence sozinha, o valor precisa estar claro.
 * - Conversion Rate Experts e cleancommit.io: testes de barra fixa no
 *   celular, um com ganho e outro com perda na venda.
 * - W3C, WCAG 2.2: 1.4.11 (3:1 para o contorno de um componente) e 2.5.8
 *   (alvo mínimo de 24 × 24 px).
 */

/* ---------- O laboratório: as quatro decisões ---------- */

/* O rótulo da chamada principal em cada opção de texto. */
export const LABELS = {
  vago: 'Clique aqui',
  claro: 'Ver a próxima tela',
  meu: 'Quero ver a próxima tela',
}

export const DECISIONS = [
  {
    id: 'text',
    title: 'O texto',
    text: 'Diz o que acontece depois do clique. “Clique aqui” e “Enviar” não dizem nada. Escrito na voz de quem clica, com “quero” ou “meu”, ganhou de 24% a 90% mais cliques em testes publicados. Vale testar no seu público.',
    options: [
      { id: 'vago', label: 'Vago' },
      { id: 'claro', label: 'Claro' },
      { id: 'meu', label: 'Na sua voz' },
    ],
  },
  {
    id: 'weight',
    title: 'O peso',
    text: 'Uma cor que só ele usa, mais tamanho e espaço vazio em volta. Com o mesmo peso da alternativa, o olho não sabe por onde começar; só como texto, ele some no parágrafo.',
    options: [
      { id: 'destaque', label: 'Destaque' },
      { id: 'igual', label: 'Igual aos outros' },
      { id: 'texto', label: 'Só texto' },
    ],
  },
  {
    id: 'count',
    title: 'A quantidade',
    text: 'Uma página, um objetivo. Pode haver uma alternativa mais fraca ao lado, mas um só pedido em destaque. Quando tudo grita, nada se ouve: olhe o menu.',
    options: [
      { id: 'um', label: 'Um principal' },
      { id: 'todos', label: 'Todos gritam' },
    ],
  },
  {
    id: 'place',
    title: 'A posição',
    text: 'No começo, para quem chegou decidido; no fim, para quem leu tudo. No celular, uma barra fixa embaixo deixa o botão ao alcance do polegar, mas também cobre a leitura.',
    options: [
      { id: 'comeco-e-fim', label: 'Começo e fim' },
      { id: 'fixo', label: 'Fixo na tela' },
      { id: 'so-no-fim', label: 'Só no fim' },
    ],
  },
]

export const DEFAULTS = { text: 'claro', weight: 'destaque', count: 'um', place: 'comeco-e-fim' }

/* As quatro anotações em volta da chamada da abertura. */
export const NOTES = [
  { id: 'verbo', term: 'Verbo', text: 'diz o que acontece depois.' },
  { id: 'cor', term: 'Cor só dele', text: 'a laranja não aparece em mais nada.' },
  { id: 'ar', term: 'Espaço em volta', text: 'nada encosta no botão.' },
  { id: 'alternativa', term: 'Alternativa', text: 'existe, mas pesa menos.' },
]

/* ---------- Num site de verdade ---------- */

/* A primeira tela de quatro sites, medida em 2026-12-01 (1440 × 900 px). */
export const MEASURED = [
  {
    site: 'Stripe',
    main: 'Comece já',
    mainHow: 'roxo cheio, o maior botão da tela',
    alt: 'Registre-se com o Google',
    altHow: 'branco translúcido, ao lado',
    swatch: '#533afd',
  },
  {
    site: 'Notion',
    main: 'Instale o Notion gratuitamente',
    mainHow: 'azul cheio; o topo repete “Use o Notion de graça”',
    alt: 'Peça uma demonstração',
    altHow: 'azul-claro, mesmo tamanho',
    swatch: '#0075de',
  },
  {
    site: 'Nubank',
    main: 'Quero ser Nubank',
    mainHow: 'roxo, no topo, na voz do cliente',
    alt: 'Login Empresas',
    altHow: 'só contorno',
    swatch: '#8d0de3',
  },
  {
    site: 'Linear',
    main: 'Sign up',
    mainHow: 'cinza-claro sobre fundo escuro, pequeno',
    alt: 'nenhuma',
    altHow: 'a marca deixa o produto falar',
    swatch: '#e5e5e6',
  },
]

/* A chamada dentro de um sistema, onde não há página de venda. */
export const IN_SYSTEMS = [
  {
    term: 'Uma por tela.',
    text: '“Salvar”, “Publicar”, “Criar projeto”: a ação que fecha a tarefa leva o destaque; o resto fica em contorno ou texto.',
  },
  {
    term: 'Verbo na confirmação.',
    text: 'Numa janela que pergunta, o botão diz “Excluir projeto”, não “OK”. Quem lê só o botão já sabe o que vai fazer.',
  },
  {
    term: 'Perigo em vermelho.',
    text: 'Apagar e cancelar assinatura nunca usam a cor da chamada. A cor do convite não serve para o risco.',
  },
  {
    term: 'Ao alcance do polegar.',
    text: 'No celular, a ação principal desce para a parte de baixo da tela, onde o dedo chega sem esticar.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = [
  { term: 'Passa', text: 'Clareza. “Este é o próximo passo, e é este aqui.”' },
  { term: 'Combina', text: 'Com toda marca que quer que o visitante faça algo: comprar, assinar, falar com alguém.' },
  { term: 'Erra o tom', text: 'Quando grita demais. Pressa e urgência falsa (“Só hoje!”) parecem pressão, não convite.' },
]

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: '“Adicionar ao carrinho” é a chamada da página de produto. No celular, costuma ficar fixa embaixo.',
  },
  landing: {
    verdict: 'ok',
    why: 'É para isso que a página existe. Uma chamada, repetida no começo e no fim.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Uma ação principal por tela. Num painel cheio de botões, ela é o que orienta.',
  },
  app: {
    verdict: 'ok',
    why: 'Embaixo, larga, ao alcance do polegar. Cuidado para a barra fixa não cobrir o conteúdo.',
  },
  blog: {
    verdict: 'warn',
    why: 'O leitor veio ler. A chamada de assinar entra no fim do texto, não no meio dele.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'Uma chamada de contato basta. Botão demais transforma a vitrine em balcão de vendas.',
  },
}

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Uma chamada não pesa nada: é uma cor, uma frase e espaço vazio.',
  },
  {
    term: 'Produção',
    figure: '2 a 5',
    text: 'palavras. O texto é a parte mais barata de mudar e a que mais muda o resultado.',
  },
  {
    term: 'Teste',
    figure: 'A / B',
    text: 'metade dos visitantes vê uma versão; metade, outra. É assim que se decide entre “Comece já” e “Quero começar”.',
  },
  {
    term: 'Acessibilidade',
    figure: '3 : 1',
    text: 'é o contraste mínimo do botão com o fundo, e o texto dentro dele precisa de 4,5 : 1, pela norma WCAG.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é só um botão bonito.',
    text: 'Sem um motivo claro na página para clicar, nenhuma cor salva a chamada.',
  },
  {
    term: 'Não é o estado do botão.',
    text: 'Como ele reage ao mouse e ao clique é outro assunto: o desenho dos estados.',
  },
  {
    term: 'Não é urgência.',
    text: 'Contagem regressiva e “últimas vagas” falsas são pressão. A chamada convida.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/estados-de-um-botao', why: 'Como a chamada responde ao clique.' },
  { to: 'cores/regra-60-30-10', why: 'De onde vem a cor reservada para ela.' },
  { to: 'cores/psicologia-das-cores', why: 'O que a cor do botão diz.' },
  { to: 'padroes/formularios', why: 'Quando a chamada fecha um formulário.' },
]

/* Uma linha de origem. */
export const ORIGIN =
  'O nome vem da publicidade de venda direta, que terminava todo anúncio com um pedido: “ligue agora”. Na web, o pedido virou botão.'
