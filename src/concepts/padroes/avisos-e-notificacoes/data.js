/*
 * O texto da tela de Avisos e notificações. Fatos e casos vêm da pesquisa de
 * 2026-12-01 (Red Hat, PatternFly, IBM Carbon, GitHub Primer, Shopify,
 * Material Design, Baymard e Reuters Institute).
 */

/* ---------- Os tons: cor, símbolo e palavra, nunca só cor ---------- */
export const TONES = {
  info: { word: 'Informação', mark: 'i' },
  ok: { word: 'Sucesso', mark: '✓' },
  warn: { word: 'Atenção', mark: '!' },
  error: { word: 'Erro', mark: '×' },
}

/* ---------- O laboratório: quanto a página avisa ---------- */
export const VOLUMES = [
  { id: 'muda', name: 'Muda', cap: 'não avisa nada, nem quando você age' },
  { id: 'medida', name: 'Na medida', cap: 'avisa só quando você faz algo' },
  { id: 'barulhenta', name: 'Barulhenta', cap: 'avisa o tempo todo' },
]

/* O aviso genérico que a página barulhenta põe no topo de cada bloco. */
export const NOISE_INLINE = 'Importante: leia esta seção com atenção.'

/* A faixa de promoção da página barulhenta. */
export const NOISE_BANNER = 'Novidade! Telas novas toda semana. Não perca nenhuma!'

/* ---------- 01 Os quatro avisos ---------- */
export const KINDS = [
  {
    id: 'toast',
    name: 'Aviso que passa',
    also: 'toast, snackbar',
    where: 'No canto da tela, por alguns segundos.',
    when: 'Retorno de algo que a pessoa acabou de fazer: salvo, enviado, copiado.',
    rule: 'Nunca leva o que é crítico: pode sumir antes de ser lido.',
  },
  {
    id: 'banner',
    name: 'Faixa',
    also: 'banner',
    where: 'De ponta a ponta no topo da página.',
    when: 'Algo que vale para o site todo: manutenção, pagamento atrasado, mudança de regra.',
    rule: 'Uma de cada vez, e fica até ser fechada ou até o problema acabar.',
  },
  {
    id: 'inline',
    name: 'Aviso no lugar',
    also: 'alerta em linha',
    where: 'Dentro do trecho a que se refere.',
    when: 'Erro num formulário, prazo de uma fatura, limite de um plano.',
    rule: 'Fica até ser resolvido. É o mais seguro para o que importa.',
  },
  {
    id: 'badge',
    name: 'Contador',
    also: 'badge',
    where: 'Sobre um ícone ou item do menu.',
    when: 'Há coisas novas esperando: mensagens, pedidos, comentários.',
    rule: 'Só conta. Quem explica é a lista que ele abre.',
  },
]

/* O que cada botão de "Mostrar nesta página" faz aparecer. */
export const SHOWN = {
  toast: {
    tone: 'ok',
    title: 'Aviso que passa',
    text: 'Este some sozinho em 6 segundos.',
    duration: 6000,
  },
  banner: {
    tone: 'info',
    text: 'Esta é uma faixa: vale para a página toda e fica até você fechar.',
  },
  inline: {
    tone: 'warn',
    title: 'Aviso no lugar',
    text: 'Ele aparece junto do que pede atenção, aqui embaixo dos cartões, e fica até você resolver.',
  },
  badge: {
    tone: 'info',
    title: 'Contador no menu',
    text: 'Olhe o item desta tela no menu: ganhou um número.',
    duration: 6000,
  },
}

/* ---------- 02 As peças e o tempo ---------- */
export const PARTS = [
  { n: 1, name: 'Tom', text: 'Cor, símbolo e palavra juntos. Quem não vê cor entende pelo símbolo.' },
  { n: 2, name: 'O que houve', text: 'Uma linha, no passado: “Link salvo”, não “Sucesso!”.' },
  { n: 3, name: 'Ação', text: 'No máximo uma, com verbo. “Desfazer” é a mais útil de todas.' },
  { n: 4, name: 'Fechar', text: 'Sempre. Ninguém deve esperar um aviso ir embora.' },
  { n: 5, name: 'Tempo', text: 'Só no aviso que passa, e pausa quando o mouse ou o foco chegam.' },
]

export const TIMES = [
  { id: 't2', label: '2 segundos', duration: 2000 },
  { id: 't8', label: '8 segundos', duration: 8000 },
  { id: 'tx', label: 'Até fechar', duration: null },
]

