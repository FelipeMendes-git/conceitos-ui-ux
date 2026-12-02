/*
 * Textos e números da tela de Design responsivo.
 *
 * Fontes (consultadas em 2026-12-02):
 * - Cetic.br, TIC Domicílios 2025, resumo executivo: 65% dos usuários de
 *   internet no Brasil acessam só pelo celular (eram 60% em 2024).
 * - Cetic.br, TIC Domicílios 2025, tabela C16A (por classe): só pelo celular,
 *   87% nas classes D e E, 67% na C, 35% na B e 5% na A.
 * - Google Search Central, junho de 2024: desde 5 de julho de 2024 a busca lê
 *   os sites como um celular; conteúdo que não abre no celular sai do índice.
 *   A documentação recomenda o site responsivo por ser o mais simples de manter
 *   e pede o mesmo conteúdo nas duas versões.
 * - W3C, WCAG 2.2, 1.4.10 (Reflow): conteúdo utilizável em 320 px de largura,
 *   o que equivale a um notebook com zoom de 400%.
 * - Ethan Marcotte, "Responsive Web Design", A List Apart, maio de 2010;
 *   Boston Globe, setembro de 2011 (Filament Group).
 *
 * Medição própria em 2026-12-02, Chrome, janelas de 375 × 812 (celular) e
 * 1440 × 900 (notebook): gov.br, nubank.com.br, airbnb.com.br, stripe.com/br,
 * pt.wikipedia.org/wiki/Brasil e berkshirehathaway.com.
 */

/** Tamanho do texto corrido da folha, em px (sheet e sections usam 18). */
export const BODY_SIZE = 18

/** A largura em que a página de computador fica parada no "Só encolhe". */
export const SQUEEZE_LAYOUT = 1200

export const PRESETS = [
  { id: 'celular', name: 'Celular', width: 375 },
  { id: 'tablet', name: 'Tablet', width: 768 },
  { id: 'notebook', name: 'Notebook', width: 1024 },
  { id: 'monitor', name: 'Monitor', width: 1440 },
]

/* As quatro arrumações da folha. Os limites (below) são os mesmos do CSS. */
export const ARRANGEMENTS = [
  {
    id: 'celular',
    name: 'celular',
    below: 600,
    compact: true,
    change: 'Uma coluna, imagem em pé, tabela em lista.',
    now: { colunas: '1', imagem: 'Em pé', tabela: 'Lista', botao: 'Largo' },
  },
  {
    id: 'tablet',
    name: 'tablet',
    below: 900,
    compact: true,
    change: 'Duas colunas, imagem deitada, tabela em fichas.',
    now: { colunas: '2', imagem: 'Deitada', tabela: 'Fichas', botao: 'Justo' },
  },
  {
    id: 'notebook',
    name: 'notebook',
    below: 1280,
    change: 'Três colunas, título em duas linhas, tabela inteira.',
    now: { colunas: '3', imagem: 'Larga', tabela: 'Tabela', botao: 'Justo' },
  },
  {
    id: 'monitor',
    name: 'monitor',
    below: Infinity,
    change: 'Seis colunas, título em uma linha, panorama.',
    now: { colunas: '6', imagem: 'Panorama', tabela: 'Tabela', botao: 'Justo' },
  },
]

export const PIECES = [
  { id: 'colunas', name: 'Colunas', text: 'O que estava lado a lado desce e empilha. A ordem da pilha diz o que importa mais.' },
  { id: 'letra', name: 'Título', text: 'O título diminui muito; o texto corrido quase nada. Aqui a letra também fica mais estreita.' },
  { id: 'imagem', name: 'Imagem', text: 'Muda o recorte, não só o tamanho. O sol e o barco nunca saem de cena.' },
  { id: 'tabela', name: 'Tabela', text: 'Sem largura para as colunas, cada linha vira uma ficha com os próprios rótulos.' },
  { id: 'menu', name: 'Menu', text: 'Recolhe quando falta espaço e continua a um toque. O deste guia acompanha a folha.' },
  { id: 'botao', name: 'Botão', text: 'No celular, cresce até a borda: o polegar acerta sem mirar.' },
]

export const REASONS = [
  {
    value: '65%',
    title: 'entram só pelo celular',
    text: 'Dois em cada três brasileiros na internet não usam o computador para entrar nela.',
    source: 'TIC Domicílios 2025',
  },
  {
    value: '87%',
    title: 'nas classes D e E',
    text: 'Quanto menor a renda, mais o celular é a única porta. Na classe A, são 5%.',
    source: 'TIC Domicílios 2025',
  },
  {
    value: '1',
    title: 'versão que o Google lê',
    text: 'A do celular, desde julho de 2024. Página que não abre nele sai da busca.',
    source: 'Google Search Central',
  },
]

