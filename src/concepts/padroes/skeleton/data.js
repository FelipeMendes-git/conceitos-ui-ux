/*
 * Textos da tela de Skeleton.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Luke Wroblewski, "Mobile Design Details: Avoid The Spinner" (lukew.com,
 *   2013): o nome "skeleton screen" e a ideia de mostrar a estrutura da
 *   página enquanto o conteúdo chega, no app Polar.
 * - Nielsen Norman Group, "Skeleton Screens 101" (nngroup.com): abaixo de
 *   1 segundo, nenhum indicador; o skeleton serve para esperas curtas de
 *   página inteira; acima de uns 10 segundos, uma barra de progresso.
 * - Bill Chung, "A Bone to Pick with Skeleton Screens" (Viget, 2017) e
 *   "Everything you need to know about skeleton screens" (UX Collective,
 *   2018): um skeleton mal feito pode parecer mais lento que um spinner; o
 *   brilho lento que corre da esquerda para a direita foi percebido como a
 *   espera mais curta.
 */

/* As partes da página que carregam, em ordem: a abertura e as seis seções. */
export const PARTS = 7

/* Quanto a página demora para "chegar". */
export const WAITS = [
  { id: 'rapida', name: 'Rápida', caption: '0,3 s', ms: 300 },
  { id: 'normal', name: 'Normal', caption: '1,8 s', ms: 1800 },
  { id: 'lenta', name: 'Lenta', caption: '5 s', ms: 5000 },
  { id: 'parada', name: 'Parada', caption: 'Não chega', ms: null },
]

export const MOTIONS = [
  { id: 'brilho', name: 'Brilho que corre' },
  { id: 'pulso', name: 'Pulso' },
  { id: 'parado', name: 'Parado' },
]

/* As seis peças de um bom skeleton. Cada uma liga e desliga na página. */
export const PIECES = [
  {
    id: 'fiel',
    name: 'Forma fiel',
    does: 'Cada bloco cinza fica onde vai estar o conteúdo: linha onde vem texto, círculo onde vem foto.',
    off: 'Sem a forma, cada cartão vira uma caixa cinza igual às outras. Não dá para saber o que vem.',
  },
  {
    id: 'tamanho',
    name: 'Tamanho certo',
    does: 'O esqueleto ocupa o mesmo espaço do conteúdo. Quando o texto chega, nada se mexe.',
    off: 'Com blocos menores, a página dá um pulo quando o conteúdo chega. Recarregue e veja.',
  },
  {
    id: 'discreto',
    name: 'Cinza discreto',
    does: 'Um cinza claro, perto do fundo. Diz "ainda vazio" sem chamar atenção.',
    off: 'Blocos escuros parecem conteúdo e pesam na tela. O olho procura algo para ler.',
  },
  {
    id: 'moldura',
    name: 'Moldura pronta',
    does: 'O que já se sabe aparece na hora: o menu, o nome da página, os títulos das seções.',
    off: 'Sem moldura, até o menu e os títulos esperam. A página inteira parece não ter chegado.',
  },
  {
    id: 'suave',
    name: 'Chegada suave',
    does: 'O cinza se desfaz e o texto aparece num instante curto, sem susto.',
    off: 'Sem a passagem, o conteúdo surge de estalo, como uma troca de slide.',
  },
  {
    id: 'partes',
    name: 'Por partes',
    does: 'Cada parte aparece assim que fica pronta, de cima para baixo.',
    off: 'Tudo espera a parte mais lenta e chega de uma vez. O topo fica parado à toa.',
  },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'listas',
    name: 'Listas e feeds',
    dose: 'cheia',
    how: 'O caso clássico: linhas de texto e miniaturas que se repetem. O esqueleto de uma serve para todas.',
    here: 'Os cartões de cada seção, que carregam juntos.',
  },
  {
    id: 'cartoes',
    name: 'Cartões de produto',
    dose: 'cheia',
    how: 'Um retângulo para a foto, duas linhas para nome e preço. A vitrine já tem forma antes de ter produto.',
    here: 'Os cartões de "Quanto custa", com o número grande no lugar.',
  },
  {
    id: 'perfis',
    name: 'Perfis e avatares',
    dose: 'cheia',
    how: 'Um círculo e duas linhas curtas. É o desenho que todo mundo reconhece como "uma pessoa vem aí".',
    here: 'As iniciais de "No mundo real", que viram círculos.',
  },
  {
    id: 'paineis',
    name: 'Painéis e gráficos',
    dose: 'meia',
    how: 'Bom para a caixa de cada gráfico. Não desenhe um gráfico falso: ele pode ser lido como dado.',
    here: 'Os quatro números de custo esperam como barras, não como números falsos.',
  },
  {
    id: 'moldura',
    name: 'Menu, logo e títulos',
    dose: 'sem',
    how: 'O que é fixo não precisa esperar. Se o menu também carrega, o site parece fora do ar.',
    here: 'O menu e os títulos das seções. Desligue "Moldura pronta" para ver o contrário.',
  },
  {
    id: 'acoes',
    name: 'Botões e envios',
    dose: 'sem',
    how: 'Depois de um clique, a resposta é no próprio botão. Um esqueleto ali faz parecer que a página sumiu.',
    here: 'Os controles do laboratório nunca carregam.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Rapidez e organização. “Já está chegando, e vai ficar exatamente assim.”',
  combina: 'Redes sociais, lojas, painéis de sistema, bancos digitais e tudo o que busca dados depois que a página abre.',
  naoCombina: 'Páginas que já chegam prontas. Um esqueleto ali só cria uma espera que não existia.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'ok',
    why: 'Rede lenta é rotina no celular. O feed com forma segura a pessoa enquanto a internet ajuda.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'ok',
    why: 'Cada painel busca seus dados. Com esqueleto, cada um aparece quando fica pronto.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'ok',
    why: 'Vitrine, busca e recomendados. A grade de produtos já mostra o tamanho da página.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'warn',
    why: 'O texto do artigo deve vir pronto. O esqueleto serve para comentários e "leia também".',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'warn',
    why: 'Para imagens grandes, uma cor de fundo ou a própria foto borrada informa mais que um bloco cinza.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'avoid',
    why: 'A primeira tela de uma campanha precisa chegar pronta. Esqueleto no primeiro contato diz "site lento".',
  },
]

