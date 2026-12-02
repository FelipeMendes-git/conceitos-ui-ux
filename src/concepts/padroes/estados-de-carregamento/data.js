/*
 * Textos da tela de Estados de carregamento.
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - Nielsen Norman Group, "Progress Indicators Make a Slow System Less
 *   Insufferable" (nngroup.com): abaixo de 1 segundo, animação em laço
 *   distrai; de 2 a 10 segundos, indicador em laço; acima de 10 segundos,
 *   indicador de porcentagem e estimativa de quanto falta.
 * - Apple, Human Interface Guidelines, "Progress indicators": prefira o
 *   indicador que mostra quanto falta sempre que der.
 * - Android Developers, "Progress indicators" (Material 3): usar o indicador
 *   determinado quando o tempo é desconhecido dá uma falsa sensação de
 *   progresso; o Material 3 Expressive acrescentou indicadores ondulados.
 * - Visa Design System e SAP Fiori: o indicador sem fim pode virar o de
 *   porcentagem quando o tempo passa a ser conhecido.
 * - Mozilla, Acorn (Firefox), "Loading indicators": tempo mínimo de 400 ms
 *   na tela. Epic React ("Pending flash"): esperar 300 ms antes de mostrar e
 *   manter uns 350 ms depois de mostrado. Biblioteca spin-delay: 500 ms de
 *   atraso e 200 ms de mínimo por padrão.
 * - Turbo (Hotwire, da 37signals): a barra fina do topo só aparece em trocas
 *   de página que passam de 500 ms. NProgress: barra fina "inspirada no
 *   Google, no YouTube e no Medium".
 */

/* Quanto a página demora para carregar. */
export const WAITS = [
  { id: 'instante', name: 'Um instante', caption: '0,1 s', ms: 100 },
  { id: 'curta', name: 'Curta', caption: '1 s', ms: 1000 },
  { id: 'media', name: 'Média', caption: '4 s', ms: 4000 },
  { id: 'longa', name: 'Longa', caption: '15 s', ms: 15000 },
]

/* Os indicadores. "auto" escolhe pela régua. */
export const INDICATORS = [
  { id: 'auto', name: 'O certo para a espera' },
  { id: 'nada', name: 'Nenhum' },
  { id: 'giro', name: 'Ícone girando' },
  { id: 'topo', name: 'Barra no topo' },
  { id: 'porcento', name: 'Porcentagem' },
]

/* A régua: o indicador certo para cada faixa de espera. */
export function recommended(ms) {
  if (ms < 300) return 'nada'
  if (ms < 2000) return 'giro'
  if (ms < 10000) return 'topo'
  return 'porcento'
}

/* As quatro faixas da régua. "from" e "to" em segundos; "test" é a espera
   que o botão da faixa usa para recarregar a página. */
export const BANDS = [
  {
    id: 'nada',
    from: 0,
    to: 0.3,
    range: 'Até 0,3 s',
    name: 'Nada',
    text: 'Rápido assim, a pessoa sente que foi na hora. Um ícone que pisca só atrapalha.',
    test: 'instante',
  },
  {
    id: 'giro',
    from: 0.3,
    to: 2,
    range: '0,3 a 2 s',
    name: 'Gira no lugar',
    text: 'Um ícone pequeno onde a ação aconteceu: no botão, na lista, no pedaço que vai mudar.',
    test: 'curta',
  },
  {
    id: 'topo',
    from: 2,
    to: 10,
    range: '2 a 10 s',
    name: 'Barra contínua',
    text: 'Uma barra fina no alto da janela avisa que a página inteira está a caminho, sem dizer quanto falta.',
    test: 'media',
  },
  {
    id: 'porcento',
    from: 10,
    to: 20,
    range: 'Mais de 10 s',
    name: 'Porcentagem',
    text: 'Quanto já foi e quanto falta. Sem esse número, a pessoa desiste antes do fim.',
    test: 'longa',
  },
]

/* Os quatro cuidados. Cada um liga e desliga na página. "test" é o
   carregamento que mostra o efeito melhor. */
export const CARES = [
  {
    id: 'atraso',
    name: 'Espera antes de aparecer',
    on: 'O indicador só surge depois de 0,3 s. Se a página chegar antes, ele nem aparece.',
    off: 'O indicador surge na hora e some logo depois: um piscar que parece defeito.',
    test: { ms: 150, indicator: 'giro' },
    testLabel: 'Carregar em 0,15 s',
  },
  {
    id: 'minimo',
    name: 'Fica o bastante para ler',
    on: 'Depois que aparece, fica pelo menos meio segundo. Dá tempo de entender o que foi.',
    off: 'Aparece e some em um décimo de segundo. O olho vê um vulto e não sabe o quê.',
    test: { ms: 400, indicator: 'giro' },
    testLabel: 'Carregar em 0,4 s',
  },
  {
    id: 'texto',
    name: 'Diz o que está fazendo',
    on: 'Uma palavra junto: "Carregando a página". Quem espera sabe pelo quê.',
    off: 'Só o ícone, mudo. Carregando o quê? Salvando? Travou?',
    test: { ms: 4000, indicator: 'topo' },
    testLabel: 'Carregar em 4 s',
  },
  {
    id: 'parte',
    name: 'Trava só o que depende',
    on: 'O menu e os controles continuam funcionando. Só a parte que vai mudar espera.',
    off: 'Um véu cobre tudo, menu incluído. Por 4 segundos, a pessoa não pode fazer nada.',
    test: { ms: 4000, indicator: 'giro' },
    testLabel: 'Carregar em 4 s',
  },
]

