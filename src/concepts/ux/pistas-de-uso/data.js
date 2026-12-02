/*
 * Textos da tela "Pistas de uso".
 *
 * Fontes da pesquisa (consultadas em 2026-12-02):
 * - Nielsen Norman Group, "Flat UI elements attract less attention and cause
 *   uncertainty" (2017): 22% mais tempo nas páginas com pistas fracas.
 * - Google Design, "The evolution of Material Design's text fields": cerca de
 *   600 participantes; o campo em caixa foi melhor que o de uma linha só.
 * - iMore e OS X Daily (2014): o iOS 7.1 ganha a opção "Formas de botões".
 * - GOV.UK Design System, componente Button: evitar botão desativado.
 * - W3C, WCAG 2.2: alvo mínimo de 24 × 24 px (2.5.8); arrastar precisa de uma
 *   alternativa sem arrastar (2.5.7).
 * - Don Norman: "affordance" no livro de 1988; "signifiers" no ensaio de 2008
 *   e na edição revista de 2013.
 */

/* As seis pistas. Cada uma liga e desliga na página inteira. */
export const CLUES = [
  {
    id: 'volume',
    name: 'Volume',
    says: 'Dá para apertar',
    on: 'Cor cheia e uma borda mais escura embaixo. Parece uma tecla, então a pessoa aperta.',
    off: 'Virou uma frase solta. Os botões da página continuam funcionando, mas quem adivinha?',
  },
  {
    id: 'link',
    name: 'Cor e sublinhado',
    says: 'Leva a outro lugar',
    on: 'A cor separa o link do texto. O sublinhado garante que quem não distingue cores também o ache.',
    off: 'O link se escondeu no meio da frase. Procure: ele ainda está ali.',
  },
  {
    id: 'caixa',
    name: 'Caixa vazia',
    says: 'Dá para escrever',
    on: 'Fundo branco e contorno dos quatro lados. O tamanho da caixa já sugere o tamanho da resposta.',
    off: 'Sem a caixa, sobra um rótulo e um vazio que ninguém vai tocar.',
  },
  {
    id: 'puxador',
    name: 'Puxador',
    says: 'Dá para arrastar',
    on: 'Riscos que lembram a pega de uma gaveta, sobre um trilho que mostra até onde ela vai.',
    off: 'O controle encolheu para um ponto. Ainda desliza, mas parece enfeite.',
  },
  {
    id: 'espiar',
    name: 'Ponta cortada',
    says: 'Tem mais para o lado',
    on: 'O próximo cartão aparece pela metade em “No mundo real”. O corte convida a deslizar.',
    off: 'Os cartões cabem certinho, e a lista parece ter acabado ali.',
  },
  {
    id: 'reacao',
    name: 'Reação',
    says: 'Percebi você',
    on: 'O cursor vira mãozinha e o botão desce quando apertado. É a confirmação, depois das outras pistas.',
    off: 'Nada responde ao mouse ou ao dedo. Bate a dúvida: funcionou?',
  },
]

/* As cores de ação do laboratório (theme.css). */
export const COLORS = ['laranja', 'azul', 'rosa']

export const SAYS = [
  { term: 'Pista clara', text: 'Passa confiança. A pessoa acerta de primeira e sente que o site é fácil, sem saber por quê.' },
  { term: 'Pista fraca', text: 'Passa elegância numa vitrine e insegurança numa tarefa. O visual limpo cobra em hesitação.' },
  { term: 'Pista falsa', text: 'Passa descuido. Um título sublinhado ou um cartão que parece botão gera clique no vazio.' },
]

export const FIT = {
  ecommerce: { verdict: 'ok', why: 'Comprar, escolher tamanho e ver mais fotos: pista forte nas três ações.' },
  landing: { verdict: 'ok', why: 'Uma ação principal com toda a força. O resto fica discreto.' },
  dashboard: { verdict: 'warn', why: 'Muitos controles juntos. Pista leve em cada um, forte só na ação do momento.' },
  app: { verdict: 'ok', why: 'No celular não existe passar o mouse. A pista tem de estar sempre visível.' },
  blog: { verdict: 'warn', why: 'Links bem marcados no texto, sem transformar a leitura num painel.' },
  portfolio: { verdict: 'warn', why: 'Dá para brincar e esconder, desde que o contato seja óbvio.' },
}

export const COSTS = [
  { term: 'Tempo de quem usa', figure: '22%', text: 'a mais de tempo em páginas com pistas fracas, num estudo da Nielsen Norman Group de 2017.' },
  { term: 'Espaço', figure: '24 px', text: 'de lado é o alvo mínimo da norma de acessibilidade. Para o dedo, 44 px é mais confortável.' },
  { term: 'Produção', figure: '1 regra', text: 'resolve quase tudo: uma cor só para o que reage, e nunca em outra coisa. É a regra desta página.' },
  { term: 'Velocidade', figure: 'Nada', text: 'que se perceba. Cor, contorno e sublinhado são desenhados pelo navegador.' },
]

export const WORLD = [
  { name: 'Apple', year: '2014', text: 'Depois de tirar o contorno dos botões, o iPhone ganhou uma opção de acessibilidade para devolvê-lo.' },
  { name: 'Google', year: '600 pessoas', text: 'participaram dos testes dos campos de texto. A caixa fechada venceu a linha solta.' },
  { name: 'Governo britânico', year: 'Sem cinza', text: 'O guia do GOV.UK manda evitar botão apagado: tem pouco contraste e confunde.' },
  { name: 'Don Norman', year: '1988', text: 'levou ao design a ideia de que objetos sugerem o uso. Depois, deu às pistas o nome de “significantes”.' },
]

export const NOT_THIS = [
  { term: 'Não é manual de instruções.', text: 'Se precisa de “clique aqui” do lado, a pista falhou.' },
  { term: 'Não é deixar tudo com relevo.', text: 'Uma cor e um sublinhado bastam. Quando tudo parece botão, nada se destaca.' },
  { term: 'Não é só passar o mouse.', text: 'Essa reação chega tarde, e no celular nem chega.' },
]

export const RELATED = [
  { to: 'padroes/estados-de-um-botao', why: 'O que a reação mostra em cada momento.' },
  { to: 'estilos/flat-design', why: 'O estilo em que as pistas mais somem.' },
  { to: 'ux/texto-que-orienta', why: 'Quando a pista é uma palavra.' },
  { to: 'ux/dark-patterns', why: 'Pistas usadas para enganar.' },
]