/* ---------- Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. O esqueleto em si pesa quase nada: são blocos cinza feitos com estilo, sem imagem.',
  },
  {
    term: 'Espera',
    figure: '1 a 10 s',
    text: 'é a faixa em que ele ajuda. Abaixo de 1 s, pisca à toa. Acima de 10 s, uma barra que mostra quanto falta funciona melhor.',
  },
  {
    term: 'Produção',
    figure: '2 desenhos',
    text: 'por tela: o conteúdo e o esqueleto dele. Se o layout muda e o esqueleto não, a página pula.',
  },
  {
    term: 'Durabilidade',
    figure: '2013',
    text: 'é quando o nome aparece. Hoje é padrão em quase todo app grande e não tem cara de moda.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Facebook',
    text: 'O feed abre com caixas cinza no formato de cada post: foto redonda, nome, duas linhas de texto.',
  },
  {
    name: 'YouTube',
    text: 'Retângulos no lugar das miniaturas e barras no lugar dos títulos. A grade aparece antes dos vídeos.',
  },
  {
    name: 'LinkedIn',
    text: 'Perfis e feed com círculos e linhas cinza, que se desfazem conforme cada parte chega.',
  },
  {
    name: 'Slack',
    text: 'Ao abrir uma conversa, linhas cinza no lugar das mensagens, com o desenho de quem escreveu.',
  },
]

/* O nome, em uma linha. */
export const ORIGIN =
  'O nome "skeleton screen" foi usado pelo designer Luke Wroblewski em 2013, no app Polar, para trocar o ícone girando pela forma da página.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é spinner.',
    text: 'O ícone que gira diz só "espere". O esqueleto diz o que vem e onde vai ficar.',
  },
  {
    term: 'Não é barra de progresso.',
    text: 'A barra mede quanto falta. O esqueleto não sabe: ele serve para esperas curtas.',
  },
  {
    term: 'Não é estado vazio.',
    text: 'Vazio é quando não há nada para mostrar. O esqueleto promete que algo está chegando.',
  },
  {
    term: 'Não é deixar a página mais rápida.',
    text: 'O tempo é o mesmo. O que muda é a sensação da espera, e só se ele for bem feito.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/estados-de-carregamento', why: 'Spinner, barra e quando usar cada um.' },
  { to: 'padroes/estados-vazios', why: 'Quando não há nada para chegar.' },
  { to: 'padroes/cartoes-e-listas', why: 'As formas que o esqueleto mais copia.' },
  { to: 'padroes/estados-de-um-botao', why: 'A espera depois de um clique.' },
  { to: 'movimento/movimento-na-medida', why: 'Por que o brilho para para quem pede menos movimento.' },
  { to: 'ux/leis-de-ux', why: 'Por que uma espera com forma parece mais curta.' },
]
