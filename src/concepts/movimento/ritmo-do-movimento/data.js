/*
 * O texto da tela. As curvas, as regras, as vozes, os tipos de site e os
 * custos ficam aqui para que os componentes cuidem só do desenho.
 * Pesquisa de 2026-12-01; as fontes estão na spec da tela.
 */

/* As cinco curvas que o laboratório oferece. Todas correm no mesmo tempo:
   só o jeito de acelerar e frear muda. */
export const CURVES = [
  {
    id: 'linear',
    name: 'Robótico',
    kind: 'velocidade constante',
    says: 'Sai e para de golpe, como máquina. Serve para o que marca tempo, como uma barra de carregamento.',
  },
  {
    id: 'saida',
    name: 'Chega freando',
    kind: 'desacelera',
    says: 'Sai rápido e assenta devagar. É a curva de quem entra na tela: o olho acompanha a chegada.',
  },
  {
    id: 'entrada',
    name: 'Sai embalado',
    kind: 'acelera',
    says: 'Começa devagar e termina rápido. Boa para quem sai; numa entrada, parece que a página demorou a reagir.',
  },
  {
    id: 'ambas',
    name: 'Acelera e freia',
    kind: 'arranca e freia',
    says: 'Ganha velocidade e freia antes de parar. Para o que muda de lugar sem sair da tela.',
  },
  {
    id: 'mola',
    name: 'Com mola',
    kind: 'passa do ponto',
    says: 'Passa do ponto e volta. Tem energia e graça; usada em tudo, cansa.',
  },
]

export function findCurve(id) {
  return CURVES.find((c) => c.id === id) ?? CURVES[1]
}

/* Cada movimento pede uma curva. Os cartões fazem o que dizem. */
export const RULES = [
  {
    id: 'entra',
    curve: 'saida',
    title: 'Entrou: chega freando',
    text: 'Janela, aviso, cartão novo. Rápido no começo, para o olho achar; devagar no fim, para assentar.',
  },
  {
    id: 'sai',
    curve: 'entrada',
    title: 'Saiu: vai embalado',
    text: 'O que fecha começa devagar e some rápido. Ninguém precisa assistir à saída.',
  },
  {
    id: 'muda',
    curve: 'ambas',
    title: 'Mudou de lugar: arranca e freia',
    text: 'Item reordenado, painel que se abre. Ele já estava na tela, então acelera e freia.',
  },
  {
    id: 'mola',
    curve: 'mola',
    title: 'Comemorou: com mola',
    text: 'Curtir, concluir, soltar o que foi arrastado. O quique é um prêmio; em tudo, vira barulho.',
  },
]

/* Longe demora mais: três trajetos, do curto ao longo. */
export const TRIPS = [
  { id: 'perto', label: 'Um passo curto', share: 0.18, ms: 150 },
  { id: 'meio', label: 'Meio caminho', share: 0.55, ms: 300 },
  { id: 'longe', label: 'A largura toda', share: 1, ms: 500 },
]
export const SAME_TIME = 400

/* O que comunica: três tons de voz, com quem usa cada um. */
export const VOICES = [
  {
    id: 'sobria',
    tone: 'Sóbria',
    who: 'IBM Carbon',
    curves: ['carbonProdutiva', 'carbonExpressiva'],
    text: 'Dois modos. O produtivo, rápido e discreto, para o trabalho do dia a dia; o expressivo, mais solto, para momentos importantes, como abrir uma página ou clicar no botão principal.',
  },
  {
    id: 'natural',
    tone: 'Natural',
    who: 'Material Design 3',
    curves: ['saida'],
    text: 'Uma freada longa na chegada, que o Google chama de enfatizada. É a curva desta página quando ela chega freando.',
  },
  {
    id: 'brincalhona',
    tone: 'Brincalhona',
    who: 'Apple e Material 3 Expressivo',
    curves: ['mola'],
    text: 'Molas no lugar de curvas fixas. A Apple descreve cada mola por duração e quique; o Google levou as molas ao Android 16 em 2025.',
  },
]

/* Onde aplicar: os seis tipos de site. */
export const FIT = [
  { type: 'E-commerce', verdict: 'bom', text: 'Freada curta no carrinho, nos filtros e nos avisos. Mola só no "adicionado".' },
  { type: 'Landing page', verdict: 'bom', text: 'Lugar da curva mais expressiva: a abertura e a chamada principal.' },
  { type: 'Dashboard e SaaS', verdict: 'ressalva', text: 'Curvas curtas e produtivas. Quem usa o dia todo não pode esperar animação.' },
  { type: 'App mobile', verdict: 'bom', text: 'O gesto pede mola: o que se arrasta e se solta segue o embalo do dedo.' },
  { type: 'Blog e editorial', verdict: 'ressalva', text: 'Pouco movimento. Uma freada suave na chegada das imagens basta.' },
  { type: 'Portfólio', verdict: 'bom', text: 'Uma curva própria, usada em tudo, vira assinatura.' },
]

export const VERDICTS = {
  bom: 'Funciona bem',
  ressalva: 'Com ressalvas',
}

/* Quanto custa. */
export const COSTS = [
  {
    title: 'Não pesa',
    text: 'Trocar a curva não deixa o site mais lento: é a mesma animação, com outro ritmo.',
  },
  {
    title: 'Pede regra',
    text: 'Sem regra, cada pessoa da equipe escolhe uma curva e o site perde o compasso. Sistemas de design fixam três ou quatro curvas e poucas durações.',
  },
  {
    title: 'A mola demora',
    text: 'Ela leva mais tempo para assentar. Numa ação repetida, como abrir um menu, cansa.',
  },
  {
    title: 'Menos movimento',
    text: 'Quem pediu menos movimento no aparelho vê esta página sem deslizar: as peças só aparecem, e as curvas ficam desenhadas.',
  },
]
