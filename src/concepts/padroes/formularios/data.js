/*
 * Textos da tela Formulários.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Baymard Institute, "Checkout flow average form fields" (números de
 *   2024): 11,3 campos no checkout médio; a maioria precisaria de 8.
 * - Baymard, "Avoid multi-column forms": uma coluna, menos campos pulados e
 *   menos erros; entradas lado a lado só quando são a mesma coisa.
 * - CXL, "Form design best practices": uma coluna preenchida 15,4 s mais
 *   rápido que várias (n = 356 e 346).
 * - Luke Wroblewski e Etre, "Inline Validation in Web Forms" (A List Apart,
 *   2009): erro ao sair do campo, +22% de sucesso e −42% de tempo.
 * - Nielsen Norman Group, "Placeholders in Form Fields Are Harmful".
 * - GOV.UK Design System, "Question pages": uma coisa por página.
 */

import { SITE_TYPES } from '../../../shared/siteTypes.js'

/* ---------- O formulário da página ---------- */

export const ROLES = [
  {
    id: 'design',
    label: 'Design',
    tip: 'Desenhe os quatro estados de cada campo junto com ele: vazio, em foco, com erro e preenchido.',
  },
  {
    id: 'codigo',
    label: 'Programação',
    tip: 'Ligue cada rótulo ao seu campo e peça o teclado certo no celular: números para números.',
  },
  {
    id: 'marketing',
    label: 'Marketing',
    tip: 'Cada campo a mais é uma pergunta da qual alguém desiste. Peça o e-mail agora e o resto depois.',
  },
  {
    id: 'negocio',
    label: 'Negócio',
    tip: 'Pergunte só o que alguém vai usar. Um campo que ninguém lê só custa cadastros.',
  },
]

export const SITE_OPTIONS = SITE_TYPES

export const SIZES = [
  { id: 'normal', label: 'Normal' },
  { id: 'grande', label: 'Grande' },
]

/* A ajuda de cada campo é a lição sobre aquela peça. */
export const HELP = {
  role: 'Uma escolha só. O rótulo fica em cima, sempre à vista; esta ajuda fica entre ele e as opções.',
  siteType:
    'Uma lista que abre serve quando as opções são muitas. A escolha marca a linha do seu site na tabela “Onde aplicar”.',
  textSize: 'Com duas ou três opções, deixe todas à vista. Uma já vem marcada: a mais comum.',
  fieldCount: 'Um número de 1 a 60. O formato vai na ajuda, nunca só dentro do campo.',
}

export const ERRORS = {
  role: 'Escolha o que você faz, para a página saber que dica mostrar.',
  fieldCount: 'Use um número inteiro de 1 a 60.',
  extra: 'Este campo é obrigatório.',
}

/* Seis campos que ninguém vai usar, todos obrigatórios. Aparecem em "Tudo
   que dá". Nenhum pede dado pessoal. */
export const EXTRAS = [
  { id: 'comoConheceu', label: 'Como você conheceu o guia?', kind: 'select', options: ['Busca', 'Indicação', 'Rede social', 'Outro'] },
  { id: 'navegador', label: 'Que navegador você usa?', kind: 'text' },
  { id: 'cor', label: 'Sua cor preferida', kind: 'text' },
  { id: 'telasLidas', label: 'Quantas telas do guia você já leu?', kind: 'text', inputMode: 'numeric' },
  { id: 'repetirSite', label: 'Repita o tipo de site', kind: 'select', options: SITE_TYPES.map((t) => t.label) },
  { id: 'aceite', label: 'Li e aceito as regras deste formulário', kind: 'check' },
]

/* O veredito para o número de campos que o leitor informou. */
export function countVerdict(n) {
  if (n <= 5) return `${n} campos: enxuto. Dá para pedir tudo numa tela só.`
  if (n <= 10) return `${n} campos: na média. Confira se cada um é usado por alguém.`
  return `${n} campos: longo. Corte o que ninguém usa ou divida em etapas curtas.`
}

/* ---------- O laboratório ---------- */

export const DECISIONS = [
  {
    id: 'label',
    title: 'O rótulo',
    text: 'Em cima, a pergunta continua à vista enquanto se digita. Dentro do campo, ela some na primeira letra e parece resposta já dada. Escolha “Dentro” e veja os títulos da página inteira virarem texto de exemplo.',
    options: [
      { id: 'acima', label: 'Em cima' },
      { id: 'dentro', label: 'Dentro do campo' },
    ],
  },
  {
    id: 'check',
    title: 'Quando avisar o erro',
    text: 'Ao sair do campo, num teste clássico, 22% mais gente terminou o cadastro, em 42% menos tempo, do que avisando só no envio. Enquanto se digita, o aviso acusa um erro que ainda nem aconteceu.',
    options: [
      { id: 'ao-sair', label: 'Ao sair do campo' },
      { id: 'ao-enviar', label: 'Só ao enviar' },
      { id: 'ao-digitar', label: 'Enquanto digita' },
    ],
  },
  {
    id: 'cols',
    title: 'As colunas',
    text: 'Uma coluna se lê de cima para baixo, sem dúvida sobre a ordem: foi 15,4 segundos mais rápida num teste da CXL. Com duas, a página inteira vira zigue-zague.',
    options: [
      { id: 'uma', label: 'Uma' },
      { id: 'duas', label: 'Duas' },
    ],
  },
  {
    id: 'fields',
    title: 'Quantos campos',
    text: 'Cada pergunta a mais é uma chance de desistir. Escolha “Tudo que dá” e tente ajustar a página: seis campos obrigatórios que ninguém vai ler.',
    options: [
      { id: 'necessario', label: 'Só o necessário' },
      { id: 'tudo', label: 'Tudo que dá' },
    ],
  },
]

