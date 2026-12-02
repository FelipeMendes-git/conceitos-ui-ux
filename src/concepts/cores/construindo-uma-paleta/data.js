/*
 * O conteúdo da tela "Construindo uma paleta".
 * Fontes e datas da pesquisa ficam na spec da tela.
 */

// Cores de partida do laboratório. A primeira é a de saída da página.
export const SEEDS = [
  { name: 'Laranja', hex: '#B8520B' },
  { name: 'Cobalto', hex: '#2F5BEA' },
  { name: 'Verde', hex: '#137F43' },
  { name: 'Vermelho', hex: '#D92D3A' },
  { name: 'Amarelo', hex: '#F2C230' },
  { name: 'Violeta', hex: '#7C4DDB' },
  { name: 'Rosa', hex: '#C93A7E' },
  { name: 'Grafite', hex: '#56606E' },
]

// Quais degraus sobram quando a paleta tem menos tons por cor.
export const STEP_SETS = {
  3: [1, 9, 12],
  5: [1, 4, 7, 9, 12],
  12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
}

export const COUNT_READINGS = {
  3: 'Com três tons, o botão claro sumiu no fundo e toda borda virou cor cheia. A página ficou pesada e sem degraus.',
  5: 'Com cinco, quase dá. Mas o botão não muda quando o mouse passa, a borda ao passar o mouse é igual à normal e o texto discreto ficou igual ao forte.',
  12: 'Com doze, cada estado de cada peça tem um tom próprio. Passe o mouse nos botões desta página: o fundo, a borda e a cor cheia mudam um degrau.',
}

// Quanto os cinzas puxam para o matiz da cor de partida.
export const NEUTRAL_TINTS = [
  { id: 'puro', name: 'Cinza puro', chroma: 0 },
  { id: 'puxado', name: 'Puxado para a cor', chroma: 0.012 },
  { id: 'forte', name: 'Bem puxado', chroma: 0.032 },
]

export const TINT_READINGS = {
  puro: 'Cinza puro é seguro, mas frio: a cor de partida parece colada por cima da página.',
  puxado: 'Um pouco do matiz no cinza, quase invisível sozinho, e a página parece de uma peça só.',
  forte: 'Puxado demais, o cinza vira uma segunda cor clara. Pode ser estilo, mas a cor principal perde destaque.',
}

// As cores de aviso: matiz fixo, claridade da cor cheia ajustada a cada uma.
export const STATES = [
  { id: 'ok', name: 'Sucesso', h: 150, solidL: 0.52 },
  { id: 'warn', name: 'Atenção', h: 80, solidL: 0.82 },
  { id: 'err', name: 'Erro', h: 25, solidL: 0.52 },
  { id: 'info', name: 'Informação', h: 245, solidL: 0.52 },
]

// O trabalho de cada degrau, e onde ele aparece nesta página.
export const ROLES = [
  { job: 'Fundo da página', here: 'O fundo atrás de tudo.' },
  { job: 'Fundo de faixa', here: 'A faixa da abertura. Nos cinzas, o menu.' },
  { job: 'Botão claro', here: 'Os botões de escolha, parados.' },
  { job: 'Botão claro, mouse em cima', here: 'Os mesmos botões, com o mouse em cima.' },
  { job: 'Botão claro, escolhido', here: 'O botão da opção escolhida.' },
  { job: 'Linha discreta', here: 'As linhas entre os blocos.' },
  { job: 'Borda', here: 'A borda dos botões.' },
  { job: 'Borda forte e foco', here: 'O contorno de quem navega pelo teclado.' },
  { job: 'Cor cheia', here: 'O botão “Outra cor”, os números dos blocos e a escada da abertura.' },
  { job: 'Cor cheia, mouse em cima', here: 'O botão “Outra cor”, com o mouse em cima.' },
  { job: 'Texto colorido', here: 'Links e destaques. Nos cinzas, o texto discreto.' },
  { job: 'Texto forte', here: 'O título da abertura. Nos cinzas, os outros títulos e o texto corrido.' },
]

export const VERDICTS = {
  ecommerce: {
    verdict: 'ok',
    why: 'Precisa da paleta inteira: botões com estado, preço em promoção, estoque acabando, erro no pagamento.',
  },
  landing: {
    verdict: 'ok',
    why: 'Uma página curta usa poucos degraus. Ainda assim, montar a escala evita botões e bordas inventados na hora.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Onde a paleta mais trabalha: tabelas, filtros e alertas usam todos os degraus e as quatro cores de aviso.',
  },
  app: {
    verdict: 'ok',
    why: 'O sistema do celular pode trocar as cores conforme o papel de parede. Uma paleta por papéis aguenta a troca.',
  },
  blog: {
    verdict: 'warn',
    why: 'Quase tudo é texto: os cinzas fazem o serviço. Doze tons de cor principal sobram; três ou quatro bastam.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'O trabalho exposto já traz as cores. Uma paleta curta e neutra deixa as imagens falarem.',
  },
}

export const COSTS = [
  {
    label: 'Para fazer',
    value: 'Um dia',
    note: 'para a primeira versão, com ajuste a olho. Testar o contraste de cada par leva mais que escolher as cores.',
  },
  {
    label: 'Para manter',
    value: '28 cores',
    note: 'nesta página, todas com trabalho fixo. Cada cor nova que entra vira mais doze tons para cuidar.',
  },
  {
    label: 'Modo escuro',
    value: 'Outra escada',
    note: 'não é inverter a clara: os fundos escuros pedem tons próprios, menos intensos.',
  },
  {
    label: 'Peso no site',
    value: 'Zero',
    note: 'cores não deixam a página mais lenta. O custo é de tempo de quem desenha, não de quem visita.',
  },
]

export const SYSTEMS = [
  {
    name: 'Tailwind',
    fact: 'Onze tons por cor, numerados de 50 a 950. Desde a versão 4, as cores são descritas em OKLCH, e as escalas foram ajustadas à mão.',
  },
  {
    name: 'Radix Colors',
    fact: 'Doze degraus, e cada um tem trabalho: 1 e 2 fundos, 3 a 5 peças, 6 a 8 bordas, 9 e 10 cor cheia, 11 e 12 texto. Esta página segue esse desenho.',
  },
  {
    name: 'Material Design 3',
    fact: 'O Google parte de uma cor só e calcula cinco paletas de tons: principal, secundária, terciária, neutra e neutra variante.',
  },
  {
    name: 'Atlassian',
    fact: 'As cores têm nome de função, não de cor: sucesso, atenção, perigo, informação e novidade. Quem desenha escolhe a função, não o tom.',
  },
]

export const RELATED = [
  { to: 'cores/cores-e-marca', why: 'Como escolher a cor de partida.' },
  { to: 'cores/regra-60-30-10', why: 'Quanto de cada cor da paleta usar na página.' },
  { to: 'cores/contraste-e-leitura', why: 'Os pares de cor que precisam passar no teste de leitura.' },
  { to: 'cores/claro-e-escuro', why: 'A segunda escada: a paleta do modo escuro.' },
]
