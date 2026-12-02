/*
 * O texto da tela "Princípios de animação". Fica separado dos componentes
 * para o tamanho da página (até 1.500 palavras) ser fácil de conferir.
 */

// Os três jeitos de a página se mover: o laboratório.
export const MODES = [
  {
    id: 'proposito',
    name: 'Com propósito',
    idle: 'Cada movimento desta página responde a uma pergunta. Mexa em algo e veja qual.',
  },
  {
    id: 'enfeite',
    name: 'Por enfeite',
    idle: 'Tudo se mexe, então nada se destaca. E você espera a animação acabar para ler.',
  },
  {
    id: 'parada',
    name: 'Parada',
    idle: 'Nada se move. Abra um cartão e marque: repare no que você deixa de saber.',
  },
]

// As quatro perguntas que o movimento responde. A cor é a do trabalho em
// toda a página: no cartão, no ponto que voa e no aviso do pé da janela.
export const JOBS = [
  {
    id: 'retorno',
    name: 'Retorno',
    question: 'Funcionou?',
    text: 'O botão afunda quando você aperta e mostra um sinal quando termina. Sem isso, a pessoa aperta de novo, e o pedido sai duas vezes.',
    where: 'Botões, curtidas, pôr no carrinho, salvar.',
    report: 'o botão afundou e mostrou o sinal: o pedido foi aceito.',
  },
  {
    id: 'orientacao',
    name: 'Orientação',
    question: 'De onde veio isso?',
    text: 'Este cartão cresceu a partir dele mesmo, e os vizinhos abriram espaço. O que abre do ponto clicado diz de onde veio e para onde volta.',
    where: 'Menus, painéis laterais, detalhes de um produto.',
    report: 'o cartão cresceu do lugar onde estava.',
  },
  {
    id: 'continuidade',
    name: 'Continuidade',
    question: 'É a mesma coisa?',
    text: 'Ao marcar, um ponto viaja do botão até o contador. Um objeto que se desloca, em vez de sumir aqui e surgir ali, liga as duas partes.',
    where: 'Item que vai para o carrinho, foto que vira tela cheia.',
    report: 'o ponto viajou do botão até o contador.',
  },
  {
    id: 'atencao',
    name: 'Atenção',
    question: 'Para onde olho?',
    text: 'O contador dá um pulo quando muda. Só ele se mexe naquele instante: o olho vai sozinho para o que se move, então um de cada vez.',
    where: 'Avisos, número do carrinho, erro num formulário.',
    report: 'o contador pulou para chamar o seu olho.',
  },
]

// O que veio do desenho animado e serve a uma tela.
export const TRICKS = [
  {
    id: 'antecipacao',
    name: 'Antecipação',
    text: 'Um pequeno recuo antes do gesto avisa que algo vai acontecer, como o botão que afunda antes de abrir o painel.',
  },
  {
    id: 'comprimir',
    name: 'Comprimir e esticar',
    text: 'O que é macio se deforma ao bater. Dá peso a um botão ou ícone, em dose pequena.',
  },
  {
    id: 'sequencia',
    name: 'Sequência',
    text: 'As partes não chegam juntas: a lista entra e os itens assentam um depois do outro, na ordem de leitura.',
  },
  {
    id: 'encenacao',
    name: 'Uma coisa em cena',
    text: 'Se tudo anima ao mesmo tempo, nada se destaca. Uma ação por vez, na ordem em que importa.',
  },
  {
    id: 'arcos',
    name: 'Arcos',
    text: 'O que se move solto faz curva, não linha reta. É o que deixa natural um arrasto ou um item que voa.',
  },
]

// Quanto dura cada tipo de movimento.
export const DURATIONS = [
  { ms: 100, label: 'Ligar, desligar, marcar', note: 'Quase instantâneo: a pessoa faz isso o tempo todo.' },
  { ms: 250, label: 'Painel ou janela que entra', note: 'Dá tempo de ver de onde veio.' },
  { ms: 450, label: 'Mudança grande, de tela inteira', note: 'Perto do máximo para quase tudo.' },
  { ms: 1200, label: 'Por enfeite', note: 'A pessoa fica esperando a animação.', slow: true },
]

export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'O item que voa para o carrinho e o número que pula contam que a compra andou. Entre o cliente e o botão de pagar, nada.',
  },
  landing: {
    verdict: 'ok',
    why: 'Cabe mais personalidade, desde que cada movimento leve o olho para a chamada principal.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Painéis que abrem do ponto clicado evitam que a pessoa se perca. Curto e discreto: ela repete o gesto cem vezes por dia.',
  },
  app: {
    verdict: 'ok',
    why: 'No celular, o movimento faz as vezes do mouse: mostra o que é tocável e de onde cada tela veio.',
  },
  blog: {
    verdict: 'warn',
    why: 'Quem lê quer ler. Retorno nos botões e o texto quieto.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'Mostra domínio, mas quem é avaliado é o trabalho. Animação que atrasa as imagens joga contra.',
  },
}

export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o peso desta página. Quase tudo o que ela faz é o próprio navegador que desenha, sem biblioteca.',
  },
  {
    term: 'Produção',
    figure: '4 + 3',
    text: 'quatro trabalhos e três durações, decididos no começo. Fica caro quando cada tela inventa os seus.',
  },
  {
    term: 'Acessibilidade',
    figure: 'Parada',
    text: 'é como esta página abre para quem pediu menos movimento no aparelho. Movimento grande pode dar enjoo.',
  },
  {
    term: 'Durabilidade',
    figure: '30 anos',
    text: 'de interfaces com as mesmas quatro perguntas. O que envelhece é o enfeite da moda, não o retorno.',
  },
]

// De onde veio e quem usa. Cada item foi conferido na pesquisa.
export const ORIGIN = [
  {
    when: '1981',
    text: 'Frank Thomas e Ollie Johnston, animadores da Disney, reúnem doze princípios para dar vida a desenhos no livro The Illusion of Life.',
  },
  {
    when: '1993',
    text: 'Bay-Wei Chang e David Ungar levam esses princípios do desenho animado para a interface, num artigo que vira referência.',
  },
  {
    when: '2020',
    text: 'O Material Design, do Google, organiza as transições de um app em quatro padrões, todos para mostrar a relação entre as partes.',
  },
  {
    when: 'Hoje',
    text: 'O guia de movimento da Figma resume o trabalho em orientar, dar retorno, fazer a transição e contar uma história.',
  },
  {
    when: 'Hoje',
    text: 'A Nielsen Norman Group defende o movimento discreto, como retorno de pequenas ações, e não para divertir.',
  },
]

export const RELATED = [
  {
    to: 'movimento/ritmo-do-movimento',
    why: 'A aceleração e a freada de cada movimento: o que o faz parecer natural ou robótico.',
  },
  { to: 'movimento/movimento-na-medida', why: 'Quando a animação atrapalha e quem pede menos movimento.' },
  { to: 'movimento/transicoes-entre-paginas', why: 'A continuidade levada para a troca de uma página inteira.' },
  { to: 'estilos/material-design', why: 'Um sistema de design inteiro em que o movimento tem significado.' },
]