export const STEPS = [
  { name: 'Empilhe', text: 'Ponha embaixo o que estava ao lado. Resolve a maior parte.' },
  { name: 'Aperte os vãos', text: 'Margens e títulos cedem antes do texto, que fica em 16 px ou mais.' },
  { name: 'Troque a forma', text: 'Tabela vira fichas. Panorama vira retrato.' },
  { name: 'Guarde atrás de um toque', text: 'Filtros e detalhes podem esperar. Preço e botão de compra, não.' },
  { name: 'Corte para todos', text: 'Se não faz falta no celular, talvez sobre no computador.' },
]

export const SAYS = [
  { name: 'Cuidado', text: 'A pessoa sente que o site foi feito para o aparelho que está na mão dela.' },
  { name: 'Confiança', text: 'Letra cortada e rolagem de lado fazem loja e banco parecerem abandonados.' },
  { name: 'Uma marca só', text: 'Quem viu no celular reconhece no computador. Muda a arrumação, não a cara.' },
]

export const VERDICTS = {
  ecommerce: { verdict: 'ok', why: 'Produto, preço e botão na primeira olhada. Compare fichas, não colunas apertadas.' },
  landing: { verdict: 'ok', why: 'Anúncio em rede social abre no celular. Comece por ele e só depois alargue.' },
  dashboard: { verdict: 'warn', why: 'No celular, escolha o que se consulta na rua. Tabela densa pode rolar de lado, dentro dela.' },
  app: { verdict: 'warn', why: 'O app já nasce estreito. O cuidado é com tablet, dobrável e aparelho deitado.' },
  blog: { verdict: 'ok', why: 'Texto se adapta fácil. No monitor, segure a linha em vez de esticar.' },
  portfolio: { verdict: 'ok', why: 'Escolha um recorte de cada imagem para o celular, senão o detalhe some.' },
}

export const MIXUPS = [
  { name: 'Caber na tela', text: 'Reduzida, a página inteira cabe e ninguém lê. Ligue “Só encolhe” e tente.' },
  { name: 'Um site só para celular', text: 'São dois endereços para atualizar, e um deles acaba ficando para trás.' },
  { name: 'Esconder metade', text: 'Quem está no celular procura as mesmas respostas. Recolher, sim; apagar, não.' },
]

export const CASES = [
  { site: 'Nubank', phone: 'Título de 48 px e menu atrás de um botão', laptop: 'Título de 112 px e quatro menus à vista', lesson: 'O campo de CPF fica na abertura nos dois.' },
  { site: 'Airbnb', phone: 'Navegação embaixo, perto do polegar', laptop: 'Navegação no alto, ao redor da busca', lesson: 'A busca vem primeiro nos dois.' },
  { site: 'Stripe', phone: 'Botões empilhados, de borda a borda', laptop: 'Botões lado a lado, do tamanho do texto', lesson: 'O mesmo par, em outra posição.' },
  { site: 'Wikipédia', phone: 'Artigo “Brasil” com 9 telas, assuntos fechados', laptop: '59 telas, tudo aberto e sumário ao lado', lesson: 'Recolher encurta sem apagar.' },
  { site: 'gov.br', phone: '6,9 MB, em uma coluna', laptop: '6,9 MB, em duas colunas', lesson: 'Rearrumou, mas o peso continuou igual.' },
  { site: 'Berkshire Hathaway', phone: 'Página de 980 px numa tela de 375', laptop: 'Duas listas de links, legíveis', lesson: 'Não se adapta. É o “Só encolhe” de verdade.' },
]

export const COSTS = [
  { name: 'Produção', text: 'Cada página se desenha ao menos duas vezes, estreita e larga. Ainda sai mais barato que manter dois sites.' },
  { name: 'Velocidade', text: 'Encolher uma foto na tela não a deixa leve. O gov.br, na tabela acima, baixa o mesmo tanto nos dois. Peça arquivos menores para o celular.' },
  { name: 'Teste', text: 'Arraste a janela devagar e procure onde quebra. Depois, pegue um aparelho de verdade.' },
  { name: 'Acessibilidade', text: 'Zoom de 400% num notebook deixa 320 px de largura. Quem precisa dele recebe a versão estreita.' },
]

export const RELATED = [
  { to: 'padroes/navegacao', why: 'Onde o menu vai parar em cada tamanho.' },
  { to: 'tipografia/legibilidade', why: 'As medidas que o texto mantém em qualquer tela.' },
  { to: 'padroes/cartoes-e-listas', why: 'A forma que a tabela toma quando estreita.' },
  { to: 'ux/acessibilidade', why: 'Zoom, toque e outras necessidades de quem usa.' },
]
