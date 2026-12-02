/*
 * Textos da tela Padrões de navegação.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Medição própria da primeira tela de stripe.com/br, nubank.com.br,
 *   apple.com/br e linear.app (Chrome sem janela, 1440 × 900 px): links e
 *   botões visíveis no topo da página.
 * - Nielsen Norman Group, "Hamburger Menus and Hidden Navigation Hurt UX
 *   Metrics" (179 pessoas, seis sites): esconder o menu corta a descoberta
 *   quase pela metade, e o dano é maior no computador.
 * - Android Developers / Material 3, "Navigation bar": de três a cinco
 *   destinos de mesma importância, em telas compactas; trilho e gaveta em
 *   telas maiores.
 * - Nielsen Norman Group, "Breadcrumbs": a trilha complementa o menu, não o
 *   substitui, e começa pelo início do site.
 * - W3C, WCAG 2.2: 2.4.1 (pular blocos repetidos) e 2.4.8 (saber onde está).
 */

/* ---------- O laboratório: a navegação do guia ---------- */

export const PATTERNS = [
  {
    id: 'lateral',
    label: 'Menu lateral',
    limit: 'Muitas seções',
    text: 'Uma coluna fixa ao lado do conteúdo. Cabe uma lista longa, com grupos que abrem e fecham. É o padrão de sistemas, painéis e documentação. Toma largura: no celular, não cabe.',
  },
  {
    id: 'topo',
    label: 'Barra no topo',
    limit: 'Até uns 7 itens',
    text: 'Os temas viram uma linha no alto, e cada um abre um painel por baixo. É a navegação de lojas e sites de empresa. O guia tem oito temas: olhe como a barra fica apertada.',
  },
  {
    id: 'gaveta',
    label: 'Gaveta',
    limit: 'Esconde tudo',
    text: 'O menu some atrás de um botão e desliza por cima da página quando chamado. Libera a tela inteira para o conteúdo, mas quem não vê o menu não sabe o que existe.',
  },
  {
    id: 'abas',
    label: 'Abas embaixo',
    limit: '3 a 5 destinos',
    text: 'Uma barra fixa no pé da tela, ao alcance do polegar, com poucos destinos e o atual marcado. É a navegação dos aplicativos. O resto do guia fica na aba “Temas”.',
  },
]

export const DEFAULT_PATTERN = 'lateral'

/* As quatro anotações da abertura: as peças de navegação desta página. */
export const NOTES = [
  { id: 'menu', term: 'O menu', text: 'mostra tudo o que existe no guia.' },
  { id: 'aqui', term: 'Você está aqui', text: 'em amarelo, no menu, nesta tela.' },
  { id: 'trilha', term: 'A trilha', text: 'acima do título, diz de onde esta tela descende.' },
  { id: 'sequencia', term: 'Anterior e próxima', text: 'no fim, para quem lê em ordem.' },
]

/* ---------- Num site de verdade ---------- */

/* O topo de quatro sites, medido em 2026-12-01 (1440 × 900 px). */
export const MEASURED = [
  {
    site: 'Apple',
    count: 10,
    items: 'Loja, Mac, iPad, iPhone… Suporte',
    how: 'cada item abre um painel largo por baixo',
  },
  {
    site: 'Stripe',
    count: 5,
    items: 'Produtos, Soluções, Desenvolvedores, Recursos, Preços',
    how: 'painéis por baixo; “Entrar” à direita',
  },
  {
    site: 'Linear',
    count: 6,
    items: 'Product, Resources, Customers, Pricing, Now, Contact',
    how: 'dois links soltos à direita: entrar e cadastrar',
  },
  {
    site: 'Nubank',
    count: 4,
    items: 'Para você, Para seu negócio, Segurança, Saiba mais',
    how: 'divide pelo tipo de cliente, não pelo produto',
  },
]

