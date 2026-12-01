/*
 * Textos e números da tela "Linha do tempo dos estilos".
 *
 * Fontes da pesquisa (consultadas em 2026-12-01):
 * - LogRocket e Adobe XD Ideas: esqueumorfismo em alta de 2007 a 2013; o flat
 *   assume em 2013 com o iOS 7; o Material, em 2014, devolve sombra e camadas
 *   ao flat; o neumorphism aparece por volta de 2019.
 * - 24 ways, "Shiny happy buttons" (2008): botões de vidro brilhantes,
 *   reflexos e cantos redondos viraram o clichê da web 2.0.
 * - MacRumors, 21/03/2013, e iMore: com a saída de Scott Forstall, Jony Ive
 *   assume o desenho do software e o iOS 7 troca as texturas pelo plano.
 * - Microsoft, 15/02/2010: o Windows Phone 7, plano e sem brilho nem sombra.
 * - Nielsen Norman Group, "Flat UI Elements Attract Less Attention and Cause
 *   Uncertainty", Kate Moran, 2017: sem sinal de clique, as pessoas olham mais
 *   coisas e clicam com menos certeza.
 * - Google Developers Blog, "This is material design", 25/06/2014: superfície
 *   e sombra explicam o que se toca e o que se move. Wikipedia: Matías Duarte,
 *   "costuras e sombras dão sentido ao que se pode tocar".
 * - Wikipedia, "Neumorphism": conceito de app de banco de Alexander Plyuto no
 *   Dribbble (2019); macOS Big Sur, 12/11/2020, com ícones em relevo e
 *   transparência. Hype4 (Michał Malewicz): o nome "glassmorphism" é de 2020.
 * - Nielsen Norman Group, "Neobrutalism: Definition and Best Practices",
 *   Hayat Sheikh, 11/04/2025; Gumroad relança o site na Black Friday de 2021.
 * - MacRumors, 09/06/2025: a Apple anuncia o Liquid Glass para todos os seus
 *   sistemas; TechRepublic: a primeira grande mudança visual desde o iOS 7.
 * - Wikipedia, "Light-on-dark color scheme": modo escuro no macOS Mojave
 *   (24/09/2018), no iOS 13 e no Android 10 (setembro de 2019).
 * - Datas dos galhos (claymorphism 2022, bento grid 2023) conferidas nas
 *   pesquisas das telas desses estilos.
 */

/* ---------- As sete paradas da linha ----------
   "era" é o nome da pele no theme.css. "depth" é o quanto o estilo imita o
   mundo físico (relevo, brilho, textura), de 0 a 1: é a nossa leitura, usada
   só para desenhar o pêndulo. */
export const ERAS = [
  {
    era: 'esqueumorfismo',
    year: 2007,
    name: 'Esqueumorfismo',
    to: 'estilos/esqueumorfismo',
    who: 'O iPhone e os sites da web 2.0',
    answered:
      'A quem nunca tinha usado tela de toque. Um botão brilhante e um bloco de papel diziam na hora o que fazer.',
    brought: 'Brilho, couro, linho, botões de vidro e letra com relevo.',
    left: 'Enfeite demais: cada app com sua textura, e o conteúdo dividindo espaço com a decoração.',
    depth: 0.95,
  },
  {
    era: 'flat',
    year: 2013,
    name: 'Flat design',
    to: 'estilos/flat-design',
    who: 'O Windows Phone, em 2010, e o iOS 7, em 2013',
    answered:
      'Ao excesso de textura. Todo mundo já sabia tocar numa tela, e o mesmo desenho precisava caber em telas de todo tamanho.',
    brought: 'Cor chapada, letra fina e grande, nenhuma sombra.',
    left: 'Sem relevo, ninguém sabe o que é botão. Em teste da NN/g, as pessoas procuram mais e clicam com menos certeza.',
    depth: 0.06,
  },
  {
    era: 'material',
    year: 2014,
    name: 'Material Design',
    to: 'estilos/material-design',
    who: 'O Google, em junho de 2014',
    answered:
      'À dúvida do flat. A sombra volta, mas com regra: quanto mais alta a peça, mais sombra, e o que tem sombra se toca.',
    brought: 'Papel e tinta digitais: camadas, sombra com sentido e movimento que explica.',
    left: 'Um sistema tão completo que apps de empresas diferentes passaram a parecer feitos pela mesma.',
    depth: 0.34,
  },
  {
    era: 'neumorphism',
    year: 2019,
    name: 'Neumorphism',
    to: 'estilos/neumorphism',
    who: 'Um conceito de app de banco publicado no Dribbble',
    answered: 'A anos de tudo plano e parecido. Os designers queriam relevo de novo, mas macio e da cor do fundo.',
    brought: 'Botões que saem da superfície, desenhados só por luz e sombra.',
    left: 'Pouco contraste: lindo no conceito, difícil de ler e de achar o botão.',
    depth: 0.7,
  },
  {
    era: 'glass',
    year: 2020,
    name: 'Glassmorphism',
    to: 'estilos/glassmorphism',
    who: 'O macOS Big Sur, em novembro de 2020',
    answered: 'Ao relevo apagado. O vidro mantém a profundidade e separa as camadas pela cor que passa por trás.',
    brought: 'Painéis translúcidos que desfocam o fundo, com uma borda de luz.',
    left: 'Texto sobre um fundo que muda, e um efeito que pesa em aparelho fraco.',
    depth: 0.6,
  },
  {
    era: 'neobrutal',
    year: 2021,
    name: 'Neobrutalismo',
    to: 'estilos/brutalismo',
    who: 'Sites como o do Gumroad, relançado em 2021',
    answered: 'A anos de interfaces polidas e iguais. Em vez de esconder a estrutura, ele a desenha em preto.',
    brought: 'Contorno grosso, sombra dura sem desfoque, cor crua.',
    left: 'Grita em tudo: cansa rápido e envelhece junto com a onda.',
    depth: 0.22,
  },
  {
    era: 'liquid',
    year: 2025,
    name: 'Liquid Glass',
    to: 'estilos/glassmorphism',
    who: 'A Apple, em junho de 2025, em todos os seus sistemas',
    answered: 'A doze anos de plano. É a primeira grande mudança no visual do iPhone desde o iOS 7.',
    brought: 'Vidro quase transparente, que reflete e se curva, e botões em cápsula.',
    left: 'A dúvida de sempre do vidro: o texto se lê sobre qualquer fundo? Ainda em discussão.',
    depth: 0.78,
  },
]

