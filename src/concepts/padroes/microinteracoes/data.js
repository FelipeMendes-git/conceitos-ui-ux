/*
 * Textos da tela Microinterações.
 *
 * Fontes da pesquisa (consultadas em 2026-12-02):
 * - Dan Saffer, "Microinteractions" (O'Reilly, 2013): gatilho, regras,
 *   retorno, ciclos e modos.
 * - Nielsen Norman Group, "What Are Microinteractions?": pares de gatilho e
 *   retorno; mostram o estado do sistema, evitam erro, comunicam a marca e
 *   sustentam o "desfazer".
 * - Jakob Nielsen, "Response Times: The 3 Important Limits": 0,1 s parece
 *   instantâneo.
 * - Puxar para atualizar: Loren Brichter, no Tweetie 2 (Wikipedia; TechCrunch).
 * - Twitter troca a estrela pelo coração em 3 de novembro de 2015 (PBS,
 *   Fortune, The Next Web).
 * - Gmail "Desfazer envio": Labs em 2009, oficial em junho de 2015, de 5 a
 *   30 segundos (Gmail Blog, Google Workspace Updates, Quartz).
 */

/* ---------- Laboratório: o retorno da página inteira ---------- */

export const MODES = [
  {
    id: 'nenhum',
    label: 'Nenhum',
    text: 'Os cliques funcionam, mas nada responde. Marque uma seção como lida: a marca só aparece quando o retorno voltar.',
  },
  {
    id: 'medida',
    label: 'Na medida',
    text: 'A resposta vem no lugar do gesto, começa na hora e acaba em menos de um quarto de segundo.',
  },
  {
    id: 'exagerado',
    label: 'Exagerado',
    text: 'Tudo pula, treme e solta faíscas, menu incluído. Diverte na primeira vez; na décima, atrasa e cansa.',
  },
]

export const DEFAULT_MODE = 'medida'

/* ---------- As seções, na ordem. O contador do canto conta estas. ---------- */

