/*
 * Textos e escolhas da tela Câmera guiada pela rolagem.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Apple, páginas de lançamento de produto (como a dos AirPods Pro, 2019) e
 *   o estudo do efeito em css-tricks.com ("Let's Make One of Those Fancy
 *   Scrolling Animations Used on Apple Product Pages"): o produto gira com a
 *   rolagem a partir de uma sequência de imagens prontas.
 * - The New York Times, "Snow Fall" (2012), Pulitzer de 2013 em reportagem.
 * - Awwwards, Annual Awards 2024 e estudo de caso de Igloo Inc
 *   (awwwards.com/igloo-inc-case-study.html).
 * - Three.js (threejs.org), a biblioteca que desenha a cena desta página.
 */

/* Os trajetos da câmera. Cada um é um jeito diferente de percorrer a mesma
   cena (stage.js). */
export const PATHS = [
  { id: 'frente', name: 'Em frente', caption: 'atravessa a cena' },
  { id: 'volta', name: 'Em volta', caption: 'gira em torno de cada peça' },
  { id: 'alto', name: 'Do alto', caption: 'sobrevoa, olhando para baixo' },
]

/* A lente: de grande angular a teleobjetiva. A câmera se afasta ou se
   aproxima junto, para o objeto ficar do mesmo tamanho: o que muda é o
   fundo. */
export const LENS = { min: 0, max: 100, start: 40 }
export const LENS_WORDS = ['grande angular', 'aberta', 'normal', 'fechada', 'teleobjetiva']

/* As seis peças de uma câmera guiada pela rolagem. Cada uma liga e desliga
   na página inteira. */
export const PIECES = [
  {
    id: 'trilho',
    name: 'Trilho',
    does: 'O caminho que a câmera percorre do começo ao fim da página. A rolagem diz em que ponto dele ela está.',
    off: 'Sem trilho, a câmera fica parada no começo. A cena vira um fundo fixo e só o texto desce.',
  },
  {
    id: 'alvo',
    name: 'Alvo',
    does: 'Para onde a câmera aponta. Em cada seção ela mira uma peça da cena e a mantém no quadro.',
    off: 'Sem alvo, a câmera olha só para onde está indo, e as peças passam de raspão, fora do quadro.',
  },
  {
    id: 'paradas',
    name: 'Paradas',
    does: 'Cada seção tem um quadro combinado. A câmera fica nele enquanto você lê e só anda na passagem para a próxima.',
    off: 'Sem paradas, a câmera anda sem parar, no mesmo ritmo, e o quadro quase nunca bate com a seção que você lê.',
  },
  {
    id: 'amortecimento',
    name: 'Amortecimento',
    does: 'A câmera segue a rolagem com um pequeno atraso e chega deslizando, mesmo quando a rodinha do mouse anda aos saltos.',
    off: 'Sem amortecimento, cada clique da rodinha vira um tranco da câmera. Role com o mouse e sinta.',
  },
  {
    id: 'nevoa',
    name: 'Névoa',
    does: 'O que está longe desbota no céu. É o que dá a sensação de distância e esconde onde a cena acaba.',
    off: 'Sem névoa, tudo fica nítido até a borda do chão, e a cena encolhe: parece pequena e acabada.',
  },
  {
    id: 'marcador',
    name: 'Marcador de progresso',
    does: 'A linha na borda direita da janela mostra onde você está no trajeto e quanto falta.',
    off: 'Sem marcador, ninguém sabe se a viagem acaba na próxima rolada ou daqui a dez.',
  },
]

/* ---------- Num site de verdade ----------
   "dose" é quanto de câmera na rolagem cabe ali: 'cheia', 'meia' ou 'sem'.
   "here" diz onde a parte está nesta página. */
