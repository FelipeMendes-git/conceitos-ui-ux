/*
 * O texto da tela de Estados vazios. Fatos e casos vêm da pesquisa de
 * 2026-12-01 (NN/g, IBM Carbon, Atlassian, GitHub Primer, Shopify Polaris,
 * Salesforce Lightning e Baymard).
 */

/* A palavra que a busca procura e não acha. Ela não aparece em lugar nenhum
   do texto desta página, de propósito. */
export const MISSING_WORD = 'planilha'

/* ---------- Os quatro vazios ---------- */
export const KINDS = [
  {
    id: 'primeiro',
    name: 'Primeiro uso',
    zero: '0 itens ainda',
    when: 'Conta nova, pasta recém-criada, carrinho que nunca recebeu nada.',
    says: 'Explica o que vai aparecer ali e oferece o primeiro passo.',
  },
  {
    id: 'busca',
    name: 'Sem resultados',
    zero: '0 resultados',
    when: 'A busca ou o filtro não acharam nada.',
    says: 'Repete o que foi procurado, sugere outra palavra e dá um jeito de ver tudo.',
  },
  {
    id: 'feito',
    name: 'Tudo resolvido',
    zero: '0 pendentes',
    when: 'Caixa de entrada zerada, tarefas concluídas, notificações lidas.',
    says: 'Comemora em uma frase. Aqui o vazio é a recompensa, não um problema.',
  },
  {
    id: 'erro',
    name: 'Erro ou sem acesso',
    zero: '0 carregados',
    when: 'A conexão caiu, o servidor falhou ou a pessoa não tem permissão.',
    says: 'Diz que o conteúdo existe, por que não veio e como tentar de novo.',
  },
]

/* O que cada vazio diz, na voz que orienta. "thing" é o que falta no bloco
   ("os casos", "os custos"). */
export const MESSAGES = {
  primeiro: {
    title: (thing) => `Ainda não há ${thing} aqui`,
    why: 'Esta parte se enche quando você começa. O primeiro passo já vem pronto.',
    action: 'Mostrar o conteúdo',
  },
  busca: {
    title: () => `Nada para “${MISSING_WORD}” nesta parte`,
    why: 'A palavra não aparece neste bloco. Tente outra ou veja tudo o que há aqui.',
    action: 'Limpar a busca',
  },
  feito: {
    title: (thing) => `Você já leu ${thing}`,
    why: 'Nada novo por aqui até a próxima mudança. Pode seguir em frente.',
    action: 'Ler de novo',
  },
  erro: {
    title: (thing) => `Não deu para mostrar ${thing}`,
    why: 'A conexão falhou, não foi nada que você fez. O resto da página continua aqui.',
    action: 'Tentar de novo',
  },
}

/* ---------- As peças de um vazio ---------- */
export const PARTS = [
  { n: 1, name: 'O que aconteceu', text: 'Em uma linha, com a palavra que a pessoa usou.' },
  { n: 2, name: 'Por quê', text: 'O motivo, sem culpar ninguém.' },
  { n: 3, name: 'O que fazer', text: 'Uma ação principal, com verbo.' },
  { n: 4, name: 'Outro caminho', text: 'Sugestões para não terminar num beco.' },
]

export const SUGGESTIONS = ['busca', 'erro', 'loja']

/* ---------- O que comunica ---------- */
export const SAYS = {
  big: 'Um vazio que orienta diz “está tudo certo, comece por aqui”. Um vazio mudo parece defeito.',
  trust: 'Que o site sabe onde você está e o que vem depois.',
  brand: 'É texto, não estilo: o tom da marca aparece na frase, da piada leve à sobriedade de um banco.',
}

/* ---------- Onde aplicar ---------- */
export const FIT = [
  {
    id: 'ecommerce',
    label: 'E-commerce',
    verdict: 'ok',
    why: 'Busca sem resultado e carrinho vazio são onde a venda se perde. Sugira produtos e corrija a palavra.',
  },
  {
    id: 'landing',
    label: 'Landing page',
    verdict: 'warn',
    why: 'Quase não tem listas. Aparece na busca ou numa área de membros, e pede o mesmo cuidado.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard / SaaS',
    verdict: 'ok',
    why: 'Onde o vazio mais aparece: conta nova, filtro sem dados, relatório em branco. O primeiro uso vira o tutorial.',
  },
  {
    id: 'app',
    label: 'App de celular',
    verdict: 'ok',
    why: 'Favoritos, mensagens, pedidos. A tela é pequena: uma frase e um botão bastam.',
  },
  {
    id: 'blog',
    label: 'Blog / editorial',
    verdict: 'warn',
    why: 'Só na busca e nas tags sem posts. O resto quase nunca fica vazio.',
  },
  {
    id: 'portfolio',
    label: 'Portfólio',
    verdict: 'warn',
    why: 'Um portfólio não deveria mostrar vazio. Categoria sem trabalho sai do menu.',
  },
]

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Produção',
    figure: '4 × cada lista',
    text: 'toda lista, tabela e busca do produto tem os quatro vazios. Alguém precisa decidir o que cada um diz.',
  },
  {
    term: 'Peso',
    figure: '0 imagens',
    text: 'nesta página. Texto e um botão não pesam nada; uma ilustração grande pode pesar mais que a tela.',
  },
  {
    term: 'Vendas',
    figure: '68%',
    text: 'das 257 lojas testadas pela Baymard tinham uma página de “nenhum resultado” sem saída.',
  },
  {
    term: 'Manutenção',
    figure: 'Baixa',
    text: 'frase envelhece devagar. Mascotes e desenhos da moda são o que fica datado primeiro.',
  },
]

/* ---------- No mundo real ---------- */
export const ORIGIN =
  'Todo produto começa vazio. Por isso os sistemas de design das grandes empresas têm uma página só para esse estado.'

export const WORLD = [
  {
    name: 'Shopify',
    text: 'No painel das lojas, o vazio ocupa a página inteira e o título chama para ligar o recurso que falta.',
  },
  {
    name: 'GitHub',
    text: 'Chama o vazio de “Blankslate” e usa a mesma peça para o erro do sistema, dito com clareza.',
  },
  {
    name: 'Atlassian',
    text: 'No Jira e no Confluence, separa o vazio de quem ainda não começou do vazio de quem terminou o trabalho.',
  },
  {
    name: 'IBM',
    text: 'O sistema Carbon pede para planejar o vazio de cada página, cartão, tabela e painel, com o texto alinhado à esquerda.',
  },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Não é carregamento.',
    text: 'Enquanto os dados chegam, mostre que estão chegando. Dizer “nada aqui” antes da hora é o erro mais citado pela NN/g.',
  },
  {
    term: 'Não é espaço em branco.',
    text: 'O respiro entre blocos é desenho. O estado vazio é um aviso de que falta conteúdo.',
  },
  {
    term: 'Não é ilustração.',
    text: 'O desenho é opcional. A frase é obrigatória, e a ação quase sempre.',
  },
  {
    term: 'Não é a página 404.',
    text: 'O endereço que não existe é outro problema. Aqui a página existe; o que falta é o conteúdo dela.',
  },
]

/* ---------- Para ir além ---------- */
export const RELATED = [
  { to: 'padroes/estados-de-carregamento', why: 'O que mostrar antes de saber se há conteúdo.' },
  { to: 'padroes/skeleton', why: 'A forma do conteúdo enquanto ele chega.' },
  { to: 'padroes/chamada-para-acao', why: 'O botão que tira a pessoa do vazio.' },
  { to: 'ux/texto-que-orienta', why: 'Como escrever a frase de cada vazio.' },
]