/* ---------- Num site de verdade ----------
   "here" diz onde aquilo acontece nesta página. */
export const SITE_PIECES = [
  {
    id: 'botao',
    mini: 'giro',
    name: 'O botão que envia',
    how: 'Pagar, salvar, entrar: o ícone gira dentro do próprio botão, que não aceita um segundo clique.',
    here: 'O botão "Carregar a página", lá em cima.',
  },
  {
    id: 'troca',
    mini: 'topo',
    name: 'A troca de página',
    how: 'Uma barra fina corre no alto da janela. Só aparece se a troca passar de meio segundo.',
    here: 'A espera média, com o indicador certo.',
  },
  {
    id: 'filtro',
    mini: 'esmaece',
    name: 'Busca e filtro',
    how: 'O resultado antigo fica na tela, esmaecido, até o novo chegar. Nada some de repente.',
    here: 'As seções esmaecem enquanto a página recarrega.',
  },
  {
    id: 'arquivo',
    mini: 'porcento',
    name: 'Arquivo grande',
    how: 'Enviar um vídeo, exportar um relatório: porcentagem, tempo que falta e liberdade para sair dali.',
    here: 'A espera longa, com a página livre para ler.',
  },
  {
    id: 'otimista',
    mini: 'otimista',
    name: 'Curtir, marcar, mover',
    how: 'Ações que quase nunca falham mostram o resultado na hora e confirmam depois, em silêncio.',
    here: 'As chaves dos cuidados mudam no instante do clique.',
  },
  {
    id: 'painel',
    mini: 'forma',
    name: 'Primeira visita a um painel',
    how: 'Quando a tela inteira está vazia, mostrar a forma do conteúdo funciona melhor que um ícone.',
    here: 'Essa é a tela de Skeleton, ao lado desta.',
  },
]

/* ---------- O que comunica ---------- */
export const SAYS = {
  passa: 'Um bom indicador diz: "recebi seu pedido, está andando, falta isto".',
  combina: 'Lojas, bancos, painéis e apps: todo site em que a pessoa clica e espera uma resposta.',
  naoCombina: 'Página que já vem pronta. Ali, uma tela de abertura girando é espera inventada.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'ok',
    why: 'Filtro, carrinho e pagamento esperam o servidor. O botão de pagar precisa girar e travar o segundo clique.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'ok',
    why: 'Relatórios e exportações demoram. Aqui a porcentagem e o trabalho em segundo plano valem ouro.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'ok',
    why: 'A rede do celular oscila. Cada toque precisa de resposta visível, mesmo que só no botão.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'warn',
    why: 'Só no formulário. Uma tela de carregamento antes da página faz a pessoa ir embora.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'warn',
    why: 'O texto chega pronto. A espera fica na busca, nos comentários e no botão de assinar.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'avoid',
    why: 'Evite a abertura com porcentagem antes de mostrar o trabalho. Quem avalia não espera.',
  },
]

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Peso',
    figure: 'Quase nada',
    text: 'Um ícone e uma barra são desenhados pelo navegador. Nenhuma imagem, nenhuma animação pesada.',
  },
  {
    term: 'Trabalho',
    figure: '3 estados',
    text: 'Cada ação que espera precisa de três telas: carregando, pronto e deu errado. A terceira é a mais esquecida.',
  },
  {
    term: 'Acessibilidade',
    figure: 'Em voz alta',
    text: 'Quem usa leitor de tela não vê o ícone girar. O site precisa anunciar o começo e o fim da espera.',
  },
  {
    term: 'Datado',
    figure: 'Abertura',
    text: 'O ícone e a barra não envelhecem. Envelhece a tela de abertura com logotipo girando antes de o site aparecer.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Skeleton',
    text: 'Mostra a forma do conteúdo que vai chegar. É uma resposta para uma espera, não o assunto desta tela.',
  },
  {
    term: 'Tela de abertura',
    text: 'O logotipo girando antes de o site aparecer. Atrasa o que já podia estar na tela.',
  },
  {
    term: 'Barra de etapas',
    text: 'Mostra em que passo de um cadastro a pessoa está. Mede o caminho, não o tempo.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/skeleton', why: 'Quando mostrar a forma é melhor que girar.' },
  { to: 'padroes/estados-de-um-botao', why: 'O estado "carregando" visto de perto.' },
  { to: 'padroes/avisos-e-notificacoes', why: 'O aviso de que o trabalho longo terminou.' },
]