export const SITE_PIECES = [
  {
    id: 'lancamento',
    name: 'Lançamento de produto',
    dose: 'cheia',
    how: 'A câmera dá a volta no produto enquanto a página apresenta cada detalhe: a lente, o botão, o material.',
    here: 'O trajeto Em volta, no laboratório.',
  },
  {
    id: 'visita',
    name: 'Visita a um lugar',
    dose: 'cheia',
    how: 'Hotel, imóvel, museu: a rolagem anda pelos ambientes na ordem em que alguém andaria por eles.',
    here: 'O trajeto Em frente, que atravessa a cena.',
  },
  {
    id: 'reportagem',
    name: 'Reportagem especial',
    dose: 'meia',
    how: 'Um mapa ou um lugar que muda de ângulo a cada parágrafo, para mostrar onde e como algo aconteceu.',
    here: 'Cada seção é um quadro: a câmera espera enquanto você lê.',
  },
  {
    id: 'abertura',
    name: 'Abertura da página inicial',
    dose: 'meia',
    how: 'Um trajeto curto, de uma ou duas telas, antes do conteúdo comum. Marca a chegada sem prender ninguém.',
    here: 'O primeiro quadro, antes de qualquer rolagem.',
  },
  {
    id: 'catalogo',
    name: 'Catálogo e busca',
    dose: 'sem',
    how: 'Quem procura um item quer rolar rápido e pular. Uma câmera que obriga a passar por tudo atrasa a compra.',
    here: 'Os links do fim levam a outra tela direto, sem viagem.',
  },
  {
    id: 'sequestro',
    name: 'Rolagem sequestrada',
    dose: 'sem',
    how: 'Quando a página trava a rolagem e decide o ritmo, a pessoa perde o controle e a barra lateral deixa de dizer a verdade.',
    here: 'Nada aqui trava: a barra de rolagem, o teclado e o dedo continuam seus.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Narrativa e produção cuidada. “Venha comigo: tem uma história aqui, e ela tem ordem.”',
  combina:
    'Lançamentos de produto, carros e tecnologia, arquitetura e imóveis, turismo, reportagens especiais e relatórios anuais.',
  naoCombina:
    'Ferramentas de uso diário, lojas com muitos itens e qualquer página em que a pessoa precisa achar uma informação depressa.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'ok',
    why: 'Uma história em poucas paradas, com o botão de ação sempre a uma rolada de distância.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'ok',
    why: 'Um estudo de caso percorrido como uma visita. A própria viagem mostra o domínio técnico.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'warn',
    why: 'Na página de lançamento de um produto, sim. No catálogo e no carrinho, a pessoa quer ir direto.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'warn',
    why: 'Numa reportagem especial, é um formato premiado. No texto de todo dia, é produção demais.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'warn',
    why: 'O dedo rola rápido e a tela é pequena. Só com uma cena leve, quadros curtos e poucas paradas.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'avoid',
    why: 'Quem abre um painel quer o número agora. Uma câmera entre a pessoa e o dado só atrasa.',
  },
]

/* ---------- Quanto custa ----------
   "weight" é o peso desta página (PAGE_WEIGHT, em index.jsx); "work" mostra
   o que o aparelho está desenhando agora. */
export const COSTS = [
  {
    id: 'peso',
    term: 'Peso',
    figureKey: 'weight',
    text: 'é o que esta página baixa, com a biblioteca de 3D. Uma cena com modelos de verdade passa fácil de alguns MB.',
  },
  {
    id: 'placa',
    term: 'Placa de vídeo e bateria',
    figureKey: 'work',
    text: 'é quanto este aparelho desenha agora. Cada rolada redesenha a janela inteira; com a câmera parada, ele descansa.',
  },
  {
    id: 'producao',
    term: 'Produção',
    figure: 'Semanas',
    text: 'de design, 3D e programação para um trajeto bem cronometrado. Mudou o texto, os quadros precisam de ajuste.',
  },
  {
    id: 'menos',
    term: 'Quem prefere menos movimento',
    figure: 'Cortes',
    text: 'é o que recebe quem pediu menos movimento: um quadro parado por seção, trocado num corte seco, sem viagem.',
    stillButton: true,
  },
]

/* ---------- No mundo real ---------- */
export const WORLD = [
  {
    name: 'Páginas de produto da Apple',
    text: 'Ao rolar, o fone gira e se abre peça por peça. Ali é uma sequência de imagens prontas, não 3D ao vivo: o efeito é o mesmo e pesa menos no aparelho.',
  },
  {
    name: 'Snow Fall, do New York Times',
    text: 'A reportagem de 2012 sobre uma avalanche fez a rolagem conduzir mapas e sobrevoos da montanha. Ganhou o Pulitzer.',
  },
  {
    name: 'Igloo Inc',
    text: 'Um site inteiro em que a rolagem leva a câmera por paisagens de gelo. Foi premiado como site do ano de 2024 no Awwwards.',
  },
  {
    name: 'Three.js',
    text: 'A biblioteca que desenha a cena desta página. Ela cuida do 3D; ligar a câmera à rolagem é trabalho de quem faz o site.',
  },
]

/* Em uma linha. */
export const ORIGIN =
  'A ideia vem do cinema: o travelling, em que a câmera anda sobre trilhos enquanto filma. Na web, quem empurra o carrinho é a rolagem.'

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é parallax.',
    text: 'Parallax são camadas planas andando em velocidades diferentes. Aqui uma câmera anda dentro de um espaço com fundo.',
  },
  {
    term: 'Não é animação de rolagem.',
    text: 'Animação de rolagem faz um elemento da página entrar ou mudar. Aqui é o ponto de vista inteiro que se move.',
  },
  {
    term: 'Não é rolagem sequestrada.',
    text: 'A página não trava nem acelera a rolagem: a câmera só obedece. Quem decide o ritmo continua sendo quem lê.',
  },
  {
    term: 'Não é 3D para girar com o mouse.',
    text: 'No 3D interativo, quem visita escolhe o ângulo. Aqui o ângulo foi escolhido antes; a pessoa decide só o ritmo.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'efeitos/3d-na-web', why: 'A cena em si: volume, luz e material.' },
  { to: 'movimento/animacoes-de-rolagem', why: 'Quando a rolagem move peças da página, não a câmera.' },
  { to: 'movimento/parallax', why: 'Profundidade com camadas planas, sem 3D.' },
  { to: 'movimento/gsap', why: 'A ferramenta que mais liga rolagem a animação.' },
  { to: 'movimento/movimento-na-medida', why: 'Quanto movimento uma página aguenta.' },
]
