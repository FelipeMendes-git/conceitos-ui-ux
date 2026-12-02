/*
 * Conteúdo da tela "Cores e marca".
 *
 * As cores das marcas foram medidas por nós em 2026-12-01: página inicial de
 * cada site num Chrome sem janela, em 1440 × 900, somando a área de fundo de
 * cada cor com matiz até 2.700 px de altura. Fica a cor que mais ocupa. Sem
 * logotipos nem capturas: só a cor e o nome.
 *
 * Fontes dos fatos citados no texto:
 *   Fast Company, "Purple is everywhere in fintech" (2025)
 *   Jenni Romaniuk, Building Distinctive Brand Assets (Oxford, 2018)
 *   Lei 9.279/1996, artigo 124, inciso VIII
 *   Tiffany & Co., história da caixa azul (cor registrada nos EUA em 1998)
 *   Cadbury contra Nestlé, Court of Appeal da Inglaterra, 2013 e 2018
 *   Adobe, cores das 100 marcas mais valiosas
 */

export const BRANDS = [
  { id: 'bradesco', name: 'Bradesco', hex: '#CC092F', shelf: 'tradicionais', share: 64 },
  { id: 'bb', name: 'Banco do Brasil', hex: '#1653FD', shelf: 'tradicionais', share: 76 },
  { id: 'caixa', name: 'Caixa', hex: '#001364', shelf: 'tradicionais', share: 99 },
  { id: 'nubank', name: 'Nubank', hex: '#8D0DE3', shelf: 'digitais', share: 50 },
  { id: 'inter', name: 'Inter', hex: '#FF7A00', shelf: 'digitais', share: 100 },
  { id: 'picpay', name: 'PicPay', hex: '#38B160', shelf: 'digitais', share: 95 },
  { id: 'mercadolivre', name: 'Mercado Livre', hex: '#FFF059', shelf: 'compras', share: 98 },
  { id: 'magalu', name: 'Magalu', hex: '#0086FF', shelf: 'compras', share: 100 },
  { id: '99', name: '99', hex: '#FFDD00', shelf: 'compras', share: 100 },
]

/* As prateleiras. "Seguir" usa a cor de quem dá o costume do setor. */
export const SHELVES = [
  {
    id: 'todas',
    name: 'Todas',
    follow: 'bb',
    custom: 'o azul, que é de três das nove marcas e de um terço das cem marcas mais valiosas do mundo',
  },
  {
    id: 'tradicionais',
    name: 'Bancos tradicionais',
    follow: 'bb',
    custom: 'o azul de dois dos três bancos',
  },
  {
    id: 'digitais',
    name: 'Bancos digitais',
    follow: 'nubank',
    custom: 'o roxo do maior deles, que virou o costume dos bancos digitais',
  },
  {
    id: 'compras',
    name: 'Compra e corrida',
    follow: 'mercadolivre',
    custom: 'o amarelo de dois dos três apps',
  },
]

export const STRATEGIES = [
  { id: 'fugir', name: 'Fugir do setor' },
  { id: 'seguir', name: 'Seguir o setor' },
]

/* Para o bloco "Reconhecer sem ler": pares de marcas medidas com cores
   quase iguais. */
export const PAIRS = [['mercadolivre', '99'], ['bb', 'magalu']]

export const USES = [
  { place: 'No campo da abertura.', note: 'A primeira coisa que se vê é a cor, antes do título.' },
  { place: 'No botão escolhido.', note: 'Os da prateleira, lá em cima: a cor marca a ação.' },
  { place: 'Nos links.', note: 'Num tom mais escuro quando a cor é clara demais para letra.' },
  { place: 'No marcador do menu.', note: 'A tela em que você está.' },
  { place: 'Nos números dos blocos.', note: 'Pequenos, repetidos, fáceis de lembrar.' },
  { place: 'No texto selecionado e no contorno do foco.', note: 'Até nos detalhes que quase ninguém nota.' },
]

export const AVOIDS = [
  {
    place: 'Nos avisos.',
    note: 'Erro, atenção e sucesso têm cores próprias. Marca vermelha precisa de um vermelho de erro diferente, com ícone e palavra.',
  },
  {
    place: 'No texto corrido.',
    note: 'Parágrafo longo pede tinta escura sobre fundo claro, seja qual for a marca.',
  },
  {
    place: 'Em tudo ao mesmo tempo.',
    note: 'A cor de marca vale pelo pouco lugar que ocupa. Espalhada, deixa de apontar.',
  },
]