export const DEFAULTS = { label: 'acima', check: 'ao-sair', cols: 'uma', fields: 'necessario' }

/* ---------- Num site de verdade ---------- */

export const FIGURES = [
  {
    figure: '11,3',
    text: 'campos tem o checkout médio de loja virtual. A maioria precisaria de 8.',
    source: 'Baymard Institute, 2024',
  },
  {
    figure: '15,4 s',
    text: 'mais rápido se preenche um formulário de uma coluna do que um de várias.',
    source: 'CXL',
  },
  {
    figure: '+22%',
    text: 'de sucesso no cadastro quando o erro aparecia ao sair do campo, e não só no envio.',
    source: 'Luke Wroblewski e Etre, 2009',
  },
  {
    figure: '1',
    text: 'pergunta por página: é assim que o governo britânico começa todo formulário. Juntar vem depois, se o teste deixar.',
    source: 'GOV.UK Design System',
  },
]

export const IN_SYSTEMS = [
  {
    term: 'Entrar.',
    text: 'Dois campos e um botão. Um botão de mostrar a senha evita erro de digitação no celular.',
  },
  {
    term: 'Busca e filtros.',
    text: 'São formulários sem botão de enviar: o resultado muda a cada escolha. Aqui, responder enquanto se digita é o certo.',
  },
  {
    term: 'Configurações.',
    text: 'Ou salvam a cada mudança, com um aviso discreto, ou têm um botão “Salvar alterações”. Misturar os dois deixa a dúvida: já salvou?',
  },
  {
    term: 'Etapas.',
    text: 'O cadastro longo vira passos curtos com “Etapa 2 de 4”. Quem preenche vê quanto falta.',
  },
]

export const ORIGIN =
  'O formulário vem do papel: o cadastro de balcão, com quadros e linhas. Na web, os campos de preencher chegaram em meados dos anos 1990 e são, desde então, o lugar onde o site pergunta.'

/* ---------- O que comunica ---------- */
export const SAYS = [
  { term: 'Passa', text: 'Respeito pelo tempo de quem preenche: “vamos pedir só o que precisa”.' },
  { term: 'Combina', text: 'Com toda marca: banco, loja, escola, governo. Formulário bom não tem estilo, tem ordem.' },
  { term: 'Erra o tom', text: 'Quando parece interrogatório: campos demais, asterisco em tudo e vermelho antes de a pessoa terminar.' },
]

/* ---------- Onde aplicar ---------- */
export const FIT = {
  ecommerce: {
    verdict: 'ok',
    why: 'O checkout é um formulário. Menos campos, compra sem cadastro e erro claro viram venda.',
  },
  landing: {
    verdict: 'ok',
    why: 'Uma pergunta, no máximo três. O e-mail agora; o resto depois do primeiro contato.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Filtro, cadastro e configuração são formulários. Rótulo em cima e salvar sem dúvida.',
  },
  app: {
    verdict: 'ok',
    why: 'Uma coluna, campos largos e o teclado certo. Etapas curtas cabem melhor na tela pequena.',
  },
  blog: {
    verdict: 'warn',
    why: 'Só assinatura e comentário. Um formulário no meio do texto interrompe a leitura.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'Um contato curto basta. Um questionário longo afasta quem só queria conversar.',
  },
}

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Um formulário quase não pesa; pesa o que se pendura nele, como a verificação de robô.',
  },
  {
    term: 'Produção',
    figure: '4 estados',
    text: 'por campo: vazio, em foco, com erro e preenchido. É isso que se desenha, não só a caixa.',
  },
  {
    term: 'Resultado',
    figure: '8 campos',
    text: 'bastam na maioria dos checkouts. Cortar um campo é a mudança mais barata do site.',
  },
  {
    term: 'Acessibilidade',
    figure: '1 rótulo',
    text: 'visível por campo, ligado a ele, e erro dito em palavras, nunca só em vermelho.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é coleta de dados.',
    text: 'Pedir o que não vai usar custa cadastros, e a LGPD pede que se colete só o necessário.',
  },
  {
    term: 'Não é o botão.',
    text: 'Como o botão de enviar reage ao clique e ao carregar é a tela dos estados de um botão.',
  },
  {
    term: 'Não é o aviso.',
    text: 'A mensagem que aparece no canto depois de enviar é outro padrão: avisos e notificações.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/estados-de-um-botao', why: 'O botão de enviar, do clique ao carregando.' },
  { to: 'padroes/chamada-para-acao', why: 'O que o botão diz e quanto pesa.' },
  { to: 'padroes/avisos-e-notificacoes', why: 'O que aparece depois do envio.' },
  { to: 'padroes/microinteracoes', why: 'O retorno pequeno de cada campo.' },
]
