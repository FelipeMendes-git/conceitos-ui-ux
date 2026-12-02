/*
 * Textos e números da tela de Psicologia das cores.
 *
 * Fontes da pesquisa (consultadas em 2026-11-29):
 * - Jonauskaite e colegas, "Universal patterns in color-emotion
 *   associations are further shaped by linguistic and geographic proximity",
 *   Psychological Science, 2020: 4.598 pessoas de 30 países, em 22 línguas.
 *   Cada pessoa leu o nome de 12 cores (não viu amostras) e marcou, numa roda
 *   de 20 emoções, quantas quisesse. As porcentagens são as da tabela
 *   suplementar S6. O Brasil e Portugal não estavam entre os 30 países.
 * - Valdez e Mehrabian, 1994; Wilms e Oberfeld, 2018; revisão de 132 artigos,
 *   2025: a claridade pesa no agrado; a intensidade, na agitação; o matiz
 *   pesa menos do que se pensa.
 * - Catorze sistemas de design lidos na documentação ou nos pacotes
 *   publicados: Material 3, Apple, IBM Carbon, Microsoft Fluent 2, Atlassian,
 *   Shopify Polaris, Salesforce, GOV.UK, gov.br, Ant Design, Bootstrap, VTEX,
 *   Natura, TOTVS PO UI. O erro é vermelho nos 14; o "deu certo" é verde nos
 *   13 que o definem.
 * - W3C, diretrizes de acessibilidade (WCAG), critério 1.4.1: a cor não pode
 *   ser o único meio de dar uma informação.
 * - Nielsen Norman Group, estudo de 2016 com 96 pessoas: em tabelas de ações
 *   num celular, as setas foram achadas mais depressa que o vermelho e o verde.
 * - National Eye Institute (EUA): cerca de 1 em cada 12 homens e menos de 1
 *   em cada 200 mulheres têm dificuldade para distinguir cores, quase sempre
 *   vermelho e verde.
 * - Mitos: o "85% compram pela cor" vem de um infográfico de 2010 baseado
 *   numa enquete de feira (Seul, 2004); pratos vermelhos: Genschow e outros,
 *   2012, e a repetição de 2021, com grupos três vezes maiores; celas rosa:
 *   estudo suíço de 2015.
 * - FTC (EUA), relatório "Bringing Dark Patterns to Light", 2022; ANPD, guia
 *   de cookies, 2022: o botão de rejeitar não pode ter menos destaque.
 * - Marcos: Mosaic 0.13 (abril de 1993), primeiro navegador com links azuis;
 *   Mac OS X apresentado em 2000 com os botões da janela em vermelho, amarelo
 *   e verde; Material Design (2014) define a cor de erro e pede palavra ou
 *   ícone junto; Shopify Polaris cria o roxo "magic" para a IA (2023); o
 *   Google tira o roxo do Gemini (junho e julho de 2025).
 *
 * Medição nossa das bolsas (2026-11-29, um domingo, valores do último
 * pregão): a cor de alta e de baixa lida nas folhas de estilo das páginas de
 * cotação de cada site. A mensagem de erro do login do Eastmoney e a cotação
 * do índice de Xangai foram lidas no mesmo dia, no mesmo site.
 */

/* ---------- O laboratório: a cor e o tom ----------
   hue é o matiz no OKLCH, em graus. O cinza não tem intensidade: nele,
   "vivo" e "apagado" dão no mesmo, e a tela diz isso. */
export const HUES = [
  { id: 'cinza', name: 'Cinza', hue: 0, gray: true },
  { id: 'vermelho', name: 'Vermelho', hue: 27, signal: 'erro' },
  { id: 'laranja', name: 'Laranja', hue: 52 },
  { id: 'amarelo', name: 'Amarelo', hue: 95, signal: 'atencao' },
  { id: 'verde', name: 'Verde', hue: 148, signal: 'certo' },
  { id: 'azul', name: 'Azul', hue: 258, signal: 'nota' },
  { id: 'roxo', name: 'Roxo', hue: 305 },
  { id: 'rosa', name: 'Rosa', hue: 355 },
]

/* Os quatro tons, com o clima que as pesquisas de tom sustentam. */
export const TONES = [
  { id: 'calmo', name: 'Claro e apagado', mood: 'Calmo, suave' },
  { id: 'alegre', name: 'Claro e vivo', mood: 'Alegre, animado' },
  { id: 'serio', name: 'Escuro e apagado', mood: 'Pesado, sério' },
  { id: 'intenso', name: 'Escuro e vivo', mood: 'Intenso, forte' },
]

