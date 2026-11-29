import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { CHEGADA, proximo, sabor as acharSabor } from './data.js'

/*
 * O passado em vista.
 *
 * Fica escrito no elemento raiz (data-sabor="80"), e o theme.css usa esse
 * valor para vestir a página, o menu e o fundo da janela. As peças da tela
 * não guardam cor nem letra: leem as variáveis do passado em vista.
 *
 * A troca tem o movimento do passado que chega (theme.css, "O movimento de
 * troca"). Ela usa a transição de visualização do navegador: a página antiga
 * vira uma imagem, a nova é montada por baixo, e a imagem nova entra com a
 * animação do passado escolhido. Sem esse recurso, ou com o pedido de menos
 * movimento do aparelho, a troca é imediata.
 *
 * Entre uma troca e outra há um freio. Cada troca muda a janela inteira, do
 * claro para o escuro ou o contrário. Segurar uma seta no seletor, ou o Enter
 * num botão, pediria dezenas de trocas por segundo, e mais de três clarões
 * por segundo podem provocar crise em quem tem epilepsia fotossensível. Por
 * isso há dois valores:
 *   escolha  o último passado pedido, que os controles mostram na hora;
 *   atual    o passado vestido, que só troca de novo quando a troca anterior
 *            terminou e passou o intervalo mínimo.
 * Um pedido feito no meio do caminho não se perde: vale o último.
 */

// No mínimo 400 ms entre duas trocas: no máximo duas e meia por segundo.
const INTERVALO = 400

// Se a animação não avisar que terminou (aba em segundo plano, por exemplo),
// o freio solta assim mesmo depois deste tempo.
const LIMITE_DA_ANIMACAO = 2000

function pedeCalma() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function esperar(ms) {
  return new Promise((pronto) => setTimeout(pronto, ms))
}

export function useSabor() {
  const [atual, setAtual] = useState(CHEGADA)
  const [escolha, setEscolha] = useState(CHEGADA)
  const [anuncio, setAnuncio] = useState('')

  // Lidos fora da renderização: nos pedidos e no fim de cada troca.
  const vestido = useRef(CHEGADA)
  const anterior = useRef(proximo(CHEGADA))
  const freio = useRef({ ocupado: false, pedido: null })
  const montado = useRef(true)

  // Escreve o passado antes de o navegador pintar: a pele errada não aparece
  // nem por um instante.
  useLayoutEffect(() => {
    document.documentElement.dataset.sabor = atual
  }, [atual])

  // Ao sair da tela, as outras não herdam o passado, e uma troca que estava
  // à espera não acontece em outra tela.
  useEffect(() => {
    montado.current = true
    return () => {
      montado.current = false
      delete document.documentElement.dataset.sabor
      delete document.documentElement.dataset.troca
    }
  }, [])

  // As ações só leem referências e funções de estado, que não mudam entre
  // renderizações; por isso são criadas uma vez só. Ficam juntas porque se
  // chamam umas às outras: o fim de uma troca pode começar a seguinte.
  const acoes = useMemo(() => {
    // Troca com a animação do passado que chega. A promessa se cumpre quando
    // a troca termina.
    function animar(destino, aplicar) {
      const raiz = document.documentElement
      if (!document.startViewTransition || pedeCalma()) {
        aplicar()
        return Promise.resolve()
      }
      // O atributo escolhe a animação; o Firefox ainda não tem os "tipos" de
      // transição, então a escolha não depende deles.
      raiz.dataset.troca = destino
      const transicao = document.startViewTransition(aplicar)
      return transicao.finished
        .catch(() => {})
        .finally(() => {
          if (raiz.dataset.troca === destino) delete raiz.dataset.troca
        })
    }

    // Segura o freio até a troca terminar e o intervalo passar. Depois,
    // veste o último pedido feito no meio do caminho, se houver um.
    function segurar(fimDaTroca) {
      const f = freio.current
      f.ocupado = true
      Promise.all([Promise.race([fimDaTroca, esperar(LIMITE_DA_ANIMACAO)]), esperar(INTERVALO)]).then(() => {
        f.ocupado = false
        const pedido = f.pedido
        f.pedido = null
        if (montado.current && pedido && pedido !== vestido.current) trocar(pedido)
      })
    }

    function trocar(destino) {
      anterior.current = vestido.current
      vestido.current = destino
      setAnuncio(acharSabor(destino).anuncio)
      segurar(animar(destino, () => flushSync(() => setAtual(destino))))
    }

    function vestir(destino) {
      setEscolha(destino)
      if (freio.current.ocupado) {
        freio.current.pedido = destino
        return
      }
      if (destino !== vestido.current) trocar(destino)
    }

    // "Ver a troca de novo": volta ao passado anterior sem animação e troca
    // outra vez, agora com o movimento do passado em vista. Com o freio
    // puxado, o pedido é ignorado: segurar o botão não vira pisca-pisca.
    function repetir() {
      if (freio.current.ocupado) return
      freio.current.ocupado = true
      const destino = vestido.current
      flushSync(() => setAtual(anterior.current))
      requestAnimationFrame(() => {
        segurar(animar(destino, () => flushSync(() => setAtual(destino))))
      })
    }

    return { vestir, repetir }
  }, [])

  return { atual, escolha, anuncio, ...acoes }
}
