/*
 * Textos da tela "Texto que orienta".
 *
 * Fontes da pesquisa (consultadas em 2026-12-02):
 * - Nielsen Norman Group, "How little do users read?" (2008): cerca de 20% das
 *   palavras de uma página comum são lidas.
 * - Nielsen Norman Group, "Concise, scannable, and objective" (1997): texto
 *   conciso, fácil de varrer e sem propaganda mediu 124% mais usabilidade.
 * - OpenClassrooms, sobre a palestra de UX writing do Google I/O 2017: trocar
 *   "Book a room" por "Check availability" deu 17% mais engajamento.
 * - GOV.UK Design System, Error message: dizer o que houve e como resolver,
 *   sem jargão técnico.
 * - Mailchimp Content Style Guide: a voz é uma só, o tom muda com a situação.
 * - Lei 15.263, de 14/11/2025: Política Nacional de Linguagem Simples.
 */

/* As três redações da página. Todo texto com três versões, abaixo, usa estes
   nomes. */
export const VOICES = [
  { id: 'orienta', name: 'Orienta', note: 'Frase curta, palavra comum e o próximo passo à vista.' },
  { id: 'enrola', name: 'Enrola', note: 'Muita pompa e pouca informação. Tente usar a página assim.' },
  { id: 'sistema', name: 'Fala de máquina', note: 'Escrito para o programa, não para quem lê. Tente usar a página assim.' },
]

export const OPENING = {
  orienta: 'São as palavras pequenas do site: botão, rótulo, aviso, erro. Elas dizem onde você está, o que fazer e o que acontece depois.',
  enrola: 'Uma jornada verbal única e inovadora, cuidadosamente concebida para potencializar conexões autênticas em cada ponto de contato.',
  sistema: 'Módulo de cadeias de caracteres da camada de apresentação. Estados: rótulo, ação, exceção.',
}

/* Os títulos e as chamadas das seções. */
export const HEADS = {
  use: {
    orienta: ['Veja funcionando', 'Escreva seu nome e copie um resumo desta página. Repare em cada palavra do caminho.'],
    enrola: ['Viva a experiência', 'Permita-se descobrir um universo de possibilidades feito sob medida para você.'],
    sistema: ['Formulário 01', 'Preencha os campos obrigatórios e submeta a requisição.'],
  },
  rules: {
    orienta: ['Quatro regras', 'Servem para qualquer botão, aviso ou campo.'],
    enrola: ['Pilares da excelência', 'Princípios que elevam a comunicação a um novo patamar.'],
    sistema: ['Parâmetros 1 a 4', 'Conjunto de restrições aplicáveis às cadeias.'],
  },
  says: {
    orienta: ['O que comunica', 'A redação muda a impressão sobre a empresa inteira.'],
    enrola: ['Essência e propósito', 'Muito além das palavras: sentimentos.'],
    sistema: ['Saída percebida', 'Retorno do usuário por tipo de cadeia.'],
  },
  fit: {
    orienta: ['Onde funciona', 'Em todo site. Muda o lugar em que a palavra pesa mais.'],
    enrola: ['Infinitos horizontes', 'Soluções completas para todos os segmentos.'],
    sistema: ['Compatibilidade', 'Tabela de ambientes suportados.'],
  },
  cost: {
    orienta: ['Quanto custa', 'Quase nada em dinheiro. O preço é tempo e teste.'],
    enrola: ['Um investimento em você', 'Porque qualidade não tem preço.'],
    sistema: ['Consumo de recursos', 'Valores estimados por operação.'],
  },
  world: {
    orienta: ['No mundo real', 'Quem leva a palavra a sério, e o que ganhou com isso.'],
    enrola: ['Cases de sucesso', 'Histórias que inspiram e transformam.'],
    sistema: ['Registros externos', 'Listagem de ocorrências.'],
  },
  end: {
    orienta: ['O que não é', ''],
    enrola: ['Desconstruindo paradigmas', ''],
    sistema: ['Exceções', ''],
  },
}

/* As palavras do formulário, que funciona de verdade nas três redações. */
export const FORM = {
  orienta: {
    label: 'Seu primeiro nome',
    help: 'Ele aparece só no resumo. Nada é enviado.',
    action: 'Copiar o resumo',
    error: 'Escreva seu nome para o resumo sair com ele.',
    done: 'Resumo copiado. Agora é só colar onde quiser.',
    blocked: 'O navegador não deixou copiar. Selecione o texto abaixo e copie.',
    undo: 'Começar de novo',
  },
  enrola: {
    label: 'Como o universo chama você?',
    help: 'Sua identidade é parte fundamental da nossa história.',
    action: 'Quero me encantar',
    error: 'Ops! Algo mágico deixou de acontecer. Que tal tentar outra vez?',
    done: 'Uhul! Você é incrível!',
    blocked: 'Ops! Nem toda magia acontece de primeira.',
    undo: 'Renovar a jornada',
  },
  sistema: {
    label: 'NOME_USR (*)',
    help: 'Cadeia. Mín. 1, máx. 24.',
    action: 'Submeter',
    error: 'Erro 422: entrada inválida.',
    done: 'Operação concluída (código 0).',
    blocked: 'Erro 403: acesso proibido.',
    undo: 'Reinicializar',
  },
}

