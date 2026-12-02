/*
 * Textos da tela "Dark patterns".
 *
 * Fontes da pesquisa (consultadas em 2026-12-02):
 * - FTC, 25/09/2025: acordo de US$ 2,5 bilhões com a Amazon, por assinaturas do
 *   Prime sem intenção e cancelamento difícil (cerca de 35 milhões de pessoas).
 *   A Amazon não admitiu culpa (Jurist e Fortune, 25/09/2025).
 * - FTC, 14/03/2023: Epic Games, do Fortnite, paga US$ 245 milhões.
 * - CNIL, França: multas de 150 milhões de euros ao Google e 60 milhões ao
 *   Facebook, porque recusar cookies era mais difícil que aceitar.
 * - Princeton, "Dark patterns at scale" (2019): 1.818 casos em cerca de 11 mil
 *   lojas virtuais; 183 sites com mensagens enganosas.
 * - deceptive.design: site criado por Harry Brignull em 2010 (era
 *   darkpatterns.org).
 * - ConJur, 06/03/2026, e artigos jurídicos: no Brasil não há lei geral com
 *   esse nome; aplica-se o Código de Defesa do Consumidor.
 */

/* Os seis truques. Cada um tem uma peça que funciona nesta página. */
export const TRICKS = [
  {
    id: 'desigual',
    name: 'Botões desiguais',
    trick: 'O “sim” grita e o “não” parece legenda. A escolha existe, mas foi decidida por você.',
    honest: 'Os dois botões têm o mesmo tamanho. A pessoa escolhe lendo, não tropeçando.',
  },
  {
    id: 'saida',
    name: 'Porta só de entrada',
    trick: 'Pôr as listras leva um clique. Tirar leva três, com drama no caminho. Assim são muitas assinaturas.',
    honest: 'Sair custa o mesmo que entrar: um clique.',
  },
  {
    id: 'marcada',
    name: 'Caixa já marcada',
    trick: 'Os títulos estão em maiúsculas porque esta caixa veio marcada. Você não pediu.',
    honest: 'A caixa vem vazia. Marcar é uma decisão sua.',
  },
  {
    id: 'culpa',
    name: 'Culpa no “não”',
    trick: 'Para recusar, é preciso se xingar. O constrangimento faz o trabalho do argumento.',
    honest: 'O “não” é só um não.',
  },
  {
    id: 'pressa',
    name: 'Pressa inventada',
    trick: 'O relógio chega ao zero, e nada acontece: ele recomeça. O prazo nunca existiu.',
    honest: 'Prazo só aparece quando é verdadeiro. Este não era.',
  },
  {
    id: 'preco',
    name: 'Preço que cresce',
    trick: 'O número pequeno atrai, e o resto aparece quando você já investiu tempo.',
    honest: 'O total vem primeiro, com tudo dentro.',
  },
]

export const SAYS = [
  { term: 'No primeiro clique', text: 'Nada de errado. O truque funciona justamente porque passa despercebido.' },
  { term: 'Quando a pessoa percebe', text: 'Desprezo. Ela entende que a marca a tratou como alvo e passa a desconfiar do resto.' },
  { term: 'Depois', text: 'Reclamação pública, cancelamento, pedido de estorno. O ganho do mês vira custo do ano.' },
]

/* Onde o truque costuma aparecer em cada tipo de site, e a troca honesta. */
export const PLACES = {
  ecommerce: { bad: 'Taxa que só aparece no último passo.', good: 'Frete e total logo no carrinho.' },
  landing: { bad: 'Relógio de oferta que recomeça.', good: 'Data real, ou nenhuma.' },
  dashboard: { bad: 'Cancelar só por telefone.', good: 'Cancelar na mesma tela em que se assina.' },
  app: { bad: 'Pedido de permissão que volta todo dia.', good: 'Pedir uma vez, na hora em que faz sentido.' },
  blog: { bad: '“Não, prefiro ficar desinformado.”', good: '“Agora não.”' },
  portfolio: { bad: 'Depoimento e número inventados.', good: 'Três trabalhos reais.' },
}

export const COSTS = [
  { term: 'Dinheiro', figure: 'US$ 2,5 bi', text: 'foi o acordo da Amazon nos Estados Unidos em 2025, por assinaturas sem intenção e saída difícil. A empresa não admitiu culpa.' },
  { term: 'Lei no Brasil', figure: 'CDC', text: 'Não há uma lei geral com esse nome, mas o Código de Defesa do Consumidor já trata de prática abusiva e publicidade enganosa.' },
  { term: 'Suporte', figure: 'Todo dia', text: 'alguém pede estorno ou ajuda para sair. O truque economiza no desenho e gasta no atendimento.' },
  { term: 'Trocar pelo honesto', figure: '1 tarde', text: 'resolve os casos simples: igualar botões, desmarcar caixas e reescrever o “não”.' },
]

export const WORLD = [
  { name: 'Epic Games', figure: 'US$ 245 mi', text: 'por botões confusos no Fortnite, que faziam comprar com um único toque.' },
  { name: 'Google e Facebook', figure: '€ 210 mi', text: 'somados, na França: recusar cookies dava mais trabalho que aceitar.' },
  { name: 'Lojas virtuais', figure: '1.818', text: 'casos achados por Princeton em cerca de 11 mil lojas, em 2019.' },
  { name: 'Harry Brignull', figure: '2010', text: 'criou o site que reúne e dá nome a esses truques. Hoje ele usa “padrões enganosos”.' },
]

export const NOT_THIS = [
  { term: 'Não é persuasão.', text: 'Mostrar vantagem real convence. Esconder a saída engana.' },
  { term: 'Não é design ruim.', text: 'O ruim atrapalha sem querer. O dark pattern atrapalha a favor da empresa.' },
  { term: 'Não é tema escuro.', text: 'O nome fala da intenção, não da cor do fundo.' },
]

export const RELATED = [
  { to: 'ux/texto-que-orienta', why: 'A palavra usada a favor de quem lê.' },
  { to: 'ux/pistas-de-uso', why: 'Como deixar a escolha visível.' },
  { to: 'padroes/janelas-sobrepostas', why: 'Onde muitos truques moram.' },
  { to: 'padroes/chamada-para-acao', why: 'Convencer sem empurrar.' },
]
