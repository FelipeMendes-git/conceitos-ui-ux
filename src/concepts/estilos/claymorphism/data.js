/*
 * Textos da tela de Claymorphism.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Hype4 Academy, "Claymorphism in User Interfaces", Michał Malewicz: o
 *   efeito sai de duas sombras internas (a de cima e à esquerda um pouco mais
 *   clara, a de baixo e à direita um pouco mais escura) e uma sombra externa
 *   maior; cantos muito arredondados; o próprio autor avisa que o visual é
 *   "um pouco infantil" e pede letra simples, acentos fortes e bom contraste
 *   para equilibrar; o modo escuro funciona se a forma não for preta pura;
 *   cita a Pitch, os avatares de Amrit Pal Singh e a Icons8.
 * - Smashing Magazine, "Claymorphism: Will It Stick Around?", Adrian Bece,
 *   16/03/2022: o nome é de Malewicz; diferente do neumorphism, funciona
 *   sobre fundo de qualquer cor e não tem problemas graves de acessibilidade
 *   de saída; cita Mailchimp, o app Matter, o Horizon Worlds da Meta e a
 *   Aimchess; o autor não sabe se o estilo vai durar.
 * - LogRocket, "What is claymorphism in web design?", Angela Fabunan,
 *   22/05/2024: o estilo como um neumorphism repensado; usos em botões de
 *   ação, apps de conversa, ícones e avatares; inspiração em animação de
 *   massinha, como Wallace e Gromit; "ainda não é o estilo mais difundido".
 */

/* As seções da página. A abertura (o laboratório) vem antes delas. */
export const SECTIONS = [
  { id: 'as-pecas', title: 'As seis peças' },
  { id: 'num-site', title: 'Num site de verdade' },
  { id: 'onde-aplicar', title: 'Onde aplicar' },
  { id: 'quanto-custa', title: 'Quanto custa' },
  { id: 'no-mundo-real', title: 'No mundo real' },
  { id: 'o-que-nao-e', title: 'O que não é' },
]

/* As seis peças. Cada uma liga e desliga na página inteira, menu incluído. */
export const PIECES = [
  {
    id: 'cantos',
    name: 'Cantos de bala',
    does: 'Tudo bem arredondado, sem nenhuma ponta. É o primeiro sinal de que a forma é macia.',
    off: 'Com cantos quase retos, a massinha vira tijolo: dura, de caixa.',
  },
  {
    id: 'brilho',
    name: 'Brilho por dentro',
    does: 'Uma sombra clara no canto de cima, do lado de dentro. É a luz batendo na parte mais estufada.',
    off: 'Sem o brilho, a forma perde o volume de cima e fica opaca.',
  },
  {
    id: 'volume',
    name: 'Fundo por dentro',
    does: 'Uma sombra escura no canto de baixo, também por dentro. É ela que faz a borda parecer curvar para longe de você.',
    off: 'Sem ela, a forma parece um adesivo colado no papel, não um objeto.',
  },
  {
    id: 'sombra',
    name: 'Sombra no chão',
    does: 'Uma sombra grande e borrada, fora da forma, puxada para baixo. A peça flutua acima da página.',
    off: 'Sem a sombra de fora, a peça encosta no fundo e para de flutuar.',
  },
  {
    id: 'pastel',
    name: 'Cores de confeitaria',
    does: 'Tons claros e doces, um por peça: lilás, rosa, menta, baunilha. É o que lembra brinquedo e massinha.',
    off: 'Em cinza, o volume continua, mas a graça vai embora. Parece plástico de escritório.',
  },
  {
    id: 'letra',
    name: 'Letra redonda',
    does: 'Títulos com pontas arredondadas e traço gordinho, que combinam com as formas.',
    off: 'Com uma letra técnica, o texto briga com a massinha em volta dele.',
  },
]

/* As medidas do laboratório. */
export const PUFF = { min: 0, max: 20, start: 10 }
export const LIFT = { min: 0, max: 20, start: 10 }

/* As paletas. A de noite é o modo escuro: funciona porque o fundo não é
   preto puro. */
export const PALETTES = [
  { id: 'algodao', name: 'Algodão-doce', swatch: ['#c9b8ff', '#ffc4dd'] },
  { id: 'menta', name: 'Menta', swatch: ['#a9e8cf', '#bfe0ff'] },
  { id: 'pessego', name: 'Pêssego', swatch: ['#ffc2a1', '#ffe08a'] },
  { id: 'noite', name: 'Noite', swatch: ['#4b3f7a', '#2d2942'] },
]

/* Os três jeitos de ver a página. */
export const VIEWS = [
  { id: 'massinha', name: 'Massinha', caption: 'Claymorphism' },
  { id: 'neu', name: 'Relevo', caption: 'Neumorphism' },
  { id: 'plano', name: 'Plano', caption: 'Flat design' },
]

