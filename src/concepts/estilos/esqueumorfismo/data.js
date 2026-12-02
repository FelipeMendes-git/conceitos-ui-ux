/*
 * Textos e números da tela de Esqueumorfismo.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Dezeen, 10/06/2013, e MacRumors, 29/04 e 01/05/2013: o iOS 7, desenhado
 *   sob Jony Ive, tira a madeira, o feltro e o couro dos apps da Apple; a
 *   saída de Scott Forstall, defensor do couro costurado, em 2012.
 * - Nielsen Norman Group, "Flat UI Elements Attract Less Attention and Cause
 *   Uncertainty" e "Clickable Elements": sinais fracos de clique pedem mais
 *   esforço; um estudo antigo citado por eles mediu 416% mais cliques depois
 *   de trocar botões planos por botões em relevo.
 * - Bloomberg, 13/06/2025, "Big Tech Is Dealing Flat Design a Death Blow", e
 *   It's Nice That, 14/05/2025: o app novo do Airbnb (maio de 2025) troca os
 *   ícones planos por ícones em três dimensões, feitos pela equipe interna.
 * - Clay, "Skeuomorphism Design Best Practices for 2026", e daisyUI, "UI
 *   design trends 2026": a volta é em dose pequena (relevo e brilho no que se
 *   aperta, sobre uma base plana); peças muito detalhadas pesam no
 *   carregamento.
 */

/* ---------- Laboratório ---------- */

export const LEVELS = [
  { id: 'plano', name: 'Plano' },
  { id: 'toque', name: 'Só o toque' },
  { id: 'objeto', name: 'Objeto inteiro' },
]

export const MATERIALS = [
  { id: 'couro', name: 'Couro' },
  { id: 'madeira', name: 'Madeira' },
  { id: 'feltro', name: 'Feltro' },
]

export const START = { level: 'objeto', material: 'couro' }

/* O que a página diz agora, conforme o laboratório. */
export function stateText(level, material) {
  const m = MATERIALS.find((x) => x.id === material).name.toLowerCase()
  if (level === 'objeto')
    return `Objeto inteiro: ${m} na mesa e no menu, papel com fibra, metal escovado e parafusos. Assim eram os apps do iPhone até 2013.`
  if (level === 'toque')
    return 'Só o toque: as texturas saem; ficam o brilho e a sombra nas peças que se apertam. É a dose que voltou em 2025.'
  return 'Plano: a mesma página sem matéria. Os botões ainda funcionam, mas nada neles diz que podem ser apertados.'
}

/* ---------- 1. O que faz uma tela parecer objeto ---------- */
export const PARTS = [
  {
    id: 'material',
    name: 'Material',
    text: 'A superfície tem a textura de alguma coisa: couro, madeira, feltro, papel. O olho reconhece antes de ler.',
    here: 'A mesa e o menu.',
  },
  {
    id: 'luz',
    name: 'Brilho',
    text: 'Uma faixa clara em cima e o tom mais escuro embaixo: a peça é curva e recebe luz do teto.',
    here: 'O botão Voltar ao começo.',
  },
  {
    id: 'peso',
    name: 'Peso',
    text: 'A sombra pousa a peça sobre outra. Papel em cima da mesa, placa em cima do papel.',
    here: 'Cada ficha desta página.',
  },
  {
    id: 'acabamento',
    name: 'Acabamento',
    text: 'Costura, parafuso, fita adesiva, borda chanfrada. É o detalhe que convence, e o primeiro a envelhecer.',
    here: 'A placa de controles e a fita do título.',
  },
]

/* ---------- 2. O objeto ensina o uso ---------- */
export const RELICS = [
  { id: 'salvar', name: 'Salvar', text: 'ainda é um disquete, que quase ninguém com menos de 30 anos usou.' },
  { id: 'email', name: 'E-mail', text: 'ainda é um envelope fechado.' },
  { id: 'apagar', name: 'Apagar', text: 'ainda é uma lixeira de escritório.' },
  { id: 'ligar', name: 'Ligar', text: 'ainda é o fone de um telefone de gancho.' },
]

/* ---------- 3. Num site, hoje ---------- */
export const FIT_MARKS = { entra: '●', cuidado: '▲', fora: '✕' }
export const FIT_WORDS = { entra: 'Entra', cuidado: 'Com cuidado', fora: 'Fica de fora' }

export const SITE_PIECES = [
  {
    name: 'Ícones de categoria e de app',
    fit: 'entra',
    how: 'O lugar onde o estilo voltou primeiro. Em 2025 o Airbnb trocou os ícones planos por pequenos objetos em três dimensões.',
    here: 'Os quatro ícones da seção anterior.',
  },
  {
    name: 'Controles de som, câmera e aparelho',
    fit: 'entra',
    how: 'Chave, alavanca e botão de metal: quem já usou o objeto sabe usar a tela.',
    here: 'A chave deslizante da abertura.',
  },
  {
    name: 'Botão principal',
    fit: 'entra',
    how: 'Na dose leve: brilho em cima, sombra embaixo. É o botão que mais precisa parecer apertável.',
    here: 'Voltar ao começo.',
  },
  {
    name: 'Fundo e moldura',
    fit: 'cuidado',
    how: 'Textura dá clima à marca, mas atrás do texto atrapalha a leitura. Use nas bordas, não embaixo das palavras.',
    here: 'A mesa fica em volta; o texto mora no papel.',
  },
  {
    name: 'Vitrine de produto',
    fit: 'cuidado',
    how: 'A foto do produto já é o objeto. Moldura de madeira ou de couro em volta dela compete com ela.',
    here: 'Nenhuma: esta página não vende nada.',
  },
  {
    name: 'Texto longo, tabelas e formulários',
    fit: 'fora',
    how: 'Ler e preencher pedem superfície lisa e tinta forte. Um bloco de notas amarelo com pauta cansa a vista.',
    here: 'Os parágrafos ficam em papel liso.',
  },
]

