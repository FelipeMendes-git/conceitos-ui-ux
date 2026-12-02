/*
 * Conteúdo da tela "Modo claro e modo escuro".
 * Fontes e datas da pesquisa: na spec da tela.
 */

export const MODES = [
  { id: 'claro', name: 'Claro' },
  { id: 'escuro', name: 'Escuro' },
  { id: 'auto', name: 'Automático' },
  { id: 'invertido', name: 'Invertido', detail: 'o atalho' },
]

/*
 * A paleta desta página, papel por papel. As cores são as mesmas do
 * theme.css; a coluna "invertida" é calculada (color.js).
 * "against" diz contra o que o contraste é medido.
 */
export const PAIRS = [
  {
    role: 'Fundo',
    light: '#f6f4ef',
    dark: '#16151b',
    darkWhy: 'Quase preto, puxado para o violeta. Preto puro faz a letra clara tremer.',
    invertWhy: 'Quase preto também. Aqui a inversão acerta por sorte.',
  },
  {
    role: 'Cartão',
    light: '#ffffff',
    dark: '#221f29',
    kind: 'surface',
    darkWhy: 'Mais claro que o fundo: no escuro, o que está mais perto fica mais claro.',
    invertWhy: 'Preto puro, mais escuro que o fundo. O cartão afunda em vez de subir.',
  },
  {
    role: 'Texto',
    light: '#1c1a21',
    dark: '#ebe8f0',
    against: 'bg',
    darkWhy: 'Gelo, não branco puro, para não ofuscar.',
    invertWhy: 'Passa, mas puxado para o verde: o matiz também vira o oposto.',
  },
  {
    role: 'Texto discreto',
    light: '#5f5a68',
    dark: '#a7a1b3',
    against: 'bg',
    darkWhy: 'Mais claro do que se esperaria: no escuro, o cinza fraco some depressa.',
    invertWhy: 'Esverdeado, de novo.',
  },
  {
    role: 'Destaque',
    light: '#c2410c',
    dark: '#f2a36c',
    against: 'bg',
    darkWhy: 'O mesmo laranja, mais claro e menos saturado. Continua sendo a marca.',
    invertWhy: 'Vira azul. A cor da marca troca de família.',
  },
  {
    role: 'Sombra',
    kind: 'shadow',
    darkWhy: 'Sai. Um fio claro no alto do cartão e o tom mais claro fazem a profundidade.',
    invertWhy: 'Vira um brilho claro em volta do cartão.',
  },
]

export const BREAKS = [
  {
    title: 'A ilustração vira negativo',
    text: 'O céu fica marrom e o sol, um buraco escuro. Foto e desenho precisam de uma versão própria, ou de ficar como estão.',
  },
  {
    title: 'Os cartões afundam',
    text: 'O branco do cartão vira o preto mais escuro da página, e a ordem das camadas fica ao contrário.',
  },
  {
    title: 'A marca muda de cor',
    text: 'O laranja vira azul. Nenhuma marca aceitaria isso num anúncio; num site invertido, passa.',
  },
  {
    title: 'A sombra vira brilho',
    text: 'Uma auréola clara em volta de tudo que tinha sombra.',
  },
]

export const VERDICTS = {
  ecommerce: {
    verdict: 'warn',
    why: 'Foto de produto com fundo branco vira um retângulo claro no meio da página escura. Vale para o app e a conta; na vitrine, só com fotos preparadas.',
  },
  landing: {
    verdict: 'warn',
    why: 'Uma página de campanha vive pouco e costuma ter uma cara só. Respeitar o aparelho é bom; manter duas artes da campanha raramente compensa.',
  },
  dashboard: {
    verdict: 'ok',
    why: 'Quem passa o dia na ferramenta escolhe o modo. Gráficos e cores de aviso precisam do seu par, e isso entra no sistema de cores desde o começo.',
  },
  app: {
    verdict: 'ok',
    why: 'O celular já troca de modo no fim do dia. Um app que fica claro à noite parece quebrado.',
  },
  blog: {
    verdict: 'ok',
    why: 'Texto é o que mais se beneficia: cada leitor lê do jeito que cansa menos. Fotos e gráficos do artigo são o trabalho extra.',
  },
  portfolio: {
    verdict: 'warn',
    why: 'Se o trabalho mostrado tem fundo próprio, ele não troca. Um modo só, pensado para o trabalho, costuma servir melhor.',
  },
}

export const COSTS = [
  {
    label: 'Trabalho',
    value: 'Em dobro',
    note: 'Cada cor, ilustração, logo, gráfico e captura de tela precisa existir nas duas versões.',
  },
  {
    label: 'Testes',
    value: 'Em dobro',
    note: 'Cada tela nova é conferida duas vezes. O erro mais comum é a peça esquecida: um ícone escuro que some no fundo escuro.',
  },
  {
    label: 'Peso no site',
    value: 'Quase zero',
    note: 'São pares de cores. Só as imagens em duas versões pesam, e o navegador baixa só a do modo em uso.',
  },
  {
    label: 'Quem prefere',
    value: '⅓ ⅓ ⅓',
    note: 'Numa pesquisa do Nielsen Norman Group, um terço preferia o escuro, um terço o claro e um terço usava os dois.',
  },
]

export const MAKERS = [
  {
    name: 'GitHub',
    fact: 'Oferece claro, escuro, escuro suave e versões para quem não distingue vermelho de verde. Quem não entrou na conta, ou nunca escolheu, recebe o modo do aparelho.',
  },
  {
    name: 'Apple',
    fact: 'O guia de interface da Apple diz que as cores escuras não são inversões das claras, e usa dois fundos no escuro: um de base e outro, mais claro, para o que fica por cima.',
  },
  {
    name: 'Os navegadores',
    fact: 'Desde maio de 2024, os três motores de navegador entendem cores declaradas em par e escolhem sozinhos conforme o aparelho. O Chrome no Android chegou a testar escurecer por conta própria sites que não têm modo escuro.',
  },
]

export const RELATED = [
  { to: 'estilos/estetica-dark', why: 'Quando o escuro não é opção, é a cara da marca.' },
  { to: 'cores/construindo-uma-paleta', why: 'A escada de tons de onde saem os pares de cada modo.' },
  { to: 'cores/contraste-e-leitura', why: 'Os números que cada par precisa passar, nos dois modos.' },
  { to: 'ux/acessibilidade', why: 'Respeitar o pedido do aparelho é uma forma de acessibilidade.' },
]