export const SECTOR_NOTES = {
  tradicionais: 'Azul e vermelho, as cores mais comuns entre as grandes marcas do mundo.',
  digitais: 'Cada um fugiu para um lado, e nenhum para o azul dos bancos antigos.',
  compras: 'Amarelo e azul. Dois amarelos quase iguais em setores vizinhos.',
}

export const VERDICTS = {
  ecommerce: {
    verdict: 'warn',
    why: 'Cabeçalho, busca e botão de compra levam a cor. A vitrine é das fotos dos produtos, sobre fundo neutro.',
  },
  landing: {
    verdict: 'ok',
    why: 'Página curta, visita rápida: um campo grande de cor é o que mais fica na memória.',
  },
  dashboard: {
    verdict: 'warn',
    why: 'A cor recua para o menu e um botão. Gráficos e avisos precisam de cores próprias, que não briguem com a marca.',
  },
  app: {
    verdict: 'ok',
    why: 'O ícone na tela do celular é onde a cor mais trabalha: é por ela que a pessoa acha o app entre dezenas.',
  },
  blog: {
    verdict: 'warn',
    why: 'Leitura longa pede fundo neutro. A cor fica no nome, nos links e nas chamadas.',
  },
  portfolio: {
    verdict: 'ok',
    why: 'Uma cor bem escolhida vira a assinatura de quem faz o trabalho. Os trabalhos aparecem sobre neutro.',
  },
}

export const FAQ = [
  {
    q: 'Dá para registrar uma cor só para a minha marca?',
    a: 'No Brasil, sozinha, não: a lei de marcas proíbe registrar uma cor e o nome dela, a não ser numa combinação própria e distintiva. Nos Estados Unidos, a Tiffany tem o seu azul registrado desde 1998. Na Inglaterra, a Cadbury tentou com o roxo e perdeu na Justiça para a Nestlé, em 2013. A proteção que funciona é o uso: anos da mesma cor em todo lugar.',
  },
  {
    q: 'Quanto custa trocar de cor?',
    a: 'Tudo o que tem a cor muda junto: site, app, ícone, cartão, fachada, uniforme, anúncio. E a memória das pessoas não muda no mesmo dia. Por isso marcas grandes ajustam o tom e acrescentam cores, mas raramente trocam a principal.',
  },
  {
    q: 'E se a concorrência copiar?',
    a: 'Acontece. Em 2025, ao lançar o Nubank nos Estados Unidos, a agência que redesenhou a marca disse que o roxo já tinha virado costume dos bancos digitais. A saída foi manter o roxo e somar cores e formas próprias. A fama fica; a exclusividade é que cai.',
  },
  {
    q: 'A cor da marca pode ser amarela?',
    a: 'Pode, mas não como letra. O amarelo do Mercado Livre sobre branco tem contraste de 1,2 para 1; leitura confortável pede 4,5. Amarelo vira fundo, com texto escuro por cima. Toda cor clara precisa de uma versão escura para links e para o modo escuro.',
  },
  {
    q: 'É verdade que a cor aumenta o reconhecimento em 80%?',
    a: 'O número circula há mais de dez anos em infográficos, atribuído a uma universidade americana, mas o estudo nunca foi localizado. O que a pesquisa de marca mede é outra coisa: quantas pessoas ligam a cor à marca e quantas a ligam a outra.',
  },
  {
    q: 'Deixa o site mais lento?',
    a: 'Não. Cor não pesa: o que pesa são fotos, vídeos e letras. O custo da cor de marca é de decisão e de disciplina, não de velocidade.',
  },
]

export const RELATED = [
  { to: 'cores/psicologia-das-cores', why: 'O que cada cor costuma dizer, antes de ser de alguém.' },
  { to: 'cores/construindo-uma-paleta', why: 'Da cor da marca a uma paleta completa.' },
  { to: 'cores/regra-60-30-10', why: 'Quanto da cor de marca usar na página.' },
  { to: 'cores/contraste-e-leitura', why: 'Quando a cor da marca não serve para letra.' },
]