/* ---------- 4. O que comunica e onde aplicar ---------- */
export const SAYS = {
  passa: 'Familiaridade, cuidado artesanal e um pouco de nostalgia. “Você já sabe usar isto.”',
  combina:
    'Música e áudio, fotografia, jogos, relógios, cadernos e agendas, marcas de produto físico e público que está chegando ao digital.',
  naoCombina: 'Bancos e saúde que precisam parecer atuais, notícias, painéis de dados e qualquer serviço que vive de ler e preencher.',
}

export const FIT = [
  {
    id: 'app',
    verdict: 'ok',
    why: 'Onde o estilo nasceu: tela de toque pede botões que pareçam botões. Na dose leve, envelhece bem.',
  },
  {
    id: 'landing',
    verdict: 'warn',
    why: 'Um objeto bem desenhado no alto da página prende o olho. A página inteira em couro parece 2012.',
  },
  {
    id: 'portfolio',
    verdict: 'warn',
    why: 'Mostra ofício de desenho e luz. Escolha um material e deixe o trabalho no papel liso.',
  },
  {
    id: 'ecommerce',
    verdict: 'warn',
    why: 'Ícones de categoria e o botão de comprar ganham. A vitrine, não: o produto é que é o objeto.',
  },
  {
    id: 'dashboard',
    verdict: 'avoid',
    why: 'Números pedem fundo liso. Só os controles, como um botão de ligar, aguentam relevo.',
  },
  {
    id: 'blog',
    verdict: 'avoid',
    why: 'O texto é o produto. Papel envelhecido e pauta atrapalham quem lê muito.',
  },
]

/* ---------- 5. Quanto custa ----------
   O peso é desta página, medido na versão de produção (PAGE_WEIGHT, em
   index.jsx). */
export const COSTS = [
  {
    term: 'Velocidade',
    figureKey: 'weight',
    text: 'é o que esta página baixa. Os materiais são desenhados, não fotografados; com fotos de couro e madeira, seria várias vezes mais.',
  },
  {
    term: 'Produção',
    figure: '9 versões',
    text: 'desta página: três materiais em três doses. Cada peça precisa ser desenhada parada, apertada e desligada.',
  },
  {
    term: 'Leitura',
    figure: 'Só no papel',
    text: 'Texto em cima de textura perde contraste. Aqui a textura fica em volta, nunca embaixo das palavras.',
  },
  {
    term: 'Durabilidade',
    figure: '2013',
    text: 'é quando a Apple tirou o couro, a madeira e o feltro de uma vez. A dose leve envelhece; o objeto inteiro data.',
  },
]

/* ---------- 6. De onde veio ---------- */
export const ORIGIN =
  'A palavra veio da arqueologia, para vasos de barro que imitavam a costura dos cestos. Na web, é a interface que imita o objeto que veio substituir.'

export const MILESTONES = [
  {
    year: '2007',
    text: 'O primeiro iPhone: calculadora com teclas de plástico, notas em bloco amarelo. Ninguém tinha usado uma tela de toque.',
  },
  {
    year: '2010',
    text: 'A estante de madeira do iBooks e o feltro de mesa de jogo do Game Center.',
  },
  {
    year: '2011',
    text: 'O calendário do Mac ganha capa de couro costurado e folhas com a borda rasgada.',
  },
  {
    year: '2012',
    text: 'Scott Forstall, o maior defensor do couro dentro da Apple, deixa a empresa.',
  },
  {
    year: '2013',
    text: 'O iOS 7 tira a madeira, o feltro e o couro de todos os apps. O plano vira regra.',
  },
  {
    year: '2025',
    text: 'O Airbnb troca os ícones planos por objetos em três dimensões. A imprensa fala em volta do estilo.',
  },
]

export const NOT_THIS = [
  {
    term: 'Não é neumorfismo.',
    text: 'Lá só há luz sobre uma cor lisa. Aqui há material: textura, costura, metal.',
  },
  {
    term: 'Não é flat.',
    text: 'O flat nasceu contra este estilo. Na posição Plano, a página mostra o que ele tira.',
  },
  {
    term: 'Não é ilustração realista.',
    text: 'Uma foto de couro de fundo não basta. O objeto precisa funcionar como o de verdade.',
  },
]

export const RELATED = [
  { to: 'estilos/flat-design', why: 'A reação que veio depois.' },
  { to: 'estilos/neumorphism', why: 'Ficou com o relevo e jogou fora o material.' },
  { to: 'estilos/material-design', why: 'O meio-termo do Google: papel com sombra, sem textura.' },
  { to: 'padroes/estados-de-um-botao', why: 'Parado, apertado e desligado, peça por peça.' },
]