/* ---------- O dicionário: 30 países, 2020 ----------
   swatch é a amostra da cor (fixa, não muda com o laboratório). */
export const DICTIONARY = [
  { id: 'vermelho', name: 'Vermelho', swatch: '#d42a20', feel: [['amor', 66], ['raiva', 48]], site: 'Erro, alarme, oferta, botão de excluir.' },
  { id: 'laranja', name: 'Laranja', swatch: '#ef7b1a', feel: [['alegria', 40], ['diversão', 39]], site: 'Selo de "mais vendido"; atenção grave.' },
  { id: 'amarelo', name: 'Amarelo', swatch: '#f4cd1e', feel: [['alegria', 47], ['diversão', 35]], site: 'Atenção, cuidado.' },
  { id: 'verde', name: 'Verde', swatch: '#2f9545', feel: [['contentamento', 37], ['alívio', 33]], site: 'Deu certo; desconto, frete grátis, alta da bolsa.' },
  { id: 'turquesa', name: 'Turquesa', swatch: '#17aea2', feel: [['prazer', 34], ['alívio', 33]], site: 'Raro como sinal.' },
  { id: 'azul', name: 'Azul', swatch: '#2b5fc6', feel: [['alívio', 33], ['contentamento', 33]], site: 'O link, desde 1993; informação.' },
  { id: 'roxo', name: 'Roxo', swatch: '#7b3db0', feel: [['prazer', 24], ['interesse', 23]], site: 'Inteligência artificial, desde 2023. O sentido menos compartilhado entre os países.' },
  { id: 'rosa', name: 'Rosa', swatch: '#ee8db4', feel: [['amor', 47], ['alegria', 39]], site: 'Raro como sinal. O sentido mais compartilhado entre os países.' },
  { id: 'marrom', name: 'Marrom', swatch: '#774724', feel: [['nojo', 33], ['decepção', 20]], site: 'Quase nunca.' },
  { id: 'preto', name: 'Preto', swatch: '#141414', feel: [['tristeza', 53], ['medo', 46]], site: 'A ação neutra; o selo da Black Friday.' },
  { id: 'branco', name: 'Branco', swatch: '#ffffff', feel: [['alívio', 42], ['contentamento', 29]], site: 'O fundo.' },
  { id: 'cinza', name: 'Cinza', swatch: '#9b9b9b', feel: [['tristeza', 45], ['decepção', 40]], site: 'O que está desligado; o preço antigo, riscado.' },
]

/* ---------- Qual é a boa notícia? ----------
   As duas mensagens do Eastmoney, com as cores medidas. */
export const TEST = [
  { id: 'primeira', text: '密码不能为空', color: '#de2200', label: 'Primeira mensagem', translation: 'A senha não pode ficar vazia.', where: 'Erro no login.' },
  { id: 'segunda', text: '上证指数 3.73%', color: '#ff0000', label: 'Segunda mensagem', translation: 'Índice de Xangai: alta de 3,73%.', where: 'Cotação, no mesmo site. Na bolsa chinesa, alta é vermelha.' },
]

/* A bolsa em cinco países: cor de alta e de baixa, medidas por nós. */
export const MARKETS = [
  { country: 'Brasil', site: 'InfoMoney', up: ['#047630', 'verde'], down: ['#cb1010', 'vermelho'] },
  { country: 'Estados Unidos', site: 'Yahoo Finance', up: ['#00aa76', 'verde'], down: ['#ff4143', 'vermelho'] },
  { country: 'China', site: 'Eastmoney', up: ['#ff0000', 'vermelho'], down: ['#009900', 'verde'] },
  { country: 'Taiwan', site: 'Yahoo 股市', up: ['#ff333a', 'vermelho'], down: ['#00ab5e', 'verde'] },
  { country: 'Coreia do Sul', site: 'Daum 금융', up: ['#ff4e33', 'vermelho'], down: ['#1e84ff', 'azul'] },
  { country: 'Japão', site: 'Kabutan', up: ['#ff3300', 'vermelho'], down: ['#0066ff', 'azul'] },
  { country: 'Japão', site: 'Yahoo! ファイナンス', up: ['#0073ae', 'azul'], down: ['#c44042', 'vermelho'] },
]