/* ---------- Num site de verdade ----------
   Dose: 'cheia', 'meia' ou 'sem'. "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'botoes',
    name: 'Botões e chaves',
    dose: 'cheia',
    how: 'O melhor lugar. Um botão estufado pede para ser apertado, e afunda quando é.',
    here: 'Todos os botões e chaves daqui. Aperte um e veja ele afundar.',
  },
  {
    id: 'icones',
    name: 'Ícones, avatares e ilustrações',
    dose: 'cheia',
    how: 'Bonecos, objetos e ícones que parecem feitos de massinha. Quase sempre são imagens em 3D, não sombras.',
    here: 'As bolinhas da abertura, feitas só com as sombras.',
  },
  {
    id: 'cartoes',
    name: 'Cartões de destaque',
    dose: 'meia',
    how: 'Bons para três ou quatro destaques. Uma tela inteira de cartões inflados vira uma caixa de bombons.',
    here: 'Os cartões de cada seção. Repare que já são muitos.',
  },
  {
    id: 'menu',
    name: 'Menu',
    dose: 'meia',
    how: 'Pode virar uma peça flutuante. Os itens dentro dele ficam planos, para ler rápido.',
    here: 'O menu ao lado, descolado da borda.',
  },
  {
    id: 'campos',
    name: 'Campos de formulário',
    dose: 'sem',
    how: 'Campo de digitar é um buraco, não um botão. Se ele estufa, a pessoa tenta clicar nele como num botão.',
    here: 'Os trilhos dos controles deslizantes são afundados, nunca estufados.',
  },
  {
    id: 'texto',
    name: 'Texto longo e tabelas',
    dose: 'sem',
    how: 'Ler dentro de uma almofada cansa. O texto corrido e os números pedem fundo liso.',
    here: 'Nenhum texto daqui passa de três linhas.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Simpatia, leveza e diversão. “Pode mexer, é macio, nada vai quebrar.”',
  combina:
    'Apps de consumo, educação, finanças pessoais que querem parecer amigáveis, jogos, produtos para crianças e marcas de doces e brinquedos.',
  naoCombina: 'Advocacia, saúde séria, luxo e tudo o que precisa de autoridade. A massinha tira o peso de qualquer assunto.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'ok',
    why: 'Botões grandes e fofos para o dedo, poucas coisas por tela. É onde o estilo nasceu e rende mais.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Uma ilustração de massinha e um botão estufado fazem a primeira tela. Depois, o resto pode ser plano.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'warn',
    why: 'Bom para brinquedo, doce e pet. Em geral, a foto do produto é que tem de aparecer, não o cartão em volta.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'warn',
    why: 'Ótimo para quem faz ilustração 3D. Para os demais, a moldura chama mais atenção que o trabalho.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'avoid',
    why: 'Muitos números em muitas almofadas pesam a tela. Use só nos botões principais.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'avoid',
    why: 'O texto precisa de fundo liso. No máximo, o botão de assinar.',
  },
]

/* ---------- Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. As sombras saem de graça. O peso vem das ilustrações 3D, que são imagens grandes.',
  },
  {
    term: 'Leitura',
    figure: 'Tinta escura',
    text: 'sempre, sobre o pastel. Letra branca em cor clara some. Teste a paleta Noite: lá a regra se inverte.',
  },
  {
    term: 'Produção',
    figure: '3 sombras',
    text: 'fazem o efeito nos botões e cartões, e isso é barato. Bonecos e objetos de massinha pedem alguém que saiba modelar em 3D.',
  },
  {
    term: 'Durabilidade',
    figure: '2022',
    text: 'é quando o nome vira tendência, e a Smashing Magazine já perguntava se ia durar. Fica bem em marcas alegres; em outras, data rápido.',
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Mailchimp',
    text: 'Ilustrações com volume de massinha ao lado de uma interface plana. Um dos exemplos que a Smashing Magazine cita.',
  },
  {
    name: 'Horizon Worlds',
    text: 'O mundo virtual da Meta: avatares e objetos fofos, com cara de brinquedo.',
  },
  {
    name: 'Matter',
    text: 'App de leitura para depois, outro exemplo citado pela Smashing: formas macias e cores doces.',
  },
  {
    name: 'Toy Faces',
    text: 'Os rostos de massinha de Amrit Pal Singh, que o próprio criador do nome usa como exemplo.',
  },
]

/* O nome, em uma linha. */
export const ORIGIN =
  'O nome foi dado pelo designer polonês Michał Malewicz, do estúdio Hype4, que antes escreveu sobre neumorphism e glassmorphism. Em 2022 ele já era tendência.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é neumorphism.',
    text: 'No relevo, a peça tem a cor do fundo e duas sombras de fora. O botão quase some. Na massinha, cada peça tem cor própria e flutua.',
    view: 'neu',
  },
  {
    term: 'Não é glassmorphism.',
    text: 'O vidro é transparente e deixa ver o que está atrás. A massinha é opaca e cheia.',
  },
  {
    term: 'Não é esqueumorfismo.',
    text: 'O esqueumorfismo imita couro, papel e metal de verdade. A massinha não imita nada real: é um material de brinquedo.',
  },
  {
    term: 'Não é 3D de verdade.',
    text: 'Nos botões e cartões, o volume é só luz e sombra pintadas na forma. Gire a tela e nada muda.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'estilos/neumorphism', why: 'O primo de relevo, sem cor própria.' },
  { to: 'estilos/glassmorphism', why: 'O primo de vidro, do mesmo autor do nome.' },
  { to: 'estilos/flat-design', why: 'O que sobra quando se desligam as sombras.' },
  { to: 'composicao/profundidade', why: 'Como sombra e luz criam a sensação de altura.' },
  { to: 'padroes/estados-de-um-botao', why: 'Por que o botão afunda quando é apertado.' },
  { to: 'cores/contraste-e-leitura', why: 'Como ler bem sobre fundos pastel.' },
]
