/*
 * Textos e dados da tela "Primeira dobra".
 *
 * Fontes, conferidas em 2026-12-02:
 *   Nielsen Norman Group, "Scrolling and Attention" (2018)
 *     https://www.nngroup.com/articles/scrolling-and-attention/
 *   Nielsen Norman Group, "The Illusion of Completeness" (2016)
 *     https://www.nngroup.com/articles/illusion-of-completeness/
 *   Nielsen Norman Group, "How Long Do Users Stay on Web Pages?" (2011)
 *     https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/
 *   Nielsen Norman Group, "The Fold Manifesto" (2015)
 *     https://www.nngroup.com/articles/page-fold-manifesto/
 *   Lindgaard e outros, "Attention web designers: You have 50 milliseconds
 *   to make a good first impression!" (2006)
 *     https://tandfonline.com/doi/abs/10.1080/01449290500330448
 *   StatCounter, resoluções de tela no Brasil, novembro de 2026
 *     https://gs.statcounter.com/screen-resolution-stats/desktop/brazil
 *     https://gs.statcounter.com/screen-resolution-stats/mobile/brazil
 *   Google, web.dev, "Largest Contentful Paint" (revisto em 2025)
 *     https://web.dev/articles/lcp
 *
 * SITES foi medido por nós no mesmo dia, sem rolar: palavras visíveis numa
 * janela de 1440 × 900 e numa de 375 × 812, menu e avisos incluídos. O que
 * cada abertura mostra foi conferido nas capturas.
 */

/*
 * As quatro aberturas. "promessa" é a página como ela é; as outras três são os
 * erros mais comuns, aplicados à página inteira e ao menu.
 */
export const OPENINGS = [
  {
    id: 'promessa',
    name: 'Promessa clara',
    now: 'Diz o que é, mostra o próximo passo e deixa a página aparecer.',
    says: 'A marca sabe o que oferece e respeita a pressa de quem chega.',
  },
  {
    id: 'clima',
    name: 'Só clima',
    now: 'Bonita. Mas do que é esta página?',
    says: 'Sofisticação e mistério. Só funciona para quem já sabe onde está.',
  },
  {
    id: 'espremida',
    name: 'Tudo espremido',
    now: 'A página inteira está acima da dobra. Boa leitura.',
    says: 'Medo de que ninguém role. Com tudo em cima, nada aparece.',
  },
  {
    id: 'falso',
    name: 'Fundo falso',
    now: 'Parece que acabou. Role: falta quase tudo.',
    says: 'Calma e ordem. E a pessoa vai embora achando que viu tudo.',
  },
]

export const ATTENTION = [
  { share: 57, where: 'na primeira janela' },
  { share: 17, where: 'na segunda' },
  { share: 7, where: 'na terceira' },
  { share: 19, where: 'em todo o resto' },
]

export const ANSWERS = [
  { ask: 'O que é?', text: 'Uma frase que um estranho entende. Nome de marca não explica nada sozinho.', here: 'O nome da tela e a frase embaixo dele.' },
  { ask: 'É para mim?', text: 'Diga o público, ou mostre a situação dele.', here: '“Para quem faz ou encomenda sites.”' },
  { ask: 'Por que importa?', text: 'O ganho de quem lê, não a história da empresa.', here: '“Ela decide ali se fica.”' },
  { ask: 'O que eu faço agora?', text: 'Uma ação com nome claro. A segunda opção, se houver, é mais fraca.', here: 'O botão “Estragar esta abertura”.' },
  { ask: 'Tem mais?', text: 'Um pedaço do próximo bloco, cortado pela borda.', here: 'A frase gigante partida ao meio pela dobra.' },
]

export const SCREENS = [
  { size: '1920 × 1080', who: 'O monitor mais comum no Brasil: 33% dos computadores.' },
  { size: '1366 × 768', who: 'Notebook simples, ainda 10%. É aqui que a abertura costuma estourar.' },
  { size: '384 × 832', who: 'O celular mais comum, com menos de 5%. Não existe um celular típico.' },
]

export const SITES = [
  { name: 'Basecamp', wide: 61, narrow: 27, text: 'Promessa no título e telas do produto cortadas pela borda, nas duas janelas. É o convite a rolar mais claro dos cinco.' },
  { name: 'Wise', wide: 53, narrow: 45, text: 'Título, explicação, botão e uma foto que entra por baixo.' },
  { name: 'Dropbox', wide: 61, narrow: 34, text: 'Promessa e botão limpos, mas o aviso de cookies toma o pé da janela.' },
  { name: 'Duolingo', wide: 31, narrow: 17, text: 'Uma frase e dois botões. No computador, a faixa de idiomas encosta na dobra; no celular, nada indica que há mais.' },
  { name: 'Nubank', wide: 24, narrow: 14, text: 'A foto vai de borda a borda e o primeiro passo já está aberto. Do bloco seguinte, nem um pedaço.' },
]

export const VERDICTS = {
  ecommerce: { verdict: 'ok', why: 'Na página do produto, foto, preço e botão de compra antes de rolar.' },
  landing: { verdict: 'ok', why: 'É onde a dobra mais decide: o visitante veio de um anúncio e não conhece você.' },
  dashboard: { verdict: 'warn', why: 'Quem entra já decidiu ficar. Em cima vai o que mudou desde ontem, não uma promessa.' },
  app: { verdict: 'ok', why: 'A tarefa principal na primeira tela, e a lista cortada no pé para mostrar que segue.' },
  blog: { verdict: 'ok', why: 'Título, resumo e as primeiras linhas do texto. Foto enorme empurra a leitura para baixo.' },
  portfolio: { verdict: 'warn', why: 'O clima pode vir primeiro, desde que diga o que você faz e mostre um trabalho.' },
}

export const COSTS = [
  { name: 'Na reunião, disputa.', text: 'Toda área quer um lugar em cima. Escolha uma promessa antes de abrir o desenho.' },
  { name: 'No carregamento, prioridade.', text: 'O Google considera bom quando a maior peça da abertura aparece em até 2,5 segundos. Vídeo e foto pesados estouram esse prazo.' },
  { name: 'Na conferência, rotina.', text: 'Olhe em janela baixa, com letra ampliada e com o aviso de cookies aberto.' },
  { name: 'Com o tempo, limpeza.', text: 'A ideia não sai de moda. O que envelhece é a faixa de promoção que ninguém tirou.' },
]

export const RELATED = [
  { to: 'composicao/hierarquia-visual', why: 'Em que ordem o olho lê o que coube em cima.' },
  { to: 'padroes/chamada-para-acao', why: 'O botão que responde “o que eu faço agora?”.' },
  { to: 'composicao/espaco-em-branco', why: 'Vazio que ajuda, e não vira fundo falso.' },
  { to: 'ux/pistas-de-uso', why: 'Outros sinais de que dá para rolar, tocar e abrir.' },
]