/* ---------- O código de cores desta página ---------- */
export const CODE = [
  { kind: 'erro', text: 'Algo deu errado ou não é verdade. Nesta página, os mitos.' },
  { kind: 'atencao', text: 'Cuidado, tem um custo. Nesta página, quanto custa.' },
  { kind: 'certo', text: 'Deu certo, funciona. Nesta página, as regras que valem.' },
  { kind: 'nota', text: 'Informação e fonte. Nesta página, de onde vêm os números.' },
]

/* ---------- O que não é ---------- */
export const NOT_THIS = [
  {
    term: 'Uma tabela de significados.',
    text: 'Vermelho é amor para 66% e raiva para 48% das mesmas pessoas. Quem decide é o contexto: no login, é erro; na bolsa chinesa, é alta.',
  },
  {
    term: 'A cor que mais vende.',
    text: 'Nos testes de botão, vence o que se destaca do resto da página, não uma cor. E o "85% compram pela cor" saiu de um infográfico de 2010, sem estudo por trás.',
  },
  {
    term: 'Vermelho abre o apetite, rosa acalma.',
    text: 'Num estudo, as pessoas comeram menos em pratos vermelhos; na repetição, com grupos três vezes maiores, comeram mais. Celas cor-de-rosa não deixaram presos menos agressivos (Suíça, 2015).',
  },
]

/* ---------- Onde a cor mais trabalha ---------- */
export const WHERE = [
  { type: 'E-commerce', work: 'Desconto, frete, estoque.', care: 'Verde para o ganho, vermelho para a pressa, sempre com a palavra. Urgência só quando é verdade.' },
  { type: 'Landing page', work: 'O clima e uma ação.', care: 'Uma cor para o botão. A cor de aviso não vira enfeite.' },
  { type: 'Dashboard / SaaS', work: 'Estado, erro, alta e baixa.', care: 'O mesmo significado em todas as telas, com setas junto dos números.' },
  { type: 'App de celular', work: 'Notificações.', care: 'O número vermelho é um alarme: só para o que é urgente.' },
  { type: 'Blog / editorial', work: 'O clima.', care: 'O texto fica em preto; a cor fica na interface.' },
  { type: 'Portfólio', work: 'O clima pessoal.', care: 'As cores do trabalho mandam; a interface recua.' },
]

/* ---------- Quanto custa ---------- */
export const COSTS = [
  {
    term: 'Leitura.',
    text: 'Vermelho e verde, o par mais usado nos avisos, é o que mais se confunde: cerca de 1 em cada 12 homens. A palavra e a forma resolvem.',
  },
  {
    term: 'Manutenção.',
    text: 'Barato de fazer, caro de manter: o código de cores precisa ser respeitado em todas as telas. Vender para outro país pede testar com quem mora lá.',
  },
  {
    term: 'Moda.',
    text: 'Os sinais duram décadas: o link azul é de 1993. As cores da moda, não: o roxo da inteligência artificial, de 2023, já parece datado.',
  },
  {
    term: 'Ética.',
    text: 'Pintar "Aceitar" de cor viva e deixar "Recusar" em cinza apagado é padrão enganoso para a FTC americana e para a ANPD, que pede o mesmo destaque para os dois.',
  },
]

/* ---------- De onde vem ---------- */
export const ORIGIN = [
  { year: '1993', text: 'O navegador Mosaic pinta os links de azul. Antes, eram pretos ou só sublinhados.' },
  { year: '2000', text: 'O Mac OS X põe os botões da janela em vermelho, amarelo e verde.' },
  { year: '2014', text: 'O Material Design, do Google, fixa uma cor de erro e pede junto dela a palavra ou um ícone.' },
  { year: '2023', text: 'A Shopify cria um roxo só para o que a inteligência artificial sugere. Em 2025, o Google tira o roxo do Gemini.' },
]

export const RELATED = [
  { to: 'cores/contraste-e-leitura', why: 'Daltonismo e contraste em detalhe.' },
  { to: 'cores/cores-e-marca', why: 'Como uma marca escolhe a sua cor.' },
  { to: 'cores/regra-60-30-10', why: 'Quanto de cada cor usar.' },
  { to: 'ux/dark-patterns', why: 'Quando a cor empurra o visitante.' },
]
