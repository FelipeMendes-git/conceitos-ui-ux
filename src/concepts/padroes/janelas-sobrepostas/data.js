/*
 * O texto da tela de Janelas sobrepostas. Fatos e casos vêm da pesquisa de
 * 2026-12-01 (NN/g, IBM Carbon, Apple, Material Design, GitHub Primer,
 * Baymard, Google Search Central e MDN).
 */

/* ---------- Os quatro tipos de janela ---------- */
export const TYPES = [
  {
    id: 'modal',
    art: 'o',
    name: 'Modal',
    where: 'no meio',
    title: 'Modal: uma janela no meio da tela',
    use: 'Para uma decisão que não pode esperar: confirmar, apagar, sair sem salvar.',
  },
  {
    id: 'gaveta',
    art: 'a',
    name: 'Gaveta',
    where: 'do lado',
    title: 'Gaveta: um painel que entra pelo lado',
    use: 'Para trabalhar sem perder a página de vista: filtros, carrinho, o menu deste guia no celular.',
  },
  {
    id: 'folha',
    art: 'a',
    name: 'Folha',
    where: 'de baixo',
    title: 'Folha: uma janela que sobe de baixo',
    use: 'No celular, onde o polegar alcança: escolher uma opção, compartilhar, ver um resumo.',
  },
  {
    id: 'balao',
    art: 'o',
    name: 'Balão',
    where: 'preso ao botão',
    title: 'Balão: uma janela pequena, presa a quem a abriu',
    use: 'Para um detalhe curto: o que um termo quer dizer, um menu de poucas opções.',
  },
]

/* As peças que toda janela aberta por esta página mostra, numeradas nela. */
export const PARTS = {
  title: 'Título que diz o que se decide aqui.',
  close: 'Fechar, sempre à vista e com nome.',
  action: 'Uma ação principal, com verbo.',
  blocked: 'Fundo escurecido: a página parou. Clique nele, ou aperte Esc, para voltar.',
  free: 'Sem fundo escurecido: a página continua viva. Role e clique nela.',
  tip: 'A ponta aponta para quem abriu o balão.',
}

/* ---------- Qual janela para qual tarefa ---------- */
export const TASKS = [
  {
    task: 'Confirmar que algo vai ser apagado',
    type: 'modal',
    blocking: true,
    answer: 'Modal que bloqueia',
    why: 'A decisão é séria e não pode ficar para depois. Interromper é o objetivo.',
  },
  {
    task: 'Filtrar uma lista olhando os resultados',
    type: 'gaveta',
    blocking: false,
    answer: 'Gaveta que deixa a página livre',
    why: 'A pessoa mexe no filtro e vê a lista mudar ao lado.',
  },
  {
    task: 'Escolher uma opção no celular',
    type: 'folha',
    blocking: true,
    answer: 'Folha de baixo',
    why: 'Fica onde o polegar alcança e some com um gesto.',
  },
  {
    task: 'Explicar um termo no meio do texto',
    type: 'balao',
    blocking: false,
    answer: 'Balão',
    why: 'Uma frase, perto da palavra. Clicou fora, sumiu.',
  },
  {
    task: 'Preencher um cadastro de várias etapas',
    type: null,
    answer: 'Nenhuma: uma página própria',
    why: 'Tarefa longa em janela não tem endereço, se perde no voltar e aperta no celular.',
  },
]

/* ---------- Como uma janela se fecha ---------- */
export const CLOSING = [
  { key: 'Esc', text: 'A tecla Esc fecha qualquer janela. Quem usa teclado conta com isso.' },
  { key: 'Fechar', text: 'Um botão com nome, à vista no topo. Um “×” sozinho é fácil de perder.' },
  { key: 'Fora', text: 'Clicar fora fecha, desde que não se perca nada. Com um formulário pela metade, pergunte antes.' },
  { key: 'Volta', text: 'Ao fechar, o foco volta para o botão que abriu. Quem navega pelo teclado continua de onde estava.' },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  big: 'Uma janela por cima diz “pare e olhe isto”. Usada na hora certa, passa cuidado. Usada toda hora, passa ansiedade.',
  trust: 'Que o site sabe o que é importante e não interrompe à toa.',
  brand: 'Pouco depende do estilo. O que marca é a frequência: uma marca calma quase nunca bloqueia a tela.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'Carrinho em gaveta e filtros ao lado mantêm a pessoa comprando. Propaganda que cobre a vitrine espanta.',
  },
  landing: {
    verdict: 'warn',
    why: 'Um formulário curto em modal funciona. Janela que abre sozinha ao chegar derruba a página.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Onde as quatro mais aparecem: confirmar, editar um item ao lado, explicar um número.',
  },
  app: {
    verdict: 'ok',
    why: 'A folha de baixo é a janela nativa do celular. O modal no meio cansa o polegar.',
  },
  blog: {
    verdict: 'warn',
    why: 'Balões para notas e termos ajudam. Janela que cobre o texto para pedir e-mail atrapalha a leitura.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'Ampliar uma imagem por cima funciona. Projeto inteiro dentro de janela não tem endereço para enviar.',
  },
}

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Atenção',
    figure: '1 por vez',
    text: 'cada modal para a tarefa da pessoa. A NN/g pede que fiquem para avisos e erros importantes.',
  },
  {
    term: 'Busca',
    figure: 'Google',
    text: 'rebaixa no celular a página que cobre o conteúdo com janela de propaganda ao chegar.',
  },
  {
    term: 'Acessibilidade',
    figure: '4 regras',
    text: 'foco preso dentro, Esc, nome no fechar e foco de volta. Hoje o navegador já faz boa parte.',
  },
  {
    term: 'Peso',
    figure: '0 bibliotecas',
    text: 'nesta página. Janela e balão já vêm prontos nos navegadores atuais, sem nada a instalar.',
  },
]

/* ---------- No mundo real ---------- */
export const ORIGIN =
  'A janela por cima vem dos programas de computador. Na web, virou padrão nos sistemas de design de todas as grandes empresas.'

export const WORLD = [
  {
    name: 'Apple',
    text: 'Usa folhas para tarefas curtas ligadas ao que está na tela, e balões que aparecem ao tocar num controle.',
  },
  {
    name: 'Google',
    text: 'No Material Design, a folha de baixo do celular vira um painel lateral na tela grande.',
  },
  {
    name: 'GitHub',
    text: 'Trata o painel lateral como uma janela que bloqueia, por isso ele sempre vem com o fundo escurecido.',
  },
  {
    name: 'Lojas',
    text: 'A Baymard mostra que a confirmação de “adicionado ao carrinho” em janela funciona se trouxer o item e o total.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é aviso.',
    text: 'O recado que aparece num canto e some sozinho não pede nada. A janela pede uma decisão ou uma atenção.',
  },
  {
    term: 'Não é página.',
    text: 'Tarefa longa, que alguém vai querer salvar ou mandar por link, merece endereço próprio.',
  },
  {
    term: 'Não é pop-up de propaganda.',
    text: 'É a mesma peça usada contra a pessoa: abre sem ela pedir e esconde o fechar.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/avisos-e-notificacoes', why: 'O recado que não interrompe.' },
  { to: 'padroes/formularios', why: 'O que costuma ir dentro de uma janela.' },
  { to: 'padroes/navegacao', why: 'O menu que vira gaveta no celular.' },
]