/* ---------- O pêndulo ---------- */
export const SWING = [
  {
    name: 'As telas melhoraram',
    text: 'Na tela de alta definição, uma cor chapada já fica nítida e bonita. A textura deixou de ser necessária para parecer acabado.',
  },
  {
    name: 'Todo mundo aprendeu',
    text: 'Em 2007, o relevo ensinava a tocar. Seis anos depois, ninguém precisava mais da aula, e o enfeite ficou só peso.',
  },
  {
    name: 'O igual cansa',
    text: 'Quando um estilo vira padrão, as marcas param de se distinguir, e a próxima onda nasce do desejo de parecer diferente.',
  },
]

/* ---------- O mesmo botão ---------- */
export const CHANGES = ['Cor e fundo', 'Sombra e relevo', 'Cantos', 'Letra', 'Textura e transparência']
export const STAYS = ['O lugar do botão', 'O que está escrito nele', 'O tamanho para tocar', 'A ordem da página']

/* ---------- Galhos e raízes ----------
   Estilos que não mudam a direção do pêndulo: nascem ao lado de um estilo
   da linha, voltam de outra década ou ficam fora da onda. */
export const BRANCHES = [
  {
    group: 'Nasceram ao lado',
    items: [
      { to: 'estilos/estetica-dark', year: '2018', text: 'O modo escuro chega ao computador e, em 2019, aos celulares.' },
      { to: 'estilos/aurora-e-gradientes', year: '2018', text: 'Manchas de cor no fundo das startups, par do vidro.' },
      { to: 'estilos/claymorphism', year: '2022', text: 'Filho do neumorphism, com cor própria e cara de massinha.' },
      { to: 'estilos/bento-grid', year: '2023', text: 'Caixas de tamanhos diferentes, a arrumação das páginas de produto.' },
    ],
  },
  {
    group: 'Voltam de outra década',
    items: [
      { to: 'estilos/retro-e-y2k', year: 'Anos 70 a 2000', text: 'A nostalgia que volta em ciclos, sem mudar a estrutura.' },
      { to: 'estilos/memphis', year: 'Anos 80', text: 'Formas e cores de 1981 que reaparecem em marcas jovens.' },
    ],
  },
  {
    group: 'Ficam fora da onda',
    items: [
      { to: 'estilos/estilo-suico', year: 'Sempre', text: 'Grade e letra sem serifa: a base embaixo de quase todos.' },
      { to: 'estilos/minimalismo', year: 'Sempre', text: 'Tirar até sobrar o essencial; não envelhece porque quase não tem enfeite.' },
      { to: 'estilos/editorial', year: 'Sempre', text: 'Letra grande e foto, a cara de revista que atravessa as épocas.' },
    ],
  },
]

/* ---------- Seguir a onda ou ficar na base ---------- */
export const SAYS = {
  new: 'O estilo da vez diz “estamos atentos, somos de agora”.',
  old: 'O estilo de cinco anos atrás diz “paramos no tempo”.',
  base: 'Uma base sóbria diz “confiável”, e não envelhece no mesmo ritmo.',
}

export const FIT = [
  { id: 'landing', verdict: 'ok', why: 'Vive pouco e precisa chamar atenção: pode seguir a onda inteira.' },
  { id: 'portfolio', verdict: 'ok', why: 'Mostrar que se está atualizado faz parte do trabalho.' },
  { id: 'ecommerce', verdict: 'warn', why: 'A onda na vitrine e nas campanhas; o carrinho e o pagamento na base.' },
  { id: 'app', verdict: 'warn', why: 'Siga o estilo do sistema do celular, que muda quando a Apple e o Google mudam.' },
  { id: 'dashboard', verdict: 'avoid', why: 'Quem usa o dia todo quer previsível. A tendência fica num detalhe.' },
  { id: 'blog', verdict: 'avoid', why: 'O texto é o produto. Moda na leitura data o conteúdo junto.' },
]

export const COSTS = [
  {
    term: 'Quanto dura',
    figure: '2 a 3 anos',
    text: 'É o auge típico das ondas desta linha: o neumorphism subiu em 2019 e já estava em queda em 2021.',
  },
  {
    term: 'Quanto custa trocar',
    figure: 'Só a pele',
    text: 'Se as cores, as sombras e os cantos estão num lugar só, trocar de época é barato. Se estão espalhados, é refazer o site.',
  },
  {
    term: 'Quem dita a onda',
    figure: '5 de 7',
    text: 'Cinco das sete paradas começaram num sistema da Apple, do Google ou da Microsoft. Quando o celular muda, o site ao lado dele parece velho.',
  },
]