export const SECTIONS = [
  { id: 'quatro-partes', title: 'As quatro partes' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'onde-aplicar', title: 'O que comunica e onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
  { id: 'o-que-nao-e', title: 'O que não é' },
]

/* ---------- 01 As quatro partes ---------- */

export const PARTS = [
  {
    id: 'gatilho',
    term: 'Gatilho',
    text: 'O que dispara. Pode ser você, ao tocar no círculo “Lida”, ou o próprio sistema, como o aviso de e-mail novo.',
    show: true,
  },
  {
    id: 'regra',
    term: 'Regra',
    text: 'O que acontece por trás: a seção entra na conta, uma vez só. Ninguém vê a regra. Vê o retorno.',
    show: false,
  },
  {
    id: 'retorno',
    term: 'Retorno',
    text: 'O traço que se desenha e o pedaço que acende no contador do canto. É a parte que se desenha.',
    show: true,
  },
  {
    id: 'ciclo',
    term: 'Ciclos e modos',
    text: 'O que muda com o tempo e com o uso. Feche a página e volte: as marcas continuam, guardadas neste navegador.',
    show: true,
  },
]

/* ---------- 02 Num site de verdade ---------- */

export const CASES = [
  {
    figure: '0,1 s',
    text: 'é o limite para uma resposta parecer instantânea. Passou disso, a pessoa sente a espera.',
    source: 'Jakob Nielsen, Nielsen Norman Group',
  },
  {
    figure: 'Puxar',
    text: 'Loren Brichter juntou o botão de atualizar à rolagem no Tweetie 2. Virou o jeito de atualizar listas em quase todo app.',
    source: 'Tweetie 2, depois comprado pelo Twitter',
  },
  {
    figure: 'Coração',
    text: 'O Twitter trocou a estrela de favoritar por um coração em 2015: a estrela confundia quem chegava. A mesma ação, outra resposta.',
    source: 'Twitter, 3 de novembro de 2015',
  },
  {
    figure: 'Desfazer',
    text: 'O Gmail segura o e-mail de 5 a 30 segundos depois de enviar. Testado em 2009, virou configuração oficial em 2015.',
    source: 'Gmail, junho de 2015',
  },
]

export const IN_SYSTEMS = [
  {
    term: 'Mesmo tempo, mesma curva',
    text: 'Toda resposta do produto dura parecido. Rápida aqui e lenta ali parece defeito.',
  },
  {
    term: 'No lugar do gesto',
    text: 'O retorno aparece onde o dedo ou o mouse está, não num canto distante da tela.',
  },
  {
    term: 'Nunca na frente',
    text: 'O efeito não trava o próximo clique. Se é preciso esperar ele acabar, está longo demais.',
  },
  {
    term: 'Desfazer, não perguntar',
    text: 'Para o que dá para reverter, alguns segundos de “desfazer” incomodam menos que “tem certeza?”.',
  },
  {
    term: 'Menos movimento',
    text: 'Quem pede menos movimento no aparelho recebe a mesma informação, sem o balanço. Esta página faz isso.',
  },
]

/* ---------- 03 O que comunica e onde aplicar ---------- */

export const SAYS = [
  {
    term: 'Está vivo',
    text: 'O site responde a cada gesto, como um objeto na mão. Isso passa cuidado.',
  },
  {
    term: 'Deu certo',
    text: 'Ninguém precisa conferir se o clique pegou. Menos clique repetido, menos pedido em dobro.',
  },
  {
    term: 'É a marca',
    text: 'O jeito de responder vira assinatura. Marcas leves podem brincar; banco e saúde pedem resposta discreta.',
  },
]

export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'Adicionar ao carrinho, favoritar, cupom aceito. Cada confirmação evita o clique repetido e o pedido em dobro.',
  },
  landing: {
    verdict: 'warn',
    why: 'Pouca coisa para responder. Uma no botão principal basta; enfeitar a rolagem não é microinteração.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Salvar, filtrar, copiar, arrastar. Num sistema usado o dia todo, a resposta curta e igual em tudo dá confiança.',
  },
  app: {
    verdict: 'ok',
    why: 'Sem mouse, o dedo precisa de resposta: o toque que afunda, a vibração, o puxar para atualizar.',
  },
  blog: {
    verdict: 'warn',
    why: 'O leitor quer ler. Salvar e copiar link, sim; título que pula ao passar o mouse, não.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Dá para ousar um pouco: o retorno vira parte da assinatura de quem fez. Ainda assim, curto.',
  },
}

/* ---------- 04 Quanto custa ---------- */

export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Microinteração bem feita quase não pesa; pesa a animação pronta baixada de fora.',
  },
  {
    term: 'Produção',
    figure: '4 partes',
    text: 'por microinteração. Desenhar só o retorno deixa gatilho, regra e o que acontece da segunda vez para alguém adivinhar.',
  },
  {
    term: 'Tempo',
    figure: '0,25 s',
    text: 'é a resposta mais longa desta página na medida. No exagerado, 0,9 s: dá para sentir a espera.',
  },
  {
    term: 'Moda',
    figure: 'Discreto',
    text: 'envelhece devagar. O efeito chamativo copiado de outro site envelhece junto com a moda dele.',
  },
]

/* ---------- 05 O que não é ---------- */

export const NOT_THIS = [
  {
    term: 'Animação decorativa',
    text: 'Movimento que acontece sozinho, sem gesto e sem mudar nada, é enfeite. Microinteração sempre responde a algo.',
  },
  {
    term: 'Estado de botão',
    text: 'O botão afundar ao clicar é um pedaço do retorno. A microinteração é o ciclo inteiro: do gesto ao resultado.',
  },
  {
    term: 'Recurso',
    text: 'Curtir é um recurso. O coração que responde ao curtir é a microinteração dele.',
  },
]

export const RELATED = [
  { to: 'padroes/estados-de-um-botao', why: 'Os estados que o retorno usa, um por um.' },
  { to: 'movimento/principios-de-animacao', why: 'Por que um movimento precisa de propósito.' },
  { to: 'padroes/avisos-e-notificacoes', why: 'Quando o retorno precisa de mais que um traço.' },
]
