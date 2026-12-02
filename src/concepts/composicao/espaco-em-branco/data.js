/*
 * Textos e números da tela de Espaço em branco.
 *
 * Fontes da pesquisa (consultadas em 2026-12-02):
 * - Pracejus, Olsen e O'Guinn, "How Nothing Became Something", Journal of
 *   Consumer Research, junho de 2006 (resumo em eurekalert.org/news-releases/802605):
 *   o vazio é lido como gosto refinado e coisa cara, e a leitura é aprendida.
 * - Chaparro, Baker, Shaikh, Hull e Brady, "Reading Online Text: A Comparison
 *   of Four White Space Layouts", Usability News, julho de 2004: as margens
 *   mudaram a velocidade de leitura e a compreensão; o resumo não traz
 *   porcentagem.
 * - Atlassian Design System, "Spacing": base de 8 px; degraus de 0 a 80; os
 *   pequenos para dentro das peças, os grandes para os blocos da página.
 * - Cloudscape (AWS), "Content density": modo confortável de chegada, modo
 *   compacto para telas cheias de dados, e a pessoa pode trocar.
 * - Nielsen Norman Group, "Proximity Principle": o que está perto é lido como
 *   um grupo, mesmo quando cor e forma dizem outra coisa.
 * Os mapas dos cinco sites são medição própria (maps.js).
 */

/* As cinco paradas do Respiro. "factor" multiplica todos os espaços da página. */
export const STOPS = [
  { id: 'apertado', name: 'Apertado', factor: 0.2, text: 'Tudo encosta em tudo.' },
  { id: 'justo', name: 'Justo', factor: 0.55, text: 'Cabe mais por janela.' },
  { id: 'medida', name: 'Na medida', factor: 1, text: 'Cada grupo se separa do outro sem cansar a rolagem.' },
  { id: 'folgado', name: 'Folgado', factor: 1.4, text: 'Tom de vitrine, com menos coisa por janela.' },
  { id: 'demais', name: 'Vazio demais', factor: 2.2, text: 'Os blocos se soltam uns dos outros.' },
]

/* As cores do vazio. "chips" é a amostra do botão: fundo e tinta. */
export const VOIDS = [
  { id: 'concha', name: 'Concha', chips: ['#f6b9ad', '#0f3a2f'] },
  { id: 'garrafa', name: 'Garrafa', chips: ['#0f3a2f', '#fbd9d0'] },
  { id: 'girassol', name: 'Girassol', chips: ['#ffc93c', '#3d0f2b'] },
]

/* As quatro funções do vazio, na ordem da legenda. */
export const JOBS = [
  { id: 'moldura', name: 'Moldura', text: 'A margem em volta de tudo. Diz onde a página começa e segura o olhar dentro dela.' },
  { id: 'grupo', name: 'Separa grupos', text: 'O vão grande entre um assunto e outro. Faz o serviço de linhas, caixas e fundos.' },
  { id: 'item', name: 'Une itens', text: 'O vão pequeno entre coisas do mesmo assunto, que por isso são lidas juntas.' },
  { id: 'linha', name: 'Entre linhas', text: 'O vazio miúdo dentro do texto. Ninguém repara nele, e todo mundo sente a falta.' },
]

/* A escala: seis degraus e nenhum valor solto. Os mesmos do theme.css. */
export const STEPS = [
  { id: 1, use: 'rótulo e número' },
  { id: 2, use: 'título e texto dele' },
  { id: 3, use: 'texto e botão' },
  { id: 4, use: 'coluna e coluna' },
  { id: 5, use: 'bloco e bloco' },
  { id: 6, use: 'assunto e assunto' },
]

export const SAYS = [
  {
    id: 'muito',
    title: 'Muito vazio diz: caro, calmo, seguro',
    text: 'Parece que ninguém tem pressa de vender. Serve para luxo, tecnologia, consultório, arquitetura. O risco é afastar quem procura preço.',
  },
  {
    id: 'pouco',
    title: 'Pouco vazio diz: farto, barato, agora',
    text: 'Parece loja cheia em dia de oferta. Serve para varejo popular, supermercado, cupom. O risco é parecer descuido numa marca que cobra caro.',
  },
]

export const SITES = [
  { id: 'google', name: 'Google', note: 'Uma tarefa só, e nada em volta dela.' },
  { id: 'apple', name: 'Apple Brasil', note: 'Um produto por vez, como em vitrine.' },
  { id: 'stripe', name: 'Stripe', note: 'O degradê colorido também conta como descanso.' },
  { id: 'kabum', name: 'KaBuM!', note: 'Cupons, categorias e avisos na mesma janela.' },
  { id: 'amazon', name: 'Amazon Brasil', note: 'Três prateleiras de produtos antes de rolar.' },
]

export const VERDICTS = {
  ecommerce: { verdict: 'warn', why: 'Folga na página do produto; na lista, espaço demais esconde opções e preços.' },
  landing: { verdict: 'ok', why: 'Uma mensagem por janela e vazio em volta do botão principal.' },
  dashboard: { verdict: 'warn', why: 'Quem compara números quer vê-los juntos. Aperte as linhas e mantenha o vão entre blocos.' },
  app: { verdict: 'ok', why: 'Vão entre botões evita toque errado. As margens laterais precisam ser modestas.' },
  blog: { verdict: 'ok', why: 'Margem larga e parágrafos separados dão fôlego à leitura longa.' },
  portfolio: { verdict: 'ok', why: 'Cada trabalho com o seu espaço, como quadro em parede de galeria.' },
}

export const RELATED = [
  { to: 'estilos/minimalismo', why: 'Lá se tiram coisas da página. Aqui elas ficam, e só a distância muda.' },
  { to: 'tipografia/legibilidade', why: 'O vazio miúdo, dentro do texto, medido a fundo.' },
  { to: 'composicao/hierarquia-visual', why: 'Espaço, tamanho e cor decidindo o que se vê primeiro.' },
  { to: 'padroes/cartoes-e-listas', why: 'Onde o vão entre itens aparece mais.' },
]