export const TIMED = {
  tone: 'ok',
  title: 'Link desta seção copiado',
  text: 'Cole onde quiser para voltar direto aqui.',
  action: 'Desfazer',
}

/* ---------- 03 Onde aplicar, com o que comunica ---------- */
export const SAYS = {
  big: 'Aviso na medida diz “o site ouviu você”. Aviso demais diz “o site quer sua atenção”, e a pessoa para de ler todos.',
  trust: 'Que o site acompanha o que a pessoa faz e conta o que mudou.',
  brand: 'Na frase e no tom: uma loja pode brincar no “Adicionado ao carrinho”, um banco não brinca num erro de pagamento.',
}

export const FIT = [
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'ok',
    why: 'Aviso que passa para “adicionado ao carrinho”; no lugar para CEP errado. A faixa de promoção é onde a loja exagera.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'warn',
    why: 'Quase não há o que avisar. Faixa de oferta e aviso de cookies disputam a primeira tela com a chamada principal.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'ok',
    why: 'Onde os quatro mais aparecem: tarefa concluída, plano no limite, sistema fora do ar, comentários novos.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'warn',
    why: 'O contador e o aviso que passa são a língua do celular. O risco é o volume: alerta demais e a pessoa desliga tudo.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'warn',
    why: 'Pouco a avisar além do “inscrição feita”. Faixa de assinatura em cima do texto atrapalha a leitura.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'avoid',
    why: 'Quase nunca precisa. Um aviso que passa depois do formulário de contato basta.',
  },
]

/* ---------- 04 Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Produção',
    figure: '4 tons × 4 tipos',
    text: 'cada aviso precisa de cor, símbolo e frase decididos, e de uma regra para quando aparece.',
  },
  {
    term: 'Peso',
    figure: 'Quase zero',
    text: 'texto e cor não pesam. O que pesa é a ferramenta de terceiros que empilha pop-ups.',
  },
  {
    term: 'Atenção',
    figure: '43%',
    text: 'de quem não recebe alertas de notícia desligou por excesso ou irrelevância (Reuters Institute, 2025).',
  },
  {
    term: 'Acessibilidade',
    figure: 'Alta',
    text: 'o aviso que passa é o mais difícil: quase nenhum passa numa auditoria. Some rápido e fica longe da ação.',
  },
]

/* ---------- 05 No mundo real ---------- */
export const ORIGIN =
  'Todo sistema de design grande tem uma página para avisos, e quase todos separam o tipo pelo alcance: uma ação, um trecho ou o site todo.'

export const WORLD = [
  {
    name: 'GitHub',
    text: 'O sistema Primer desaconselha o aviso que passa por problemas de acessibilidade, e prefere faixa ou aviso no lugar.',
  },
  {
    name: 'IBM',
    text: 'No Carbon, a faixa é do sistema, uma por vez, e o aviso que passa tem no máximo duas linhas.',
  },
  {
    name: 'Red Hat',
    text: 'Erro crítico nunca vai num aviso que passa: vai no lugar, numa faixa ou numa janela, e fica até ser resolvido.',
  },
  {
    name: 'The Times',
    text: 'O jornal de Londres se limita a quatro alertas por dia. Volume também é decisão de design.',
  },
]

/* ---------- 06 O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é janela que trava a página.',
    text: 'O aviso informa e deixa a pessoa seguir. Quando é preciso parar tudo e decidir, é outro padrão.',
  },
  {
    term: 'Não é estado vazio.',
    text: 'O vazio ocupa o lugar do conteúdo que falta. O aviso fala por cima, ou ao lado, de um conteúdo que está ali.',
  },
  {
    term: 'Não é pop-up de marketing.',
    text: 'Oferta que salta na tela não avisa nada que a pessoa fez ou precisa saber. Ela só pede atenção.',
  },
  {
    term: 'Não é só cor.',
    text: 'Vermelho e verde se confundem para muita gente. Todo tom vem com símbolo e palavra.',
  },
]

export const RELATED = [
  { to: 'padroes/janelas-sobrepostas', why: 'Quando o recado precisa parar a página.' },
  { to: 'padroes/estados-de-um-botao', why: 'O retorno que vem do próprio botão, sem aviso.' },
  { to: 'padroes/estados-vazios', why: 'O que dizer quando falta conteúdo.' },
  { to: 'ux/texto-que-orienta', why: 'Como escrever a frase de cada aviso.' },
]
