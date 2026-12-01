/*
 * Textos da tela Estados de um botão.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Nielsen Norman Group, “Button States: Communicate Interaction”
 *   (nngroup.com): os estados mais comuns (normal, passar o mouse, foco,
 *   pressionado, desabilitado, carregando) e a regra de que cada um precisa
 *   ser diferente do outro de forma visível.
 * - Jakob Nielsen, “Response Times: The 3 Important Limits” (nngroup.com):
 *   0,1 s parece instantâneo; perto de 1 s a pessoa nota a espera; acima
 *   disso, é preciso mostrar que algo está acontecendo.
 * - W3C, WCAG 2.2: 2.4.7 Foco visível; 1.4.11 Contraste de elementos que não
 *   são texto (3:1 para o que mostra um estado); 2.5.8 Tamanho mínimo do
 *   alvo (24 × 24 px).
 * - Material Design 3, “States” (m3.material.io): uma camada de cor por cima
 *   do botão em cada estado; o desabilitado com o conteúdo a 38% de opacidade.
 */

/* Os nove estados, na ordem em que aparecem no laboratório e na anatomia.
   “who” diz quem provoca o estado: a pessoa ou o site. */
export const STATES = [
  {
    id: 'normal',
    name: 'Normal',
    who: 'ninguém',
    shows: 'O botão parado, esperando. Precisa parecer clicável sem ajuda: cor cheia, borda, um pouco de relevo.',
  },
  {
    id: 'hover',
    name: 'Passar o mouse',
    who: 'você',
    shows: 'O botão sobe um pouco e escurece. Diz “isto aqui responde”. No celular não existe: não há mouse.',
  },
  {
    id: 'focus',
    name: 'Foco',
    who: 'você',
    shows: 'Um contorno grosso em volta. É como quem navega pelo teclado sabe onde está. Tirar o contorno é deixar essa pessoa no escuro.',
  },
  {
    id: 'pressed',
    name: 'Pressionado',
    who: 'você',
    shows: 'O botão afunda enquanto o dedo está nele. É a confirmação mais rápida que existe: o clique foi sentido.',
  },
  {
    id: 'selected',
    name: 'Selecionado',
    who: 'você',
    shows: 'Fica marcado depois do clique: seguindo, curtido, filtro ligado. Muda a cor e ganha um sinal, nunca só a cor.',
  },
  {
    id: 'disabled',
    name: 'Desabilitado',
    who: 'o site',
    shows: 'Apagado e sem relevo: ainda não dá. Funciona melhor com uma frase perto dizendo o que falta.',
  },
  {
    id: 'loading',
    name: 'Carregando',
    who: 'o site',
    shows: 'O texto dá lugar a um círculo que gira, no mesmo tamanho. Diz “recebi, estou fazendo” e segura o segundo clique.',
  },
  {
    id: 'done',
    name: 'Concluído',
    who: 'o site',
    shows: 'Verde e com um sinal de certo, por um instante. Fecha a conversa: a pessoa não precisa procurar a resposta.',
  },
  {
    id: 'error',
    name: 'Erro',
    who: 'o site',
    shows: 'Vermelho, com um sinal e um balanço curto. Diz que não deu e, perto dele, o que fazer.',
  },
]

/* O rótulo do botão grande da abertura em cada estado. */
export const HERO_LABELS = {
  normal: 'Passe o mouse aqui',
  hover: 'Agora clique',
  focus: 'Aperte Enter',
  pressed: 'Solte para enviar',
  selected: 'Marcado',
  disabled: 'Ainda não dá',
  loading: 'Enviando',
  done: 'Recebido',
  error: 'Não deu',
}

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Resposta. “Eu ouvi você, e estou cuidando disso.”',
  sempre: 'Todo site que tem um botão. Sem estados, qualquer marca parece quebrada.',
  dose: 'A força de cada estado. Marcas calmas pedem passagens suaves; marcas enérgicas, movimentos maiores.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'ok',
    why: '“Comprar” e “Pagar” precisam de carregando e de concluído. Sem eles, o cliente clica de novo e paga duas vezes.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Um botão principal e um formulário. O passar o mouse convida; a resposta ao envio fecha a conversão.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'ok',
    why: 'Muitos botões, filtros e ações em sequência. Selecionado e desabilitado com motivo evitam erro e suporte.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'ok',
    why: 'Poucos botões: assinar, curtir, compartilhar. Estados discretos bastam, mas o foco não pode sumir.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'warn',
    why: 'No toque não existe passar o mouse. Pressionado, carregando e concluído fazem todo o trabalho.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'warn',
    why: 'É tentador caprichar no passar o mouse. Quem abre pelo celular nunca vê, então o botão precisa se explicar parado.',
  },
]

/* ---------- Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Os estados em si pesam quase nada: são cores e sombras, sem imagem.',
  },
  {
    term: 'Resposta',
    figure: '0,1 s',
    text: 'é o tempo para o clique parecer imediato. Passou de 1 s, o botão precisa mostrar que está carregando.',
  },
  {
    term: 'Produção',
    figure: '9 × 3',
    text: 'nove estados para cada tipo de botão. Principal, secundário e perigo já dão 27 desenhos para decidir.',
  },
  {
    term: 'Acessibilidade',
    figure: '3 : 1',
    text: 'é o contraste mínimo do contorno de foco e de cada estado com o que está em volta, pela norma WCAG.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Stripe',
    text: 'O botão de pagar vira um círculo girando e depois um sinal de certo, no mesmo lugar, sem trocar de tela.',
  },
  {
    name: 'App Store',
    text: '“Obter” vira um anel que se completa conforme o download e, no fim, “Abrir”. Três estados num botão só.',
  },
  {
    name: 'Instagram',
    text: '“Seguir” em azul vira “Seguindo” em cinza. O selecionado muda a cor e o texto ao mesmo tempo.',
  },
  {
    name: 'GitHub',
    text: 'O botão de juntar o código fica apagado até os testes passarem, com o motivo escrito logo acima.',
  },
]

/* Uma linha de origem. */
export const ORIGIN =
  'Os estados copiam os botões de verdade: a tecla que afunda, a luz que acende. Na tela, eles fazem o papel do tato.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é o estilo do botão.',
    text: 'Arredondado, chapado ou de vidro é estilo. Os estados existem em qualquer um deles.',
  },
  {
    term: 'Não é animação de enfeite.',
    text: 'Cada estado responde a algo que a pessoa fez ou que o site está fazendo. Movimento sem motivo é outro assunto.',
  },
  {
    term: 'Não é carregamento de página.',
    text: 'O carregando do botão vale para uma ação, no lugar onde ela aconteceu. A espera da página inteira tem outros padrões, como o skeleton.',
  },
  {
    term: 'Não é esconder o botão.',
    text: 'Desabilitado continua à vista e diz o que falta. Sumir com ele deixa a pessoa procurando.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/estados-de-carregamento', why: 'Quando a espera é da página, não do botão.' },
  { to: 'padroes/skeleton', why: 'A forma do conteúdo enquanto ele chega.' },
  { to: 'padroes/microinteracoes', why: 'As pequenas respostas além do botão.' },
  { to: 'padroes/formularios', why: 'Onde o botão de enviar mais erra.' },
  { to: 'marketing/chamada-para-acao', why: 'O que o botão principal deve dizer.' },
  { to: 'ux/acessibilidade', why: 'Foco visível e tamanho de toque.' },
]