/* O que cada palavra do formulário faz; a da vez fica acesa. */
export const STOPS = [
  { id: 'label', name: 'Rótulo', job: 'Diz o que entra no campo.' },
  { id: 'help', name: 'Ajuda', job: 'Tira a dúvida antes que ela trave.' },
  { id: 'action', name: 'Botão', job: 'Conta o que acontece no clique.' },
  { id: 'error', name: 'Erro', job: 'Mostra o conserto, sem culpar ninguém.' },
  { id: 'done', name: 'Sucesso', job: 'Confirma e aponta o próximo passo.' },
]

export const RULES = [
  { term: 'Comece pelo verbo', from: 'OK', to: 'Salvar endereço', text: 'Quem só lê os botões já entende a tela.' },
  { term: 'Diga o que acontece', from: 'Tem certeza?', to: 'Apagar 3 fotos? Não dá para desfazer.', text: 'Pergunta clara evita susto.' },
  { term: 'Não culpe', from: 'Você digitou errado', to: 'O CEP tem 8 números', text: 'O erro vira instrução.' },
  { term: 'Corte', from: 'Para prosseguir, por gentileza informe seu e-mail', to: 'Seu e-mail', text: 'O campo já pede. Sobra o essencial.' },
]

export const SAYS = [
  { term: 'Quando orienta', text: 'Competência e respeito. A empresa parece saber o que faz e ter tempo para você.' },
  { term: 'Quando enrola', text: 'Insegurança. Quem usa muita palavra bonita parece esconder o preço ou o problema.' },
  { term: 'Quando fala de máquina', text: 'Frieza. A pessoa acha que quebrou alguma coisa e vai embora, ou liga para o suporte.' },
]

export const FIT = {
  ecommerce: { verdict: 'ok', why: 'Prazo, troca e frete ditos antes da dúvida. No pagamento, cada botão diz o que cobra.' },
  landing: { verdict: 'ok', why: 'O botão repete a promessa: “Ver os planos” rende mais clareza que “Saiba mais”.' },
  dashboard: { verdict: 'ok', why: 'Tela vazia, erro e confirmação. É onde o texto economiza suporte.' },
  app: { verdict: 'ok', why: 'Pouco espaço, então cada palavra conta. Peça permissão dizendo para quê.' },
  blog: { verdict: 'warn', why: 'No menu, na busca e na assinatura. O artigo em si tem outra conversa.' },
  portfolio: { verdict: 'warn', why: 'Personalidade é bem-vinda, desde que o contato continue óbvio.' },
}

export const COSTS = [
  { term: 'Atenção', figure: '20%', text: 'das palavras de uma página comum são lidas. As outras só atrapalham o caminho.' },
  { term: 'Produção', figure: 'Cedo', text: 'sai barato: o texto entra junto com o desenho. No fim, ele vira remendo em espaço apertado.' },
  { term: 'Velocidade', figure: 'Zero', text: 'de peso a mais. É a melhoria que não deixa nenhum site mais lento.' },
  { term: 'Durabilidade', figure: 'Anos', text: 'para a palavra comum. Gíria e piada envelhecem, e na hora do erro irritam.' },
]

export const WORLD = [
  { name: 'Google', figure: '17%', text: 'mais engajamento na busca de hotéis ao trocar “Reservar um quarto” por “Ver disponibilidade”, segundo relato da palestra de 2017.' },
  { name: 'Nielsen Norman Group', figure: '124%', text: 'mais usabilidade num teste de 1997 com texto conciso, fácil de varrer e sem propaganda.' },
  { name: 'Brasil', figure: '2025', text: 'A Lei 15.263 manda os órgãos públicos escreverem em linguagem simples.' },
  { name: 'Mailchimp', figure: '1 voz', text: 'e vários tons: o guia da marca mantém a personalidade e muda o tom quando a pessoa está preocupada.' },
]

export const NOT_THIS = [
  { term: 'Não é slogan.', text: 'Slogan vende a marca. Este texto ajuda quem já está usando.' },
  { term: 'Não é manual.', text: 'Se a tela pede um parágrafo de explicação, o problema é a tela.' },
  { term: 'Não é ser engraçadinho.', text: 'Simpatia cabe no sucesso. No erro, a pessoa quer a saída.' },
]

export const RELATED = [
  { to: 'ux/pistas-de-uso', why: 'Quando a forma fala antes da palavra.' },
  { to: 'padroes/formularios', why: 'Rótulo, ajuda e erro em detalhe.' },
  { to: 'padroes/chamada-para-acao', why: 'O texto do botão mais importante.' },
  { to: 'ux/dark-patterns', why: 'Quando o texto é feito para confundir.' },
]