/* A navegação dentro de um sistema. */
export const IN_SYSTEMS = [
  {
    term: 'Painéis usam a lateral.',
    text: 'Com dez, vinte áreas, só uma coluna dá conta. Muitos deixam recolher a coluna até sobrarem só os ícones.',
  },
  {
    term: 'Aplicativos usam abas.',
    text: 'De três a cinco destinos no pé da tela. O que passa disso vai para uma aba “Mais”.',
  },
  {
    term: 'Lojas somam a busca.',
    text: 'Com milhares de produtos, a caixa de busca navega mais que o menu, e a trilha mostra a categoria.',
  },
  {
    term: 'O destino atual sempre marcado.',
    text: 'Por forma e peso, não só por cor. Quem chega por um link de fora precisa saber onde caiu.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = [
  { term: 'Passa', text: 'Tamanho e ordem. O menu é o índice do negócio: o que vem primeiro é o que a empresa acha mais importante.' },
  { term: 'Combina', text: 'Menu à mostra combina com quem quer ser explorado; menu escondido, com quem quer uma ação só.' },
  { term: 'Erra o tom', text: 'Quando os nomes são da empresa e não do cliente: “Soluções” diz menos que “Para seu negócio”.' },
]

/* ---------- Onde aplicar: o padrão que serve a cada tipo de site ---------- */
export const FIT = [
  { type: 'E-commerce', pattern: 'Topo com painéis, busca e trilha', why: 'Muitas categorias, e o cliente precisa voltar um nível sem perder o caminho.' },
  { type: 'Landing page', pattern: 'Poucos links ou nenhum', why: 'Cada link a mais é uma saída antes da chamada para ação.' },
  { type: 'Dashboard / SaaS', pattern: 'Menu lateral', why: 'Muitas áreas, usadas todo dia. A coluna fica e a pessoa decora onde está cada coisa.' },
  { type: 'App de celular', pattern: 'Abas embaixo', why: 'O polegar alcança, e os três a cinco destinos ficam sempre à vista.' },
  { type: 'Blog / editorial', pattern: 'Topo curto e anterior/próxima', why: 'O leitor veio ler. Editorias no alto, sequência no fim do texto.' },
  { type: 'Portfólio', pattern: 'Topo com três ou quatro links', why: 'Trabalhos, sobre, contato. Uma gaveta esconderia o pouco que há.' },
]

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Descoberta',
    figure: '½',
    text: 'é quanto cai, quase, a chance de alguém achar uma seção quando o menu fica escondido atrás de um botão, segundo o Nielsen Norman Group. No computador, o dano é maior.',
  },
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Trocar de padrão não pesa nada: a navegação é texto e posição.',
  },
  {
    term: 'Produção',
    figure: '1ª',
    text: 'decisão de um site novo. Mudar o menu depois mexe em todas as páginas e confunde quem já sabia o caminho.',
  },
  {
    term: 'Acessibilidade',
    figure: 'Tab',
    text: 'aperte no começo da página: aparece “Pular para o conteúdo”, para quem usa teclado não atravessar o menu inteiro em toda tela.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é o mapa do site.',
    text: 'O mapa decide o que existe e em que grupo; a navegação decide como se chega lá.',
  },
  {
    term: 'Não é decoração.',
    text: 'Um menu bonito com nomes confusos não leva ninguém a lugar nenhum.',
  },
  {
    term: 'Não é o mesmo em toda tela.',
    text: 'Um site costuma combinar dois: topo no computador, gaveta no celular. Este guia faz isso.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/chamada-para-acao', why: 'Por que a landing page tira os links do menu.' },
  { to: 'padroes/cartoes-e-listas', why: 'Como organizar o que o menu leva a ver.' },
  { to: 'padroes/janelas-sobrepostas', why: 'A gaveta é parente da janela que cobre a página.' },
  { to: 'padroes/formularios', why: 'Quando a navegação vira etapas de um cadastro.' },
]

export const ORIGIN =
  'A trilha (“breadcrumb”, em inglês) vem do conto de João e Maria, que marcaram o caminho de volta com migalhas de pão. Na web, ela aparece desde os anos 1990.'
